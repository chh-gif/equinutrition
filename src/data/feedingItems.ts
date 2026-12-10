import { FeedingItem } from "../types/feedingItem";

export const everyDay = [0, 1, 2, 3, 4, 5, 6];

// Hier die echten Pferde-IDs aus Supabase eintragen
const horse1Id = 1;
const horse2Id = 2;

export const feedingItems: FeedingItem[] = [
  {
    id: 1,
    icon: "🌾",
    name: "Hooi",
    perHorse: [
      {
        horseId: horse1Id,
        times: ["08:00", "12:00", "18:00"],
        amount: 5,
        amountUnit: "kg",
        comment: "niet te droog",
        alwaysAvailable: false,
        days: everyDay,
      },
      {
        horseId: horse2Id,
        times: ["08:00", "18:00"],
        amount: 4,
        amountUnit: "kg",
        comment: null,
        alwaysAvailable: false,
        days: everyDay,
      },
    ],
  },
  {
    id: 2,
    icon: "💪",
    name: "Krachtvoer",
    perHorse: [
      {
        horseId: horse1Id,
        times: ["08:00", "18:00"],
        amount: 500,
        amountUnit: "g",
        comment: null,
        alwaysAvailable: false,
        days: [0, 3, 4, 5, 6],
      },
      {
        horseId: horse2Id,
        times: ["08:00", "18:00"],
        amount: 300,
        amountUnit: "g",
        comment: null,
        alwaysAvailable: false,
        days: everyDay,
      },
    ],
  },
  {
    id: 3,
    icon: "💎",
    name: "Mineralen",
    perHorse: [
      {
        horseId: horse1Id,
        times: ["08:00"],
        amount: 100,
        amountUnit: "g",
        comment: null,
        alwaysAvailable: false,
        days: [0, 1, 2],
      },
    ],
  },
  {
    id: 4,
    icon: "💧",
    name: "Water",
    perHorse: [
      {
        horseId: horse1Id,
        times: null,
        amount: null,
        amountUnit: null,
        comment: null,
        alwaysAvailable: true,
        days: everyDay,
      },
      {
        horseId: horse2Id,
        times: null,
        amount: null,
        amountUnit: null,
        comment: "niet te koud",
        alwaysAvailable: true,
        days: everyDay,
      },
    ],
  },
  {
    id: 5,
    icon: "🧂",
    name: "Zoutliksteen",
    perHorse: [
      {
        horseId: horse1Id,
        times: null,
        amount: null,
        amountUnit: null,
        comment: null,
        alwaysAvailable: true,
        days: [0, 1, 2, 3, 4, 6],
      },
      {
        horseId: horse2Id,
        times: null,
        amount: null,
        amountUnit: null,
        comment: null,
        alwaysAvailable: true,
        days: [0, 1, 2, 3, 4, 6],
      },
    ],
  },
  {
    id: 6,
    icon: "💊",
    name: "Ivomectin",
    perHorse: [
      {
        horseId: horse1Id,
        times: ["08:00"],
        amount: null,
        amountUnit: null,
        comment: "vraag Dr. Metz",
        alwaysAvailable: false,
        days: [5],
      },
    ],
  },
  {
    id: 7,
    icon: "🌿",
    name: "Weidegang",
    perHorse: [
      {
        horseId: horse1Id,
        times: ["10:00"],
        amount: 4,
        amountUnit: "uren",
        comment: null,
        alwaysAvailable: false,
        days: [0, 1, 2, 3, 4, 5],
      },
      {
        horseId: horse2Id,
        times: ["10:00"],
        amount: 3,
        amountUnit: "uren",
        comment: null,
        alwaysAvailable: false,
        days: [0, 1, 2, 3, 4, 5],
      },
    ],
  },
];