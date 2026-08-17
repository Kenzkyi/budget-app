import {
  ChartDataItem,
  MonthlyChartRow,
  Period,
  TransactionType,
  WeeklyChartRow,
  YearlyChartRow,
} from "@/types";
import { getTotalAmount, processChartData } from "@/utils";
import {
  getMonthDateRange,
  getWeekDateRange,
  getYearDateRange,
  monthlyRange,
  weeklyRange,
  yearlyRange,
} from "@/utils/date";
import Ionicons from "@expo/vector-icons/Ionicons";
import SegmentedControl from "@react-native-segmented-control/segmented-control";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import Card from "./ui/Card";
import Dropdown from "./ui/Dropdown";

const Chart = () => {
  const db = useSQLiteContext();
  const [chartPeriod, setChartPeriod] = useState<Period>(Period.WEEKLY);
  const [chartData, setChartData] = useState<ChartDataItem[]>([]);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [currentEndDate, setCurrentEndDate] = useState<Date>(new Date());
  const [transactionType, setTransactionType] = useState<TransactionType>(
    TransactionType.INCOME,
  );
  const [chartKey, setChartKey] = useState(0);
  const { width } = Dimensions.get("window");

  const getWeeklyData = async () => {
    const { startOfTheWeek, endOfTheWeek } = weeklyRange(currentDate);

    if (endOfTheWeek) {
      setCurrentEndDate(new Date(endOfTheWeek));
    }
    const query = `
    SELECT strftime('%w', date / 1000, 'unixepoch') AS day_of_the_week, SUM(amount) AS total FROM Transactions 
    WHERE date >= ? AND date <= ? AND type = ?
    GROUP BY day_of_the_week
    ORDER BY day_of_the_week
    `;

    const result = await db.getAllAsync<WeeklyChartRow>(
      query,
      startOfTheWeek,
      endOfTheWeek,
      transactionType,
    );
    setChartKey((prev) => prev + 1);
    setChartData(processChartData(result, transactionType, Period.WEEKLY));
  };

  const getMonthlyData = async () => {
    const { startOfTheMonth, endOfTheMonth } = monthlyRange(currentDate);

    if (endOfTheMonth) {
      setCurrentEndDate(new Date(endOfTheMonth));
    }

    const query = `
    SELECT strftime('%d',date/1000,'unixepoch') AS date_of_the_month ,SUM(amount) as total FROM Transactions
    WHERE date >= ? AND date <= ? AND type = ?
    GROUP BY date_of_the_month
    ORDER BY date_of_the_month
    `;

    const result = await db.getAllAsync<MonthlyChartRow>(
      query,
      startOfTheMonth,
      endOfTheMonth,
      transactionType,
    );

    setChartKey((prev) => prev + 1);

    setChartData(
      processChartData(
        result,
        transactionType,
        Period.MONTHLY,
        new Date(endOfTheMonth),
      ),
    );
  };

  const getYearlyData = async () => {
    const { startOfTheYear, endOfTheYear } = yearlyRange(currentDate);

    if (endOfTheYear) {
      setCurrentEndDate(new Date(endOfTheYear));
    }

    const query = `
    SELECT strftime('%m',date/1000,'unixepoch') AS month_of_the_year ,SUM(amount) as total FROM Transactions
    WHERE date >= ? AND date <= ? AND type = ?
    GROUP BY month_of_the_year
    ORDER BY month_of_the_year
    `;

    const result = await db.getAllAsync<YearlyChartRow>(
      query,
      startOfTheYear,
      endOfTheYear,
      transactionType,
    );

    setChartKey((prev) => prev + 1);
    setChartData(
      processChartData(
        result,
        transactionType,
        Period.YEARLY,
        new Date(endOfTheYear),
      ),
    );
  };

  useEffect(() => {
    if (chartPeriod === Period.WEEKLY) {
      getWeeklyData();
    }

    if (chartPeriod === Period.MONTHLY) {
      getMonthlyData();
    }

    if (chartPeriod === Period.YEARLY) {
      getYearlyData();
    }
  }, [chartPeriod, transactionType, currentDate]);

  const onPrevBtn = () => {
    switch (chartPeriod) {
      case Period.WEEKLY:
        setCurrentDate((prev) => new Date(prev.setDate(prev.getDate() - 7)));
        break;
      case Period.MONTHLY:
        setCurrentDate((prev) => new Date(prev.setMonth(prev.getMonth() - 1)));
        break;

      case Period.YEARLY:
        setCurrentDate(
          (prev) => new Date(prev.setFullYear(prev.getFullYear() - 1)),
        );
        break;

      default:
        break;
    }
  };

  const onNextBtn = () => {
    switch (chartPeriod) {
      case Period.WEEKLY:
        setCurrentDate((prev) => new Date(prev.setDate(prev.getDate() + 7)));
        break;
      case Period.MONTHLY:
        setCurrentDate((prev) => new Date(prev.setMonth(prev.getMonth() + 1)));
        break;

      case Period.YEARLY:
        setCurrentDate(
          (prev) => new Date(prev.setFullYear(prev.getFullYear() + 1)),
        );
        break;

      default:
        break;
    }
  };

  const getDateRange = () => {
    switch (chartPeriod) {
      case Period.WEEKLY:
        return getWeekDateRange(currentEndDate);
      case Period.MONTHLY:
        return getMonthDateRange(currentDate);
      case Period.YEARLY:
        return getYearDateRange(currentDate);
      default:
        return "";
    }
  };

  return (
    <Card style={{ flexDirection: "column" }}>
      <Text style={{ fontWeight: 700, fontSize: 24 }}>{getDateRange()}</Text>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View>
          <Text style={{ color: "grey" }}>
            {transactionType === TransactionType.INCOME
              ? "Total income"
              : "Total spending"}
          </Text>
          <Text style={{ fontWeight: 800, fontSize: 28, marginBottom: 16 }}>
            ${getTotalAmount(chartData)}
          </Text>
        </View>
        <View style={{ width: 130 }}>
          <Dropdown
            dropdownValue={chartPeriod}
            setDropdownValue={(value) => setChartPeriod(value)}
          />
        </View>
      </View>
      <BarChart
        key={chartKey}
        data={chartData}
        width={width - 120}
        isAnimated
        minHeight={3}
        barWidth={18}
        showGradient
        yAxisTextStyle={{ color: "grey" }}
        xAxisLabelTextStyle={{ color: "grey" }}
        noOfSections={7}
        animationDuration={300}
      />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 16,
          gap: 16,
        }}
      >
        <TouchableOpacity style={{ alignItems: "center" }} onPress={onPrevBtn}>
          <Ionicons name="chevron-back-circle-outline" size={40} color="grey" />
          <Text>
            Prev{" "}
            {chartPeriod === Period.WEEKLY
              ? "week"
              : chartPeriod === Period.MONTHLY
                ? "month"
                : "year"}
          </Text>
        </TouchableOpacity>
        <SegmentedControl
          values={["Income", "Expense"]}
          style={{ flex: 1 }}
          selectedIndex={transactionType === TransactionType.INCOME ? 0 : 1}
          appearance="light"
          onChange={(e) =>
            setTransactionType(
              e.nativeEvent.selectedSegmentIndex === 0
                ? TransactionType.INCOME
                : TransactionType.EXPENSE,
            )
          }
        />
        <TouchableOpacity style={{ alignItems: "center" }} onPress={onNextBtn}>
          <Ionicons
            name="chevron-forward-circle-outline"
            size={40}
            color="grey"
          />
          <Text>
            Next{" "}
            {chartPeriod === Period.WEEKLY
              ? "week"
              : chartPeriod === Period.MONTHLY
                ? "month"
                : "year"}
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
};

export default Chart;
