(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__D1||window.__PG.body();
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const variants=[
    {n:'D-del-Bycontrast', t:cur.replace('By contrast, while','While')},
    {n:'D-del-Moreover',   t:cur.replace('Moreover, when we','When we')},
    {n:'D-del-InAddition', t:cur.replace('In addition, rather than','Rather than')}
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
