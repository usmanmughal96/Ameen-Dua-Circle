const APP_ORIGINS = new Set(["https://ameen-dua-circle.pages.dev","https://usmanmughal96.github.io"]);
const headersFor = origin => {const h={"content-type":"application/json; charset=utf-8","cache-control":"no-store"};if(origin&&APP_ORIGINS.has(origin)){h["access-control-allow-origin"]=origin;h["access-control-allow-methods"]="POST, OPTIONS";h["access-control-allow-headers"]="Content-Type";h["access-control-max-age"]="86400";h.vary="Origin"}return h};
const json=(data,status=200,origin=null)=>new Response(JSON.stringify(data),{status,headers:headersFor(origin)});
export async function onRequestOptions({request}){const origin=request.headers.get("Origin");if(!origin||!APP_ORIGINS.has(origin))return new Response(null,{status:403});return new Response(null,{status:204,headers:headersFor(origin)})}
export async function onRequestPost({request,env}){const origin=request.headers.get("Origin");try{
 if(origin&&!APP_ORIGINS.has(origin))return json({error:"Origin not allowed"},403,origin);
 if(!env.DB)return json({error:"Database is not configured"},503,origin);
 const body=await request.json(),name=String(body.name||"").trim().slice(0,40),clientId=String(body.clientId||"");
 if(!name||!/^[0-9a-f-]{36}$/i.test(clientId)||body.analyticsConsent!==true)return json({error:"Name, valid client ID and consent are required"},400,origin);
 const eventType=["visit","dua_prepared","worker_started"].includes(body.eventType)?body.eventType:"visit";
 const count=eventType==="dua_prepared"?Math.max(1,Math.min(50,Math.floor(Number(body.count)||1))):0;
 const backgroundConsent=body.backgroundConsent===true;
 await env.DB.prepare(`INSERT INTO ameen_users (display_name,client_id,consent_analytics,consent_version,consented_at,first_seen_at,last_seen_at,visit_count,dua_count,cloud_dua_enabled)
 VALUES (?, ?, 1, 'single-consent-v3', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1, ?, ?)
 ON CONFLICT(client_id) DO UPDATE SET display_name=excluded.display_name,consent_analytics=1,consent_version='single-consent-v3',
 cloud_dua_enabled=CASE WHEN ?=1 THEN 1 ELSE ameen_users.cloud_dua_enabled END,
 last_seen_at=CURRENT_TIMESTAMP,visit_count=ameen_users.visit_count+CASE WHEN ?='visit' THEN 1 ELSE 0 END,
 dua_count=ameen_users.dua_count+?`).bind(name,clientId,count,backgroundConsent?1:0,backgroundConsent?1:0,eventType,count).run();
 return json({ok:true,recorded:true},200,origin);
 }catch(error){console.error("AMEEN tracking error",error);return json({error:"Could not record activity"},500,origin)}}
