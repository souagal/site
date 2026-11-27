import { clearCookie } from "./_session.js";
export async function onRequestGet() {
  return new Response(null, {status:302, headers:{Location:"/jogar/", "Set-Cookie":clearCookie("souagal_session"), "Cache-Control":"no-store"}});
}
