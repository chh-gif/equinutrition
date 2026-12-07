import { FeedingItem } from "../types/feedingItem";
import React, {createContext,useState,useContext} from "react";
import{feedingItems}from "../data/feedingItems";



interface FeedingContextType {
items: FeedingItem[];
addItem: (item : FeedingItem) => void;
updateItem: (item: FeedingItem)=> void;
deleteItem: (id: number)=> void;

}


const FeedingContext = createContext<FeedingContextType|undefined>(undefined);



export function FeedingProvider ({children}:{children:React.ReactNode}){
    const [items, setItems]=useState(feedingItems);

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