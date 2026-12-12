import React from "react";
import{Alert, Text, TouchableOpacity} from "react-native";
import * as ImagePicker from "expo-image-picker";
interface PhotoButtonProps{
    onPick:(uri: string) =>void;
    source: "library"|"camera";
}

const PhotoButton = ({onPick}:PhotoButtonProps)=>{
    const handlePress = async() =>{
       
        /*Anfrage nach Zugriff auf das Handy */
const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
if(!permission.granted){
    Alert.alert("Geen toegang", "Geen toegang tot de foto's in de instellingen van je telefoon om een foto te kiezen ");
    return;
}
const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: false,
    /*Ausschnitt ist ein Quadrat
    aspect: [1,1],
    /*Ausschnitt wird verkleinert*/
    quality: 0.7,
});

if(result.canceled){
    return;
}
/* 0tes Foto weiterleiten */
onPick(result.assets[0].uri)
    }

    return(
        <TouchableOpacity onPress={handlePress}>
            <Text>📷 Foto kiezen</Text>
        </TouchableOpacity>
    );
}

export default PhotoButton;