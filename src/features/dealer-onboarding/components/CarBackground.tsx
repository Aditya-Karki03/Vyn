import CustomBottomSheet from "@/src/components/common/CustomBottomSheet";
import LanguageBox from "@/src/components/common/LangaugeBox";
import { Image, StyleSheet, View } from "react-native";

function CarBackground() {
  const languages = [
    {
      language: "हिंदी",
      letter: "अ",
    },
    {
      language: "English",
      letter: "A",
    },
  ];
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("../../../../assets/images/multipleTrucks.png")}
      />
      <View style={styles.bottomSheetContainer}>
        <CustomBottomSheet>
          {languages.map((language) => (
            <LanguageBox
              key={language.letter}
              language={language.language}
              letter={language.letter}
            />
          ))}
        </CustomBottomSheet>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFDFD",
  },
  image: {
    width: "100%",
    height: 420,
  },
  bottomSheetContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  button: {
    backgroundColor: "lightblue",
    width: "90%",
  },
});

export default CarBackground;
