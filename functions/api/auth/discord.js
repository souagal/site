import { setCookie } from "./_session.js";
export async function onRequestGet({ request, env }) {
  if (!env.DISCORD_CLIENT_ID) return new Response("Configure DISCORD_CLIENT_ID nas variáveis do Cloudflare Pages.", {status:503});
  const state = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2,"0")).join("");
  const redirect = new URL("/api/auth/discord/callback", request.url).toString();
  const url = new URL("https://discord.com/oauth2/authorize");
  url.searchParams.set("client_id", env.DISCORD_CLIENT_ID);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("redirect_uri", redirect);
  url.searchParams.set("scope", "identify");
  url.searchParams.set("state", state);
  return new Response(null, {status:302, headers:{Location:url.toString(), "Set-Cookie":setCookie("souagal_oauth_state", state, 600), "Cache-Control":"no-store"}});
}
