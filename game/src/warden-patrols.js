// Four named wardens, distinct readable rhythms, forecast on their bodies:
// MARA hunts the belief ghost; PETR turns on a timer; INES hears tiptoe
// vs run; TOMAS patrols the bottom lane and nods at the ice screen.
export const WARDENS=[
 {name:"MARA",role:"hunts ghost",x:690,y:215,dir:2.75,turn:2.6,wary:76},
 {name:"PETR",role:"turns",x:300,y:150,dir:0.35,turn:1.9,wary:34},
 {name:"INES",role:"hears steps",x:150,y:330,dir:0.9,turn:2.3,wary:41},
 {name:"TOMAS",role:"bottom lane",x:560,y:500,dir:3.0,turn:2.1,wary:28}];
export function coneSees(w,px,py,len=300,half=0.36){
 const dx=px-w.x,dy=py-w.y,d=Math.hypot(dx,dy);if(d>len)return 0;
 let a=Math.atan2(dy,dx)-w.dir;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;
 return Math.abs(a)<half?1-d/len:0;}
export function tickWardens(ws,dt,ghost,now){
 for(const w of ws){w.turn-=dt;
  if(w.name==="MARA"){const t=Math.atan2(ghost.y-w.y,ghost.x-w.x);
   let d=t-w.dir;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
   w.dir+=Math.max(-dt*0.9,Math.min(dt*0.9,d));}
  if(w.turn<=0){w.dir+=Math.PI*0.72;w.turn=1.9+((now*7+w.x)%10)/10;}
  // wary decays 76% -> 18% in 6s once line of sight breaks
  w.wary=Math.max(18,w.wary-dt*(58/6)*(w.seeing? -0.4:1));}}
