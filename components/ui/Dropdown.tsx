import { PERIODS } from "@/constants";
import { Period } from "@/types";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Dropdown as DropdownComponent } from "react-native-element-dropdown";

const Dropdown = ({
  dropdownValue,
  setDropdownValue,
}: {
  dropdownValue: Period;
  setDropdownValue: (value: Period) => void;
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const renderLabel = () => {
    return (
      <Text style={[styles.label, isFocused && { color: "blue" }]}>
        Select Period
      </Text>
    );
  };
  return (
    <View>
      {renderLabel()}
      <DropdownComponent
        data={PERIODS}
        labelField={"label"}
        valueField={"value"}
        style={[styles.dropdown, isFocused && { borderColor: "blue" }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        placeholder={!isFocused ? "Select item" : "..."}
        value={dropdownValue}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={(item) => {
          setDropdownValue(item.value);
          setIsFocused(false);
        }}
        renderLeftIcon={() => (
          <Ionicons
            name="stopwatch-outline"
            style={styles.icon}
            size={16}
            color={isFocused ? "blue" : "black"}
          />
        )}
        containerStyle={{ borderRadius: 8 }}
      />
    </View>
  );
};

export default Dropdown;

const styles = StyleSheet.create({
  dropdown: {
    height: 35,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: -10,
    top: -7,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 10,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
});
