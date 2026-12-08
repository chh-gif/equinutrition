import { useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

import FeedingRow from "../components/FeedingRow";
import FormView from "../components/FormView";
import styles from "../styles/feedingPlanStyles";

import { useFeeding } from "../context/FeedingContext";



function FeedingPlanScreen() {

  const [activeTab, setActiveTab] = useState<"vandaag"|"schema">("vandaag");
  const [showForm, setShowForm]= useState(false);

  const today = new Date().getDay();

  /* Hierist der Context*/
  const { items, deleteItem, addItem} = useFeeding();
  const todayItems = items.filter((item) => item.days.includes(today));

  const visibleItems = activeTab === "vandaag" ? todayItems : items;

  return (
    <View style={styles.container}>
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
   title="Voeding toevoegen" 
  onSave={(name)=>{setShowForm(false); addItem({name:name, id:Date.now(), icon:"🌱", times:null, amount: null, amountUnit:null, comment:null, alwaysAvailable:false,days:[0,1,2,3,4,5,6]})}}
 onCancel={()=>setShowForm(false)}/>
) :
     (<>
     <FlatList
        data={visibleItems}
        contentContainerStyle={styles.list}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =>  <FeedingRow item={item} onDelete= {activeTab === "schema" ? deleteItem : undefined}/>}
      />
      {activeTab==="schema"&&
      <TouchableOpacity onPress={()=>setShowForm(true)}>
        <Text>Voeding toevoegen</Text>
      </TouchableOpacity>
}
</>)
      }

    </View>
  );
}

export default FeedingPlanScreen;
