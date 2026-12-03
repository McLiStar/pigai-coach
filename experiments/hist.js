(async()=>{
  const r=await fetch('/index.php?c=write&a=history&eid=900000001&_='+Date.now(),{credentials:'include'});
  const h=await r.text();
  const rows=[...h.matchAll(/<tr[^>]*>([\s\S]{0,600}?)<\/tr>/g)].map(m=>m[1]).filter(s=>/\d{4}-\d{2}-\d{2}/.test(s));
  return JSON.stringify({total:rows.length,tail:rows.slice(-6).map(s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim())});
})()
