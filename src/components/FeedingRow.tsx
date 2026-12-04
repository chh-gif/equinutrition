import React from "react";
import { View, Text}from "react-native";
import { FeedingItem } from "../types/feedingItem";

import styles from "../styles/feedingPlanStyles";

interface FeedingRowProps {
    item: FeedingItem;
}

const FeedingRow = ({item}: FeedingRowProps) => {
return(
<View>
    <Text style={styles.item}>
    {item.icon} {item.name}
   </Text>
    <Text style={styles.detail}>
     {item.times && item.times.join(" | ")} {item.amount && item.amount} {item.amountUnit}
    </Text>
    
</View>
);

}

export default FeedingRow;
