import { DurableObject } from "cloudflare:workers";

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const meta = await this.ctx.storage.get("meta");

    if (request.headers.get("Upgrade") === "websocket") {
      if (!meta) return Response.json({ error: "Sala não encontrada." }, { status: 404 });
      const role = url.searchParams.get("role") || "player";
      const hostKey = url.searchParams.get("key") || "";
      if (role === "host" && hostKey !== meta.hostKey) {
        return Response.json({ error: "Acesso do apresentador negado." }, { status: 403 });
      }
      if (!["host", "player"].includes(role)) {
        return Response.json({ error: "Tipo de conexão inválido." }, { status: 400 });
      }
      const name = role === "player" ? cleanName(url.searchParams.get("name")) : "APRESENTADOR";
      if (role === "player" && !name) {
        return Response.json({ error: "Informe um nome." }, { status: 400 });
      }

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      server.serializeAttachment({ role, name, joinedAt: Date.now() });
      server.send(JSON.stringify({ type: "connected", role, name, room: publicMeta(meta) }));
      if (role === "player") this.broadcast({ type: "notice", text: name + " entrou na sala." });
      this.broadcastPlayers();
      return new Response(null, { status: 101, webSocket: client });
    }

    if (request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const existing = meta;
      if (existing && existing.hostKey !== body.hostKey) {
        return Response.json({ error: "Este código já está em uso." }, { status: 409 });
      }
      if (!/^[A-Z]{4}$/.test(body.code || "")) {
        return Response.json({ error: "Código inválido." }, { status: 400 });
      }
      const next = {
        code: body.code,
        game: String(body.game || "triviaria").slice(0, 40),
        gameName: String(body.gameName || "Triviaria").slice(0, 60),
        logo: safeLogo(body.logo),
        hostKey: String(body.hostKey || ""),
        createdAt: existing?.createdAt || Date.now(),
        status: "lobby"
      };
      if (next.hostKey.length < 24) return Response.json({ error: "Chave de anfitrião inválida." }, { status: 400 });
      await this.ctx.storage.put("meta", next);
      return Response.json({ ok: true, room: publicMeta(next) });
    }

    if (request.method === "GET") {
      if (!meta) return Response.json({ error: "Sala não encontrada." }, { status: 404 });
      return Response.json({ room: publicMeta(meta), players: this.players() });
    }

    return new Response("Method not allowed", { status: 405 });
  }

  players() {
    return this.ctx.getWebSockets()
      .map(ws => ws.deserializeAttachment())
      .filter(a => a && a.role === "player")
      .map((a, i) => ({ id: i + 1, name: a.name }));
  }

  broadcast(payload) {
    const message = JSON.stringify(payload);
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.send(message); } catch (_) {}
    }
  }

  broadcastPlayers() {
    this.broadcast({ type: "players", players: this.players() });
  }

  async webSocketMessage(ws, message) {
    let data;
    try { data = JSON.parse(message); } catch (_) { return; }
    const attachment = ws.deserializeAttachment() || {};
    if (attachment.role !== "host") return;
    if (data.type === "start") {
      const meta = await this.ctx.storage.get("meta");
      if (meta) { meta.status = "playing"; await this.ctx.storage.put("meta", meta); }
      this.broadcast({ type: "game-start", players: this.players() });
    } else if (data.type === "lobby") {
      this.broadcast({ type: "lobby", players: this.players() });
    } else if (data.type === "end") {
      const meta = await this.ctx.storage.get("meta");
      if (meta) { meta.status = "lobby"; await this.ctx.storage.put("meta", meta); }
      this.broadcast({ type: "lobby", players: this.players() });
    }
  }

  webSocketClose() { this.broadcastPlayers(); }
  webSocketError() { this.broadcastPlayers(); }
}

function cleanName(value) {
  return String(value || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, 12);
}
function safeLogo(value) {
  const logo = String(value || "");
  return /^https:\/\//i.test(logo) || logo.startsWith("/") ? logo.slice(0, 500) : "";
}
function publicMeta(meta) {
  return { code: meta.code, game: meta.game, gameName: meta.gameName, logo: meta.logo, status: meta.status };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const code = (url.pathname.split("/").filter(Boolean).pop() || "").toUpperCase();
    if (!/^[A-Z]{4}$/.test(code)) return Response.json({ error: "Código inválido." }, { status: 400 });
    const id = env.ROOMS.idFromName(code);
    return env.ROOMS.get(id).fetch(request);
  }
};
