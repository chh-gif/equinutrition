
export interface FeedingItem {
id: number;
icon: string;
name:string;
times:string[]|null;
amount: number|null;
amountUnit: string|null;
comment: string|null;
alwaysAvailable: boolean;
days: number[];
};