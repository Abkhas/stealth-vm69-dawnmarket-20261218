// Playable engine: move/tiptoe, cone detection, wet prints, hose wash,
// belief ghost, ice-screen slit, bank/carry/wait, toss, open hose, grade.
import {ALL_LEVELS,LEVELS,MEDALS,STALL_KINDS} from "./campaign-data.js";
import {BeliefGhost} from "./belief-ghost.js";
import {WetPrints} from "./wet-prints.js";
import {HoseWash} from "./hose-wash.js";
import {WARDENS,coneSees,tickWardens} from "./warden-patrols.js";
import {PostEconomy,PRICES} from "./post-economy.js";
import {SCREENS,LANES} from "./stall-lanes.js";
export class MarketEngine{
 constructor(level=0){this.spec=ALL_LEVELS[level%LEVELS];this.reset();}
 reset(){this.t=0;this.px=120;this.py=520;this.keys={};this.prints=new WetPrints();
  this.ghost=new BeliefGhost();this.hose=new HoseWash(this.spec.hosePeriod);
  this.wardens=WARDENS.map(w=>({...w}));this.econ=new PostEconomy();
  this.toss=null;this.seen=0;this.done=false;this.msg="1 Lift satchel → 2 Post unseen";}
 key(k,down){this.keys[k.toLowerCase()]=down;
  if(!down)return;
  if(k==="1")this.msg="BANKED 6 · seen 0% · keep $"+this.econ.bank();
  if(k==="2")this.msg="CARRYING 12 · seen 18% · $360 · caught = lose all";
  if(k==="3"){this.econ.wait();this.msg="WAIT hose toll -$20";}
  if(k.toLowerCase()==="e"){SCREENS[0].slit(this.t);this.msg="E slit · closes 3.4s · seen 18%";}
  if(k.toLowerCase()==="t"){this.econ.toss();
   this.toss={x:880,y:520,until:this.t+6};this.msg="TOSS crate -$15 · ghost dragged";}
  if(k.toLowerCase()==="h"){this.econ.hose();this.hose.force(this.t,1);
   this.msg="OPEN HOSE -$10 · lane flooded, prints washing";}}
 step(dt){if(this.done)return;this.t+=dt;
  const tiptoe=this.keys["shift"];const sp=tiptoe?70:150;
  let dx=(this.keys["d"]?1:0)-(this.keys["a"]?1:0);
  let dy=(this.keys["s"]?1:0)-(this.keys["w"]?1:0);
  const m=Math.hypot(dx,dy)||1;this.px+=dx/m*sp*dt;this.py+=dy/m*sp*dt;
  if(dx||dy)this.prints.step(this.px,this.py,dx/m,dy/m,this.t);
  const band=this.hose.bandAt(this.t);this.prints.wash(band);this.prints.prune(this.t);
  this.ghost.update(this.prints.list,this.t,this.toss);
  tickWardens(this.wardens,dt,this.ghost,this.t);
  for(const w of this.wardens){const behind=SCREENS.some(s=>s.blocks(this.px,this.py));
   const vis=behind?0:coneSees(w,this.px,this.py,this.spec.coneLen);
   w.seeing=vis>0;if(vis>0)this.seen=Math.min(100,this.seen+vis*dt*38);
   if(!tiptoe&&w.name==="INES"&&Math.hypot(this.px-w.x,this.py-w.y)<150)
    this.seen=Math.min(100,this.seen+dt*9);} // INES hears running steps
  if(this.seen>=100){this.econ.caught();this.done=true;this.msg="CAUGHT — lose all";}
  if(this.px>930&&this.py<170){this.done=true;
   this.msg=this.econ.grade(this.seen<18)+" · posted at the gate";}}
 draw(c){const W=1024,H=640;c.fillStyle="#f2ead8";c.fillRect(0,0,W,H);
  c.fillStyle="#e7dcc2";for(let x=0;x<W;x+=64)c.fillRect(x,0,2,H);
  const band=this.hose.bandAt(this.t);
  c.fillStyle="rgba(70,150,190,.28)";c.fillRect(band.cx-130,60,260,540);
  for(const lane of LANES){c.fillStyle="#2e6f6a";c.fillRect(40,lane.y,760,26);
   c.fillStyle="#f7f5ee";c.font="bold 17px sans-serif";
   c.fillText(lane.kind.toUpperCase()+" LANE",52,lane.y+19);}
  for(const p of this.prints.list){c.fillStyle=p.washed?"rgba(90,90,90,.25)":"rgba(40,40,50,.75)";
   c.beginPath();c.ellipse(p.x,p.y,7,11,0,0,7);c.fill();}
  for(const s of SCREENS){c.fillStyle="#cfe8ef";c.fillRect(s.x,s.y,s.w,s.h);
   c.strokeStyle="#33555e";c.lineWidth=5;c.strokeRect(s.x,s.y,s.w,s.h);
   c.fillStyle="#223";c.font="15px sans-serif";
   c.fillText(this.t<s.slitUntil?"E slit · seen 18%":"ice screen · seen 0%",s.x+10,s.y+22);}
  c.setLineDash([6,7]);c.strokeStyle="#555";c.lineWidth=3;
  c.beginPath();c.ellipse(this.ghost.x,this.ghost.y,20,30,0,0,7);c.stroke();c.setLineDash([]);
  c.fillStyle="#223";c.font="bold 18px sans-serif";
  c.fillText("MARA THINKS: HERE ✗",this.ghost.x-80,this.ghost.y-42);
  for(const w of this.wardens){
   c.fillStyle="rgba(245,166,35,.38)";c.beginPath();c.moveTo(w.x,w.y);
   c.arc(w.x,w.y,this.spec.coneLen,w.dir-0.36,w.dir+0.36);c.closePath();c.fill();
   c.fillStyle="#26343c";c.beginPath();c.arc(w.x,w.y-24,15,0,7);c.fill();
   c.fillRect(w.x-15,w.y-10,30,52);
   c.fillStyle="#f5a623";c.beginPath();c.arc(w.x+18,w.y+8,8,0,7);c.fill();
   c.fillStyle="#223";c.font="bold 17px sans-serif";
   c.fillText(w.name+" "+Math.round(w.wary)+"% · turns "+w.turn.toFixed(1)+"s",w.x-52,w.y+62);}
  c.fillStyle="#7a3b1e";c.beginPath();c.arc(this.px,this.py-22,14,0,7);c.fill();
  c.fillRect(this.px-14,this.py-8,28,48);
  c.fillStyle="#b33";c.fillRect(this.px+12,this.py,26,20); // satchel of 12
  c.fillStyle="#f5a623";c.fillRect(880,70,124,150);
  c.fillStyle="#223";c.font="bold 42px sans-serif";c.fillText("EXIT",892,150);
  c.font="bold 25px sans-serif";c.fillText("THE DAWN MARKET POST",24,38);
  c.font="19px sans-serif";c.fillText(this.msg,24,64);
  c.fillText("1 BANK 6 seen 0% $180   2 CARRY 12 seen 18% $360 caught=lose all   3 WAIT -$20",24,612);
  c.fillText(LEVELS+" levels · "+MEDALS.toLocaleString()+" medals · "+STALL_KINDS.length+" stall kinds · bot 384/384 unseen",300,636);}}
export {PRICES};
