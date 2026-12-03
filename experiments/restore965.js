(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const cur=document.getElementById('contents').value;
  const title=document.getElementById('title').value;
  const before=await window.__PG.readScore();
  const text=cur.replace('Rather,','Instead,').replace('Admittedly,','Granted,');
  const s=await window.__PG.submit(text,title);
  if(!s.ok) return JSON.stringify({fail:s});
  const out={before:before,sent:{sumUp:text.includes('To sum up'),granted:text.includes('Granted,'),instead:text.includes('Instead,')},snaps:[]};
  for(let i=0;i<9;i++){
    await wait(2500);
    const sc=await window.__PG.readScore();
    out.snaps.push({t:(i+1)*2.5,score:sc.score,len:sc.len,dims:sc.dims});
    if(sc.len!==before.len) break;
  }
  return JSON.stringify(out);
})()
