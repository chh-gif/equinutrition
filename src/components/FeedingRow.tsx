import React from "react";
import { View, Text}from "react-native";
import { FeedingItem } from "../types/feedingItem";
import HorseFeedingRow from "../components/HorseFeedingRow";
import { useHorses } from "../context/HorseContext";


import styles from "../styles/feedingPlanStyles";

interface FeedingRowProps {
    item: FeedingItem;
    onDelete?: (id:number)=>void;
    onEdit?:(item:FeedingItem)=>void;
}

const FeedingRow = ({item, onDelete,onEdit}: FeedingRowProps) => {
const {horses} = useHorses();



const getHorseName = (horseId:number)=>{
    const horse = horses.find((h) => h.id=== horseId);
    return (horse? horse.name : "onbekend")
}

   return(
<View style={styles.card}>
    <View style={styles.cardHeader}>
          <View style={styles.iconCircle}>
<Text style={styles.icon}>{item.icon}</Text>
</View>
<Text style={styles.rowTitle}>{item.name}</Text>
</View>

{item.perHorse.map((entry) => (
    <HorseFeedingRow 
    key={entry.horseId}
    horseName={getHorseName(entry.horseId)}
    entry={entry}
    />
    ))}
    </View>
    
);

};

export default FeedingRow;
