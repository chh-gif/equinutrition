import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "../styles/settingsStyles";
import * as Print from "expo-print";

import { buildFeedingHtml } from "../utils/feedingPdf";
import {useHorses} from "../context/HorseContext";
import {useFeeding} from "../context/FeedingContext";
import {router}from "expo-router";
import {supabase} from "../lib/supabase";

function SettingsScreen() {
const {horses} =useHorses();
const {items}=useFeeding();
  
/*AI generierter Code*/
const handleLogout = async () =>{
  /*Löscht die aktuelle Sitzung aus AsyncStore*/
  await supabase.auth.signOut();

  router.replace("/");
}
/*AI generierter Code Ende*/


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

<TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
  <Text style={styles.settingTitle}>🚪 Uitloggen </Text>
  <Text style={styles.settingDescription}>Meld je af van EquiNutrition.</Text>
</TouchableOpacity>

    </View>
  );
}

export default SettingsScreen;