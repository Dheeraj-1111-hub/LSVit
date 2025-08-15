import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  ScrollView,
  Image,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { API_BASE_URL } from "../../config/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
 
const { width } = Dimensions.get("window");

export default function OTPVerificationScreen() {
  const { phone } = useLocalSearchParams();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);
  const [timer, setTimer] = useState(299);
  const [verifying, setVerifying] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleChange = (text, index) => {
    if (text.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) inputs.current[index + 1]?.focus();
  };

  const handleVerify = async () => {
  const enteredOtp = otp.join("");
  if (enteredOtp.length !== 6) {
    return Alert.alert("Invalid OTP", "Please enter the full 6-digit code.");
  }

  setVerifying(true);
  try {
    // Step 1: Verify OTP
    const res = await fetch(`${API_BASE_URL}/api/auth/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp: enteredOtp }),
    });

    let data;
    const contentType = res.headers.get("content-type");

    // Parse depending on content type
    if (contentType && contentType.includes("application/json")) {
      data = await res.json();
    } else {
      const textData = await res.text();
      console.warn("Non-JSON response from /verify:", textData);
      data = { message: textData }; // wrap text in object
    }

    setVerifying(false);

    if (!res.ok) {
      return Alert.alert("❌ Verification Failed", data.message || "Invalid OTP");
    }

    // Step 2: Create or login user in backend
    const createUserRes = await fetch(
      "https://a1678584396a.ngrok-free.app/users/login-or-register",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone_number: phone,
          name: data.user?.name || "",
          email: data.user?.email || ""
        }),
      }
    );

    let createUserData;
    const createUserType = createUserRes.headers.get("content-type");
    if (createUserType && createUserType.includes("application/json")) {
      createUserData = await createUserRes.json();
    } else {
      const textData = await createUserRes.text();
      console.warn("Non-JSON response from /login-or-register:", textData);
      createUserData = { message: textData };
    }

    if (!createUserRes.ok) {
      console.warn("Create User API error:", createUserData);
    }

    // Step 3: Save session
    await AsyncStorage.setItem(
      "session",
      JSON.stringify({
        token: data.token,
        phone: data.user?.phone,
        user_id: createUserData.user_id || null
      })
    );
    await AsyncStorage.setItem("onboardingComplete", "false");

    // Step 4: Navigate
    Alert.alert("✅ Verified", data.message || "OTP verified successfully");
    router.replace("/(initial)/Goals");

  } catch (err) {
    setVerifying(false);
    console.error("Error verifying OTP:", err);
    Alert.alert("Server Error", "Could not verify OTP");
  }
};




  const handleResendCode = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (res.ok) {
        Alert.alert("✅ Code Sent", "A new OTP has been sent to your phone.");
        setOtp(["", "", "", "", "", ""]);
        inputs.current[0]?.focus();
        setTimer(299);
      } else {
        Alert.alert("❌ Error", data.message || "Failed to resend OTP.");
      }
    } catch (err) {
      Alert.alert("Server Error", "Could not resend OTP.");
    }
  };

  return (
    <ScrollView style={styles.container}>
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
        <Text style={styles.title}>Verify Your Phone</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to your phone
        </Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(el) => (inputs.current[index] = el)}
              style={styles.otpInput}
              maxLength={1}
              keyboardType="number-pad"
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              autoFocus={index === 0}
            />
          ))}
        </View>

        <Text style={styles.timerText}>
          Code expires in <Text style={styles.timer}>{formatTime(timer)}</Text>
        </Text>

        <TouchableOpacity
          style={styles.verifyBtn}
          onPress={handleVerify}
          disabled={verifying}
        >
          <Icon name="check-circle" size={22} color="#fff" />
          <Text style={styles.btnText}>
            {verifying ? "Verifying..." : "Verify & Continue"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkBtn} onPress={handleResendCode}>
          <Icon name="refresh" size={18} color="#00f5ff" />
          <Text style={styles.linkText}>Resend Code</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d0d", paddingHorizontal: 20 },
  header: {
    backgroundColor: "#1a1a1a",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    marginBottom: 20,
  },
  logoImage: { width: 72, height: 72, marginBottom: 12, borderRadius: 50 },
  appTitle: { fontSize: 24, fontWeight: "bold", color: "#f2f2f2" },
  tagline: { fontSize: 13, color: "#aaa" },
  card: {
    backgroundColor: "#1f1f1f",
    borderRadius: 18,
    paddingVertical: 30,
    paddingHorizontal: 24,
    marginTop: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#bbb",
    textAlign: "center",
    marginBottom: 26,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    gap: 4,
  },
  otpInput: {
    width: (width - 80 - 20) / 6,
    height: 50,
    backgroundColor: "#2c2c2e",
    borderRadius: 10,
    textAlign: "center",
    fontSize: 20,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#555",
  },
  timerText: { color: "#999", fontSize: 13, textAlign: "center", marginBottom: 26 },
  timer: { color: "#00f5ff", fontWeight: "bold" },
  verifyBtn: {
    flexDirection: "row",
    backgroundColor: "#6a0dad",
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  btnText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  linkBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    gap: 6,
  },
  linkText: { color: "#ccc", fontSize: 14, textDecorationLine: "underline" },
});
