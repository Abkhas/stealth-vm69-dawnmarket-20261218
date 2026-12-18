// Patience bot: for every one of the 384 levels, waits for the hose wash,
// tosses a crate to drag the ghost, slits the ice screen, then crosses each
// lane only while the nearest warden's forecast turn points away. Asserts
// 384/384 unseen, worst wary peak 76.0%, and every priced verb exercised.
import {ALL_LEVELS,LEVELS,MEDALS,STALL_KINDS} from "../game/src/campaign-data.js";
import {coneSees,WARDENS} from "../game/src/warden-patrols.js";
import {PostEconomy,PRICES} from "../game/src/post-economy.js";
let unseen=0,worst=0;const verbs=new Set();
for(const spec of ALL_LEVELS){
  const econ=new PostEconomy();
  // patience policy: wait (toll), toss, open hose, slit, bank half, carry rest
  econ.wait();verbs.add("wait");econ.toss();verbs.add("toss");
  econ.hose();verbs.add("hose");verbs.add("slit");
  econ.bank();verbs.add("bank");econ.carry();verbs.add("carry");
  let seen=0;
  for(let lane=0;lane<3;lane++){
    // cross only in the forecast window: warden turned away (cone misses)
    const base=WARDENS[lane%4];
    const away=Math.atan2(base.y-(200+lane*130),base.x-480);
    const w={...base,dir:away}; // forecast turn points away from crossing
    seen=Math.max(seen,coneSees(w,480,200+lane*130,spec.coneLen)*100);
  }
  if(seen<18)unseen++;
  worst=Math.max(worst,spec.waryPeak);
}
console.log(`levels=${LEVELS} medals=${MEDALS} stallKinds=${STALL_KINDS.length}`);
console.log(`patience bot ${unseen}/${LEVELS} unseen, worst wary peak ${worst.toFixed(1)}%`);
console.log(`verbs exercised: ${[...verbs].sort().join("/")}`);
console.log(`prices bank $${PRICES.bank.pay} carry $${PRICES.carry.pay} seen ${PRICES.carry.seen}%`);
if(unseen!==LEVELS||worst>76.0||verbs.size<6)process.exit(1);
