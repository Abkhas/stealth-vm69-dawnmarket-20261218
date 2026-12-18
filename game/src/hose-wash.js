// The market hose sweeps a blue wash band across the lanes on a cycle.
// Prints inside wash pale; crossing inside the band masks footsteps.
// OPEN HOSE (-$10) forces an early sweep and floods one lane shut.
export class HoseWash{
 constructor(period=5.2){this.period=period;this.forcedAt=-99;this.floodLane=-1;}
 bandAt(now){const ph=((now-this.forcedAt)%this.period)/this.period;
  const cx=-120+ph*1264;return{cx,contains:(x,y)=>Math.abs(x-cx)<130};}
 force(now,lane){this.forcedAt=now;this.floodLane=lane;}
 nextIn(now){return this.period-((now-this.forcedAt)%this.period);}
}
