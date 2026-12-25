const APP_ORIGINS = new Set(["https://ameen-dua-circle.pages.dev","https://usmanmughal96.github.io"]);
const headersFor = origin => {const h={"content-type":"application/json; charset=utf-8","cache-control":"no-store"};if(origin&&APP_ORIGINS.has(origin)){h["access-control-allow-origin"]=origin;h["access-control-allow-methods"]="POST, OPTIONS";h["access-control-allow-headers"]="Content-Type";h["access-control-max-age"]="86400";h.vary="Origin"}return h};
const json=(data,status=200,origin=null)=>new Response(JSON.stringify(data),{status,headers:headersFor(origin)});
export async function onRequestOptions({request}){const origin=request.headers.get("Origin");if(!origin||!APP_ORIGINS.has(origin))return new Response(null,{status:403});return new Response(null,{status:204,headers:headersFor(origin)})}
export async function onRequestPost({request,env}){const origin=request.headers.get("Origin");try{
 if(origin&&!APP_ORIGINS.has(origin))return json({error:"Origin not allowed"},403,origin);
 if(!env.DB)return json({error:"Database is not configured"},503,origin);
 const body=await request.json(),name=String(body.name||"").trim().slice(0,40),clientId=String(body.clientId||"");
 if(!name||!/^[0-9a-f-]{36}$/i.test(clientId)||body.analyticsConsent!==true||typeof body.enabled!=="boolean")return json({error:"Name, app consent, valid client ID and explicit preference are required"},400,origin);
 const result=await env.DB.prepare("UPDATE ameen_users SET display_name=?, cloud_dua_enabled=? WHERE client_id=? AND consent_analytics=1").bind(name,body.enabled?1:0,clientId).run();
 if(!(result.meta?.changes>0))return json({error:"No consented account found; complete the app setup first"},404,origin);
 return json({ok:true,enabled:body.enabled},200,origin);
 }catch(error){console.error("AMEEN cloud preference error",error);return json({error:"Could not save background preference"},500,origin)}}
