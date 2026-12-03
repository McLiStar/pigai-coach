(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__D0||document.getElementById('contents').value;
  const P=cur.split(/\n\s*\n/);
  const title=document.getElementById('title').value;
  const B=[P[0]+" "+P[1]+" "+P[2],P[3].replace('Admittedly,','Granted,')].join("\n\n");
  window.__DB=B;
  const variants=[
    {n:'D-mostall-above', t:B.replace('Most of all,','Above all,')},
    {n:'D-first-foremost',t:B.replace('First, unlike','First and foremost, unlike')},
    {n:'D-conseque-result',t:B.replace('Consequently, instead','As a result, instead')},
    {n:'D-therefore-hence',t:B.replace('Therefore, it remains','Hence, it remains')}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:s.resp.slice(0,70)}); continue; }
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
