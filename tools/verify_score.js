(async()=>{
  const targets=[[900000001,1000001],[900000002,1000002],[900000003,1000003],[900000004,1000004]];
  const out=[];
  for(const t of targets){
    const eid=t[0], rid=t[1];
    const r=await fetch('/index.php?c=v2&a=view&eid='+eid+'&rid='+rid+'&_='+Date.now(),{credentials:'include'});
    const h=await r.text();
    const re=/class="tbL"[^>]*>\s*([^<]{1,10}?)\s*:\s*<\/div>[\s\S]{0,900}?title="(0?\.\d+)"/g;
    const dims={};let m;
    while((m=re.exec(h))!==null){dims[m[1]]=parseFloat(m[2]);}
    const sc=(h.match(/id="rescoreTxt"[^>]*>([\d.]+)</)||[])[1];
    out.push({rid:rid,score:sc===undefined?null:parseFloat(sc),dims:dims,len:h.length});
  }
  return JSON.stringify(out);
})()
