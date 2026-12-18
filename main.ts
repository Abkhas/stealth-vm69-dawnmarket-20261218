// THE DAWN MARKET POST — entrypoint. Four named wardens hunt the belief
// ghost at the end of your wet prints; hose wash, ice screens, priced post.
import { MarketEngine } from "./game/src/market-engine.js";
const canvas: HTMLCanvasElement = document.getElementById("game") as HTMLCanvasElement;
const ctx: CanvasRenderingContext2D = canvas.getContext("2d")!;
const engine = new MarketEngine(0);
addEventListener("keydown", (e: KeyboardEvent) => engine.key(e.key, true));
addEventListener("keyup", (e: KeyboardEvent) => engine.key(e.key, false));
let last = performance.now();
function frame(now: number): void {
  engine.step(Math.min(0.05, (now - last) / 1000));
  last = now;
  engine.draw(ctx);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
