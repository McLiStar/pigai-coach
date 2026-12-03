(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const cur=document.getElementById('contents').value;
  const title=document.getElementById('title').value;
  const base=cur.replace('In conclusion,','To sum up,');
  const variants=[
    {n:'myview-perspective', t:base.replace('In my view,','From my perspective,')},
    {n:'admit-granted',      t:base.replace('Admittedly,','Granted,')},
    {n:'instead-rather',     t:base.replace('Instead,','Rather,')},
    {n:'considerably-markedly', t:base.replace('considerably easier','markedly easier')},
    {n:'genuinely-truly',    t:base.replace('genuinely understand','truly understand')}
  ];
  const out=[];
  for(const v of variants){
    const t0=Date.now();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,ok:false,resp:s.resp}); continue; }
    const key=s.startResp&&s.startResp.key;
    let done=false;
    for(let i=0;i<25;i++){
      await wait(1200);
      const e=await window.__PG.end(key);
      if(e&&(e.url||(e.error&&/成功/.test(String(e.error))))){done=true;break;}
    }
    const sc=await window.__PG.readScore();
    out.push({n:v.n,ok:true,done:done,ms:Date.now()-t0,score:sc.score,dims:sc.dims,len:sc.len});
  }
  return JSON.stringify(out);
})()
