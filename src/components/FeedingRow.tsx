import React from "react";
import { View, Text}from "react-native";
import { FeedingItem } from "../types/feedingItem";

import styles from "../styles/feedingPlanStyles";

interface FeedingRowProps {
    item: FeedingItem;
}

const FeedingRow = ({item}: FeedingRowProps) => {

    const timesText = item.times !==null ? item.times.join(" | "): "";
    const amountText = item.amount !== null ? `${item.amount} ${item.amountUnit}`: "";
return(
<View style={styles.row}>
    <View style={styles.iconCircle}>
<Text style={styles.icon}>{item.icon}</Text>
</View>

<View style={styles.rowContent}>
    <Text style={styles.rowTitle}>{item.name}</Text>

<Text style={styles.rowDetail}>
    {item.alwaysAvailable ? "Altijd beschikbaar" : `${timesText} ${amountText}`}

    </Text>
   
    
      
    
    {/*nur abbilden wenn nicht null*/}
    {item.comment && 
    <Text style= {styles.rowComment}>
        {item.comment}
    </Text>}
</View>
</View>
);

};

export default FeedingRow;
