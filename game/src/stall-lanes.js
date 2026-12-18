// Stall rows are readable cover lanes across the middle of the board.
// Hide behind an ice screen; slit it (E) to watch: seen 18% through the
// slit, 0% behind a closed screen. The slit re-freezes in 3.4s.
export const LANES=[{y:185,kind:"cod"},{y:320,kind:"oyster"},{y:455,kind:"crab"}];
export class IceScreen{
 constructor(x,y){this.x=x;this.y=y;this.w=170;this.h=96;this.slitUntil=0;}
 slit(now){this.slitUntil=now+3.4;}
 seenChance(now,behind){if(!behind)return 100;return now<this.slitUntil?18:0;}
 blocks(x,y){return x>this.x&&x<this.x+this.w&&y>this.y&&y<this.y+this.h;}
}
export const SCREENS=[new IceScreen(250,345),new IceScreen(610,120),new IceScreen(760,390)];
