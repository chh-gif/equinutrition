import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";

import { router } from "expo-router";
import styles from "../styles/loginStyles";

function LoginScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/login_hero.png")}
        style={styles.heroImage}
      />

      <View style={styles.content}>
        <Text style={styles.logo}>
          EquiNutrition
        </Text>

        <Text style={styles.slogan}>
          Gezonde paarden, betere prestaties
        </Text>

        <TextInput
          placeholder="E-mailadres"
          style={styles.input}
        />

        <TextInput
          placeholder="Wachtwoord"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/dashboard")}
        >
          <Text style={styles.loginButtonText}>
            Inloggen
          </Text>
        </TouchableOpacity>

        <Text style={styles.registerText}>
          Nog geen account?
        </Text>

        <TouchableOpacity style={styles.registerButton}>
          <Text style={styles.registerButtonText}>
            Account aanmaken
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default LoginScreen;
