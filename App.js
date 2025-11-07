import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import CategoriesScreen from "./screens/CategoriesScreen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import MealsOverviewScreen from "./screens/MealsOverviewScreen";
import MealDetailsScreen from "./screens/MealDetailsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="inverted" />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Categories"
            screenOptions={{
              headerStyle: { backgroundColor: "#050c1d" },
              headerTintColor: "white",
              contentStyle: { backgroundColor: "#0f172a" },
            }}
          >
            <Stack.Screen
              name="Categories"
              component={CategoriesScreen}
              options={{
                title: "All Categories",
                // headerStyle: { backgroundColor: "#050c1d" },
                // headerTintColor: "white",
                // contentStyle: { backgroundColor: "#0f172a" },
              }}
            />
            <Stack.Screen
              name="Meals"
              component={MealsOverviewScreen}
              // options={({ navigation, route }) => {
              //   const categoryId = route.params.CategoryId;

              //   return {
              //     title: categoryId,
              //   };
              // }}
            />
            <Stack.Screen name="MealDetails" component={MealDetailsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
