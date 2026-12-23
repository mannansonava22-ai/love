(()=>{
const atm=document.getElementById("atm"),city=document.getElementById("city"),glow=document.getElementById("glow"),song=document.getElementById("song");
let r=1;const R=()=>(r=(r*48271)%2147483647)/2147483647;
function build(){
 r=11;city.textContent="";
 const w=innerWidth,hh=innerHeight,d=Math.min(devicePixelRatio||1,2),s=Math.min(w/640,hh/600);
 const tip=(hh-600*s)/2+524*s,gap=hh-tip,tall=Math.min(hh*.3,gap+200*s),H=Math.max(tall,60);
 const layers=[0,1,2,3].map(n=>{const c=document.createElement("canvas");c.width=w*d;c.height=H*d;c.style.height=H+"px";
  if(n){c.className="tw";c.style.animationDuration=(1.7+n*.9)+"s";c.style.animationDelay=-n*1.3+"s";}
  city.appendChild(c);const x=c.getContext("2d");x.scale(d,d);return x;});
 const base=layers[0];
 for(const [color,scale,lit] of [["#0b0e1c",1,.16],["#05060d",.72,.24]])
  for(let x=-10;x<w;){
   const bw=22+R()*34,edge=Math.min(1,Math.abs(x+bw/2-w/2)/(270*s));
   const limit=Math.max(18,Math.min(H,gap*.85+edge**2*(tall-gap*.85))),bh=limit*scale*(.55+R()*.45);
   layers.forEach((c,n)=>{if(!n){c.fillStyle=color;c.fillRect(x,H-bh,bw,bh);if(R()<.3)c.fillRect(x+bw/2,H-bh-8,1.5,8);}});
   for(let wx=x+5;wx<x+bw-5;wx+=8)for(let wy=H-bh+6;wy<H-5;wy+=10){
    if(R()>lit)continue;const c=R()<.6?base:layers[1+(R()*3|0)];
    c.fillStyle=R()<.5?"#ffc45c":"#ff8f3a";c.globalAlpha=.5+R()*.45;c.fillRect(wx,wy,2.5,3.5);c.globalAlpha=1;
   }
   x+=bw+2;
  }
 const size=640*s;Object.assign(glow.style,{width:size+"px",height:size+"px",left:(w-size)/2+"px",top:(hh-600*s)/2+327*s-size/2+"px"});
}
for(let i=0;i<22;i++){const p=document.createElement("i");
 p.style.cssText=`left:${8+R()*84}%;top:${20+R()*65}%;animation-duration:${6+R()*7}s;animation-delay:${R()*8}s`;atm.appendChild(p);}
build();addEventListener("resize",build);

// One tap: start the song from the beginning, then the heart and city together
document.getElementById("open").addEventListener("click",()=>{
 song.currentTime=0;
 song.play().catch(()=>addEventListener("pointerup",()=>song.play(),{once:true}));
 document.body.classList.add("open");beginHeart();
},{once:true});
})();
