import React,{useState} from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";

import { router } from "expo-router";
import styles from "../styles/loginStyles";
import{supabase} from "../lib/supabase";

function LoginScreen() {
const [email,setEmail] = useState("");
const [password, setPassword] =useState("");
const [errorMessage, setErrorMessage]= useState("");

const handleLogin = async () => {
  const {error} = await supabase.auth.signInWithPassword({
    email:email,
    password: password,
  });

  if(error !== null){
    setErrorMessage("Emailadres of wachtwoord klopt niet.");
    return;
  }
  else{
    setErrorMessage("");
    router.replace("/dashboard");
  }
}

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
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
          placeholder="E-mailadres"
          style={styles.input}
        />

        <TextInput
        value= {password}
        onChangeText={setPassword}
        secureTextEntry
          placeholder="Wachtwoord"
          style={styles.input}
        />
{errorMessage !== ""&&<Text>{errorMessage}</Text>}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>
            Inloggen
          </Text>
        </TouchableOpacity>

       

        
      </View>
    </View>
  );
}

export default LoginScreen;
