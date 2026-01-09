import { View, Text, Pressable, StyleSheet } from "react-native";

function PrimaryButtonComponent({ children, onPressFunc, direction }) {
  return (
    <View style={styles.outerButtonContainer}>
      <Pressable
        onPress={onPressFunc.bind(this, direction)}
        android_ripple={{
          color: "rgba(255, 255, 255, 0.4)",
          foreground: true,
        }}
        style={styles.innerButtonContainer}
      >
        <Text style={styles.buttonText}>{children}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  outerButtonContainer: {
    marginBottom: 8,
    flex: 1,
  },
  innerButtonContainer: {
    backgroundColor: "#720",
    overflow: "hidden",
    borderRadius: 16,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default PrimaryButtonComponent;
