(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=window.__BASE;
  const P=BASE.split("\n\n");
  const title='Building Cross-cultural Communication Abilities';
  const three=[P[0]+" "+P[1],P[2],P[3]].join("\n\n");
  window.__BEST3=three;
  const variants=[
    {n:'2para-a', t:[P[0]+" "+P[1]+" "+P[2],P[3]].join("\n\n")},
    {n:'2para-b', t:[P[0],P[1]+" "+P[2]+" "+P[3]].join("\n\n")},
    {n:'1para',   t:P.join(" ")}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:s.resp}); continue; }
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
