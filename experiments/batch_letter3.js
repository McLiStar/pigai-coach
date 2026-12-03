(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const B=window.__LB;
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const s2=x=>x.replace('finish their assignments. Furthermore,','finish their assignments; furthermore,');
  const s3=x=>x.replace('more flexibly. Besides,','more flexibly; besides,');
  const s4=x=>x.replace('independent study. Consequently,','independent study; consequently,');
  const variants=[
    {n:'L-semi2+3',   t:s3(s2(B))},
    {n:'L-semi2+4',   t:s4(s2(B))},
    {n:'L-semi2+3+4', t:s4(s3(s2(B)))}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:String(s.resp).slice(0,80)}); continue; }
    let sc=null,hit=false;
    for(let i=0;i<7;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(fp(sc)!==fp(before)){hit=true;break;}
    }
    out.push({n:v.n,hit:hit,score:sc.score,dims:sc.dims});
  }
  return JSON.stringify(out);
})()
