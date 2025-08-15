import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Platform,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { MotiView } from "moti";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL2 } from "../../config/api"; // adjust path if needed

const PRIMARY_COLOR = "#7c3aed";
const PRIMARY_COLOR_LIGHT = "#a78bfa";
const BACKGROUND_COLOR = "#0f172a"; // premium dark
const CARD_BG = "rgba(31,41,55,0.8)";

const learningGoals = [
  {
    id: "career",
    title: "Career Advancement",
    description: "Learn skills to get promoted or change careers",
    icon: "trending-up",
    gradient: ["#7c3aed", "#a78bfa"],
  },
  {
    id: "exam",
    title: "Exam Preparation",
    description: "Study for tests, certifications or academic exams",
    icon: "school",
    gradient: ["#3b82f6", "#60a5fa"],
  },
  {
    id: "interest",
    title: "Personal Interest",
    description: "Explore topics you're curious about",
    icon: "interests",
    gradient: ["#a78bfa", "#c084fc"],
  },
  {
    id: "skill",
    title: "Skill Building",
    description: "Develop practical skills for work or life",
    icon: "self-improvement",
    gradient: ["#22c55e", "#4ade80"],
  },
  {
    id: "other",
    title: "Other",
    description: "I have a different learning goal",
    icon: "emoji-objects",
    gradient: ["#f97316", "#fb923c"],
  },
];

export default function OnboardingStep1() {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const router = useRouter();

  const onContinue = async () => {
  if (!selectedGoal) {
    Alert.alert("Please select a learning goal to continue.");
    return;
  }

  try {
    const session = await AsyncStorage.getItem("session");
    if (!session) {
      Alert.alert("Error", "No user session found.");
      return;
    }

    const { user_id } = JSON.parse(session); // Ensure you store user_id in OTP step

    const goalObj = learningGoals.find((g) => g.id === selectedGoal);
    if (!goalObj) {
      Alert.alert("Error", "Invalid goal selection.");
      return;
    }

    const res = await fetch(`${API_BASE_URL2}/learning/set-goal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id,
        goal: goalObj.title,
        description: goalObj.description
      })
    });

    const data = await res.json();

    if (res.ok) {
      Alert.alert("✅ Goal saved", "Your learning goal has been set.");
      router.push({
        pathname: "/(initial)/Subjects",
        params: { goal: selectedGoal }
      });
    } else {
      Alert.alert("❌ Error", data.message || "Could not set learning goal.");
    }
  } catch (err) {
    console.error("Set goal error:", err);
    Alert.alert("Error", "Something went wrong while setting your goal.");
  }
};

  const onSkip = () => {
    Alert.alert("Skipped onboarding.");
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <MaterialIcons name="flag" size={24} color={PRIMARY_COLOR} />
          <Text style={styles.sectionTitle}>What's your learning goal?</Text>
        </View>
        <Text style={styles.sectionDescription}>
          Select what best describes why you're here. This helps us personalize your experience.
        </Text>

        <View>
          {learningGoals.map((goal, index) => {
            const isSelected = selectedGoal === goal.id;
            return (
              <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: index * 100 }}
                key={goal.id}
              >
                <Pressable
                  onPress={() => {
                    setSelectedGoal(goal.id);
                    Haptics.selectionAsync();
                  }}
                >
                  <LinearGradient
                    colors={isSelected ? goal.gradient : ["rgba(31,41,55,0.8)", "rgba(31,41,55,0.8)"]}
                    style={[
                      styles.card,
                      isSelected && { shadowColor: goal.gradient[0], shadowOpacity: 0.6, shadowRadius: 10 },
                    ]}
                  >
                    <View style={styles.iconContainer}>
                      <MaterialIcons name={goal.icon} size={24} color={isSelected ? "#fff" : "#9ca3af"} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.cardTitle, isSelected && { color: "#fff" }]}>{goal.title}</Text>
                      <Text style={styles.cardDescription}>{goal.description}</Text>
                    </View>
                    {isSelected && <MaterialIcons name="check-circle" size={22} color="#fff" />}
                  </LinearGradient>
                </Pressable>
              </MotiView>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={onContinue}
          activeOpacity={0.8}
          style={styles.continueButton}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
          <MaterialIcons name="arrow-forward" size={20} color="white" style={{ marginLeft: 6 }} />
        </TouchableOpacity>

        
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
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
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
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
    height:90,
  },
  iconContainer: {
    borderRadius: 9999,
    padding: 8,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
    width: 40,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  cardDescription: {
    marginTop: 4,
    color: "#d1d5db",
    fontSize: 13,
    lineHeight: 18,
  },
  continueButton: {
    marginTop: 30,
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 14,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: 40,
    shadowColor: PRIMARY_COLOR,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  continueButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
