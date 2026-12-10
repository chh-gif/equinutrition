import React from "react";
import { View, Text}from "react-native";
import { FeedingItem } from "../types/feedingItem";
import HorseFeedingRow from "../components/HorseFeedingRow";
import { useHorses } from "../context/HorseContext";


import styles from "../styles/feedingPlanStyles";
import { HorseFeeding } from "../types/horseFeeding";

interface FeedingRowProps {
    item: FeedingItem;
    onDeleteEntry?: (item:FeedingItem, entry:HorseFeeding)=>void;
    onEditEntry?:(item:FeedingItem, entry:HorseFeeding)=>void;
}

const FeedingRow = ({item, onDeleteEntry,onEditEntry}: FeedingRowProps) => {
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
    onEdit={onEditEntry ? () => onEditEntry(item, entry):undefined}
    onDelete = {onDeleteEntry? () => onDeleteEntry(item,entry) :undefined}
    />
    ))}
    </View>
    
);

};

export default FeedingRow;
