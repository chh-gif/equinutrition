import { HorseFeeding } from "./horseFeeding";

export interface FeedingItem {
id: number;
icon: string;
name:string;
perHorse: HorseFeeding[];
};