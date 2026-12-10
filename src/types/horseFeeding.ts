
export interface HorseFeeding{
    horseId:number; 
times:string[]|null;
amount: number|null;
amountUnit: string|null;
comment: string|null;
alwaysAvailable: boolean;
days: number[];
}