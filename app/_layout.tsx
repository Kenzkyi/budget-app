import Fallback from "@/components/Fallback";
import { migrateDbIfNeeded } from "@/utils/db";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { Suspense } from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle={"dark-content"} />
      <SafeAreaProvider>
        <Suspense fallback={<Fallback />}>
          <SQLiteProvider
            databaseName="budgetApp.db"
            useSuspense
            onInit={migrateDbIfNeeded}
          >
            <Stack
              screenOptions={{
                headerTitle: "Budget Buddy",
                headerBlurEffect: "light",
                headerLargeTitleEnabled: true,
              }}
            />
          </SQLiteProvider>
        </Suspense>
      </SafeAreaProvider>
    </>
  );
}
