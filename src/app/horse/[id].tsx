
import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";


import { supabase } from "../../lib/supabase";
import styles from "../../styles/horseStyles";
import{Horse} from "../../types/horse";
import FormView from "../../components/FormView";
import {FormField} from "../../types/formField";
import { useHorses } from "../../context/HorseContext";
import PhotoButton from "../../components/PhotoButton";
import { saveHorsePhoto } from "../../services/horseService";

const horseFields: FormField[]= [
  {key:"name",label: "Naam"},
  {key:"breed",label:"Ras"},
  {key:"weight",label:"Gewicht (kg)"},
  {key:"height",label:"Hoogte (cm)"},
  {key:"age",label:"Leeftijd (jaar)"},
];

const HorseDetailScreen= ()=>{
  const { id } = useLocalSearchParams<{ id: string }>();
  const {updateHorse}= useHorses();

  const [horse, setHorse] = useState<Horse | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm,setShowForm] = useState(false);

  const toFormValues = (h:Horse): Record<string,string> => {
    return{
      name: h.name,
      breed: h.breed || "",
      weight: (h.weight!==null ? String(h.weight) : ""),
      height: (h.height!==null ? String(h.height) : ""),
      age: (h.age!==null ? String( h.age) : ""),
    }
  }

  const handlePhoto = async (uri:string)=>{
    if(!horse) return;
   
    const updatedHorse = await saveHorsePhoto(horse.id, uri);

    if(updatedHorse !== null){
      setHorse(updatedHorse);
    updateHorse(updatedHorse);
  }
  }
/* Supabase-Teil: AI generiert */
const handleSave = async (values: Record<string, string>) => {
  if (!horse || !values.name) return;

  const { data, error } = await supabase
    .from("horses")
    .update({
      name: values.name,
      breed: values.breed || null,
      weight: values.weight ? Number(values.weight) : null,
      height: values.height ? Number(values.height) : null,
      age: values.age ? Number(values.age) : null,
    })
    .eq("id", horse.id)
    .select()
    .single();

  if (error) {
    console.error("Fout bij opslaan:", error.message);
    return;
  }

  setHorse(data as Horse);
  updateHorse(data as Horse);
  setShowForm(false);
};
/* Supabase-Teil: bis hierhin */

  useEffect(() => {
    async function loadHorse() {
      const { data, error } = await supabase
        .from("horses")
        .select("*")
        .eq("id", Number(id))
        .single();

      if (error) {
        console.error("Error loading horse:", error.message);
        setHorse(null);
      } else {
        setHorse(data as Horse);
      }

      setLoading(false);
    }

    if (id) {
      loadHorse();
    }
  }, [id]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>Paard wordt geladen...</Text>
      </View>
    );
  }

  if (!horse) {
    return (
      <View style={styles.container}>
        <Text>Paard niet gevonden.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Terug</Text>
        </TouchableOpacity>
      </View>
    );
  }

if(showForm){
  return(
    <FormView 
    title="Paard bewerken"
    fields={horseFields}
    initialValues={toFormValues(horse)}
    onSave={handleSave}
    onCancel={()=> setShowForm(false)}
    />
  )
}

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity  onPress={() => router.back()}>
        <Text style={styles.backText}>← Terug</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Mijn paard</Text>

      {horse.image_url && (
        <Image
          source={{ uri: horse.image_url }}
          style={styles.photo}
          resizeMode="cover"
        />
      )}
<View style={styles.photoRow}>
      <PhotoButton source = "camera"  onPick={handlePhoto} />
      <PhotoButton source = "library"  onPick={handlePhoto} />
</View>


      <Text style={styles.horseName}>{horse.name}</Text>
<View style={styles.infoCard}>
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>Ras</Text>
    <Text style={styles.infoValue}>{horse.breed?? "-"}</Text>
  </View>
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>Gewicht</Text>
    <Text style={styles.infoValue}>{horse.weight!= null? `${horse.weight} kg`: "-"}
    </Text>
  </View>

  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>Hoogte</Text>
    <Text style={styles.infoValue}>
      {horse.height != null ? `${horse.height} cm`: "-"}
    </Text>
  </View>

  <View style={[styles.infoRow, styles.infoRowLast]}>
    <Text style={styles.infoLabel}>Leeftijd</Text>
    <Text style={styles.infoValue}>
      {horse.age != null ? `${horse.age} jaar` : "-"}
    </Text>
  </View>
</View>


<TouchableOpacity style={styles.editButton} onPress={() => setShowForm(true)}>
  <Text style={styles.editButtonText}>✏️ Bewerken </Text>
</TouchableOpacity>

     
    </ScrollView>
  );
}

export default HorseDetailScreen;
