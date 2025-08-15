import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  Alert,
  Dimensions,
  ActivityIndicator,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialIcons";
import { API_BASE_URL } from "../../config/api";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

const PRIMARY = "#7c3aed";
const BG = "#0b1020";
const CARD_BG = "#0f1724";

export default function SignupScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (phone.length !== 10 || !/^\d+$/.test(phone)) {
      return Alert.alert(
        "Invalid Number",
        "Please enter a valid 10-digit phone number"
      );
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        // Store phone temporarily for OTP screen
        await AsyncStorage.setItem("tempPhone", phone);

        Alert.alert("Check your phone", data.message || "OTP sent");
        router.push({
          pathname: "/(auth)/otpVerification",
          params: { phone },
        });
      } else {
        Alert.alert("Failed", data.message || `Status ${response.status}`);
      }
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Error", `Unable to connect: ${error?.message || error}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/logo.jpg")}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.appTitle}>LearnSphere</Text>
          <Text style={styles.tagline}>
            AI-powered adaptive learning tailored to you
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.welcomeTitle}>Welcome to LearnSphere</Text>
          <Text style={styles.subText}>
            Personalize your learning path — tell us your phone and we'll get
            you started.
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.prefix}>+91</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                maxLength={10}
                placeholder="Enter your 10-digit number"
                placeholderTextColor="#9aa0b2"
                value={phone}
                onChangeText={setPhone}
              />
            </View>
            <Text style={styles.note}>We'll send a verification code.</Text>
          </View>

          <TouchableOpacity
            style={[styles.continueBtn, loading && { opacity: 0.7 }]}
            onPress={handleContinue}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Icon name="login" size={20} color="#fff" />
                <Text style={styles.btnText}>Continue</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <Text style={styles.termsText}>
          By continuing, you agree to our{" "}
          <Text style={styles.link} onPress={() => Linking.openURL("#")}>
            Terms of Service
          </Text>{" "}
          and{" "}
          <Text style={styles.link} onPress={() => Linking.openURL("#")}>
            Privacy Policy
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  scrollContent: { paddingBottom: 40, paddingHorizontal: 20 },
  header: {
    backgroundColor: CARD_BG,
    alignItems: "center",
    paddingTop: 48,
    paddingBottom: 26,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: "hidden",
    marginBottom: 12,
  },
  logoImage: { width: 72, height: 72, marginBottom: 12, borderRadius: 50 },
  appTitle: { fontSize: 26, fontWeight: "700", color: "#fff" },
  tagline: { fontSize: 13, color: "#aab0c6", marginTop: 4, height: 20 },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 5,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: "#fff",
    marginBottom: 8,
  },
  subText: {
    color: "#c0c6d0",
    textAlign: "center",
    marginBottom: 18,
    lineHeight: 20,
  },
  inputContainer: { marginBottom: 18 },
  label: { color: "#cbd5e1", marginBottom: 8, fontSize: 13 },
  inputWrapper: {
    backgroundColor: "#071226",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderColor: PRIMARY,
    borderWidth: 1,
  },
  prefix: { color: "#fff", fontSize: 16, marginRight: 8 },
  input: { flex: 1, height: 50, color: "#fff", fontSize: 16 },
  note: { color: "#9aa0b2", fontSize: 12, marginTop: 8, textAlign: "center" },
  continueBtn: {
    backgroundColor: PRIMARY,
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16, marginLeft: 8 },
  termsText: {
    color: "#8b93a6",
    textAlign: "center",
    fontSize: 12,
    marginTop: 18,
  },
  link: { color: "#8be9ff", textDecorationLine: "underline" },
});
