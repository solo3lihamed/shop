import { useEffect } from "react";
import { router } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

export default function Index() {
  useEffect(() => {
    // Redirect to tabs after a brief moment
    const timer = setTimeout(() => {
      router.replace("/(tabs)/home");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        entering={FadeIn.duration(800)}
        exiting={FadeOut.duration(400)}
        style={styles.content}
      >
        <View style={styles.logoContainer}>
          <Text style={styles.emoji}>🍕</Text>
        </View>
        <Text style={styles.title}>FoodDelivery</Text>
        <Text style={styles.subtitle}>Delicious food, delivered fast</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoContainer: {
    width: 96,
    height: 96,
    backgroundColor: 'white',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emoji: {
    fontSize: 36,
  },
  title: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#fed7aa',
    fontSize: 18,
  },
});
