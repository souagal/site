import { cookieValue, sign, clearCookie } from "../_session.js";
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const expected = cookieValue(request, "souagal_oauth_state");
  const redirect = new URL("/api/auth/discord/callback", request.url).toString();
  const fail = () => new Response(null, {status:302, headers:{Location:"/jogar/?login=erro", "Set-Cookie":clearCookie("souagal_oauth_state")}});
  if (!code || !state || !expected || state !== expected || !env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET || !env.SESSION_SECRET) return fail();
  try {
    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
      method:"POST",
      headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({client_id:env.DISCORD_CLIENT_ID, client_secret:env.DISCORD_CLIENT_SECRET, grant_type:"authorization_code", code, redirect_uri:redirect})
    });
    if (!tokenResponse.ok) return fail();
    const token = await tokenResponse.json();
    const userResponse = await fetch("https://discord.com/api/users/@me", {headers:{Authorization:"Bearer " + token.access_token}});
    if (!userResponse.ok) return fail();
    const user = await userResponse.json();
    const profile = {
      id:user.id,
      username:user.username,
      displayName:user.global_name || user.username,
      avatar:user.avatar ? "https://cdn.discordapp.com/avatars/" + user.id + "/" + user.avatar + ".png?size=128" : null,
      exp:Date.now() + 7 * 24 * 60 * 60 * 1000
    };
    const session = await sign(profile, env.SESSION_SECRET);
    const headers = new Headers({Location:"/jogar/?login=ok", "Cache-Control":"no-store"});
    headers.append("Set-Cookie", "souagal_session=" + session + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800");
    headers.append("Set-Cookie", clearCookie("souagal_oauth_state"));
    return new Response(null, {status:302, headers});
  } catch { return fail(); }
}
