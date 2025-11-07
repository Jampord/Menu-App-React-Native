import { StyleSheet, Text, View } from "react-native";
import React from "react";

const List = ({ data, steps }) => {
  return data.map((data, index) => (
    <View key={data} style={styles.listItem}>
      <Text style={styles.itemText}>{`${steps ? `${index + 1}. ` : ""} ${data}`}</Text>
    </View>
  ));
};

export default List;

const styles = StyleSheet.create({
  listItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginVertical: 4,
    marginHorizontal: 24,
    backgroundColor: "#1e2a59",
  },
  itemText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#849fea",
  },
});
