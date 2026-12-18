import React from "react";
import { View, Text, Alert, TouchableOpacity } from "react-native";
import * as Notifications from "expo-notifications";

import styles from "../styles/reminderStyles";
import {isIrregular, getReminderTime} from "../utils/reminder";
import { useFeeding } from "../context/FeedingContext";



Notifications.setNotificationHandler({
  handleNotification: async () =>({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const handleTest = async () =>{
  const permission = await Notifications.requestPermissionsAsync();

  if(!permission.granted){
      Alert.alert("Geen toegang", "Geen toestemming om notificaties te ontvangen");
        return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Voederplan",
      body:"Test: Hier komt de herinnering.",
    },
    trigger:{
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: 6,
      hour: 11,
      minute: 12,
    },
  });
}



function HerinneringenScreen() {
  const {items}= useFeeding();

   items.forEach((item)=>
      item.perHorse.forEach((entry)=>{
        if (isIrregular(entry)){
          console.log(item.name,entry.horseId, entry.days, getReminderTime(entry));
        }
      }
      ));
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Herinneringen
      </Text>

      <TouchableOpacity onPress={handleTest}>
        <Text>🔔 Test-Herinneringen</Text>
      </TouchableOpacity>

     
    </View>
  );
}

export default HerinneringenScreen;