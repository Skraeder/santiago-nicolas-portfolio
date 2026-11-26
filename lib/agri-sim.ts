/** Rule-based teaching index, NOT a fitted irrigation classifier or mm recommendation. */
export type Crop='seedling'|'growth'|'harvest';
export type Soil='sand'|'loam'|'clay';
export type FieldInputs={moisture:number;rain:number;temperature:number;stage:Crop;soil:Soil};
export function bounded(n:number,a=0,b=100){return Number.isFinite(n)?Math.min(b,Math.max(a,n)):a;}
export function fieldStress({moisture,rain,temperature,stage,soil}:FieldInputs){
 const m=(100-bounded(moisture))/100;const r=(50-bounded(rain,0,50))/50;const t=bounded((temperature-14)/28,0,1);
 const stageW={seedling:3,growth:9,harvest:1}[stage];const soilW={sand:7,loam:0,clay:-4}[soil];
 return Math.round(bounded(m*57+r*20+t*14+stageW+soilW));
}
