import dayjs from "dayjs";

export const weeklyRange = (date: Date) => {
  const start = new Date(date);
  start.setDate(start.getDate() - start.getDay());
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { startOfTheWeek: start.getTime(), endOfTheWeek: end.getTime() };
};

export const monthlyRange = (date: Date) => {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start.getFullYear(), start.getMonth() + 1, 0);
  end.setHours(23, 59, 59, 999);

  return { startOfTheMonth: start.getTime(), endOfTheMonth: end.getTime() };
};

export const yearlyRange = (date: Date) => {
  const start = new Date(date.getFullYear(), 0, 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start.getFullYear(), 11, 31);
  end.setHours(23, 59, 59, 999);

  return { startOfTheYear: start.getTime(), endOfTheYear: end.getTime() };
};

export const getWeekDateRange = (date: Date): string => {
  const { startOfTheWeek, endOfTheWeek } = weeklyRange(date);
  const startDate = new Date(startOfTheWeek);
  const endDate = new Date(endOfTheWeek);
  return `${dayjs(startDate).format("MMM DD")} - ${dayjs(endDate.setDate(endDate.getDate() + 1)).format("MMM DD")}`;
};

export const getMonthDateRange = (date: Date): string => {
  const { startOfTheMonth, endOfTheMonth } = monthlyRange(date);
  const startDate = new Date(startOfTheMonth);
  const endDate = new Date(endOfTheMonth);
  return `${dayjs(startDate).format("MMM DD")} - ${dayjs(endDate).format("MMM DD")}`;
};

export const getYearDateRange = (date: Date): string => {
  const { startOfTheYear, endOfTheYear } = yearlyRange(date);
  const startDate = new Date(startOfTheYear);
  const endDate = new Date(endOfTheYear);
  return `${dayjs(startDate).format("MMM YYYY")} - ${dayjs(endDate).format("MMM YYYY")}`;
};
