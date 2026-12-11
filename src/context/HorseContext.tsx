import React,{ createContext, useState,useContext,useEffect } from "react";
import { Horse } from "../types/horse";
import {supabase} from "../lib/supabase";

interface HorseContextType {
    horses: Horse[];
    updateHorse: (horse:Horse)=> void;
}
const HorseContext = createContext<HorseContextType | undefined>(undefined);

export function HorseProvider({children}:{children:React.ReactNode}){
    const [horses,setHorses]= useState<Horse[]>([]);

    /*Supabase Teil AI: generiert*/
    useEffect(() => {
  const loadHorses = async () => {
    const { data, error } = await supabase
      .from("horses")
      .select("*")
      .order("id");

    if (error) {
      console.error("Fout bij laden van paarden:", error.message);
      return;
    }
    setHorses(data as Horse[]);
  };
  loadHorses();
}, []);

/*Supabase-Teil:bis hierhin*/

const updateHorse= (horse:Horse)=>{
    setHorses(horses.map(horseCurrent => horseCurrent.id=== horse.id ? horse : horseCurrent));

};


    return(
        <HorseContext.Provider value={{horses, updateHorse}}>{children}</HorseContext.Provider>
    );
}

export function useHorses(){
    const context = useContext(HorseContext);

    if(!context) throw new Error("Oproepvan de functie buiten de context");
    return context;
}