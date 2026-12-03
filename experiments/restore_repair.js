(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const cur=window.__PR||window.__PG.body();
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const tgt=cur.replace('ecological benefits. Therefore,','ecological benefits; therefore,');
  const before=await window.__PG.readScore();
  const s=await window.__PG.submit(tgt,title);
  let sc=null;
  if(s.ok){
    for(let i=0;i<8;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(sc.len!==before.len) break;
    }
  }
  return JSON.stringify({ok:s.ok,fail:s.ok?null:String(s.resp).slice(0,80),after:sc,text:tgt});
})()
