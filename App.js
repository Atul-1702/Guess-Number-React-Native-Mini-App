import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import StartGameScreen from "./screens/StartGameScreen";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import GameScreen from "./screens/GameScreen";
import { SafeAreaView } from "react-native-safe-area-context";
import GameOver from "./screens/GameOver";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

SplashScreen.preventAutoHideAsync();
export default function App() {
  const [pickedNumber, setPickedNumber] = useState();
  const [isGameOver, setIsGameOver] = useState(false);
  const [rounds, setRounds] = useState([]);

  const [isFontLoaded] = useFonts({
    "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
    "open-sans-bold": require("./assets/fonts/OpenSans-Bold.ttf"),
  });

  useEffect(() => {
    if (isFontLoaded) {
      SplashScreen.hideAsync();
    }
  }, [isFontLoaded]);

  if (!isFontLoaded) {
    return null;
  }

  function onConfirmPickedNumber(val) {
    setPickedNumber(val);
  }
  function onPlayAgain() {
    setIsGameOver(false);
    setRounds([]);
    setPickedNumber(undefined);
  }
  let screen = <StartGameScreen confirmNumber={onConfirmPickedNumber} />;

  if (pickedNumber && !isGameOver) {
    screen = (
      <GameScreen
        userPickedNumber={pickedNumber}
        setIsGameOver={setIsGameOver}
        rounds={rounds}
        setRounds={setRounds}
      />
    );
  }
  if (isGameOver) {
    screen = (
      <GameOver
        userPickedNumber={pickedNumber}
        totalRounds={rounds.length}
        onPlayAgain={onPlayAgain}
      />
    );
  }
  return (
    <SafeAreaView style={styles.rootScreen}>
      <LinearGradient
        colors={["#770840ff", "#DDB52F"]}
        style={styles.rootScreen}
      >
        <ImageBackground
          source={require("./assets/background.jpg")}
          resizeMode="cover"
          style={styles.rootScreen}
          imageStyle={styles.backgroundImageStyle}
        >
          {screen}
        </ImageBackground>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1,
  },
  backgroundImageStyle: {
    opacity: 0.5,
  },
});
