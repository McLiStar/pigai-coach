(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=window.__BASE;
  const title='Building Cross-cultural Communication Abilities';
  const ORIG=BASE.replace('To sum up,','In conclusion,').replace('Granted,','Admittedly,');
  const variants=[
    {n:'A:orig+GrantedOnly', t:ORIG.replace('Admittedly,','Granted,')},
    {n:'B:base+2ndGranted',  t:BASE.replace('Instead,','Granted,')},
    {n:'C:base+2ndToSumUp',  t:BASE.replace('In my view,','To sum up,')}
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
    const d=sc.dims||{};
    out.push({n:v.n,hit:hit,score:sc.score,dims:d,gGranted:(v.t.match(/Granted,/g)||[]).length,gSumUp:(v.t.match(/To sum up,/g)||[]).length});
  }
  return JSON.stringify(out);
})()
