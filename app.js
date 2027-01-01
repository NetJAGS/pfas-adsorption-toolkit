const $ = id => document.getElementById(id);
let current = [];
function draw() {
  const canvas = $("chart"), w = canvas.clientWidth, h = canvas.clientHeight, dpr = window.devicePixelRatio || 1;
  if (!w || !h) return;
  canvas.width = w*dpr; canvas.height = h*dpr;
  const ctx = canvas.getContext("2d"); ctx.scale(dpr,dpr);
  const left=55,right=17,top=15,bottom=38, pw=w-left-right,ph=h-top-bottom;
  if (!current.length) return;
  const xmax=current[current.length-1].time || 1;
  const ymin=Math.min(0,...current.map(p=>p.qt)), ymax=Math.max(0,...current.map(p=>p.qt)) || (ymin === 0 ? 1 : 0);
  const x=t=>left+t/xmax*pw, y=q=>top+(ymax-q)/(ymax-ymin)*ph;
  ctx.font="11px system-ui";ctx.fillStyle="#4d6660";ctx.strokeStyle="#d9e5df";ctx.lineWidth=1;
  for(let i=0;i<=4;i++){const v=ymin+(ymax-ymin)*i/4, py=y(v);ctx.beginPath();ctx.moveTo(left,py);ctx.lineTo(w-right,py);ctx.stroke();ctx.textAlign="right";ctx.fillText(Number(v.toPrecision(3)),left-7,py+4)}
  for(let i=0;i<=4;i++){const v=xmax*i/4;ctx.textAlign="center";ctx.fillText(Number(v.toPrecision(3)),x(v),h-bottom+16)}
  ctx.fillText("Time (h)",left+pw/2,h-5);
  ctx.strokeStyle="#11664e";ctx.lineWidth=2;ctx.beginPath();
  current.forEach((p,i)=>i?ctx.lineTo(x(p.time),y(p.qt)):ctx.moveTo(x(p.time),y(p.qt)));ctx.stroke();
  ctx.fillStyle="#11664e";current.forEach(p=>{ctx.beginPath();ctx.arc(x(p.time),y(p.qt),4,0,2*Math.PI);ctx.fill();ctx.strokeStyle="white";ctx.lineWidth=1.3;ctx.stroke()});
}
function run(){
  try{
    current=Adsorption.calculate(Number($("c0").value), Number($("volume").value), Number($("mass").value), Adsorption.parseRows($("rows").value));
    const final=current[current.length-1];
    const format = Adsorption.formatValue;
    const first = current[0];
    const point = p => format(p.qt) + ' mg/g at ' + format(p.time) + ' h';
    $('chartSummary').textContent = current.length === 1
      ? 'One observation: ' + point(first) + '.'
      : current.length + ' observations. First: ' + point(first) + '. Last: ' + point(final) + '.';
    $("qt").textContent=format(final.qt);$("removal").textContent=format(final.removal);
    $("results").replaceChildren(...current.map(p=>{
      const tr=document.createElement("tr");
      [p.time,p.ct,p.qt,p.removal].forEach(n=>{const td=document.createElement("td");td.textContent=format(n);tr.appendChild(td)});return tr
    }));
    $("status").textContent=current.some(p=>p.ct>Number($("c0").value))?"Some residual concentrations exceed C₀. Check analytical uncertainty or experimental conditions.":"";
    $("export").disabled=false;draw();
  } catch (err) {
    clearResults(err.message);
  }
}
function clearResults(message) {
  $('chartSummary').textContent = '';
  current=[];
  $("results").replaceChildren();
  $("qt").textContent=$("removal").textContent="N/A";
  $("export").disabled=true;
  $("status").textContent = message;
  draw();
}
$("form").addEventListener("input", () => clearResults("Inputs changed. Calculate again to refresh results."));
$("form").addEventListener("submit",e=>{e.preventDefault();run()});
$("example").addEventListener("click",()=>{$("c0").value=100;$("volume").value=60;$("mass").value=30;$("rows").value="0,100\n0.5,82\n1,75\n6,60\n24,52\n48,50";run()});
$("export").addEventListener("click",()=>{
  const csv=["time_h,Ct_mg_L,qt_mg_g,removal_pct",...current.map(p=>[p.time,p.ct,p.qt,p.removal].join(","))].join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const a=document.createElement("a");a.href=url;a.download="adsorption_results.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
window.addEventListener("resize",draw);run();
