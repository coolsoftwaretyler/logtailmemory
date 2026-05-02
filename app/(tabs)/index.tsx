import { Pressable, StyleSheet } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { logtail } from "@/lib/logtail";
import { useEffect, useRef } from "react";

// ~500KB string: 500 * 1024 chars of "x"
const LARGE_PAYLOAD = "x".repeat(500 * 1024);

export default function HomeScreen() {
  const handleSendLog = () => {
    logtail.info("Hello from Logtail!", {
      source: "home-screen",
      timestamp: new Date().toISOString(),
      blob: LARGE_PAYLOAD,
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      logtail.info("Home screen loaded", {
        source: "home-screen",
        timestamp: new Date().toISOString(),
        blob: LARGE_PAYLOAD,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>
      <Pressable style={styles.button} onPress={handleSendLog}>
        <ThemedText type="defaultSemiBold" style={styles.buttonText}>
          Send Test Log
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFFFFF",
  },
});
