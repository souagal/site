export async function onRequest({ request, env }) {
  if (!env.ROOMS) {
    return Response.json({ error: "O serviço de salas ainda não está conectado ao Cloudflare Pages." }, { status: 503 });
  }
  const url = new URL(request.url);
  const code = (url.pathname.split("/").filter(Boolean).pop() || "").toUpperCase();
  if (!/^[A-Z]{4}$/.test(code)) return Response.json({ error: "Código inválido." }, { status: 400 });
  const id = env.ROOMS.idFromName(code);
  return env.ROOMS.get(id).fetch(request);
}
