import { Text, StyleSheet } from "react-native";

function TitleComponent({ children }) {
  return <Text style={styles.titleText}>{children}</Text>;
}

const styles = StyleSheet.create({
  titleText: {
    color: "white",
    fontSize: 24,
    fontFamily: "open-sans-bold",
    textAlign: "center",
    borderWidth: 2,
    borderColor: "white",
    marginBottom: 48,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
});

export default TitleComponent;
