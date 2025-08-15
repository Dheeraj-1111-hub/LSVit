// app/quiz.tsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Dimensions,
  ActivityIndicator,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { MotiView, AnimatePresence } from "moti";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL2 } from "@/config/api";

const { width, height } = Dimensions.get("window");

const PRIMARY_COLOR = "#7c3aed";
const PRIMARY_COLOR_LIGHT = "#a78bfa";
const CARD_BG = "rgba(31,41,55,0.4)";

export default function QuizScreen() {
  const { topic } = useLocalSearchParams<{ topic?: string }>();
  const router = useRouter();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const session = await AsyncStorage.getItem("session");
        if (!session) throw new Error("No session found");
        const { user_id } = JSON.parse(session);

        const params = new URLSearchParams({
          user_id,
          topic: topic || "",
        }).toString();

        const res = await fetch(
          `${API_BASE_URL2}/test-understanding/start?${params}`,
          { method: "POST" }
        );

        const data = await res.json();
        console.log("API response:", data);

        const questionsArray =
          data.result?.assessment_questions ||
          data.result?.questions ||
          data.questions ||
          [];

        setQuestions(questionsArray);
      } catch (err) {
        console.error("Fetch questions error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleNext = async () => {
    const currentQ = questions[currentQuestion];
    let apiFinalScore: number | null = null;

    try {
      const session = await AsyncStorage.getItem("session");
      if (!session) return;
      const { user_id } = JSON.parse(session);

      const params = new URLSearchParams({
        user_id,
        topic: topic || "",
        question_id: currentQ.id || currentQ.question_id,
        answer: answer.trim(),
        confidence_level: "3",
        time_taken: "5",
      }).toString();

      console.log("Submitting answer params:", params);

      const res = await fetch(
        `${API_BASE_URL2}/test-understanding/submit?${params}`,
        { method: "POST" }
      );

      const result = await res.json();
      console.log("Submit response:", result);

      apiFinalScore = result.final_score ?? null;

      if (
        currentQ.correct_answer &&
        answer.trim().toLowerCase() === currentQ.correct_answer.toLowerCase()
      ) {
        setScore((s) => s + 1);
      }
    } catch (err) {
      console.error("Submit error", err);
    }

    if (currentQuestion >= questions.length - 1) {
      router.push({
        pathname: "/(initial)/Result",
        params: {
          score:
            apiFinalScore !== null
              ? apiFinalScore
              : score +
                (answer.trim().toLowerCase() ===
                currentQ.correct_answer?.toLowerCase()
                  ? 1
                  : 0),
          total: questions.length,
          topic,
        },
      });
    } else {
      setCurrentQuestion((q) => q + 1);
      setAnswer("");
    }
  };

  const progress = questions.length
    ? ((currentQuestion + 1) / questions.length) * 100
    : 0;

  if (loading) {
    return (
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.container}>
        <ActivityIndicator size="large" color="#fff" />
      </LinearGradient>
    );
  }

  if (!questions.length) {
    return (
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.container}>
        <Text style={{ color: "white", fontSize: 16 }}>
          No questions found for this topic.
        </Text>
      </LinearGradient>
    );
  }

  const questionData = questions[currentQuestion];

  return (
    <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.container}>
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <Text style={styles.topicTitle}>{topic} Assessment</Text>
      <Text style={styles.questionCount}>
        Question {currentQuestion + 1} of {questions.length}
      </Text>

      <AnimatePresence exitBeforeEnter>
        <MotiView
          key={currentQuestion}
          from={{ opacity: 0, translateX: 50 }}
          animate={{ opacity: 1, translateX: 0 }}
          exit={{ opacity: 0, translateX: -50 }}
          transition={{ type: "timing", duration: 300 }}
          style={styles.questionBox}
        >
          <ScrollView>
            <Text style={styles.questionText}>{questionData.question}</Text>
          </ScrollView>
        </MotiView>
      </AnimatePresence>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView style={{ flex: 1 }}>
          <TextInput
            style={styles.answerInput}
            placeholder="Type your answer..."
            placeholderTextColor="#9ca3af"
            multiline
            value={answer}
            onChangeText={setAnswer}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Fixed Next/Finish button */}
      <View style={styles.fixedButtonContainer}>
        <TouchableOpacity
          style={[styles.nextButton, !answer.trim() && { opacity: 0.5 }]}
          disabled={!answer.trim()}
          onPress={handleNext}
        >
          <LinearGradient
            colors={[PRIMARY_COLOR, PRIMARY_COLOR_LIGHT]}
            style={styles.nextButtonInner}
          >
            <Text style={styles.nextButtonText}>
              {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
            </Text>
            <MaterialIcons
              name="arrow-forward"
              size={20}
              color="white"
              style={{ marginLeft: 6 }}
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 50 : 40,
    paddingHorizontal: 20,
  },
  topicTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 6,
  },
  questionCount: { color: "#9ca3af", marginBottom: 20 },
  questionBox: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: CARD_BG,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    maxHeight: height * 0.3,
  },
  questionText: { fontSize: 18, color: "white", lineHeight: 24 },
  answerInput: {
    minHeight: 100,
    maxHeight: height * 0.3,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 12,
    color: "white",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    textAlignVertical: "top",
    marginBottom: 20,
  },
  nextButton: { marginTop: 10, borderRadius: 30, marginBottom: 10 },
  nextButtonInner: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 30,
    shadowColor: PRIMARY_COLOR,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  nextButtonText: { color: "white", fontWeight: "600", fontSize: 16 },
  progressContainer: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 3,
    marginBottom: 20,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: PRIMARY_COLOR,
  },
  fixedButtonContainer: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 60 : 120,
    left: 20,
    right: 20,
  },
});
