(async()=>{
  const u='/index.php?c=v2&a=view&eid=900000001&rid=1000001&_='+Date.now();
  const parse=h=>{
    const re=/class="tbL"[^>]*>\s*([^<]{1,10}?)\s*:\s*<\/div>[\s\S]{0,800}?title="(0?\.\d+)"/g;
    const dims={};let m;
    while((m=re.exec(h))!==null){dims[m[1]]=parseFloat(m[2]);}
    const sc=(h.match(/id="rescoreTxt"[^>]*>([\d.]+)</)||[])[1];
    return {score:parseFloat(sc),dims:dims,len:h.length};
  };
  const out={};
  const r1=await fetch(u,{credentials:'include',cache:'no-store'});
  out.noStore=parse(await r1.text());
  const r2=await fetch(u,{credentials:'include',cache:'reload'});
  out.reload=parse(await r2.text());
  const r3=await fetch(u,{credentials:'include',cache:'no-store',headers:{'Cache-Control':'no-cache','Pragma':'no-cache'}});
  out.headers=parse(await r3.text());
  out.dom={score:(document.getElementById('rescoreTxt')||{}).textContent};
  return JSON.stringify(out);
})()
