// app/learningPath.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView, Platform, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { MotiView } from "moti";
import { MaterialIcons } from "@expo/vector-icons";
import { format, addDays } from "date-fns";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BACKGROUND_COLOR = "#0f172a";

const gradients = [
  ["#7c3aed", "#a78bfa"],
  ["#2563eb", "#60a5fa"],
  ["#059669", "#34d399"]
];

const learningPaths = {
  beginner: { title: "Beginner Path", modules: ["Introduction", "Core Concepts", "Basic Exercises"] },
  intermediate: { title: "Intermediate Path", modules: ["Advanced Concepts", "Applied Practice", "Case Studies"] },
  advanced: { title: "Advanced Path", modules: ["Specialized Topics", "Real-World Projects", "Capstone"] }
};

const durationDays = { "2w": 14, "1m": 30, "3m": 90 };

export default function LearningPlanScreen() {
  const { path, duration, name } = useLocalSearchParams<{ path?: string; duration?: string; name?: string }>();
  const router = useRouter();

  const plan = learningPaths[path as keyof typeof learningPaths] || learningPaths.beginner;
  const totalDays = durationDays[duration as keyof typeof durationDays] || 14;
  const daysPerModule = Math.floor(totalDays / plan.modules.length);
  const today = new Date();

  const handleStartLearning = async () => {
    await AsyncStorage.setItem("onboardingComplete", "true");
    router.replace("/(tabs)/Home");
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 100 }}
        >
          
          <Text style={styles.headerTitle}>
            Your {plan.title}
          </Text>
          <Text style={styles.sectionDescription}>
            Completion Time:{" "}
            {duration === "2w" ? "2 Weeks" : duration === "1m" ? "1 Month" : "3 Months"}
          </Text>
        </MotiView>

        {/* Timeline */}
        {plan.modules.map((module, i) => {
          const startDate = addDays(today, i * daysPerModule);
          const endDate = addDays(startDate, daysPerModule - 1);
          const isLast = i === plan.modules.length - 1;
          const gradient = gradients[i % gradients.length];

          return (
            <MotiView
              key={i}
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 200 + i * 150 }}
              style={{ position: "relative" }}
            >
              {!isLast && <View style={styles.timelineLine} />}
              <View style={styles.timelineDot} />

              <LinearGradient colors={gradient} style={styles.card}>
                
                <View style={{ flex: 1, marginLeft: 25 }}>
                  <Text style={styles.cardTitle}>{module}</Text>
                  <Text style={styles.cardDescription}>
                    {format(startDate, "MMM dd")} → {format(endDate, "MMM dd")}
                  </Text>
                  <View style={styles.progressBarContainer}>
                    <View style={[styles.progressBar, { width: "0%" }]} />
                  </View>
                  <Text style={styles.smallNote}>
                    {daysPerModule} days of dedicated learning
                  </Text>
                </View>
              </LinearGradient>
            </MotiView>
          );
        })}

        {/* Tip */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 300 + plan.modules.length * 150 }}
          style={styles.tipCard}
        >
          <MaterialIcons name="lightbulb" size={18} color="#facc15" style={{ marginRight: 6 }} />
          <Text style={styles.tipText}>
            Consistency matters more than intensity—focus on steady progress.
          </Text>
        </MotiView>

        {/* Start Button */}
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 500 }}
        >
          <TouchableOpacity onPress={handleStartLearning} activeOpacity={0.85}>
            <LinearGradient
              colors={["#7c3aed", "#a78bfa"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.continueButton}
            >
              <Text style={styles.continueButtonText}>Start Learning</Text>
              <MaterialIcons name="arrow-forward" size={20} color="white" style={{ marginLeft: 6 }} />
            </LinearGradient>
          </TouchableOpacity>
        </MotiView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    paddingTop: Platform.OS === "ios" ? 50 : 40,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 50,
  },
  welcomeText: {
    fontSize: 16,
    color: "#cbd5e1",
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  sectionDescription: {
    color: "#9ca3af",
    marginBottom: 20,
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 40,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  cardDescription: {
    marginTop: 4,
    color: "#f3f4f6",
    fontSize: 13,
  },
  smallNote: {
    marginTop: 4,
    color: "#e0e7ff",
    fontSize: 12,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 3,
    marginTop: 8,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#fff",
    borderRadius: 3,
  },
  tipCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(31,41,55,0.8)",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  tipText: {
    color: "#f3f4f6",
    fontSize: 14,
  },
  continueButton: {
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: 40,
    shadowColor: "#7c3aed",
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  continueButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  timelineLine: {
    position: "absolute",
    left: 20,
    top: 40,
    bottom: -20,
    width: 2,
    backgroundColor: "#475569",
  },
  timelineDot: {
    position: "absolute",
    left: 11,
    top: 35,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#7c3aed",
    zIndex: 2,
  },
});
