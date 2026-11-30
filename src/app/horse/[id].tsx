
import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";
import styles from "../../styles/dashboardStyles";

function PaardDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Voorbeeldgegevens van het paard
  const paarden = {
    "1": {
      naam: "Bella",
      ras: "Belgisch Warmbloed",
      gewicht: "500 kg",
      hoogte: "165 cm",
      leeftijd: "9 jaar",
      afbeelding: require("../../assets/images/bella.jpg"),
    },
  };

  const paard = paarden[id as keyof typeof paarden];

  if (!paard) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Paard niet gevonden.</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text>Terug naar dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FFF8F2" }}
      contentContainerStyle={{ padding: 20 }}
    >
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ fontSize: 16, marginBottom: 20 }}>
          ← Terug
        </Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 26, fontWeight: "bold", color: "#9B5945" }}>
        Mijn paard
      </Text>

      <Image
        source={paard.afbeelding}
        style={{
          width: "100%",
          height: 220,
          borderRadius: 16,
          marginTop: 20,
        }}
        resizeMode="cover"
      />

      <Text style={{ fontSize: 24, fontWeight: "bold", marginTop: 20 }}>
        {paard.naam}
      </Text>

      <View style={{ marginTop: 15, gap: 14 }}>
        <Text>Ras: {paard.ras}</Text>
        <Text>Gewicht: {paard.gewicht}</Text>
        <Text>Hoogte: {paard.hoogte}</Text>
        <Text>Leeftijd: {paard.leeftijd}</Text>
        <Text>Paard ID: {id}</Text>
      </View>
    </ScrollView>
  );
}

export default PaardDetailScreen;
