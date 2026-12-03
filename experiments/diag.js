(async()=>{
  const out={};
  // 1) history rows with links
  const rh=await fetch('/index.php?c=write&a=history&eid=900000001&_='+Date.now(),{credentials:'include'});
  const hh=await rh.text();
  const rows=[...hh.matchAll(/<tr[^>]*>([\s\S]{0,600}?)<\/tr>/g)]
    .map(m=>m[1])
    .filter(s=>/\d{4}-\d{2}-\d{2}/.test(s));
  out.historyRows=rows.slice(-3).map(s=>({
    text:s.replace(/<[^>]+>/g,'|').replace(/\|+/g,'|').replace(/\s+/g,' ').trim(),
    links:[...s.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
  }));
  // 2) result page dims after wait
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  await wait(15000);
  const rv=await fetch('/index.php?c=v2&a=view&eid=900000001&rid=1000001&_='+Date.now(),{credentials:'include'});
  const hv=await rv.text();
  const re=/class="tbL"[^>]*>\s*([^<]{1,10}?)\s*:\s*<\/div>[\s\S]{0,800}?title="(0?\.\d+)"/g;
  const dims={};let m;
  while((m=re.exec(hv))!==null){dims[m[1]]=m[2];}
  out.score=(hv.match(/id="rescoreTxt"[^>]*>([\d.]+)</)||[])[1];
  out.dims=dims;
  out.len=hv.length;
  return JSON.stringify(out);
})()
