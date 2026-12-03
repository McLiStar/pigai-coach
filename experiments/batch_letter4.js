(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const B=window.__LB;
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const s2=x=>x.replace('finish their assignments. Furthermore,','finish their assignments; furthermore,');
  const s3=x=>x.replace('more flexibly. Besides,','more flexibly; besides,');
  const BB=s3(s2(B));
  window.__LB2=BB;
  const variants=[
    {n:'L-mergeP4', t:BB.replace('account. I am convinced that','account, and I am convinced that')},
    {n:'L-conseq-sumsup', t:BB.replace('Consequently, to tackle','To sum up, to tackle')},
    {n:'L-however-granted', t:BB.replace('However, at present','Granted, at present')}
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
