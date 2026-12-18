import { HorseFeeding } from "../types/horseFeeding";

export const isIrregular = (entry: HorseFeeding): boolean => {
    if (!entry.alwaysAvailable && entry.days.length <= 2){
        return true;
    }
}

export const getReminderTime = (entry: HorseFeeding):{hour:number; minute:number}=>
{
    if (entry.times === null || entry.times.length === 0){
    return {hour: 8, minute: 0}} else {
        // teilt Uhrzeit in Stunden in Minuten und nimmt den ersten Eintrag, also Stunden
const parts = entry.times![0].split(":");
return {hour: Number(parts[0]), minute: Number(parts[1])};
    }
}