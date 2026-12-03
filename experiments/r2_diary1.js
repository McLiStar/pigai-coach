(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__PG.body();
  window.__DD=cur;
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const merge1=x=>x.replace('slow down and reflect. Consequently,','slow down and reflect; consequently,');
  const merge2=x=>x.replace('our true feelings. By contrast,','our true feelings; by contrast,');
  const v1=x=>x.replace('our messy emotions','our turbulent emotions');
  const v2=x=>x.replace('receiving ready-made opinions','receiving prepackaged opinions');
  const variants=[
    {n:'D-m1+v1',      t:v1(merge1(cur))},
    {n:'D-m1+v2',      t:v2(merge1(cur))},
    {n:'D-m1+v1+v2',   t:v2(v1(merge1(cur)))},
    {n:'D-m1+m2',      t:merge2(merge1(cur))}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:String(s.resp).slice(0,70)}); continue; }
    let sc=null,hit=false;
    for(let i=0;i<7;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(fp(sc)!==fp(before)){hit=true;break;}
    }
    const d=sc.dims||{};const ks=Object.keys(d);
    const avg=ks.length?+(ks.reduce((a,k)=>a+d[k],0)/ks.length).toFixed(6):null;
    out.push({n:v.n,hit:hit,score:sc.score,avg:avg,dims:d});
  }
  return JSON.stringify(out);
})()
