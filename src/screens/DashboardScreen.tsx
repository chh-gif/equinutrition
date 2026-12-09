
import React,{useEffect,useState} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";

import { router } from "expo-router";
import styles from "../styles/dashboardStyles";
import {supabase} from "../lib/supabase";
import {Horse} from "../types/horse";

function DashboardScreen() {
  const[horses, setHorses]= useState<Horse[]>([]);

  useEffect(()=>{
    async function loadHorses(){
  
            const {data, error} = await supabase.from("horses").select("*").order("id");
            if(error) {
              console.error("Error while loading horses:", error.message);
              return;
            }

setHorses(data ?? [])
}
loadHorses();
},[]);

  return (
    <View style={styles.container}>

      <Image 
      source={require("../assets/images/login_hero.png")}
      style={styles.dashboardHero}
      resizeMode="cover"
      />
      <Text style={styles.greeting}>
        Hallo, Max 👋
      </Text>

<Text style={styles.sectionTitle}>Mijn paarden</Text>

      <FlatList
      data={horses}
      horizontal
      /*Größe der Flatlist begrenzen*/
      style={{flexGrow:0,height: 115}}
      /*KLeiner Scrollbalken ausgelendet*/
      showsHorizontalScrollIndicator={false}
      /*Zuweisung des keys, hier id, die in einen string umgewandelt wird*/
      keyExtractor={(item)=>item.id.toString()}
/* gestaltet den Containerbereich in dem  Listenelemente liegen*/
      contentContainerStyle={styles.horseList}
      renderItem={({item})=> (
        <TouchableOpacity style={styles.horseCard}
        onPress={()=>
          router.push({
            pathname: "/horse/[id]",
            params: {id: item.id.toString()

            }
          })
        }
      >
        {item.image_url&& (
        <Image
        source={{uri: item.image_url}}
        style={styles.horseImage}
        /*das ganze Bild füllt den Bildbereich*/ 
        resizeMode="cover"
      />
        )}
        <View style={styles.horseInfo}>
      <Text style={styles.horseName}>{item.name}</Text>
      <Text style={styles.horseBreed}>{item.breed}</Text>
      <Text style={styles.horseLink}>Bekijk paard →</Text>
      </View>
      </TouchableOpacity>
      )
      }
      />
      {/* Menu */}
      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push({
            pathname: "/feedingplan",
params: {tab: "schema"},
        } )}
        >
          <Text style={styles.menuIcon}>📅</Text>

          <Text style={styles.menuTitle}>
            Voederplan
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push({
            pathname: "/feedingplan",
            params: {tab: "vandaag"}})}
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
