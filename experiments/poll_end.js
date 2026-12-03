(async()=>{
  const key=window.__KEY||'1000001_40219413_24';
  const out=[];
  for(let i=0;i<12;i++){
    const r=await window.__PG.end(key);
    out.push(r);
    if(r&&(r.url||r.error)) break;
    await new Promise(s=>setTimeout(s,2000));
  }
  return JSON.stringify(out);
})()
