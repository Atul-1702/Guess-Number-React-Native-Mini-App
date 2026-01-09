import { Text, View, Image, StyleSheet, FlatList } from "react-native";
import TitleComponent from "../components/ui/Title";
import PrimaryButtonComponent from "../components/ui/PrimaryButton";

function GameOver({ userPickedNumber, totalRounds, onPlayAgain }) {
  return (
    <View style={styles.rootContainer}>
      <TitleComponent>Game Over!</TitleComponent>
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={require("../assets/success.png")} />
      </View>
      <Text style={styles.summaryText}>
        You have taken <Text style={styles.highlightText}>{totalRounds}</Text>{" "}
        rounds to guess the number{" "}
        <Text style={styles.highlightText}>{userPickedNumber}</Text>
      </Text>
      <View style={styles.button}>
        <PrimaryButtonComponent onPressFunc={onPlayAgain}>
          Play Again
        </PrimaryButtonComponent>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 3,
    borderColor: "#520707ff",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  summaryText: {
    fontFamily: "open-sans",
    fontSize: 24,
    textAlign: "center",
    marginVertical: 24,
  },
  highlightText: {
    fontFamily: "open-sans-bold",
    color: "#970505ff",
  },
  button: {
    width: "80%",
  },
});

export default GameOver;
