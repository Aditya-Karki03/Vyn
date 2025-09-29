import { useNavigation } from "@react-navigation/native";
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  StyleSheet,
  View,
} from "react-native";

function SplashScreen() {
  const navigation = useNavigation();
  const slideAnimation = useRef(new Animated.Value(0)).current;
  const fadeAnimation = useRef(new Animated.Value(0)).current;

  const widthVal = Dimensions.get("screen").width;
  useEffect(() => {
    // truck sliding animation repeating - seamless loop
    slideAnimation.setValue(-190);

    Animated.loop(
      Animated.timing(slideAnimation, {
        toValue: widthVal + 100,
        duration: 3000,
        easing: Easing.bezier(0.8, 0, 0, 0.8), // custom easing curve
        useNativeDriver: true,
      })
    ).start();

    // Navigate to next screen after splash duration
    const timer = setTimeout(() => {
      navigation.navigate("Language" as never);
    }, 1850); // 4 seconds

    return () => clearTimeout(timer);
  }, [slideAnimation, widthVal, navigation]);
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("../../../../assets/images/VyngoLogo.png")}
      />
      <Animated.View style={{ transform: [{ translateX: slideAnimation }] }}>
        <Image
          style={{ ...styles.truckImage }}
          source={require("../../../../assets/videos/truckVideo.png")}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#FDFDFD",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  //   secondContainer: {
  //     width: "100%",
  //     height: 20,
  //     textAlign: "center",
  //     justifyContent: "center",
  //     alignItems: "center",
  //     borderWidth: 3,
  //     borderColor: "red",
  //   },
  truckImage: {
    width: 70,
    height: 70,
    position: "absolute",
    bottom: 0,
    top: 120,
    left: 0,
    right: 0,
    textAlign: "center",
    // marginTop: 20,
  },
});

export default SplashScreen;

// import React, { useEffect, useRef } from "react";
// import { Animated, StyleSheet, View } from "react-native";

// function SplashScreen() {
//   const translate = useRef(new Animated.Value(0)).current;
//   // in the middle of the screen it should slow down
//   // lets make it infinitely moving
//   useEffect(() => {
//     Animated.timing(translate, {
//       toValue: 240,
//       isInteraction: true,
//       delay: 2000,
//       duration: 1000,
//       useNativeDriver: true,
//     }).start();
//   }, [translate]);
//   return (
//     <View style={styles.container}>
//       <Animated.View
//         style={{ ...styles.box, transform: [{ translateX: translate }] }}
//       ></Animated.View>
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     width: "100%",
//     backgroundColor: "#FDFDFD",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   box: {
//     width: 100,
//     height: 100,
//     backgroundColor: "red",
//     overflow: "hidden",
//   },
// });

// export default SplashScreen;
