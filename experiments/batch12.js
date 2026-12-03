(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const B2=(window.__BEST2||window.__BASE);
  const BESTX=B2.replace('Faced with a globalized society','Confronted with a globalized society')
                .replace('In my view,','From my standpoint,');
  window.__BESTX=BESTX;
  const title='Building Cross-cultural Communication Abilities';
  const variants=[
    {n:'CTRL-bestX',      t:BESTX},
    {n:'voc-authentic',   t:BESTX.replace('immerse us in authentic cross-cultural','immerse us in genuine cross-cultural')},
    {n:'voc-averts',      t:BESTX.replace('a question that averts','a question that forestalls')},
    {n:'voc-practical',   t:BESTX.replace('practical engagement','pragmatic engagement')}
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
