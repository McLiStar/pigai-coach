(async()=>{
  const readOne=async(n)=>{
    const r=await fetch('/index.php?c=v2&a=view&eid='+window._eid+'&rid='+window._rid+'&order_eid='+n+'&_='+Date.now(),{credentials:'include'});
    const h=await r.text();
    const re=/class="tbL"[^>]*>\s*([^<]{1,10}?)\s*:\s*<\/div>[\s\S]{0,800}?title="(0?\.\d+)"/g;
    const dims={};let m;
    while((m=re.exec(h))!==null){dims[m[1]]=parseFloat(m[2]);}
    const sc=(h.match(/id="rescoreTxt"[^>]*>([\d.]+)</)||[])[1];
    return {n:n,score:parseFloat(sc),dims:dims,len:h.length};
  };
  const out=[];
  for(const n of [24,25,26]) out.push(await readOne(n));
  return JSON.stringify(out);
})()
