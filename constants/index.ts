import { Period } from "@/types";

export const CATEGORIES = {
  // Expense
  Utilities: { type: "Expense", color: "#4A90D9", icon: "⚡" },
  Electronics: { type: "Expense", color: "#7C4DFF", icon: "📱" },
  "Dining Out": { type: "Expense", color: "#FF6B81", icon: "🍽️" },
  "Breakfast Supplies": { type: "Expense", color: "#E0A458", icon: "🥞" },
  "Household Items": { type: "Expense", color: "#4DB6AC", icon: "🧺" },
  "Christmas Gifts": { type: "Expense", color: "#D64550", icon: "🎁" },
  "New Year Party Supplies": { type: "Expense", color: "#9B59B6", icon: "🎉" },
  "Thanksgiving Groceries": { type: "Expense", color: "#C0722A", icon: "🦃" },

  // Income
  Bonus: { type: "Income", color: "#2ECC71", icon: "💰" },
  "Consulting Work": { type: "Income", color: "#2C7A7B", icon: "💼" },
  "Part-time Job": { type: "Income", color: "#3498DB", icon: "🕒" },
  "Online Sales": { type: "Income", color: "#16A085", icon: "🛍️" },
  "Freelance Writing": { type: "Income", color: "#5D9CEC", icon: "✍️" },
  "End of Year Bonus": { type: "Income", color: "#D4AC0D", icon: "🏆" },
  "Thanksgiving Freelance": { type: "Income", color: "#B7950B", icon: "💻" },
} as const;

export type CategoryName = keyof typeof CATEGORIES;

export const PERIODS = [
  {
    label: "Weekly",
    value: Period.WEEKLY,
  },
  { label: "Monthly", value: Period.MONTHLY },
  { label: "Yearly", value: Period.YEARLY },
];

const getOrdinalSuffix = (day: number): string => {
  if (day >= 11 && day <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
};

export const MONTHS_OF_THE_YEAR = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const getDaysOfMonth = (endDate: Date): string[] =>
  Array.from({ length: endDate.getDate() }, (_, i) => {
    const day = i + 1;
    return `${day}${getOrdinalSuffix(day)}`;
  });

export const DAYS_OF_THE_WEEK = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];
