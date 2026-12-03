(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=document.getElementById('contents').value;
  const P=cur.split(/\n\s*\n/);
  const title=document.getElementById('title').value;
  window.__R0=cur;
  const two_a=[P[0]+" "+P[1],P[2]].join("\n\n");
  const two_b=[P[0],P[1]+" "+P[2]].join("\n\n");
  const variants=[
    {n:'R-2para-a', t:two_a, paras:2},
    {n:'R-2para-b', t:two_b, paras:2},
    {n:'R-2para-a+ToSumUp', t:two_a.replace('Ultimately,','To sum up,'), paras:2}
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
