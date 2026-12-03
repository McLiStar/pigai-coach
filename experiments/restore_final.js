(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const cur=window.__E0||window.__PG.body();
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const S=cur.replace('practical engagement','pragmatic engagement')
             .replace('considerably easier','appreciably easier')
             .replace('Such encounters immerse','Accordingly, such encounters immerse')
             .replace('a monthly dialogue forum','a monthly deliberative forum');
  const before=await window.__PG.readScore();
  const s=await window.__PG.submit(S,title);
  let sc=null;
  if(s.ok){
    for(let i=0;i<8;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(sc.len!==before.len) break;
    }
  }
  return JSON.stringify({ok:s.ok,fail:s.ok?null:String(s.resp).slice(0,80),after:sc,text:S});
})()
