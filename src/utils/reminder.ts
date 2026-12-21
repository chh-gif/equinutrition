import { HorseFeeding } from "../types/horseFeeding";
import * as Notifications from "expo-notifications";
import { FeedingItem } from "../types/feedingItem";
import {Horse} from "../types/horse";

export const isIrregular = (entry: HorseFeeding): boolean => {
    
        return !entry.alwaysAvailable && entry.days.length <= 2;
    }


export const getReminderTime = (entry: HorseFeeding):{hour:number; minute:number}=>
{
    if (entry.times === null || entry.times.length === 0){
    return {hour: 8, minute: 0}} else {
        // teilt Uhrzeit in Stunden in Minuten und nimmt den ersten Eintrag, also Stunden
const parts = entry.times[0].split(":");
return {hour: Number(parts[0]), minute: Number(parts[1])};
    }
}

export const scheduleReminders = async (items:FeedingItem[], horses: Horse[]): Promise<void>=>{

    //Abfrage der Berechtigung auf dem Gerät
const permission =await Notifications.getPermissionsAsync();
if(!permission.granted) {
    return;
}

    //alte Erinnerungen löschen
    await Notifications.cancelAllScheduledNotificationsAsync();

//
    for (const item of items){
    for (const entry of item.perHorse) {
        if (isIrregular(entry)){
            
        
const horse = horses.find((h)=> h.id===entry.horseId);
const name = horse ? horse.name : "Onbekend";
        const time =getReminderTime(entry);

        for (const day of entry.days){
            await Notifications.scheduleNotificationAsync(
                {
                content:{
                 title: item.name,
                 body: `${name}: ${item.name} geven`,
},
trigger: {
    type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
    weekday: day + 1,
    hour: time.hour,
    minute: time.minute,
},
         } );
        }
    }
}}


}