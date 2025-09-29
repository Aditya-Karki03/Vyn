import { Button, StyleSheet, View } from "react-native";

type Props = {
  title: string;
};

function ButtonElement({ title }: Props) {
  return (
    <View style={styles.container}>
      <Button title={title} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "red",
  },
  button: {
    backgroundColor: "blue",
    width: "90%",
    borderRadius: 50,
  },
});
export default ButtonElement;
