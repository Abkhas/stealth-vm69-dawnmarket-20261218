// Wardens hunt the belief ghost at the end of your wet print trail, not you.
// Tossing a fish crate lays a false trail and drags the ghost away for 6s.
export class BeliefGhost{
 constructor(){this.x=0;this.y=0;this.falseUntil=0;this.memory=[];}
 update(prints,now,toss){
  if(toss&&now<toss.until){this.x=toss.x;this.y=toss.y;this.false=true;return this;}
  this.false=false;
  const fresh=[...prints].reverse().find(p=>now-p.at<9);
  if(fresh){this.x=fresh.x+fresh.dx*26;this.y=fresh.y+fresh.dy*26;}
  return this;}
 remember(route){this.memory=route.slice(-8);} // dashed "route changed" memory
}
