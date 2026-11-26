/**
 * Portfolio-only scenario calculations. They are not live ML inference.
 * The aircraft transitions use DESCRIPTIVE rates from Notebook 06.
 * 0.145: P(next delayed | previous not delayed) among plausible pairs
 * 0.4811: P(next delayed | previous delayed) among plausible pairs
 */
export const TRANSITIONS = {afterOnTime:0.145,afterDelayed:0.4811} as const;
export function clamp(x:number,low:number,high:number){return Math.min(high,Math.max(low,x));}
function seeded(seed:number){let t=seed>>>0;return ()=>{t+=0x6D2B79F5;let x=t;x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);return ((x^(x>>>14))>>>0)/4294967296;}}
export function simulateCascade(initialPercent:number,minutes:number,valueOfHour:number,seed=1512,iterations=5000){
 const random=seeded(seed);const count=[0,0,0];let atLeastOne=0,allThree=0,delaySum=0;
 for(let i=0;i<iterations;i++){
  let wasLate=random()<clamp(initialPercent,0,100)/100;let lateCount=Number(wasLate);count[0]+=Number(wasLate);
  for(let j=1;j<3;j++){wasLate=random()<(wasLate?TRANSITIONS.afterDelayed:TRANSITIONS.afterOnTime);count[j]+=Number(wasLate);lateCount+=Number(wasLate);}
  delaySum+=lateCount;atLeastOne+=Number(lateCount>0);allThree+=Number(lateCount===3);
 }
 const mean=delaySum/iterations;
 return {rate:count.map(x=>x/iterations),any:atLeastOne/iterations,all:allThree/iterations,mean,cost:mean*minutes/60*valueOfHour};
}
export type CropStage="seed"|"growth"|"harvest";
export function irrigationStress(moisture:number,rainfall:number,temperature:number,stage:CropStage){
 const stageWeight={seed:0.05,growth:0.09,harvest:0.02}[stage];
 const score=100*((1-clamp(moisture,0,100)/100)*.55+(1-clamp(rainfall,0,50)/50)*.2+clamp((temperature-15)/30,0,1)*.15+stageWeight);
 return clamp(score,0,100);
}
export function valuationIndex(ebitdaIndex:number,multiple:number,premiumPercent:number){return ebitdaIndex*multiple*(1+premiumPercent/100);}
export function revenueIndexSeries(growthPercent:number,scenarioSpreadPoints:number){return Array.from({length:5},(_,year)=>({year,revenue:100*Math.pow(1+growthPercent/100,year),optimistic:100*Math.pow(1+(growthPercent+scenarioSpreadPoints)/100,year),cautious:100*Math.pow(1+Math.max(-20,growthPercent-scenarioSpreadPoints)/100,year)}));}
