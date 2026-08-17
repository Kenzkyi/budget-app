import { Transaction } from "@/types";
import { SQLiteDatabase, useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import ErrorDisplay from "./ErrorDisplay";
import TransactionRenderItem from "./TransactionRenderItem";

const TransactionList = () => {
  const db = useSQLiteContext();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isError, setIsError] = useState(false);

  const fetchTransactions = async (database: SQLiteDatabase) => {
    const query = `
      SELECT Transactions.amount, categories.name as category, Transactions.date, Transactions.type, Transactions.description, Transactions.id FROM Transactions 
      INNER JOIN categories
      ON Transactions.category_id = categories.id
      LIMIT 20
      `;
    try {
      const reslut = await database.getAllAsync<Transaction>(query);
      setTransactions(reslut);
    } catch (error) {
      console.log(error);
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchTransactions(db);
  }, []);

  if (isError) {
    return <ErrorDisplay />;
  }
  return (
    <>
      {transactions.map((item: any, index: number) => (
        <TransactionRenderItem key={index} item={item} />
      ))}
    </>
  );
};

export default TransactionList;
