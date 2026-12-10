import { useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";

import FeedingRow from "../components/FeedingRow";
import FormView from "../components/FormView";
import styles from "../styles/feedingPlanStyles";

import { useFeeding } from "../context/FeedingContext";
import { FormField } from "../types/formField";
import { FeedingItem } from "../types/feedingItem";
import {everyDay} from "../data/feedingItems";

const feedingFields:FormField[] = [
{key: "name", label: "Naam"},
{key: "icon", label: "Icoon (emoji)"},
{key: "times", label: "Tijden (08:00, 12:00)"},
{key: "amount", label: "Hoeveelheid"},
{key: "amountUnit", label: "Eenheid (kg,g,l)"},
{key: "comment", label: "Opmerking"}
];

function FeedingPlanScreen() {
const {tab} = useLocalSearchParams<{tab?: string}>();
  const [activeTab, setActiveTab] = useState<"vandaag"|"schema">(tab==="schema" ?"schema": "vandaag");
  const [showForm, setShowForm]= useState(false);
  const [editingItem, setEditingItem]= useState<FeedingItem | null>(null);


  const today = new Date().getDay();

  /* Hierist der Context*/
  const { items, deleteItem, addItem, updateItem} = useFeeding();
  const todayItems = items.filter((item) => item.perHorse.some(entry=>entry.days.includes(today)));

  const visibleItems = activeTab === "vandaag" ? todayItems : items;

const handleSave = (values: Record<string,string>)=>{
  if(!values.name) return;
 const newEntry : FeedingItem = {
   id : editingItem? editingItem.id : Date.now(),
   icon: values.icon || "🌱",
   name:values.name,
 times : values.times ? values.times.split(",").map(item=>item.trim()): null,
amount: values.amount?  Number(values.amount): null,
amountUnit: values.amountUnit ? values.amountUnit : null,
comment: values.comment ? values.comment : null,
alwaysAvailable: editingItem? editingItem.alwaysAvailable : false,
days: editingItem? editingItem.days : everyDay,
 };
    if(editingItem){
      updateItem(newEntry)}
      else{
      addItem(newEntry);}
      setShowForm(false);
      /*hier wird der State wieder zurückgesetzt*/
      setEditingItem(null);
    
}
/*zeigt beim Bearbeiten die Itemeinträge in der Form*/
const toFormValues = (item: FeedingItem): Record<string,string>=>{

  return{
    name:item.name,
    icon:item.icon,
    times:item.times? (item.times).join(", "): "",
    amount: item.amount !== null ? String(item.amount): "",
    amountUnit: item.amountUnit || "",
    comment:item.comment|| "",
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
   initialValues = {editingItem? toFormValues(editingItem): undefined}
   fields={feedingFields}
  onSave={handleSave}
 onCancel={()=>{setShowForm(false); setEditingItem(null)}}/>
) :
     (<>
     <FlatList
        data={visibleItems}
        contentContainerStyle={styles.list}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =>  <FeedingRow item={item} onEdit= {activeTab=== "schema" ? (selected)=>{setEditingItem(selected); setShowForm(true)} : undefined} onDelete= {activeTab === "schema" ? deleteItem : undefined}/>}
      />
      {activeTab==="schema"&&
      <TouchableOpacity style={styles.addButton} onPress={()=>{setEditingItem(null); setShowForm(true)}}>
        <Text style={styles.addButtonText}>+ Voeding toevoegen</Text>
      </TouchableOpacity>
}
</>)
      }

    </SafeAreaView>
  );
}

export default FeedingPlanScreen;
