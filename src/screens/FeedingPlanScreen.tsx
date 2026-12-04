import React, { useState } from "react";
import {
  View, FlatList,
  Text,
  TouchableOpacity,
} from "react-native";


import styles from "../styles/feedingPlanStyles";
import FeedingRow from "../components/FeedingRow";

import {feedingItems} from "../data/feedingItems";

function FeedingPlanScreen() {
  const [activeTab, setActiveTab] = useState("vandaag");

  return (

    <View style={styles.container}>
      <Text style={styles.title}>
        Voederplan
      </Text>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => setActiveTab("vandaag")}
          style={[
            styles.tabButton,
            activeTab === "vandaag"
              ? styles.activeTabButton
              : null,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "vandaag"
                ? styles.activeTabText
                : null,
            ]}
          >
            Vandaag
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab("schema")}
          style={[
            styles.tabButton,
            activeTab === "schema"
              ? styles.activeTabButton
              : null,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "schema"
                ? styles.activeTabText
                : null,
            ]}
          >
            Voerschema
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === "vandaag" ? (
      
          <FlatList
  data={feedingItems}
  keyExtractor= {(item) => item.id.toString()}
renderItem= {({item}) =>           
         <FeedingRow item = {item}/>
}
/>
      
      ): (<Text style={styles.item}>Voerschema</Text>)}
    </View>
  );
}

export default FeedingPlanScreen;