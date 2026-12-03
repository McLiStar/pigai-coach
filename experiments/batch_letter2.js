(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__L0||window.__PG.body();
  const P=cur.split(/\n\s*\n/);
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const B=[P[0]+" "+P[1],P[2]+" "+P[3]].join("\n\n");
  window.__LB=B;
  const variants=[
    {n:'L-semi1', t:B.replace('for a longer period. Secondly,','for a longer period; secondly,')},
    {n:'L-semi2', t:B.replace('finish their assignments. Furthermore,','finish their assignments; furthermore,')},
    {n:'L-semi3', t:B.replace('more flexibly. Besides,','more flexibly; besides,')}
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
