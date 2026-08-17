import Chart from "@/components/Chart";
import TransactionList from "@/components/TransactionList";
import Ionicons from "@expo/vector-icons/Ionicons";
import { BlurView } from "expo-blur";
import { useSQLiteContext } from "expo-sqlite";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const insets = useSafeAreaInsets();
  const db = useSQLiteContext();

  return (
    <>
      <ScrollView
        contentContainerStyle={{
          paddingTop: (Platform.OS === "ios" ? 110 : 0) + insets.top,
          paddingBottom: 110,
          backgroundColor: "#d1d5db" + 40,
        }}
      >
        <Chart />
        <TransactionList />
      </ScrollView>
      <BlurView
        style={styles.blur}
        experimentalBlurMethod="dimezisBlurView"
        intensity={90}
        tint="light"
      >
        <View style={styles.bottomBlurView}>
          <View>
            <Text style={styles.label}>Lifetime savings</Text>
            <Text style={styles.value}>$123,823.50</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.5}
            style={{
              height: 50,
              width: 50,
              borderRadius: 50,
              backgroundColor: "#00000010",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="checkmark-sharp" size={36} color="black" />
          </TouchableOpacity>
        </View>
      </BlurView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d1d5db" + 40,
    paddingVertical: 140,
  },
  blur: {
    width: "100%",
    height: 110,
    borderTopWidth: 1,
    borderColor: "transparent",
    padding: 16,
    position: "absolute",
    bottom: 0,
    backgroundColor: "#00000010",
  },
  bottomBlurView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 14,
    color: "gray",
    fontWeight: 500,
  },
  value: {
    fontWeight: 700,
    fontSize: 28,
  },
});
