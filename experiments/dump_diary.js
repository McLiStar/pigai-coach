(async()=>{
  const cur=window.__D0||document.getElementById('contents').value;
  const P=cur.split(/\n\s*\n/);
  const B=[P[0]+" "+P[1]+" "+P[2],P[3].replace('Admittedly,','Granted,')].join("\n\n");
  return JSON.stringify({best:B.replace('First, unlike','First and foremost, unlike')});
})()
