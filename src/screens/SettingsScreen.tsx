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
      style={{
        flex: 1,
        backgroundColor: "#FFF8F3",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        ⚙️ Instellingen
      </Text>

      <Text style={{ marginBottom: 10 }}>
        Meldingen
      </Text>

      <Switch value={true} />

      <Text
        style={{
          marginTop: 30,
          marginBottom: 10,
        }}
      >
        Donkere modus
      </Text>

      <Switch value={false} />

<TouchableOpacity onPress={handlePrint}>
  <Text>📄 Voerschema afdrukken</Text>
</TouchableOpacity>

    </View>
  );
}

export default SettingsScreen;