const WORDS=["I love you","Te amo","Je t’aime","Ich liebe dich","Ti amo","Eu te amo","Я тебя люблю","愛してる","我爱你","사랑해","أحبك","मैं तुमसे प्यार करता हूँ","Seni seviyorum","Ik hou van jou","Jag älskar dig","Anh yêu em","Σ’ αγαπώ","ฉันรักคุณ","دوستت دارم","Kocham cię"];
const W=640,H=600,cv=document.querySelector("canvas"),g=cv.getContext("2d");
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

const font=s=>`700 ${s}px Arial,"Noto Sans",sans-serif`;
let items=[];
const D=[[131,136,102,14,7.1],[436,137,79,12,2.1],[383,136,38,9,1.8],[96,153,60,12,6.9],[166,153,48,10,7.8],[224,155,45,14,7.4],[487,155,55,12,2.2],[359,154,43,9,1.4],[414,155,62,11,7.9],[81,171,105,18,6.8],[538,173,22,14,2.3],[427,173,95,12,7.7],[198,172,59,9,8.2],[269,173,16,8,7.5],[343,174,69,10,1.5],[333,190,127,13,1.9],[205,191,93,13,7.3],[69,190,57,9,6.8],[508,192,64,13,2.4],[146,191,37,9,8.0],[73,209,99,15,7.0],[176,210,114,16,7.0],[374,210,55,11,8.9],[441,211,75,13,8.1],[529,211,51,12,2.5],[328,210,33,9,1.4],[233,227,47,11,9.7],[56,228,84,11,6.4],[534,228,52,11,2.7],[152,229,67,10,8.6],[293,228,17,8,7.6],[320,229,81,9,1.7],[409,230,59,10,8.7],[474,230,54,10,8.4],[141,246,91,13,6.5],[490,247,97,15,2.8],[56,246,81,11,6.5],[286,247,59,13,10.6],[354,248,60,12,9.9],[422,247,11,11,9.0],[241,247,36,8,9.8],[437,249,45,12,9.0],[60,265,59,12,6.3],[126,265,99,10,9.1],[234,266,73,10,11.4],[314,265,37,9,11.7],[359,265,47,9,10.0],[414,266,63,11,9.2],[485,267,34,10,3.0],[522,268,61,10,3.0],[66,283,111,12,6.2],[328,283,26,13,11.8],[395,284,76,15,9.4],[187,284,130,12,11.2],[357,283,10,11,11.8],[370,283,11,11,11.8],[482,285,94,12,3.1],[374,302,95,15,10.7],[71,302,63,13,6.0],[143,302,82,12,9.5],[236,301,40,10,11.9],[314,301,21,11,12.2],[287,302,19,11,12.5],[477,303,31,11,8.5],[518,303,50,9,3.2],[82,319,76,10,5.9],[164,319,65,11,10.3],[517,322,40,17,3.3],[237,320,50,10,12.5],[293,320,95,9,13.2],[396,322,60,12,10.1],[461,321,48,9,8.8],[100,338,51,12,5.8],[168,338,84,12,10.5],[376,340,110,14,10.9],[269,339,90,11,13.3],[502,340,39,9,3.5],[239,356,36,13,12.8],[112,356,29,8,5.7],[153,357,73,11,10.4],[469,357,10,11,3.6],[288,358,54,10,13.5],[355,357,41,9,12.4],[483,359,43,12,3.6],[408,358,49,9,10.9],[129,374,106,12,5.5],[250,375,69,14,13.1],[391,375,115,11,3.7],[335,375,41,9,13.0],[150,393,128,11,5.4],[292,393,52,10,12.9],[360,394,32,9,11.7],[397,396,42,10,11.7],[470,394,16,7,3.9],[168,411,76,13,5.3],[254,411,74,10,12.1],[337,412,88,12,11.3],[433,413,32,8,4.0],[191,429,65,11,5.2],[266,429,50,10,12.0],[387,430,55,11,4.1],[326,431,50,10,11.5],[275,447,65,11,11.1],[360,448,60,12,4.1],[211,447,42,9,5.1],[234,465,86,10,4.8],[347,466,52,12,4.3],[292,484,37,15,9.3],[251,483,30,11,4.9],[338,484,42,10,4.4],[289,502,48,8,4.6],[284,520,58,11,4.7]];
function layout(){
 seed=7;items=[];
 for(const [l,y,w,h,at] of D){
  const s=Math.max(9,Math.min(15,h*.95));g.font=font(s);
  const near=items.filter(o=>Math.abs(o.y-y)<28&&Math.abs(o.x-l-w/2)<(o.m+w)/2+40).map(o=>o.w);
  const c=WORDS.filter(v=>!near.includes(v)).map(v=>[Math.abs(Math.log(g.measureText(v).width/w)),v]).sort((a,b)=>a[0]-b[0]);
  const v=c[rnd()*Math.min(4,c.filter(e=>e[0]<c[0][0]+.3).length)|0][1];
  items.push({w:v,s:Math.max(8,Math.min(s*1.1,s*w/g.measureText(v).width)),m:w,x:l+w/2,y,at:at-.3});
 }
}

// Pre-render each phrase once so frames stay light
let S=1,ox=0,oy=0;
let Q=1;
function sprite(o,color,glow){const S=Q;const c=document.createElement("canvas"),pad=9;
 c.width=Math.ceil((o.m+pad*2)*S);c.height=Math.ceil((o.s*1.8+pad*2)*S);
 const x=c.getContext("2d");x.scale(S,S);x.font=font(o.s);x.textAlign="center";x.textBaseline="middle";
 x.fillStyle=color;x.shadowColor=glow;x.shadowBlur=4*S;
 x.translate(c.width/S/2,c.height/S/2);x.scale(o.m/x.measureText(o.w).width,1);x.fillText(o.w,0,0);return c;}

function resize(){
 const d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;
 cv.width=w*d;cv.height=h*d;
 S=Math.min(cv.width/W,cv.height/H);
 ox=(cv.width-W*S)/2;oy=(cv.height-H*S)/2;
 Q=Math.min(4,S*2);
 const reds=["#ff3526","#ff3526","#ff4a24","#f02c22","#ff5a2e"];
 items.forEach((o,i)=>{o.red=sprite(o,reds[i*7%5],"rgba(255,40,20,.7)");o.hot=sprite(o,"#ffe3e6","#ff6a7a");});
}

layout();
const CX=320,CY=327,F=900,MAXZ=4.2,calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let start=null,last=0,zoom=1,tz=1,yaw=0,pitch=0,ty=0,tp=0,lx=W/2,ly=H/2,focus=null,shown=null,f=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Depth only shows while turned: at rest every phrase sits exactly where it did
items.forEach((o,i)=>{o.z=75*Math.max(0,1-((o.x-CX)/270)**2-((o.y-CY)/200)**2)+(i*37%17-8);o.ph=i*2.4;});

function project(o,t,live){
 const b=live*Math.sin(t*1.3),k=1+.009*b,a=yaw+live*.035*Math.sin(t*.55);
 const x=(o.x-CX)*k,y=(o.y-CY)*k+live*1.3*Math.sin(t*1.1+o.ph);
 const X=x*Math.cos(a)+o.z*Math.sin(a),Z=o.z*Math.cos(a)-x*Math.sin(a);
 const Y=y*Math.cos(pitch)-(Z-o.z)*Math.sin(pitch),Z2=y*Math.sin(pitch)+Z*Math.cos(pitch);
 const q=F/(F-(Z2-o.z));
 return {x:CX+X*q,y:CY+Y*q,sx:q*Math.cos(a),sy:q*Math.cos(pitch)};
}

function frame(now){
 start??=now;const t=window.fixedTime??(now-start)/1000;
 const dt=Math.min(.05,(now-last)/1000||.016);last=now;
 const ease=r=>1-Math.exp(-r*dt),live=calm?0:clamp((t-14.8)/2.5,0,1);
 yaw+=(ty-yaw)*ease(9);pitch+=(tp-pitch)*ease(9);zoom+=(tz-zoom)*ease(8);
 if(focus)shown=focus;
 f+=((focus?clamp((tz-1.2)/.8,0,1):0)-f)*ease(6);
 const fp=focus&&project(focus,t,live),m=clamp((tz-1)/1.2,0,1);
 lx+=((fp?W/2+(fp.x-W/2)*m:W/2)-lx)*ease(7);ly+=((fp?H/2+(fp.y-H/2)*m:H/2)-ly)*ease(7);
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,cv.width,cv.height);
 const K=S*zoom;
 const place=o=>{const p=project(o,t,live);o.px=cv.width/2+(p.x-lx)*K;o.py=cv.height/2+(p.y-ly)*K;
  g.setTransform(K*p.sx,0,0,K*p.sy,o.px,o.py);};
 for(const o of items){
  const age=t-o.at;place(o);if(age<=0)continue;
  const a=Math.min(1,age/.45),hot=Math.max(0,1-Math.max(0,age-.3)/.6);
  const w=o.red.width/Q,h=o.red.height/Q,me=o===shown?f:0;
  g.globalAlpha=a*(1-.68*f)*(1-me);g.drawImage(o.red,-w/2,-h/2,w,h);
  if(hot){g.globalAlpha=a*hot*(1-me);g.drawImage(o.hot,-w/2,-h/2,w,h);}
 }
 if(shown&&f>.01&&t>shown.at){ // drawn as live text so it stays sharp when zoomed
  const o=shown;place(o);g.globalAlpha=f;g.font=font(o.s);g.textAlign="center";g.textBaseline="middle";
  g.scale(o.m/g.measureText(o.w).width,1);const half=g.measureText(o.w).width/2;
  g.shadowColor="#ff4f7d";g.shadowBlur=18*S;g.fillStyle="#ff6b7c";g.fillText(o.w,0,0);
  const s=(t*.55%1)*1.8-.4,gr=g.createLinearGradient(-half,-o.s/2,half,o.s/2);
  [[s-.18,0],[s,.95],[s+.18,0]].forEach(([q,al])=>gr.addColorStop(clamp(q,0,1),`rgba(255,245,248,${al})`));
  g.shadowBlur=0;g.fillStyle=gr;g.fillText(o.w,0,0);
 }
 requestAnimationFrame(frame);
}

function nearest(x,y){const d=devicePixelRatio>2?2:devicePixelRatio||1;let best=null,v=1e9;
 for(const o of items){const q=Math.hypot((o.px-x*d)*.6,o.py-y*d);if(q<v){v=q;best=o;}}return best;}
function select(o){if(o!==focus){focus=o;ty=tp=0;}}
function zoomBy(k,x,y){
 const before=tz;tz=clamp(tz*k,1,MAXZ);
 if(tz<1.25)focus=null;else if(k>1&&(!focus||before<1.8))select(nearest(x,y));
}
const pts=new Map();let moved=0,multi=false,gap=0;
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pts.size===1){moved=0;multi=false;}else{multi=true;gap=0;}});
cv.addEventListener("pointermove",e=>{const p=pts.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
 if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);
  if(gap)zoomBy(d/gap,(a[0]+b[0])/2,(a[1]+b[1])/2);gap=d;}
 else if(!multi){moved+=Math.abs(dx)+Math.abs(dy);ty=clamp(ty+dx*.006,-.7,.7);tp=clamp(tp-dy*.005,-.45,.45);}});
function lift(e){if(!pts.delete(e.pointerId))return;gap=0;
 if(e.type!=="pointerup"||pts.size||multi||moved>8)return;
 if(tz<1.25){start=null;ty=tp=0;tz=1;focus=null;shown=null;f=0;}   // tap replays, as before
 else select(nearest(e.clientX,e.clientY));                        // tap another phrase while zoomed
}
cv.addEventListener("pointerup",lift);cv.addEventListener("pointercancel",lift);
cv.addEventListener("wheel",e=>{e.preventDefault();zoomBy(Math.exp(-clamp(e.deltaY,-100,100)*.0025),e.clientX,e.clientY);},{passive:false});
resize();window.beginHeart=()=>requestAnimationFrame(frame);
addEventListener("resize",resize);
