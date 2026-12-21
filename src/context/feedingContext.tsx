import { FeedingItem } from "../types/feedingItem";
import React, {createContext,useState,useContext,useEffect} from "react";
import{feedingItems}from "../data/feedingItems";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { scheduleReminders } from "../utils/reminder";
import { useHorses } from "./HorseContext";

interface FeedingContextType {
items: FeedingItem[];
addItem: (item : FeedingItem) => void;
updateItem: (item: FeedingItem)=> void;
deleteItem: (id: number)=> void;

}


const FeedingContext = createContext<FeedingContextType|undefined>(undefined);



export function FeedingProvider ({children}:{children:React.ReactNode}){
    const [items, setItems]=useState(feedingItems);
    /*Für das Laden in AsyncStorage*/
    const [loaded, setLoaded]= useState(false);
    const{horses} =useHorses();

    
      useEffect(()=>{
        const loadItems= async() =>{
            /*lädt den Itemtext aus dem Speicher*/
            const text= await AsyncStorage.getItem("feedingItemsV2");

            /*aus Text wird Liste in State geschrieben*/
            if(text){setItems(JSON.parse(text))};
setLoaded(true);
        };
        loadItems();
    },[]
    );

    useEffect(()=>{
      /*solange nichts geladen ist, speichere nichts*/
      if(!loaded) return;
        /*speichert die Liste eines Items als ganzen Text*/
AsyncStorage.setItem("feedingItemsV2", JSON.stringify(items));
        
    },[items, loaded]);

    useEffect(()=>{
        if (!loaded)return;
        scheduleReminders(items, horses);
    },[items,horses,loaded]);
    

    const addItem = (item:FeedingItem)=>{
        
setItems([...items,item]);

    };
    const updateItem = (item:FeedingItem)=>{
setItems(items.map(itemCurrent => itemCurrent.id === item.id ? item :itemCurrent));

    };
    const deleteItem = (id:number)=>{

        setItems(items.filter(item => item.id !==id));
    };

    return(
        <FeedingContext.Provider value={{items, addItem, updateItem, deleteItem}} >
{children}
        </FeedingContext.Provider>
    );

}

export function useFeeding  () {
    const context = useContext(FeedingContext);


    if (!context) throw new Error("Oproep van de functie buiten de context");
    return context;
}