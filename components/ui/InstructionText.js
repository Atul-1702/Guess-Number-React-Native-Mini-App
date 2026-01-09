import { StyleSheet, Text } from "react-native";

function InstructionText({ children }) {
  return <Text style={styles.inputLabelText}>{children}</Text>;
}

const styles = StyleSheet.create({
  inputLabelText: {
    color: "#DDB52F",
    fontFamily: "open-sans-bold",
    fontSize: 24,
  },
});

export default InstructionText;
