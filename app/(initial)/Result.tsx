// app/result.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import { MotiView } from "moti";
import * as Haptics from "expo-haptics";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL2 } from "../../config/api"; // adjust path if needed

const PRIMARY_COLOR = "#7c3aed";
const PRIMARY_COLOR_LIGHT = "#a78bfa";
const CARD_BG = "rgba(31,41,55,0.4)";

// Predefined learning paths
const learningPaths = {
  beginner: {
    title: "Beginner Path",
    description: "Covers the fundamentals to build your base knowledge.",
    modules: ["Introduction", "Core Concepts", "Basic Exercises"],
  },
  intermediate: {
    title: "Intermediate Path",
    description: "Enhance your skills with deeper topics and challenges.",
    modules: ["Advanced Concepts", "Applied Practice", "Case Studies"],
  },
  advanced: {
    title: "Advanced Path",
    description: "Master the subject with expert-level insights.",
    modules: ["Specialized Topics", "Real-World Projects", "Capstone"],
  },
};

const durations = [
  { label: "2 Weeks", value: "2w" },
  { label: "4 Weeks", value: "4w" },
  { label: "8 Weeks", value: "8w" },
];

const pacings = [
  { label: "Self-Paced", value: "self" },
  { label: "Fixed Schedule", value: "fixed" },
];

export default function ResultScreen() {
  const { score, total, topic } = useLocalSearchParams<{
    score?: string;
    total?: string;
    topic?: string;
  }>();
  const numericScore = Number(score || 0);
  const totalQuestions = Number(total || 5);
  const percentage = numericScore;

  const router = useRouter();
  const [selectedDuration, setSelectedDuration] = useState<string | null>(null);
  const [selectedPacing, setSelectedPacing] = useState<string | null>(null);
  const [loading, setLoading] = useState(false); // Loader state

  // Determine learning path
  let pathKey: keyof typeof learningPaths = "beginner";
  if (percentage >= 70 && percentage < 90) pathKey = "intermediate";
  if (percentage >= 90) pathKey = "advanced";
  const path = learningPaths[pathKey];

  const handleDurationSelect = (value: string) => {
    setSelectedDuration(value);
    Haptics.selectionAsync();
  };

  const handlePacingSelect = (value: string) => {
    setSelectedPacing(value);
    Haptics.selectionAsync();
  };

  const handleContinue = async () => {
    if (!selectedDuration || !selectedPacing) return;

    setLoading(true); // Show loader
    try {
      const durationMap: Record<string, number> = {
        "2w": 2,
        "4w": 4,
        "8w": 8,
      };
      const durationWeeks = durationMap[selectedDuration] || 0;

      const session = await AsyncStorage.getItem("session");
      if (!session) {
        alert("No user session found");
        setLoading(false);
        return;
      }
      const { user_id } = JSON.parse(session);

      const levelMap: Record<string, string> = {
        beginner: "basic",
        intermediate: "intermediate",
        advanced: "advanced",
      };

      // API call to create course
      const res = await fetch(`${API_BASE_URL2}/course/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id,
          topic: topic || "General",
          level: levelMap[pathKey],
          pacing: selectedPacing,
          duration_weeks: durationWeeks,
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        console.error("Course creation failed:", error);
        alert("Failed to create course");
        return;
      }

      const text = await res.text();
      console.log("Raw response:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        console.error("Response is not valid JSON");
        return;
      }

      // Format new course for MyLearningScreen
      const newCourse = {
        id: data.course_id,
        title: data.title,
        progress: 0,
        totalModules: data.modules_count || 1,
        color: "#7c3aed",
        iconType: "MaterialIcons",
        iconName: "menu-book",
        outline: data.current_module
          ? [
              {
                moduleId: data.current_module.id,
                title: data.current_module.title,
                explanation: data.current_module.goal,
                quiz:
                  data.current_module.quizzes?.map((q: any) => q.question) ||
                  [],
              },
            ]
          : [],
      };

      // Save to AsyncStorage
      const storedCourses = await AsyncStorage.getItem("userCourses");
      let updatedCourses = storedCourses ? JSON.parse(storedCourses) : [];
      if (!updatedCourses.some((c: any) => c.id === newCourse.id)) {
        updatedCourses.push(newCourse);
      }
      await AsyncStorage.setItem("userCourses", JSON.stringify(updatedCourses));
      await AsyncStorage.setItem("lastCreatedCourseId", String(data.course_id));

      // Navigate back to MyLearningScreen
      router.push("/(tabs)/Home");
    } catch (err) {
      console.error("Error creating course:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false); // Hide loader
    }
  };

  return (
    <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Score Display */}
        <MotiView
          from={{ opacity: 0, translateY: 20, scale: 0.9 }}
          animate={{ opacity: 1, translateY: 0, scale: 1 }}
          transition={{ type: "spring", delay: 100 }}
          style={styles.scoreCard}
        >
          <AnimatedCircularProgress
            size={150}
            width={12}
            fill={percentage}
            tintColor={PRIMARY_COLOR}
            backgroundColor="rgba(255,255,255,0.1)"
            lineCap="round"
            rotation={0}
          >
            {() => (
              <View style={{ alignItems: "center" }}>
                <Text
                  style={{
                    fontSize: 32,
                    fontWeight: "bold",
                    color: "#fff",
                  }}
                >
                  {Math.round(percentage)}%
                </Text>
              </View>
            )}
          </AnimatedCircularProgress>
        </MotiView>

        {/* Recommended Path */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommended Learning Path</Text>
          <LinearGradient
            colors={[PRIMARY_COLOR, PRIMARY_COLOR_LIGHT]}
            style={styles.pathCard}
          >
            <Text style={styles.pathTitle}>{path.title}</Text>
            <Text style={styles.pathDescription}>{path.description}</Text>
            <View style={{ marginTop: 10 }}>
              {path.modules.map((module, i) => (
                <View key={i} style={styles.moduleItem}>
                  <MaterialIcons
                    name="check-circle"
                    size={16}
                    color="#fff"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.moduleText}>{module}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </View>

        {/* Duration Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Duration</Text>
          {durations.map((d) => {
            const selected = selectedDuration === d.value;
            return (
              <TouchableOpacity
                key={d.value}
                onPress={() => handleDurationSelect(d.value)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={
                    selected
                      ? [PRIMARY_COLOR, PRIMARY_COLOR_LIGHT]
                      : [CARD_BG, CARD_BG]
                  }
                  style={[
                    styles.durationCard,
                    selected && {
                      shadowColor: PRIMARY_COLOR,
                      shadowOpacity: 0.5,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.durationText,
                      selected && {
                        color: "#fff",
                        fontWeight: "600",
                      },
                    ]}
                  >
                    {d.label}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Pacing Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Pacing</Text>
          {pacings.map((p) => {
            const selected = selectedPacing === p.value;
            return (
              <TouchableOpacity
                key={p.value}
                onPress={() => handlePacingSelect(p.value)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={
                    selected
                      ? [PRIMARY_COLOR, PRIMARY_COLOR_LIGHT]
                      : [CARD_BG, CARD_BG]
                  }
                  style={[
                    styles.durationCard,
                    selected && {
                      shadowColor: PRIMARY_COLOR,
                      shadowOpacity: 0.5,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.durationText,
                      selected && {
                        color: "#fff",
                        fontWeight: "600",
                      },
                    ]}
                  >
                    {p.label}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            (!selectedDuration || !selectedPacing) && { opacity: 0.5 },
          ]}
          disabled={!selectedDuration || !selectedPacing}
          onPress={handleContinue}
        >
          <LinearGradient
            colors={[PRIMARY_COLOR, PRIMARY_COLOR_LIGHT]}
            style={styles.continueButtonInner}
          >
            <Text style={styles.continueButtonText}>View My Plan</Text>
            <MaterialIcons
              name="arrow-forward"
              size={20}
              color="white"
              style={{ marginLeft: 6 }}
            />
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* Loader */}
      {loading && (
        <View style={styles.loaderContainer}>
          <MotiView
            from={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring" }}
            style={styles.loaderBox}
          >
            <AnimatedCircularProgress
              size={80}
              width={6}
              fill={75}
              tintColor={PRIMARY_COLOR}
              backgroundColor="rgba(255,255,255,0.1)"
              rotation={0}
            />
            <Text style={styles.loaderText}>Creating Your Plan...</Text>
          </MotiView>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 50 : 40,
    paddingHorizontal: 20,
  },
  scoreCard: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  section: { marginTop: 20 },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  pathCard: { padding: 16, borderRadius: 16 },
  pathTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  pathDescription: { color: "#f3f4f6", fontSize: 14, marginTop: 4 },
  moduleItem: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  moduleText: { color: "#fff", fontSize: 14 },
  durationCard: { padding: 14, borderRadius: 12, marginBottom: 10 },
  durationText: { color: "#d1d5db", fontSize: 15 },
  continueButton: { marginTop: 30, borderRadius: 30 },
  continueButtonInner: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 30,
  },
  continueButtonText: { color: "white", fontWeight: "600", fontSize: 16 },
  loaderContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 100,
  },
  loaderBox: {
    backgroundColor: CARD_BG,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },
  loaderText: {
    marginTop: 10,
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
