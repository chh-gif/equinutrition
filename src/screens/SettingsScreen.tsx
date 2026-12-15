import React from "react";
import { View, Text, Switch,TouchableOpacity } from "react-native";
import styles from "../styles/settingsStyles";
import * as Print from "expo-print";

import { buildFeedingHtml } from "../utils/feedingPdf";
import {useHorses} from "../context/HorseContext";
import {useFeeding} from "../context/FeedingContext";

function SettingsScreen() {
const {horses} =useHorses();
const {items}=useFeeding();
  
const handlePrint = async () => {
  await Print.printAsync({
    html: buildFeedingHtml(horses,items),
    orientation: Print.Orientation.landscape,
  });
};
  return (
    <View
      style={styles.container}
    >
      <Text
        style={styles.title}
      >
        ⚙️ Instellingen
      </Text>

   

     
      

<TouchableOpacity style = {styles.settingItem} onPress={handlePrint}>
  <Text style={styles.settingTitle}>📄 Voerschema afdrukken</Text>
<Text style={styles.settingDescription}>
        Maak een PDF van het voerschema om op te hangen in de stal.
      </Text>
</TouchableOpacity>

    </View>
  );
}

export default SettingsScreen;