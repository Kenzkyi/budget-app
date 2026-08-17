import {
  DAYS_OF_THE_WEEK,
  getDaysOfMonth,
  MONTHS_OF_THE_YEAR,
} from "@/constants";
import {
  ChartDataItem,
  DBChartResponse,
  Period,
  TransactionType,
} from "@/types";

export const processChartData = (
  data: DBChartResponse[],
  type: TransactionType,
  period: Period,
  endDeate?: Date,
): ChartDataItem[] => {
  const isIncome = type === TransactionType.INCOME;

  if (!data || !type) {
    return [];
  }

  const newDataArray =
    period === Period.YEARLY
      ? MONTHS_OF_THE_YEAR.map((item, index) => ({
          label: item,
          total:
            data.find(
              (d) => d.month_of_the_year === String(index + 1).padStart(2, "0"),
            )?.total || 0,
        }))
      : period === Period.MONTHLY
        ? getDaysOfMonth(endDeate!).map((item, index) => ({
            label: item,
            total:
              data.find(
                (d) =>
                  d.date_of_the_month === String(index + 1).padStart(2, "0"),
              )?.total || 0,
          }))
        : DAYS_OF_THE_WEEK.map((item, index) => ({
            label: item,
            total:
              data.find((d) => Number(d.day_of_the_week) === index)?.total || 0,
          }));

  return newDataArray.map((item) => {
    let newObj: ChartDataItem = {
      label: item.label,
      value: item.total,
    };

    if (item.total < 100) {
      newObj.frontColor = "#d1d5db";
      newObj.gradientColor = "#d1d5db";
    } else {
      newObj.frontColor = isIncome ? "#d3ff00" : "#ffab00";
      newObj.gradientColor = isIncome ? "#12ff00" : "#ff0000";
    }

    return newObj;
  });
};

export const getTotalAmount = (data: ChartDataItem[]) => {
  return data.reduce((acc, item) => acc + item.value, 0).toFixed(2);
};
