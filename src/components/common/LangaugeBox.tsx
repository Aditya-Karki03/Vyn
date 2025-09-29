import { StyleSheet, Text, View } from "react-native";

type Props = {
  language: string;
  letter: string;
};

function LanguageBox({ language, letter }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.languageContainer}>
        <Text style={styles.textLanguage}>{language}</Text>
      </View>
      <View style={styles.letterContainer}>
        <Text style={styles.textContainer}>{letter}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 150,
    width: 150,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "black",
  },
  languageContainer: {
    textAlign: "left",
    paddingLeft: 8,
    paddingTop: 8,
  },
  textLanguage: {
    color: "#000",
    fontSize: 20,
  },
  letterContainer: {
    flex: 1,
    position: "relative",
  },
  textContainer: {
    color: "lightgray",
    position: "absolute",
    right: 1,
    top: 0,
    bottom: 0,
    fontSize: 100,
  },
});

export default LanguageBox;
