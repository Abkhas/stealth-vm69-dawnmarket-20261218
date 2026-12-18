// Every step on wet stone lays a dark print; prints fade in 9s and the
// hose band washes them pale. The trail itself is the detection readout.
export class WetPrints{
 constructor(){this.list=[];}
 step(x,y,dx,dy,now){const last=this.list[this.list.length-1];
  if(!last||Math.hypot(x-last.x,y-last.y)>22)this.list.push({x,y,dx,dy,at:now,washed:false});}
 wash(band){for(const p of this.list)if(band.contains(p.x,p.y))p.washed=true;}
 prune(now){this.list=this.list.filter(p=>now-p.at<9);}
 freshest(now){return[...this.list].reverse().find(p=>!p.washed&&now-p.at<9);}
}
