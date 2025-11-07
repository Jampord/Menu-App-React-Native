import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import { MEALS } from "../data/dummy-data";
import MealDetails from "../components/MealDetails";
import Subtitle from "../components/MealDetail/Subtitle";
import List from "../components/MealDetail/List";

const MealDetailsScreen = ({ route }) => {
  const mealId = route.params.MealId;

  const selectedMeal = MEALS.find((meal) => meal.id === mealId);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />

      <Text style={styles.title}>{selectedMeal.title}</Text>

      <MealDetails
        duration={selectedMeal.duration}
        complexity={selectedMeal.complexity}
        affordability={selectedMeal.affordability}
        textStyle={styles.detailText}
      />

      <View style={styles.listContainer}>
        <View style={styles.subtitleBorder}>
          <Subtitle>Ingredients</Subtitle>
        </View>
        <List data={selectedMeal.ingredients} />

        <View style={styles.subtitleBorder}>
          <Subtitle>Steps</Subtitle>
        </View>
        <List data={selectedMeal.steps} steps />
      </View>
    </ScrollView>
  );
};

export default MealDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, marginBottom: 16 },
  image: { width: "100%", height: 350 },
  title: { fontWeight: "bold", fontSize: 24, margin: 8, textAlign: "center", color: "white" },
  detailText: { color: "white" },
  listContainer: { width: "80%", alignSelf: "center" },
  subtitleBorder: {
    borderBottomColor: "#849fea",
    borderBottomWidth: 2,
    marginBottom: 8,
  },
});
