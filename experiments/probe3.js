(async()=>{
  const url='/index.php?c=v2&a=view&eid=900000001&rid=1000001&_='+Date.now();
  const r=await fetch(url,{credentials:'include'});
  const h=await r.text();
  const re=/class="tbL"[^>]*>\s*([^<]{1,10}?)\s*:\s*<\/div>[\s\S]{0,800}?title="(0?\.\d+)"/g;
  const dims={};
  let m;
  while((m=re.exec(h))!==null){ dims[m[1]]=m[2]; }
  const sc=(h.match(/id="rescoreTxt"[^>]*>([\d.]+)</)||[])[1];
  const circ=(h.match(/circles-integer">(\d+)<\/span>\.<span class="circles-decimals">(\d)</)||[]);
  return JSON.stringify({
    len:h.length,
    score:sc,
    circle: circ.length? circ[1]+'.'+circ[2] : null,
    dims:dims,
    hasWarn:/请勿重复|相似度|AI生成/.test(h)?'has_flag':'clean'
  });
})()
