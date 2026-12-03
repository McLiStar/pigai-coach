(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__D1||window.__PG.body();
  const P=cur.split(/\n\s*\n/);
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const both=cur.replace('our true feelings. By contrast,','our true feelings; by contrast,')
                .replace('slow down and reflect. Consequently,','slow down and reflect; consequently,')
                .replace('inner world. Therefore,','inner world; therefore,');
  window.__D2=both;
  const variants=[
    {n:'D-both-semi', t:both},
    {n:'D-1para',     t:P.join(" ")},
    {n:'D-3para',     t:[P[0],P[1],P[2]].join("\n\n")}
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
