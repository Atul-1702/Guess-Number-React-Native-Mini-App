import { View, Text, StyleSheet } from "react-native";

function NumberContainerComponent({ children }) {
  return (
    <View style={styles.numberContainer}>
      <Text style={styles.textContainer}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  numberContainer: {
    borderWidth: 4,
    borderColor: "#DDB52F",
    marginHorizontal: 56,
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderRadius: 12,
    marginBottom: 32,
    width: "70%",
  },
  textContainer: {
    color: "#DDB52F",
    fontWeight: "bold",
    fontSize: 48,
    textAlign: "center",
  },
});

export default NumberContainerComponent;
