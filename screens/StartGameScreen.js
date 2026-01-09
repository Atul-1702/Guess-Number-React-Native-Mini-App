import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import PrimaryButtonComponent from "../components/ui/PrimaryButton";
import { useState } from "react";
import TitleComponent from "./../components/ui/Title";
import Card from "../components/ui/card";
import InstructionText from "../components/ui/InstructionText";

function StartGameScreen({ confirmNumber }) {
  const [enteredValue, setEnteredValue] = useState("");

  function onInputTextChanged(text) {
    setEnteredValue(text);
  }
  function resetInputText() {
    setEnteredValue("");
  }

  function onPressFunc() {
    const value = Number(enteredValue);

    if (isNaN(value) || value <= 0) {
      Alert.alert(
        "Invalid number.",
        "Entered value must be between 0 to 100.",
        [
          {
            text: "Ok",
            style: "destructive",
            onPress: resetInputText,
          },
        ]
      );
      return;
    }

    confirmNumber(value);
  }

  return (
    <View style={styles.outerInputContainer}>
      <TitleComponent>Guess My Number</TitleComponent>
      <Card>
        <InstructionText>Enter a Number</InstructionText>
        <TextInput
          style={styles.inputField}
          maxLength={2}
          keyboardType="number-pad"
          autoCapitalize={false}
          autoCorrect={false}
          value={enteredValue}
          onChangeText={onInputTextChanged}
        />
        <View style={styles.buttonContainer}>
          <PrimaryButtonComponent
            style={styles.buttonComponent}
            onPressFunc={resetInputText}
          >
            Reset
          </PrimaryButtonComponent>
          <PrimaryButtonComponent
            style={styles.buttonComponent}
            onPressFunc={onPressFunc}
          >
            Start
          </PrimaryButtonComponent>
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  outerInputContainer: {
    marginTop: 100,
    marginHorizontal: 24,
    alignItems: "center",
  },

  inputField: {
    width: 50,
    borderBottomWidth: 2,
    borderBottomColor: "#DDB52F",
    fontSize: 32,
    fontWeight: "bold",
    color: "#DDB52F",
    marginBottom: 24,
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
    width: "100%",
  },
  buttonComponent: {
    flex: 1,
  },
});

export default StartGameScreen;
