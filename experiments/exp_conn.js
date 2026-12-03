(async()=>{
  const cur=document.getElementById('contents').value;
  const title=document.getElementById('title').value;
  const A='In conclusion, cross-cultural ability is cultivated';
  const B='To sum up, cross-cultural ability is cultivated';
  if(cur.indexOf(A)<0) return JSON.stringify({err:'anchor',head:cur.slice(0,80)});
  const text=cur.replace(A,B);
  const r=await window.__PG.submit(text,title);
  return JSON.stringify({submit:r,changed:'In conclusion -> To sum up'});
})()
