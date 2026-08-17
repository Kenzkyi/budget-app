import { ActivityIndicator, View } from "react-native";

const Fallback = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#000" animating />
    </View>
  );
};

export default Fallback;
