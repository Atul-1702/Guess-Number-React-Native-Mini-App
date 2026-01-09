import { View, Text, StyleSheet, Button, Alert, FlatList } from "react-native";
import TitleComponent from "../components/ui/Title";
import NumberContainerComponent from "./../components/game/NumberContainer";
import PrimaryButtonComponent from "./../components/ui/PrimaryButton";
import Card from "./../components/ui/card";
import InstructionText from "../components/ui/InstructionText";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import GuessContainer from "../components/game/GuessContainer";

function GameScreen({ userPickedNumber, setIsGameOver, setRounds, rounds }) {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [random, setRandom] = useState("-");

  useEffect(() => {
    guessNumber("");
  }, []);

  function guessNumber(direction) {
    if (direction == "-" && random < userPickedNumber) {
      Alert.alert("Invalid direction", "Number is greater.", [
        {
          text: "Ok",
          style: "destructive",
        },
      ]);
      return;
    }

    if (direction == "+" && random > userPickedNumber) {
      Alert.alert("Invalid direction", "Number is smaller.", [
        {
          text: "Ok",
          style: "destructive",
        },
      ]);
      return;
    }
    let randomValue = Math.floor(Math.random() * (max - min)) + min;
    if (max == 100 && min == 1 && randomValue == userPickedNumber) {
      guessNumber("");
    }

    if (randomValue < userPickedNumber) {
      setMin(randomValue + 1);
    } else {
      if (randomValue > userPickedNumber) {
        setMax(randomValue - 1);
      } else {
        setIsGameOver(true);
      }
    }

    if (max - min <= 1) {
      randomValue = userPickedNumber;
      setIsGameOver(true);
    }
    console.log(max, min);
    setRandom(randomValue);
    setRounds((prev) => [randomValue, ...prev]);
  }

  return (
    <View style={styles.gameScreenContainer}>
      <TitleComponent>Welcome to Game Screen</TitleComponent>
      <NumberContainerComponent>{random}</NumberContainerComponent>
      <Card>
        <InstructionText>Guess is high or low</InstructionText>
        <View style={styles.buttonContainer}>
          <PrimaryButtonComponent
            style={styles.buttonComponent}
            onPressFunc={guessNumber}
            direction={"-"}
          >
            <Ionicons name={"remove"} size={24} color="white" />
          </PrimaryButtonComponent>
          <PrimaryButtonComponent
            style={styles.buttonComponent}
            onPressFunc={guessNumber}
            direction={"+"}
          >
            <Ionicons name={"add"} size={24} color="white" />
          </PrimaryButtonComponent>
        </View>
      </Card>

      <View style={styles.flatListContainer}>
        <FlatList
          data={rounds}
          renderItem={({ item, index }) => (
            <GuessContainer
              roundNo={-(index - rounds.length)}
              randomValue={item}
            ></GuessContainer>
          )}
          keyExtractor={(item) => item}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gameScreenContainer: {
    flex: 1,
    marginTop: 50,
    marginHorizontal: 16,
    alignItems: "center",
  },

  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
    width: "100%",
    marginTop: 18,
  },
  buttonComponent: {
    flex: 1,
  },
  flatListContainer: {
    flex: 1,
    overflow: "scroll",
    marginTop: 24,
  },
});

export default GameScreen;
