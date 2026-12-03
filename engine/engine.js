window.__PG={
  enc:encodeURIComponent,
  jq(id){const e=window.jQuery('#'+id);return e.length?e.val():''},
  post(u,d){return new Promise(r=>window.jQuery.post(u,d,x=>r(x)))},
  body(){
    const a=document.getElementById('contents')||document.getElementById('contents2');
    return a?a.value:'';
  },
  payload(text,title){
    const enc=encodeURIComponent;
    const d={
      utContent:enc(text),utTitle:enc(title),
      bzold:enc(typeof bzold!=='undefined'?String(bzold):''),
      bz:enc(this.jq('beizhu')),
      fileName:enc(window.jQuery('#ufile_txt').text()),
      filePath:enc(window.jQuery('#ufile_txt').attr('filepath')),
      rid:window._rid,eid:window._eid,type:0,utype:'',gao:1,uncheck:'',
      tiku_id:window.jQuery('#tikuu').length>0?window.jQuery('#tikuu').val():0,
      engine:window._engine,fromCode:window._fromCode,autoDel:'',
      stu_class:enc(this.jq('stu_class'))
    };
    document.querySelectorAll('.mail_header').forEach(el=>{
      if(el.name) d[el.name]=el.value;
    });
    return d;
  },
  async save(text,title){
    const r=String(await this.post('/index.php?c=ajax&a=postSave',this.payload(text,title)));
    if(r.indexOf('eid=')!==0) return {ok:false,stage:'save',resp:r};
    return {ok:true,eid:r.slice(4).trim()};
  },
  async start(eid){
    const ch='pg_'+eid+'_'+parseInt(Math.random()*100000);
    const r=await this.post('/index.php?c=ajax&a=processStartIcomet',{eid:eid,icomet:ch});
    return {channel:ch,resp:r};
  },
  async end(key){
    const r=await this.post('/index.php?c=ajax&a=processEndByIcomet',{key:key});
    return r;
  },
  async readScore(){
    const url='/index.php?c=v2&a=view&eid='+window._eid+'&rid='+window._rid+'&_='+Date.now();
    const r=await fetch(url,{credentials:'include'});
    const h=await r.text();
    const re=/class="tbL"[^>]*>\s*([^<]{1,10}?)\s*:\s*<\/div>[\s\S]{0,800}?title="(0?\.\d+)"/g;
    const dims={};let m;
    while((m=re.exec(h))!==null){dims[m[1]]=parseFloat(m[2]);}
    const sc=(h.match(/id="rescoreTxt"[^>]*>([\d.]+)</)||[])[1];
    return {score:sc===undefined?null:parseFloat(sc),dims:dims,len:h.length};
  },
  async submit(text,title){
    const s=await this.save(text,title);
    if(!s.ok) return {ok:false,stage:'save',resp:s.resp};
    const st=await this.start(s.eid);
    return {ok:true,eid:s.eid,channel:st.channel,startResp:st.resp};
  }
};
'injected:'+(typeof window._rid!=='undefined'?window._rid:'no-rid')
