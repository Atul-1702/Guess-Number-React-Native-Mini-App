import { StyleSheet, View, Text } from "react-native";

function GuessContainer({ roundNo, randomValue }) {
  return (
    <View style={styles.guessContainer}>
      <Text style={styles.guessText}>#{roundNo}</Text>
      <Text style={styles.guessText}>{randomValue}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  guessContainer: {
    marginVertical: 8,
    borderRadius: 40,
    borderWidth: 1,
    backgroundColor: "#c7910a",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    width: 250,
  },
  guessText: {
    fontFamily: "open-sans-bold",
    fontSize: 18,
    color: "#750404",
  },
});

export default GuessContainer;
