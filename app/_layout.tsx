// app/_layout.tsx
import { Slot, useRouter, useSegments } from "expo-router";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, View } from "react-native";
import { ThemeProvider } from "./context/ThemeContext";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const storedSession = await AsyncStorage.getItem("session");
        if (storedSession) {
          const parsed = JSON.parse(storedSession);
          setSession(parsed);
        }
      } catch (err) {
        console.error("Error checking session:", err);
      } finally {
        setLoading(false); // ✅ always turn off loading
      }
    };

    checkSession();
  }, []);

  useEffect(() => {
    if (!loading) {
      if (!session) {
        router.replace("/(auth)/Signup");
      } else {
        router.replace("/(tabs)/Home");
      }
    }
  }, [loading, session]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <Slot />
    </ThemeProvider>
  
);
}
