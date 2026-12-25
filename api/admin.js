const { neon } = require("@neondatabase/serverless");
const { timingSafeEqual } = require("node:crypto");
module.exports=async function(req,res){
 if(req.method!=="GET")return res.status(405).json({error:"Method not allowed"});
 const supplied=String(req.headers["x-ameen-admin-key"]||""); const expected=String(process.env.AMEEN_ADMIN_PASSWORD||"");
 if(!expected||supplied.length!==expected.length||!timingSafeEqual(Buffer.from(supplied),Buffer.from(expected)))return res.status(401).json({error:"Unauthorized"});
 try{
  const sql=neon(process.env.DATABASE_URL);
  const [summary,users,activity]=await Promise.all([
   sql`SELECT COUNT(*)::int AS total_users, COUNT(*) FILTER (WHERE last_seen_at >= NOW()-INTERVAL '7 days')::int AS active_7d, COUNT(*) FILTER (WHERE consent_analytics)::int AS consented_users, COALESCE(SUM(visit_count),0)::int AS total_visits FROM ameen_users`,
   sql`SELECT id,display_name,first_seen_at,last_seen_at,visit_count,consent_analytics FROM ameen_users WHERE consent_analytics=true ORDER BY last_seen_at DESC LIMIT 100`,
   sql`SELECT u.display_name,a.activity_type,a.category,a.content_reference,a.automated,a.created_at FROM ameen_activity a JOIN ameen_users u ON u.id=a.user_id WHERE u.consent_analytics=true ORDER BY a.created_at DESC LIMIT 100`
  ]);
  res.setHeader("Cache-Control","no-store");return res.status(200).json({summary:summary[0],users,activity});
 }catch(e){console.error("AMEEN admin error",e);return res.status(500).json({error:"Dashboard data unavailable"});}
};