const { neon } = require("@neondatabase/serverless");
const allowed = new Set(["ease","rizq","family","forgive","guidance","protection"]);
const origin = "https://usmanmughal96.github.io";
function cors(req,res){const o=req.headers.origin;if(o===origin||o==="https://ameen-dua-circle.vercel.app"||o==="http://localhost:3000"){res.setHeader("Access-Control-Allow-Origin",o);res.setHeader("Vary","Origin");}res.setHeader("Access-Control-Allow-Methods","POST, OPTIONS");res.setHeader("Access-Control-Allow-Headers","Content-Type");}
module.exports=async function(req,res){
 cors(req,res); if(req.method==="OPTIONS")return res.status(204).end(); if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
 try{
  if(!process.env.DATABASE_URL) return res.status(503).json({error:"Analytics is not configured"});
  const body=req.body||{}; const name=String(body.name||"").trim().slice(0,40); const clientId=String(body.clientId||"");
  if(!name||!/^[0-9a-f-]{36}$/i.test(clientId)||body.analyticsConsent!==true)return res.status(400).json({error:"Valid name, client ID and analytics consent are required"});
  const eventType=["visit","dua_prepared","worker_started"].includes(body.eventType)?body.eventType:"visit";
  const category=allowed.has(body.category)?body.category:null;
  const reference=typeof body.reference==="string"?body.reference.slice(0,40):null;
  const sql=neon(process.env.DATABASE_URL);
  const rows=await sql`INSERT INTO ameen_users (display_name, consent_analytics, consent_version, consented_at, first_seen_at, last_seen_at, visit_count, client_id)
   VALUES (${name}, true, 'analytics-v1', NOW(), NOW(), NOW(), 1, ${clientId}::uuid)
   ON CONFLICT (client_id) WHERE client_id IS NOT NULL DO UPDATE SET display_name=EXCLUDED.display_name, consent_analytics=true, consent_version='analytics-v1', last_seen_at=NOW(), visit_count=ameen_users.visit_count + CASE WHEN ${eventType}='visit' THEN 1 ELSE 0 END
   RETURNING id`;
  await sql`INSERT INTO ameen_activity (user_id,activity_type,category,content_reference,automated) VALUES (${rows[0].id},${eventType},${category},${reference},${body.automated===true})`;
  return res.status(200).json({ok:true});
 }catch(e){console.error("AMEEN track error",e);return res.status(500).json({error:"Could not record activity"});}
};