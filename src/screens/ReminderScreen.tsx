import React from "react";
import { View, Text, Alert, TouchableOpacity, FlatList } from "react-native";
import * as Notifications from "expo-notifications";

import styles from "../styles/reminderStyles";
import { useFeeding } from "../context/FeedingContext";
import { useHorses } from "../context/HorseContext";
import { getReminderTime, isIrregular, scheduleReminders } from "../utils/reminder";

import {dayNames} from "../components/DaySelector";


Notifications.setNotificationHandler({
  handleNotification: async () =>({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});


interface ReminderRow {
  id:string;
  title: string;
  horseName: string;
  days: number[];
  time:string;
}


function HerinneringenScreen() {
  const {items}= useFeeding();
  const {horses}=useHorses();

  

      const handleEnable = async () =>{
  const permission = await Notifications.requestPermissionsAsync();

  if(!permission.granted){
      Alert.alert("Geen toegang", "Geen toestemming om notificaties te ontvangen");
        return;
  }

  await scheduleReminders(items,horses);
  Alert.alert("Herinneringen aan","Je krijgt een melding op de dagen uit je voerschema.");
      }

const rows: ReminderRow[]=[];

for (const item of items){
  for (const entry of item.perHorse) {
    if( isIrregular(entry)) {
      const horse = horses.find((h)=>h.id=== entry.horseId)
      const name= horse ? horse.name : "Onbekend";
      const time = getReminderTime(entry);
      rows.push({
        id: `${item.id}-${entry.horseId}`,
      title:item.name,
    horseName: name,
  days: entry.days,
time: `${String(time.hour).padStart(2,"0")}:${String(time.minute).padStart(2,"0")}`
});
    }
  }
}
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Herinneringen
      </Text>

      <TouchableOpacity style={styles.enableButton} onPress={handleEnable}>
        <Text style={styles.enableButtonText}>🔔 Herinneringen aanzetten</Text>
      </TouchableOpacity>

<FlatList
data={rows}
keyExtractor={(row) => row.id}
renderItem={({item})=>(
  <View style={styles.card}>
    <Text style={styles.time}>{item.time}</Text>
    <Text style={styles.description}>
      {item.title} {item.horseName} {item.days.map((d)=>dayNames[d]).join(", ")} 
    </Text>
      </View>

)}/>
     
    </View>
  );
}

export default HerinneringenScreen;