/** Seeded illustrative journey simulation. Not deployed model inference.
 * Inputs: a hypothetical per-leg significant-delay risk and exponential severity.
 * Carryover is an explicit sensitivity parameter, not a causal estimate.
 */
export type JourneyInputs={legs:number;trials:number;seed:number;delayRisk:number;severityMinutes:number;carryover:number;connectionBuffer:number;timeValue:number;rebookingCost:number;otherCosts:number};
export type JourneyResult={mean:number;median:number;p90:number;p95:number;late15:number;missed:number;costMean:number;costP90:number;histogram:{from:number;to:number;n:number}[];length:number;totals:number[]};
export function rng(seed:number){let s=(seed>>>0)||1;return()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
export function clampNumber(x:number,min:number,max:number){return Number.isFinite(x)?Math.max(min,Math.min(max,x)):min;}
export function quantile(sorted:number[],q:number){if(!sorted.length)return 0;const ix=clampNumber(q,0,1)*(sorted.length-1),lo=Math.floor(ix),w=ix-lo;return sorted[lo]*(1-w)+sorted[Math.min(lo+1,sorted.length-1)]*w;}
export function simulateJourney(raw:JourneyInputs):JourneyResult{
 const p=clampNumber(raw.delayRisk,0,0.95),sev=clampNumber(raw.severityMinutes,1,600),carry=clampNumber(raw.carryover,0,0.8);
 const legs=Math.round(clampNumber(raw.legs,1,4)),trials=Math.round(clampNumber(raw.trials,100,100000));
 const rand=rng(raw.seed),b=clampNumber(raw.connectionBuffer,0,360),tv=clampNumber(raw.timeValue,0,10000),rb=clampNumber(raw.rebookingCost,0,200000),extra=clampNumber(raw.otherCosts,0,200000);
 const totals:number[]=[],costs:number[]=[];let missedCount=0,lateCount=0,sum=0,costSum=0;
 for(let t=0;t<trials;t++){
  let total=0,previous=0,missed=false;
  for(let j=0;j<legs;j++){
   const risk=clampNumber(p+(previous>=15?carry:0),0,.98);
   const significant=rand()<risk;
   const delay=significant?15+(-Math.log(Math.max(1e-12,1-rand()))*sev):rand()*14.99;
   const remainder=j===0?delay:Math.max(0,previous-b)+delay;
   previous=remainder;total+=delay;
   if(j<legs-1&&remainder>b)missed=true;
  }
  if(previous>=15)lateCount++;
  if(missed)missedCount++;
  const cost=(total/60)*tv+(missed?rb:0)+extra;
  costs.push(cost);totals.push(total);sum+=total;costSum+=cost;
 }
 const sorted=[...totals].sort((a,b)=>a-b),costSorted=costs.sort((a,b)=>a-b);
 const upper=Math.max(40,quantile(sorted,.99)*1.01),binSize=upper/16;
 const histogram=Array.from({length:16},(_,i)=>({from:i*binSize,to:(i+1)*binSize,n:0}));
 for(const x of totals)histogram[Math.min(15,Math.floor(x/binSize))].n++;
 return {mean:sum/trials,median:quantile(sorted,.5),p90:quantile(sorted,.9),p95:quantile(sorted,.95),late15:lateCount/trials,missed:missedCount/trials,costMean:costSum/trials,costP90:quantile(costSorted,.9),histogram,length:trials,totals:sorted};
}
export function normalizedCdf(histogram:JourneyResult['histogram']){const max=Math.max(1,...histogram.map(h=>h.n));return histogram.map(b=>b.n/max);}
