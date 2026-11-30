
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";
import { supabase } from "../../lib/supabase";

import styles from "../../styles/horseStyles";

import{Horse} from "../../types/horse";

function HorseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [horse, setHorse] = useState<Horse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHorse() {
      const { data, error } = await supabase
        .from("horses")
        .select("*")
        .eq("id", Number(id))
        .single();

      if (error) {
        console.error("Error loading horse:", error.message);
        setHorse(null);
      } else {
        setHorse(data as Horse);
      }

      setLoading(false);
    }

    if (id) {
      loadHorse();
    }
  }, [id]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>Paard wordt geladen...</Text>
      </View>
    );
  }

  if (!horse) {
    return (
      <View style={styles.container}>
        <Text>Paard niet gevonden.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text>Terug naar dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text>← Terug</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Mijn paard</Text>

      {horse.image_url && (
        <Image
          source={{ uri: horse.image_url }}
          style={{
            width: "100%",
            height: 220,
            borderRadius: 16,
            marginBottom: 20,
          }}
          resizeMode="cover"
        />
      )}

      <Text style={styles.title}>{horse.name}</Text>

      <Text style={styles.label}>Ras: {horse.breed ?? "-"}</Text>
      <Text style={styles.label}>
        Gewicht: {horse.weight != null ? `${horse.weight} kg` : "-"}
      </Text>
      <Text style={styles.label}>
        Hoogte: {horse.height != null ? `${horse.height} cm` : "-"}
      </Text>
      <Text style={styles.label}>
        Leeftijd: {horse.age != null ? `${horse.age} jaar` : "-"}
      </Text>
    </ScrollView>
  );
}

export default HorseDetailScreen;
