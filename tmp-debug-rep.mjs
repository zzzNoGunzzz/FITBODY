import { createAdaptiveRepMachine, advanceAdaptiveRep, createRepMachine, advanceRep } from './src/exerciseAnalyzers.js';

const m1 = createAdaptiveRepMachine({ upThreshold: 0.72, downThreshold: 0.28, minCycleMs: 500, edgeHoldMs: 90 });
const m2 = createRepMachine({ upThreshold: 0.72, downThreshold: 0.28, minCycleMs: 500 });
const seq = [];
for (let i = 0; i < 10; i++) seq.push([0.0, i * 33]);
for (let t = 330; t < 830; t += 33) seq.push([1.0, t]);
for (let t = 830; t < 1500; t += 33) seq.push([0.0, t]);

let mm = m1, lm = m2, t = 0;
for (let i = 0; i < 10; i++) { const [v] = seq[i]; t = i * 33; }
// rerun cleanly
mm = m1; lm = m2;
for (const [v, ts] of seq) {
  const r1 = advanceAdaptiveRep(mm, v, ts); mm = r1.machine;
  const r2 = advanceRep(lm, v, ts); lm = r2.machine;
  console.log(ts, v.toFixed(2), 'adaptive:', r1.stage, r1.rep, '| legacy:', r2.stage, r2.rep);
}
