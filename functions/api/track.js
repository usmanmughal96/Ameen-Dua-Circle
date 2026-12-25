const APP_ORIGINS = new Set(["https://ameen-dua-circle.pages.dev","https://usmanmughal96.github.io"]);
const headersFor = origin => {const h={"content-type":"application/json; charset=utf-8","cache-control":"no-store"};if(origin&&APP_ORIGINS.has(origin)){h["access-control-allow-origin"]=origin;h["access-control-allow-methods"]="POST, OPTIONS";h["access-control-allow-headers"]="Content-Type";h["access-control-max-age"]="86400";h.vary="Origin"}return h};
const json=(data,status=200,origin=null)=>new Response(JSON.stringify(data),{status,headers:headersFor(origin)});
const normalizeEmail=value=>String(value||"").trim().toLowerCase().slice(0,254);
const normalizeName=value=>String(value||"").trim().toLocaleLowerCase().replace(/\s+/g," ").slice(0,40);
async function identityHash(ip,name){if(!ip||!name)return null;const bytes=new TextEncoder().encode("ameen-ip-name-v1|"+ip+"|"+name);const digest=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("")}
export async function onRequestOptions({request}){const origin=request.headers.get("Origin");if(!origin||!APP_ORIGINS.has(origin))return new Response(null,{status:403});return new Response(null,{status:204,headers:headersFor(origin)})}
export async function onRequestPost({request,env}){const origin=request.headers.get("Origin");try{
 if(origin&&!APP_ORIGINS.has(origin))return json({error:"Origin not allowed"},403,origin);
 if(!env.DB)return json({error:"Database is not configured"},503,origin);
 const body=await request.json(),name=String(body.name||"").trim().slice(0,40),clientId=String(body.clientId||""),email=normalizeEmail(body.email);
 if(!name||!/^[0-9a-f-]{36}$/i.test(clientId)||body.analyticsConsent!==true)return json({error:"Name, valid client ID and consent are required"},400,origin);
 if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return json({error:"A valid email address is required"},400,origin);
 const eventType=["visit","dua_prepared","worker_started"].includes(body.eventType)?body.eventType:"visit";
 const count=eventType==="dua_prepared"?Math.max(1,Math.min(50,Math.floor(Number(body.count)||1))):0;
 const backgroundConsent=body.backgroundConsent===true;
 const ip=request.headers.get("CF-Connecting-IP")||"";
 const fingerprint=await identityHash(ip,normalizeName(name));
 let user=await env.DB.prepare("SELECT u.id,u.email FROM ameen_user_aliases a JOIN ameen_users u ON u.id=a.user_id WHERE a.client_id=?").bind(clientId).first();
 if(!user)user=await env.DB.prepare("SELECT id,email FROM ameen_users WHERE client_id=?").bind(clientId).first();
 if(!user&&email)user=await env.DB.prepare("SELECT id,email FROM ameen_users WHERE email=? COLLATE NOCASE LIMIT 1").bind(email).first();
 if(!user&&fingerprint)user=await env.DB.prepare("SELECT id,email FROM ameen_users WHERE identity_hash=? AND (email IS NULL OR email='' OR email=?) ORDER BY id LIMIT 1").bind(fingerprint,email).first();
 if(user){
   if(user.email&&email&&user.email.toLowerCase()!==email)return json({error:"This device identity is already linked to another email. Please contact the app owner."},409,origin);
   await env.DB.prepare("INSERT OR IGNORE INTO ameen_user_aliases(client_id,user_id) VALUES(?,?)").bind(clientId,user.id).run();
   await env.DB.prepare("UPDATE ameen_users SET display_name=?,email=COALESCE(NULLIF(email,''),?),identity_hash=COALESCE(identity_hash,?),consent_analytics=1,consent_version='email-identity-v1',cloud_dua_enabled=CASE WHEN ?=1 THEN 1 ELSE cloud_dua_enabled END,last_seen_at=CURRENT_TIMESTAMP,visit_count=visit_count+CASE WHEN ?='visit' THEN 1 ELSE 0 END,dua_count=dua_count+? WHERE id=?").bind(name,email||null,fingerprint,backgroundConsent?1:0,eventType,count,user.id).run();
 }else{
   await env.DB.prepare("INSERT INTO ameen_users(display_name,client_id,email,identity_hash,consent_analytics,consent_version,consented_at,first_seen_at,last_seen_at,visit_count,dua_count,cloud_dua_enabled) VALUES(?,?,?,?,1,'email-identity-v1',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP,CURRENT_TIMESTAMP,1,?,?)").bind(name,clientId,email||null,fingerprint,count,backgroundConsent?1:0).run();
 }
 const saved=await env.DB.prepare("SELECT dua_count,visit_count,first_seen_at,last_seen_at FROM ameen_users WHERE id=(SELECT id FROM ameen_users WHERE email=? COLLATE NOCASE ORDER BY id LIMIT 1)").bind(email).first();
 return json({ok:true,recorded:true,stats:saved?{duas:Number(saved.dua_count)||0,visits:Number(saved.visit_count)||0,firstSeen:saved.first_seen_at||null,lastSeen:saved.last_seen_at||null}:null},200,origin);
 }catch(error){console.error("AMEEN tracking error",error);return json({error:"Could not record activity"},500,origin)}}
