
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";

import { router } from "expo-router";
import styles from "../styles/dashboardStyles";

function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>
        Hallo, Max 👋
      </Text>

      <Text style={styles.subtitle}>
        Fijn dat je er bent!
      </Text>

      {/* Paardenkaart – dynamische route */}
      <TouchableOpacity
        style={styles.horseCard}
        onPress={() =>
          router.push({
            pathname: "/paard/[id]",
            params: { id: "1" },
          })
        }
      >
        <Image
          source={require("../assets/images/bella.jpg")}
          style={styles.horseImage}
        />

        <View>
          <Text style={styles.horseName}>
            Bella
          </Text>

          <Text style={styles.horseBreed}>
            Belgisch Warmbloed
          </Text>
        </View>
      </TouchableOpacity>

      {/* Menu */}
      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push("/feedingplan")}
        >
          <Text style={styles.menuIcon}>📅</Text>

          <Text style={styles.menuTitle}>
            Voederplan
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push("/feedingplan")}
        >
          <Text style={styles.menuIcon}>🕒</Text>

          <Text style={styles.menuTitle}>
            Vandaag
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push("/reminder")}
        >
          <Text style={styles.menuIcon}>🔔</Text>

          <Text style={styles.menuTitle}>
            Herinneringen
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push("/settings")}
        >
          <Text style={styles.menuIcon}>⚙️</Text>

          <Text style={styles.menuTitle}>
            Instellingen
          </Text>
        </TouchableOpacity>
      </View>

      {/* Achtergrondafbeelding */}
      <Image
        source={require("../assets/images/login_hero.png")}
        style={styles.bottomHero}
      />

      {/* Vandaag */}
      <View style={styles.todayCard}>
        <Text style={styles.todayTitle}>
          Vandaag
        </Text>

        <Text style={styles.todayText}>
          3 voedermomenten gepland
        </Text>
      </View>
    </View>
  );
}

export default DashboardScreen;
