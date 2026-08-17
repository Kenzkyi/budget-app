import { CategoryName } from "@/constants";
import { ColorValue } from "react-native";

export enum TransactionType {
  EXPENSE = "Expense",
  INCOME = "Income",
}

export interface Transaction {
  description: string;
  amount: number;
  category: CategoryName;
  date: number;
  id: string;
  type: TransactionType;
}

export type TransactionRenderItemProps = Transaction;

export enum Period {
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
  YEARLY = "YEARLY",
}

export interface ChartDataItem {
  label: string;
  value: number;
  frontColor?: ColorValue;
  gradientColor?: ColorValue;
}

export interface WeeklyChartRow {
  day_of_the_week: number;
  total: number;
}

export interface MonthlyChartRow {
  date_of_the_month: string;
  total: number;
}

export interface YearlyChartRow {
  month_of_the_year: string;
  total: number;
}

export type DBChartResponse = Partial<
  WeeklyChartRow & MonthlyChartRow & YearlyChartRow
>;
