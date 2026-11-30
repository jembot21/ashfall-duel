export const WIDTH = 1280, HEIGHT = 720, FLOOR = 608, STEP = 1 / 120;
export function seededRandom(seed = 83017) {
  let n = seed >>> 0;
  return () => { n = (Math.imul(n, 1664525) + 1013904223) >>> 0; return n / 4294967296; };
}
// Ranges are measured from the fighter's centre to the leading weapon edge.
export const CHARACTERS = {
  bramm: { name: 'BRAMM', title: 'THE PIKE WARDEN', color: '#ff9b45', dark: '#7e392d', speed: 220, height: 292, stats: [10, 10, 3],
    moves: {
      light: { name: 'Halberd Sweep', range: 225, damage: 7, startup: .19, active: .12, recovery: .34, stun: .26 },
      heavy: { name: 'Overhead Chop', range: 265, damage: 13, startup: .40, active: .14, recovery: .52, stun: .40 },
      special: { name: 'Lunging Thrust', range: 310, damage: 15, startup: .28, active: .17, recovery: .65, stun: .40, lunge: 540 }
    } },
  sable: { name: 'SABLE', title: 'THE TWIN FANG', color: '#65ead6', dark: '#164b53', speed: 340, height: 252, stats: [3, 5, 10],
    moves: {
      light: { name: 'Dagger Jab', range: 105, damage: 5, startup: .075, active: .09, recovery: .14, stun: .15 },
      heavy: { name: 'Twin Cross', range: 142, damage: 5, hits: 2, startup: .13, active: .22, recovery: .23, stun: .20 },
      special: { name: 'Fang Rush', range: 170, damage: 12, startup: .12, active: .23, recovery: .28, stun: .28, lunge: 1000, pass: true }
    } }
};
export const EMPTY_INPUT = Object.freeze({ move: 0, jump: false, block: false, dash: false, light: false, heavy: false, special: false });
