import { useState } from "react";
import { FlatList, Text, TouchableOpacity, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";


import FeedingRow from "../components/FeedingRow";
import FormView from "../components/FormView";
import DaySelector from "../components/DaySelector";
import styles from "../styles/feedingPlanStyles";

import { useFeeding } from "../context/FeedingContext";
import { FormField } from "../types/formField";
import { FeedingItem } from "../types/feedingItem";
import {everyDay} from "../data/feedingItems";
import { HorseFeeding } from "../types/horseFeeding";
import { useHorses } from "../context/HorseContext";


const feedingFields:FormField[] = [
{key: "name", label: "Naam"},
{key: "icon", label: "Icoon (emoji)"},
];

const entryFields: FormField[]= [
  {key: "times", label: "Tijden (08:00, 12:00)"},
{key: "amount", label: "Hoeveelheid"},
{key: "amountUnit", label: "Eenheid (kg,g,l)"},
{key: "comment", label: "Opmerking"}
]

function FeedingPlanScreen() {
const {tab} = useLocalSearchParams<{tab?: string}>();
  const [activeTab, setActiveTab] = useState<"vandaag"|"schema">(tab==="schema" ?"schema": "vandaag");
  const [showForm, setShowForm]= useState(false);
  const [editingItem, setEditingItem]= useState<FeedingItem | null>(null);
const [editingEntry,setEditingEntry]= useState<HorseFeeding |null>(null);
const [editingDays,setEditingDays] = useState<number[]>([]);


  const today = new Date().getDay();

  /* Hierist der Context*/
  const { items, deleteItem, addItem, updateItem} = useFeeding();
  const todayItems = items.filter((item) => item.perHorse.some(entry=>entry.days.includes(today)));
const {horses}= useHorses();

  const visibleItems = activeTab === "vandaag" ? todayItems : items;


const handleSave = (values: Record<string,string>)=>{
  if(editingEntry && editingItem) {
    if(editingDays.length === 0){
      Alert.alert("Kies minstens een dag");
      return;
    }
 const updatedEntry : HorseFeeding = {
   horseId : editingEntry.horseId,
 times : values.times ? values.times.split(",").map(item=>item.trim()): null,
amount: values.amount?  Number(values.amount): null,
amountUnit: values.amountUnit ? values.amountUnit : null,
comment: values.comment ? values.comment : null,
alwaysAvailable: editingEntry.alwaysAvailable,
days: editingDays,
 };
 const newPerHorse =editingItem.perHorse.map((entry)=>
entry.horseId === updatedEntry.horseId ? updatedEntry : entry
);

   updateItem({...editingItem,perHorse: newPerHorse});
     
     
    
}
else {
  if(!values.name) return;

  const newEntries:HorseFeeding[] = horses.map((horse) =>({
    horseId: horse.id,
    times:null,
    amount:null,
    amountUnit: null,
    comment: null,
    alwaysAvailable:false,
    days:everyDay,
  }));

  const newItem: FeedingItem = {
    id: Date.now(),
    icon: values.icon || "🌱",
    name: values.name,
    perHorse:newEntries,
  };
  addItem(newItem);
}
 setShowForm(false);
      /*hier wird der State wieder zurückgesetzt*/
      setEditingItem(null);
      setEditingEntry(null);
};

const handleDeleteEntry = (item: FeedingItem, entry:HorseFeeding)=>{
  const newPerHorse = item.perHorse.filter((e) => e.horseId !== entry.horseId);

  if(newPerHorse.length === 0){
    deleteItem(item.id);
  } else {
    updateItem({...item, perHorse: newPerHorse});
  }
}
/*zeigt beim Bearbeiten die Itemeinträge in der Form*/
const toFormValues = (item: FeedingItem): Record<string,string>=>{

  return{
    name:item.name,
    icon:item.icon,
  
  };
}

const toEntryFormValues = (entry: HorseFeeding): Record<string,string>=>{
  return{
  times:entry.times? (entry.times).join(", "): "",
    amount: entry.amount !== null ? String(entry.amount): "",
    amountUnit: entry.amountUnit || "",
    comment:entry.comment|| "",
};
}


  return (
   <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Text style={styles.title}>Voederplan</Text>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => setActiveTab("vandaag")}
          style={[
            styles.tabButton,
            activeTab === "vandaag" ? styles.activeTabButton : null,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "vandaag" ? styles.activeTabText : null,
            ]}
          >
            Vandaag
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab("schema")}
          style={[
            styles.tabButton,
            activeTab === "schema" ? styles.activeTabButton : null,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "schema" ? styles.activeTabText : null,
            ]}
          >
            Voerschema
          </Text>
        </TouchableOpacity>
      </View>

{showForm ?
( <FormView
   title = {editingItem ? "Voeding bewerken" : "Voeding toevoegen"}
   
   fields={editingEntry ? entryFields : feedingFields}
   initialValues={editingEntry ? toEntryFormValues(editingEntry) : undefined}
  onSave={handleSave}
 onCancel={()=>{setShowForm(false); setEditingItem(null); setEditingEntry(null);}}>

{editingEntry ? (
  <DaySelector selected={editingDays} onChange={setEditingDays} />

): null}
</FormView>
) :
     (<>
     <FlatList
        data={visibleItems}
        contentContainerStyle={styles.list}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =>  
        <FeedingRow
         item={item}
         onEditEntry= {activeTab=== "schema" ? (selectedItem,selectedEntry)=>{setEditingItem(selectedItem);setEditingEntry(selectedEntry);setEditingDays(selectedEntry.days);setShowForm(true);} : undefined}
         onDeleteEntry={activeTab === "schema" ? handleDeleteEntry : undefined}
         />}
      />
      {activeTab==="schema"&&
      <TouchableOpacity style={styles.addButton} onPress={()=>{setEditingItem(null); setEditingEntry(null);setShowForm(true)}}>
        <Text style={styles.addButtonText}>+ Voeding toevoegen</Text>
      </TouchableOpacity>
}
</>)
      }

    </SafeAreaView>
  );
}

export default FeedingPlanScreen;
