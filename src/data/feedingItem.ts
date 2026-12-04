import {FeedingItem} from "../types/feedingItem";

export const feedingItems: FeedingItem[] =[
{id:1, icon: "🌾",name: "Hooi", times: ["08:00", "12:00", "18:00"], amount: 5, amountUnit: "kg",commentar: "niet te droog"},
{id:2, icon:"💪",name: "Krachtvoer", times: ["08:00","18:00"], amount: 500, amountUnit: "g",commentar: "van EquiKracht"},
{id:3, icon: "🐴",name: "Mineralen",times: ["12:00"], amount:100, amountUnit: "g",commentar: null},
{id:4, icon: "💧",name: "Water",times: null, amount:null, amountUnit: null,commentar: null},
{id:5, icon:"🧂", name: "Zoutliksteen",times: null, amount:null, amountUnit: null,commentar: null},
{id:6, icon:"💊", name: "Ivomectin",times: ["12:00"], amount:null, amountUnit: null,commentar: "vraag Dr. Metz"},
{id:7, icon:"🌿", name: "Weidegang",times: ["08:00"], amount:4, amountUnit: "uren",commentar: "Altijd op de hoge weide"}
];



