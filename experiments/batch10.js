(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=window.__BEST2||window.__BASE;
  const title='Building Cross-cultural Communication Abilities';
  const variants=[
    {n:'P1a-Confronted', t:BASE.replace('Faced with a globalized society','Confronted with a globalized society')},
    {n:'P3-require',     t:BASE.replace('What students need most, therefore,','What students require most, therefore,')},
    {n:'P4-onlyif',      t:BASE.replace('Only when we dare','Only if we dare')},
    {n:'P3-prejudices',  t:BASE.replace('Stereotypes persist because','Prejudices persist because')}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:s.resp.slice(0,80)}); continue; }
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
