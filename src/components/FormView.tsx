import { ScrollView, View, Text, TouchableOpacity, TextInput} from "react-native";
import {useState, ReactNode} from "react";
import { FormField } from "../types/formField";
import styles from "../styles/formStyles";


interface FormViewProps {
    title: string;
    onSave: (values:Record<string, string>)=> void;
    onCancel:()=>void;
    fields:FormField[];
    initialValues?: Record<string,string>;
    children?: ReactNode;
}
const FormView = ({title,onSave,onCancel, fields, initialValues,children}: FormViewProps) =>{
const [values, setValues]= useState<Record<string,string>>(initialValues||{});
    return(
        <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
        
            <Text style={styles.title}>{title}</Text>
            {fields.map(field =>(
                <View key={field.key}>
                    <Text style={styles.label}>{field.label}</Text>
        <TextInput
         value={values[field.key] || ""}
         style={styles.input}
         onChangeText={(text)=>setValues({...values, [field.key]: text})}
          placeholder={field.label}/>
          </View>
))}

{children}


 <View style={styles.buttonRow}>
            <TouchableOpacity 
            style={[styles.button, styles.cancelButton]}
            onPress={onCancel}>
<Text style={styles.cancelText}>Annuleren</Text>
            </TouchableOpacity >
            <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={()=>onSave(values)}>
               <Text  style={styles.saveText}>Opslaan</Text>
            </TouchableOpacity>
        </View>
    </ScrollView>
    );
};

export default FormView;