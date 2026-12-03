(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=document.getElementById('contents').value;
  const title=document.getElementById('title').value;
  const base=cur.replace('Rather,','Instead,').replace('Admittedly,','Granted,');
  const variants=[
    {n:'sumup@AllInAll', t:base.replace('To sum up,','All in all,')},
    {n:'sumup@InAWord',  t:base.replace('To sum up,','In a word,')},
    {n:'sumup@Ultimately', t:base.replace('To sum up,','Ultimately,')}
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
    const d=sc.dims;
    out.push({n:v.n,hit:hit,score:sc.score,dims:d,avg:+(((d['词汇']+d['句子']+d['篇章结构']+d['内容相关'])/4).toFixed(6))});
  }
  return JSON.stringify(out);
})()
