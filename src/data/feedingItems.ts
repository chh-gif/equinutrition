import {FeedingItem} from "../types/feedingItem";

export const everyDay = [0,1,2,3,4,5,6];

export const feedingItems: FeedingItem[] =[
{id:1, icon: "🌾",name: "Hooi", times: ["08:00", "12:00", "18:00"], amount: 5, amountUnit: "kg",comment: "niet te droog", alwaysAvailable: false,days: [0, 1, 2, 3, 4, 5, 6] },
{id:2, icon:"💪",name: "Krachtvoer", times: ["08:00","18:00"], amount: 500, amountUnit: "g",comment: "van EquiKracht", alwaysAvailable: false,days: [0, 3, 4, 5, 6]},
{id:3, icon: "💎",name: "Mineralen",times: ["12:00"], amount:100, amountUnit: "g",comment: null, alwaysAvailable:false,days: [0, 1, 2]},
{id:4, icon: "💧",name: "Water",times: null, amount:null, amountUnit: null,comment: null, alwaysAvailable:true,days: [0, 1, 2, 3, 4, 5, 6]},
{id:5, icon:"🧂", name: "Zoutliksteen",times: null, amount:null, amountUnit: null,comment: "niet samen met Ivomectin geven", alwaysAvailable:true,days: [0, 1, 2, 3, 4, 6]},
{id:6, icon:"💊", name: "Ivomectin",times: ["12:00"], amount:null, amountUnit: null,comment: "vraag Dr. Metz", alwaysAvailable:false,days: [ 5]},
{id:7, icon:"🌿", name: "Weidegang",times: ["08:00"], amount:4, amountUnit: "uren",comment: "Altijd op de hoge weide", alwaysAvailable: false,days: [0, 1, 2, 3, 4, 5]}
];



