import React from "react";
import{Alert, Text, TouchableOpacity} from "react-native";
import * as ImagePicker from "expo-image-picker";
import styles from "../styles/photoButtonStyles";



interface PhotoButtonProps{
    onPick:(uri: string) =>void;
    source: "library" |"camera";
    
}

const PhotoButton = ({onPick, source}:PhotoButtonProps)=>{
    const handlePress = async() =>{
       
if(source ==="camera"){
const permissionCamera = await ImagePicker.requestCameraPermissionsAsync();
if(!permissionCamera.granted){
    Alert.alert("Geen toegang", "Geen toegang tot je camera in de instellingen van je telefoon om een foto te maken ");
    return;
}

    const cameraResult = await ImagePicker.launchCameraAsync({
    mediaTypes: ["images"],
    allowsEditing: false,
    
    /*Ausschnitt wird verkleinert*/
    quality: 0.4,
});

  if(cameraResult.canceled){
    return;
}

/* 0tes Foto weiterleiten */
onPick(cameraResult.assets[0].uri)
     
} else {
        /*Anfrage nach Zugriff auf das Handy */
const permissionImage = await ImagePicker.requestMediaLibraryPermissionsAsync();
if(!permissionImage.granted){
    Alert.alert("Geen toegang", "Geen toegang tot de foto's in de instellingen van je telefoon om een foto te kiezen ");
    return;
}

const libraryResult = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: false,
    
    /*Ausschnitt wird verkleinert*/
    quality: 0.4,
});

if(libraryResult.canceled){
    return;
}

/* 0tes Foto weiterleiten */
onPick(libraryResult.assets[0].uri)
    }
    }
    return(
        <TouchableOpacity style= {styles.button} onPress={handlePress}>
            <Text style={styles.buttonText}>{source ==="camera"? "📸 Foto maken": "📷 Foto kiezen"}</Text>
        </TouchableOpacity>
    );
}

export default PhotoButton;