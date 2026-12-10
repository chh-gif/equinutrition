
import {HorseFeeding} from "../types/horseFeeding"; 
import styles from "../styles/feedingPlanStyles";
import {View, Text, TouchableOpacity}from "react-native";

interface HorseFeedingRowProps{
horseName:string;
entry: HorseFeeding;
onEdit?: ()=> void;
onDelete?: ()=>void;

}

const HorseFeedingRow = ({horseName,entry,onEdit,onDelete}:HorseFeedingRowProps) =>{

    const timesText = entry.times !==null ? entry.times.join(" | "): "";
    const amountText = entry.amount !== null ? `${entry.amount} ${entry.amountUnit || ""}`: "";
return(
    <View style={styles.horseRow}>
        <View style={styles.rowContent}>
        <Text style={styles.horseDetail}>{horseName}</Text>
        <Text style={styles.rowDetail}>
            {entry.alwaysAvailable ? "Altijd beschikbaar" : `${timesText} ${amountText}`}
        </Text>
        {entry.comment && <Text style={styles.rowComment}>{entry.comment}</Text>}
    </View>

    {onEdit && (
        <TouchableOpacity style={styles.editButton} onPress={onEdit}>
            <Text style={styles.editIcon}>✏️</Text>
        </TouchableOpacity>
    )}

    {onDelete && (
        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
            <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
    )}
    </View>
);
};

export default HorseFeedingRow;