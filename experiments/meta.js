(async()=>{
  const url='/index.php?c=v2&a=view&eid='+window._eid+'&rid='+window._rid+'&_='+Date.now();
  const r=await fetch(url,{credentials:'include'});
  const h=await r.text();
  const pick=(re)=>{const m=h.match(re);return m?m.slice(1).join('|'):null};
  return JSON.stringify({
    submitCount: pick(/提交次数[\s\S]{0,200}?>(\d+)</),
    wordCount: pick(/字数[^0-9]{0,40}?(\d+)/),
    score: pick(/id="rescoreTxt"[^>]*>([\d.]+)</),
    firstSent: (h.match(/snt="([^"]{20,120})/)||[])[1],
    hasEmDash: h.indexOf('\u2014')>=0,
    analyzedAt: pick(/(\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2})/)
  });
})()
