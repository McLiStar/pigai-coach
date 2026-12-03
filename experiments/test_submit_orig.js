(async()=>{
  const cur=document.getElementById('contents').value;
  const title=document.getElementById('title').value;
  const r=await window.__PG.submit(cur,title);
  r.probe='submit-original-best';
  return JSON.stringify(r);
})()
