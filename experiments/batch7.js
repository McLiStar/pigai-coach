(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=window.__BASE;
  const P=BASE.split("\n\n");
  const title='Building Cross-cultural Communication Abilities';
  const five1=[P[0],P[1],P[2].replace('. Stereotypes persist','.\n\nStereotypes persist'),P[3]].join("\n\n");
  const five2=[P[0],P[1].replace('. Such encounters','.\n\nSuch encounters'),P[2],P[3]].join("\n\n");
  const three=[P[0]+" "+P[1],P[2],P[3]].join("\n\n");
  const variants=[
    {n:'5para-splitP3', t:five1, paras:5},
    {n:'5para-splitP2', t:five2, paras:5},
    {n:'3para-mergeP1P2', t:three, paras:3}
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
    out.push({n:v.n,hit:hit,paras:v.paras,score:sc.score,dims:sc.dims});
  }
  return JSON.stringify(out);
})()
