import React from "react";
import { View, Text, TouchableOpacity}from "react-native";
import { FeedingItem } from "../types/feedingItem";


import styles from "../styles/feedingPlanStyles";

interface FeedingRowProps {
    item: FeedingItem;
    onDelete?: (id:number)=>void;
    onEdit?:(item:FeedingItem)=>void;
}

const FeedingRow = ({item, onDelete,onEdit}: FeedingRowProps) => {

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
    {onEdit &&
    (<TouchableOpacity style={styles.editButton} onPress={()=>onEdit(item)}>
        <Text style={styles.editIcon}>✏️</Text>
    </TouchableOpacity>)
}
 

  {onDelete && (<TouchableOpacity style= {styles.deleteButton} onPress={()=> onDelete(item.id)}>
    <Text style={styles.deleteIcon}>🗑️</Text>
    </TouchableOpacity>)}
</View>
);

};

export default FeedingRow;
