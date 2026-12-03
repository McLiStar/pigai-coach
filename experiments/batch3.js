(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=[
   "Faced with a globalized society, students' cross-cultural communication abilities increasingly determine how well they will thrive. In my view, the forum our university is organizing on this development comes at a critical juncture, because such competence must be cultivated deliberately rather than picked up by accident.",
   "Last term, when a group of exchange students joined our English corner, we stopped rehearsing grammar. Instead, we began asking why we greet elderly people the way we do - a question that averts more misunderstandings than any lecture. Such encounters immerse us in authentic cross-cultural scenarios, so the university should convene a monthly dialogue forum.",
   "Granted, prejudice is rarely dissolved by a single lecture. Stereotypes persist because they are comfortable; it is considerably easier to measure others by our own standards than to genuinely understand them. What students need most, therefore, is adaptability: listening before replying, asking before concluding.",
   "To sum up, cross-cultural ability is cultivated through empathy and practical engagement rather than vocabulary lists. Only when we dare to ask a foreign classmate an honest question does a forum turn into real understanding."
  ].join("\n\n");
  window.__BASE=BASE;
  const variants=[
    {n:'BASE-control', t:BASE},
    {n:'add-Moreover-stereo', t:BASE.replace('Stereotypes persist because','Moreover, stereotypes persist because')},
    {n:'add-Thus-suchenc', t:BASE.replace('Such encounters immerse','Thus, such encounters immerse')}
  ];
  const title='Building Cross-cultural Communication Abilities';
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:s.resp}); continue; }
    let sc=null,hit=false;
    for(let i=0;i<7;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(fp(sc)!==fp(before)){hit=true;break;}
    }
    out.push({n:v.n,hit:hit,words:(v.t.split(/\s+/).filter(Boolean)).length,score:sc.score,dims:sc.dims,len:sc.len});
  }
  return JSON.stringify(out);
})()
