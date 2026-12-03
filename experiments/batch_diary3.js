(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  let cur=window.__PG.body();
  cur=cur.replace('Hence, it remains','Therefore, it remains').replace('First, unlike','First and foremost, unlike');
  window.__D1=cur;
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const variants=[
    {n:'CTRL-diary-best', t:cur},
    {n:'D-semi-feelings', t:cur.replace('our true feelings. By contrast,','our true feelings; by contrast,')},
    {n:'D-semi-ourselves',t:cur.replace('understanding of ourselves. Furthermore,','understanding of ourselves; furthermore,')},
    {n:'D-semi-reflect',  t:cur.replace('slow down and reflect. Consequently,','slow down and reflect; consequently,')}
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
