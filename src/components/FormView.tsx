import { View, Text, TouchableOpacity, TextInput} from "react-native";
import {useState} from "react";
import { FormField } from "../types/FormField";


interface FormViewProps {
    title: string;
    onSave: (values:Record<string, string>)=> void;
    onCancel:()=>void;
    fields:FormField[];
}
const FormView = ({title,onSave,onCancel, fields}: FormViewProps) =>{
const [values, setValues]= useState<Record<string,string>>({});
    return(
        <View>
            <Text>{title}</Text>
            {fields.map(field =>(
        <TextInput key= {field.key} value={values[field.key] || ""} onChangeText={(text)=>setValues({...values, [field.key]: text})} placeholder={field.label}/>
))}
            <TouchableOpacity onPress={onCancel}>
<Text>Annuleren</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>onSave(values)}>
               <Text> Opslaan</Text>
            </TouchableOpacity>
        </View>
    );
};

export default FormView;