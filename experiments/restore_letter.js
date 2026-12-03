(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const B=window.__LB;
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const s2=x=>x.replace('finish their assignments. Furthermore,','finish their assignments; furthermore,');
  const s3=x=>x.replace('more flexibly. Besides,','more flexibly; besides,');
  const tgt=s3(s2(B));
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
  return JSON.stringify({submitOk:s.ok,fail:s.ok?null:String(s.resp).slice(0,80),after:sc,text:tgt});
})()
