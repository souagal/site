import { COOKIE, cookieValue, verify } from "./_session.js";
export async function onRequestGet({ request, env }) {
  const session = await verify(cookieValue(request, COOKIE), env.SESSION_SECRET);
  if (!session) return Response.json({authenticated:false}, {headers:{"Cache-Control":"no-store"}});
  return Response.json({authenticated:true,user:{id:session.id,username:session.username,displayName:session.displayName,avatar:session.avatar}}, {headers:{"Cache-Control":"no-store"}});
}
