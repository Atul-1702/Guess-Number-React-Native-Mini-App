import { StyleSheet, View } from "react-native";

function Card({ children }) {
  return <View style={styles.inputContainer}>{children}</View>;
}

const styles = StyleSheet.create({
  inputContainer: {
    backgroundColor: "#a20754ff",
    borderRadius: 8,
    padding: 16,
    elevation: 4,
    shadowColor: "black",
    shadowOffset: { width: 5, height: 5 },
    shadowRadius: 12,
    shadowOpacity: 0.5,
    alignItems: "center",
  },
});

export default Card;
