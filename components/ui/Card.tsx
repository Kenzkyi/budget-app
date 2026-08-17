import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

const Card = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) => {
  return <View style={[styles.card, style]}>{children}</View>;
};

export default Card;

const styles = StyleSheet.create({
  card: {
    shadowOffset: {
      width: 0,
      height: 6,
    },
    padding: 12,
    shadowOpacity: 0.35,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: "white",
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: "#00000070",
    flexDirection: "row",
    marginBottom: 12,
  },
});
