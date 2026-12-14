
import {Horse} from "../types/horse";
import { FeedingItem } from "../types/feedingItem";
import { HorseFeeding } from "../types/horseFeeding";


export const buildFeedingHtml = (horses: Horse[],items: FeedingItem[]): string => {
  




const getHorseName= (horseId:number):string => {
    const horse = horses.find((h)=>h.id === horseId);
    return horse ? horse.name : "Onbekend";
}

const getAmountText= (entry:HorseFeeding) : string =>{

 if( entry.alwaysAvailable){
 return "Altijd beschikbaar";
 } 
 else if(entry.amount !== null){
  return `${entry.amount} ${entry.amountUnit || ""}`;
 }
 else {
  return "-";
 }   
} 

const getDaysText = (days: number[]): string=> {
const dayNames = ["zo","ma","di", "wo", "do","vr","za"];

if (days.length === 7){
  return "Dagelijks";
}
return days.map((day)=>dayNames[day]).join(", ");

}

const getTimesText = (times : string[]| null): string =>{
if(times === null || times?.length === 0){
  return "";
}

return times.join(", ");
}

const getFrequencyText = (entry:HorseFeeding): string =>{
if (entry.alwaysAvailable){
  return "Doorlopend";
}
return `${getDaysText(entry.days)} <br> ${getTimesText(entry.times)}`;
}

const feedRows = 
items.map((item)=>{
    const entryRows = item.perHorse.map(
        (entry) => {
            return `<tr>
            <td> ${getHorseName(entry.horseId)}</td>
             <td>${getAmountText(entry)}</td>
            <td>${getFrequencyText(entry)}</td>
            <td>${entry.comment || ""}</td>
            </tr>`;
        }
    ).join("");

    return `<tr><td class="feedName" colspan="4">${item.icon} ${item.name}</td></tr>${entryRows}`;
})
.join("");

  const horseRows = 
  horses.map((horse) => {
    return `<tr>
    <td>${horse.name}</td>
    <td>${horse.breed || "-"}</td>
    <td>${horse.weight !== null? `${horse.weight} kg` : "-"}</td>
    <td>${horse.height !==null? `${horse.height} cm`: "-"}</td>
    </tr>`;
  })
  .join("");
  

    return `
    <html>
      <head>
        <style>
          @page { margin: 32px; }
            body { font-family: Arial, sans-serif; margin: 0; color: #222; }
          h1 { font-size: 28px; margin: 0; color: #2f6b3a; }
          h2 { font-size: 20px; margin: 4px 0 24px 0; font-weight: normal; }
          h3 { font-size: 18px; margin: 24px 0 8px 0; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #999; padding: 8px; text-align: left; font-size: 16px; }
          th { background-color: #e6f0e8; }
          thead { display: table-header-group; }
          td.feedName { background-color: #f3f3f3; font-weight: bold; }
          tr { page-break-inside: avoid; }
          p.footer { margin-top: 32px; font-size: 11px; color: #666; }
        </style>
      </head>
      <body>
        <h1>EquiNutrition</h1>
        <h2>Algemeen voedingsschema</h2>

        <h3>Paardgegevens</h3>
        <table>
          <tr><th>Naam paard</th><th>Ras</th><th>Gewicht</th><th>Hoogte</th></tr>
          ${horseRows}
          </table>

        <h3>Voerelementen</h3>
        <table>
        <thead>
          <tr><th>Paard</th><th>Hoeveelheid</th><th>Frequentie</th><th>Opmerking</th></tr>
        </thead>
        <tbody>
          ${feedRows}
          </tbody>
          </table>

        <p class="footer">
          Dit is geen voedingsadvies. Stem de werkelijke hoeveelheden af op het paard en overleg bij twijfel met een dierenarts of voedingsdeskundige.
        </p>
      </body>
    </html>
  `;
};