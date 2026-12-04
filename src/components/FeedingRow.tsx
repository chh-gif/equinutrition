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
<View>
    <Text style={styles.item}>
    {item.icon} {item.name}
   </Text>
    <Text style={styles.detail}>
      {item.alwaysAvailable ? "Altijd beschikbaar" : `${timesText} ${amountText}`}
    </Text>
    {/*nur abbilden wenn nicht null*/}
    {item.comment && 
    <Text style= {styles.detail}>
        {item.comment}
    </Text>}
</View>
);

}

export default FeedingRow;
