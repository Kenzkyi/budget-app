import { CATEGORIES } from "@/constants";
import { TransactionRenderItemProps, TransactionType } from "@/types";
import Ionicons from "@expo/vector-icons/Ionicons";
import dayjs from "dayjs";
import React from "react";
import { Text, View } from "react-native";
import Card from "./ui/Card";

const TransactionRenderItem = ({
  item,
}: {
  item: TransactionRenderItemProps;
}) => {
  const isIncome = item?.type === TransactionType.INCOME;
  return (
    <Card>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          gap: 12,
          paddingHorizontal: 12,
        }}
      >
        <View style={{ width: "46%", gap: 4 }}>
          <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
            {isIncome ? (
              <Ionicons name="add-circle-sharp" size={24} color="green" />
            ) : (
              <Ionicons name="remove-circle" size={24} color="red" />
            )}
            <Text style={{ fontWeight: 800, fontSize: 24 }}>
              ${item?.amount || 0}
            </Text>
          </View>
          <View
            style={{
              borderRadius: 16,
              backgroundColor: CATEGORIES[item?.category || ""]?.color,
              justifyContent: "center",
              alignItems: "center",
              padding: 4,
              alignSelf: "flex-start",
              paddingHorizontal: 12,
            }}
          >
            <Text style={{ fontSize: 14 }}>
              {CATEGORIES[item?.category || ""]?.icon} {item?.category || ""}
            </Text>
          </View>
        </View>
        <View style={{ width: "54%", gap: 8 }}>
          <Text style={{ fontWeight: 700, fontSize: 18 }}>
            {item?.description || ""}
          </Text>
          <Text style={{ fontWeight: 500 }}>
            Transaction Number {item?.id || ""}
          </Text>
          <Text style={{ color: "grey", fontWeight: 500 }}>
            {dayjs(item?.date || new Date()).format("ddd MMM DD YYYY")}
          </Text>
        </View>
      </View>
    </Card>
  );
};

export default TransactionRenderItem;
