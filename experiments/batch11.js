(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=(window.__BEST2||window.__BASE).replace('Faced with a globalized society','Confronted with a globalized society');
  window.__BASEX=BASE;
  const title='Building Cross-cultural Communication Abilities';
  const variants=[
    {n:'myview-argue',   t:BASE.replace('In my view,','I would argue that')},
    {n:'myview-seems',   t:BASE.replace('In my view,','It seems clear that')},
    {n:'myview-stand',   t:BASE.replace('In my view,','From my standpoint,')},
    {n:'myview-estim',   t:BASE.replace('In my view,','In my estimation,')}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:s.resp.slice(0,60)}); continue; }
    let sc=null,hit=false;
    for(let i=0;i<7;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(fp(sc)!==fp(before)){hit=true;break;}
    }
    out.push({n:v.n,hit:hit,words:v.t.split(/\s+/).filter(Boolean).length,score:sc.score,dims:sc.dims});
  }
  return JSON.stringify(out);
})()
