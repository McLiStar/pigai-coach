(async()=>{
  const enc=encodeURIComponent;
  const jq=id=>{const e=window.jQuery('#'+id);return e.length?e.val():''};
  const post=(u,d)=>new Promise(r=>window.jQuery.post(u,d,x=>r(x)));
  const cur=document.getElementById('contents').value;
  const A="Stereotypes persist because they are comfortable; it is considerably easier to measure others by our own standards than to genuinely understand them. What students need most, therefore, is adaptability: listening before replying, asking before concluding.";
  const B="What students need most, therefore, is adaptability: listening before replying, asking before concluding. Stereotypes persist because they are comfortable; it is considerably easier to measure others by our own standards than to genuinely understand them.";
  if(cur.indexOf(A)<0) return JSON.stringify({err:'anchor not found'});
  const text=cur.replace(A,B);
  const title=document.getElementById('title').value;
  const data={utContent:enc(text),utTitle:enc(title),bzold:enc(typeof bzold!=='undefined'?String(bzold):''),bz:enc(jq('beizhu')),fileName:enc(window.jQuery('#ufile_txt').text()),filePath:enc(window.jQuery('#ufile_txt').attr('filepath')),rid:window._rid,eid:window._eid,type:0,utype:'',gao:1,uncheck:'',tiku_id:window.jQuery('#tikuu').length>0?window.jQuery('#tikuu').val():0,engine:window._engine,fromCode:window._fromCode,autoDel:'',stu_class:enc(jq('stu_class'))};
  const r1=String(await post('/index.php?c=ajax&a=postSave',data));
  if(r1.indexOf('eid=')!==0) return JSON.stringify({stage:'save',resp:r1});
  const eid=r1.slice(4).trim();
  const ch='pg_'+eid+'_'+parseInt(Math.random()*100000);
  const r2=String(await post('/index.php?c=ajax&a=processStartIcomet',{eid:eid,icomet:ch}));
  return JSON.stringify({stage:'start',eid:eid,resp:r2.slice(0,2000)});
})()
