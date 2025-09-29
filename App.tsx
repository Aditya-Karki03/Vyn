import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppRegistry, StyleSheet, View } from "react-native";
import CarBackground from "./src/features/dealer-onboarding/components/CarBackground";
import SplashScreen from "./src/features/dealer-onboarding/screens/SplashScreen";
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "gray",
    justifyContent: "center",
    alignItems: "center",
  },
});

function HomeScreen() {
  return (
    <View style={styles.container}>
      <SplashScreen />
    </View>
  );
}

const RootStack = createNativeStackNavigator({
  screens: {
    Home: HomeScreen,
    Language: CarBackground,
  },
  screenOptions: {
    headerShown: false,
  },
});
const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}

AppRegistry.registerComponent("main", () => App);
