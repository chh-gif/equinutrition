import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert, Image
} from "react-native";

import { Horse } from "../types/horse";
import styles from "../styles/horseStyles";

function HorseScreen() {
const [horse, setHorse] = useState<Horse>({
  id: 0,
  name: "Thunder",
  breed: "BWP",
  age: 8,
  weight: 620,
  height: null,
  image_url: null,
});

  function saveHorse() {
    Alert.alert(
      "Opgeslagen",
      "De gegevens van het paard zijn opgeslagen."
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mijn Paard
      </Text>

      {horse.image_url&& (
        <Image source={{uri:horse.image_url}}
        style={{
          width: "100%",
          height:220,
          borderRadius: 16,
          marginBottom: 20,
        }}
        resizeMode="cover"
        />
      )}

      <Text style={styles.label}>Naam</Text>
      <TextInput
        value={horse.name}
        onChangeText={(text) =>
          setHorse({
            ...horse,
            name: text,
          })
        }
        style={styles.input}
      />

      <Text style={styles.label}>Ras</Text>
      <TextInput
        value={horse.breed ?? ""}
        onChangeText={(text) =>
          setHorse({
            ...horse,
            breed: text,
          })
        }
        style={styles.input}
      />

      <Text style={styles.label}>Leeftijd</Text>
      <TextInput
        value={horse.age?.toString() ?? ""}
        keyboardType="numeric"
        onChangeText={(text) =>
          setHorse({
            ...horse,
            age: Number(text),
          })
        }
        style={styles.input}
      />

      <Text style={styles.label}>Gewicht</Text>
      <TextInput
        value={horse.weight?.toString()??""}
        keyboardType="numeric"
        onChangeText={(text) =>
          setHorse({
            ...horse,
            weight: Number(text),
          })
        }
        style={styles.input}
      />

      <Text style={styles.label}>Hoogte</Text>
      <TextInput
        value={horse.height?.toString()?? ""}
        keyboardType="numeric"
        onChangeText={(text) =>
          setHorse({
            ...horse,
            height: Number(text),
          })
        }
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={saveHorse}
      >
        <Text style={styles.buttonText}>
          Opslaan
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default HorseScreen;