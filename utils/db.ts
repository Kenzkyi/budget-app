import { CATEGORIES } from "@/constants";
import { SQLiteDatabase } from "expo-sqlite";

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const result = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version",
  );
  const currentVersion = result?.user_version ?? 0;
  if (currentVersion >= 1) return;

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name VARCHAR(50) NOT NULL,
      type VARCHAR(10) CHECK (TYPE IN ('Expense', 'Income'))
    );
  `);

  await db.withTransactionAsync(async () => {
    for (const [name, { type }] of Object.entries(CATEGORIES)) {
      await db.runAsync(
        "INSERT INTO categories (name, type) VALUES (?, ?)",
        name,
        type,
      );
    }
  });

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS Transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    description VARCHAR(100) NOT NULL,
    date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    type VARCHAR(10) NOT NULL CHECK (TYPE IN ('Expense', 'Income')),
    amount DECIMAL(6,2) NOT NULL,
    category_id INTEGER NOT NULL
    )
    `);

  await db.execAsync(
    `
       insert into Transactions (category_id, amount, date, description, type) values (4, 922.44, '1692165115000', 'accumsan odio curabitur convallis duis consequat dui nec nisi volutpat', 'Income');
insert into Transactions (category_id, amount, date, description, type) values (4, 718.63, '1719490896000', 'quisque ut erat curabitur gravida nisi at nibh in', 'Income');
insert into Transactions (category_id, amount, date, description, type) values (10, 1764.57, '1702045627000', 'rhoncus dui vel sem sed sagittis nam', 'Expense');
insert into Transactions (category_id, amount, date, description, type) values (6, 1671.58, '1786292406000', 'quam sollicitudin vitae consectetuer eget rutrum at lorem integer', 'Expense');
insert into Transactions (category_id, amount, date, description, type) values (7, 237.3, '1782683364000', 'ut tellus nulla ut erat', 'Expense');
insert into Transactions (category_id, amount, date, description, type) values (15, 646.6, '1730623773000', 'diam id ornare imperdiet sapien urna pretium nisl ut volutpat', 'Income');
insert into Transactions (category_id, amount, date, description, type) values (14, 1819.11, '1785901881000', 'sem duis aliquam convallis nunc proin at turpis', 'Income');
insert into Transactions (category_id, amount, date, description, type) values (15, 1297.9, '1779645688000', 'volutpat sapien arcu sed augue aliquam erat volutpat', 'Expense');
insert into Transactions (category_id, amount, date, description, type) values (14, 428.51, '1765514805000', 'risus auctor sed tristique in tempus sit amet', 'Expense');
insert into Transactions (category_id, amount, date, description, type) values (9, 1576.19, '1745530540000', 'velit nec nisi vulputate nonummy maecenas tincidunt lacus at velit', 'Expense');
      `,
  );

  await db.execAsync(`PRAGMA user_version = 1`);
}
