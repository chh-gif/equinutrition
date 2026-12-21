import {View, Text, TouchableOpacity} from "react-native";
import styles from "../styles/daySelector";

interface DaySelectorProps {
    selected: number[];
    onChange:(days:number[]) =>void;
}

export const dayNames = ["Zo","Ma", "Di","Wo","Do","Vr", "Za"];

const DaySelector = ({ selected, onChange }: DaySelectorProps) => {
    const toggleDay = (day:number) => {
        const selectedDay = selected.includes(day);
        if(selectedDay){
            onChange(selected.filter((d) => d!== day));
        } else {
            onChange([...selected, day]);
        }
    }
    return (
        <View>
            <Text style={styles.label}>Dagen</Text>
            <View style={styles.row}>
                {[1,2,3,4,5,6,0].map((day)=>
                (
                    <TouchableOpacity key={day} onPress={()=> toggleDay(day)} style={[styles.dayButton, selected.includes(day) ? styles.dayButtonActive : null]}>
                        <Text style= {[styles.dayText, selected.includes(day)? styles.dayTextActive : null]}>{dayNames[day]}</Text>
                    </TouchableOpacity>
                    ))}
            </View>
        </View>
    )
}


export default DaySelector;