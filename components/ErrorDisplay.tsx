import { Text, View } from "react-native";

const ErrorDisplay = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ color: "red" }}>
        Something went wrong, please try again
      </Text>
    </View>
  );
};

export default ErrorDisplay;
