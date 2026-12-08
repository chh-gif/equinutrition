import { View, Text, TouchableOpacity, TextInput} from "react-native";
import {useState} from "react";


interface FormViewProps {
    title: string;
    onSave: ()=> void;
    onCancel:()=>void;
}
const FormView = ({title,onSave,onCancel}: FormViewProps) =>{
const [name, setName]= useState<string>("");
    return(
        <View>
            <Text>{title}</Text>
            
        <TextInput value={name} onChangeText={setName} placeholder="Naam"/>
        
            <TouchableOpacity onPress={onCancel}>
<Text>Annuleren</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onSave}>
               <Text> Opslaan</Text>
            </TouchableOpacity>
        </View>
    );
};

export default FormView;