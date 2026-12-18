// The priced decision, written on wooden signs in the scene:
// 1 BANK 6 seen 0% keep $180 · 2 CARRY 12 seen 18% $360 caught=lose all
// 3 WAIT hose toll -$20 · TOSS crate -$15 · OPEN HOSE -$10
export const PRICES={bank:{letters:6,seen:0,pay:180},carry:{letters:12,seen:18,pay:360},
 wait:{toll:-20},toss:{cost:-15},hose:{cost:-10}};
export class PostEconomy{
 constructor(){this.letters=12;this.cash=0;this.state="carrying";}
 bank(){this.cash+=PRICES.bank.pay;this.letters-=6;this.state="banked";return this.cash;}
 carry(){this.state="carrying-all";return PRICES.carry;}
 wait(){this.cash+=PRICES.wait.toll;return this.cash;}
 toss(){this.cash+=PRICES.toss.cost;return this.cash;}
 hose(){this.cash+=PRICES.hose.cost;return this.cash;}
 caught(){this.cash=0;this.state="caught-lose-all";return 0;}
 grade(unseen){return unseen?"GOLD · unseen":this.state==="banked"?"SILVER · banked":"BRONZE · seen";}
}
