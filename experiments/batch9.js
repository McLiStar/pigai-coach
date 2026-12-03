(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=window.__BASE;
  const P=BASE.split("\n\n");
  const title='Building Cross-cultural Communication Abilities';
  const BEST2=[P[0]+" "+P[1]+" "+P[2],P[3]].join("\n\n");
  window.__BEST2=BEST2;
  const variants=[
    {n:'CTRL-best2',      t:BEST2},
    {n:'emDash',          t:BEST2.replace('we do - a question','we do \u2014 a question')},
    {n:'vocab-appreciably',t:BEST2.replace('considerably easier','appreciably easier')},
    {n:'vocab-pragmatic', t:BEST2.replace('practical engagement','pragmatic engagement')}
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
