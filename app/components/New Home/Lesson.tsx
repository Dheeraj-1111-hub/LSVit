import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as DocumentPicker from "expo-document-picker";

export default function LessonScreen({ lesson, onClose }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(1));
  const [projectFile, setProjectFile] = useState(null);

  const lessons = lesson?.lessons || [];
  const quizzes = lesson?.quizzes || [];
  const project = lesson?.project || null;
  
  const totalLessonSteps = lessons.length;
  const totalSteps =
    totalLessonSteps + (quizzes.length > 0 ? 1 : 0) + (project ? 1 : 0);

  const currentLesson = step < totalLessonSteps ? lessons[step] : null;
  const showingQuiz = step === totalLessonSteps && quizzes.length > 0;
  const showingProject = step === totalLessonSteps + (quizzes.length > 0 ? 1 : 0);

  const handleSelect = (qid, index) => {
    setAnswers((prev) => ({ ...prev, [qid]: index }));
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, { toValue: 1.1, friction: 3, useNativeDriver: true }),
    ]).start(() => scaleAnim.setValue(1));
  };

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
      setSubmitted(false);
      setAnswers({});
      fadeAnim.setValue(0);
      setProjectFile(null);
    }
  };

  const handlePickFile = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({});
      if (res.type === "success") setProjectFile(res);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitProject = () => {
    if (!projectFile) return alert("Please choose a file first!");
    // Integrate your API call to upload the file here
    alert("Project submitted successfully!");
    setProjectFile(null);
  };

  const getStepLabel = () => {
    if (currentLesson) return `Lesson ${step + 1}/${totalLessonSteps}`;
    if (showingQuiz) return "Knowledge Check";
    if (showingProject) return "Project";
    return "";
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <LinearGradient colors={["#7c3aed", "#5b21b6"]} style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={onClose}>
          <MaterialIcons name="arrow-back-ios-new" size={26} color="#fff" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>{currentLesson?.title ?? getStepLabel()}</Text>
          <Text style={styles.stepText}>{getStepLabel()}</Text>
        </View>
        <View style={styles.iconButton} />
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* LESSON DISPLAY */}
        {currentLesson && (
          <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="menu-book" size={22} color="#a78bfa" />
              <Text style={styles.sectionTitle}>Lesson Overview</Text>
            </View>
            <Text style={styles.text}>{currentLesson.content}</Text>
          </Animated.View>
        )}

        {/* QUIZ DISPLAY */}
        {showingQuiz && quizzes.length > 0 && (
          <View style={styles.quizCard}>
            <View style={styles.quizHeader}>
              <MaterialIcons name="psychology" size={24} color="#fff" />
              <Text style={styles.quizTitle}>Knowledge Check</Text>
            </View>

            <View style={styles.quizBlock}>
              <Text style={styles.question}>{quizzes[0].question}</Text>
              {quizzes[0].options.map((opt, idx) => {
                const isSelected = answers[0] === idx;
                let optionStyle = [styles.option];
                let iconName = isSelected ? "check-circle-outline" : "circle";

                if (submitted) {
                  if (opt === quizzes[0].answer) {
                    optionStyle.push({ backgroundColor: "#22c55e" });
                    iconName = "check-circle";
                  } else if (isSelected && opt !== quizzes[0].answer) {
                    optionStyle.push({ backgroundColor: "#ef4444" });
                    iconName = "cancel";
                  }
                } else if (isSelected) {
                  optionStyle.push({ backgroundColor: "#7c3aed" });
                }

                return (
                  <TouchableOpacity
                    key={idx}
                    style={optionStyle}
                    onPress={() => handleSelect(0, idx)}
                    disabled={submitted}
                  >
                    <MaterialIcons name={iconName} size={20} color="#fff" />
                    <Text style={styles.optionText}>{opt}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {!submitted ? (
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmitQuiz}>
                <Text style={styles.submitText}>Submit Answer </Text>
                <MaterialIcons name="send" size={20} color="#fff" />
              </TouchableOpacity>
            ) : (
              <Animated.View style={{ opacity: fadeAnim, marginTop: 14 }}>
                <Text style={styles.resultText}>Quiz Submitted!</Text>
              </Animated.View>
            )}
          </View>
        )}

        {/* PROJECT DISPLAY */}
        {showingProject && project && (
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="work-outline" size={20} color="#a78bfa" />
              <Text style={styles.sectionTitle}>Project</Text>
            </View>
            <Text style={styles.text}>{project.description}</Text>
            <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Requirements:</Text>
            {project.requirements.map((req, idx) => (
              <Text key={idx} style={styles.text}>
                • {req}
              </Text>
            ))}

            {/* FILE UPLOAD */}
            <View style={{ marginTop: 20 }}>
              <Text style={[styles.sectionTitle, { marginBottom: 8 }]}>Upload Your Project:</Text>
              <TouchableOpacity style={styles.uploadButton} onPress={handlePickFile}>
                <MaterialIcons name="file-upload" size={20} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.submitText}>
                  {projectFile ? projectFile.name : "Choose File"}
                </Text>
              </TouchableOpacity>
              {projectFile && (
                <Text style={{ color: "#d1d5db", marginTop: 8, fontSize: 14 }}>
                  Selected: {projectFile.name}
                </Text>
              )}
              <TouchableOpacity
                style={[styles.submitButton, { marginTop: 12 }]}
                onPress={handleSubmitProject}
              >
                <Text style={styles.submitText}>Submit Project</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* NEXT BUTTON */}
      {step < totalSteps - 1 && (
        <TouchableOpacity
          style={[styles.submitButton, { margin: 16 }]}
          onPress={handleNext}
          disabled={showingQuiz && !submitted}
        >
          <Text style={styles.submitText}>Next</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 20,
    justifyContent: "space-between",
    borderBottomWidth: 0,
    backgroundColor: "rgba(124,58,237,0.9)",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: "#7c3aed",
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  iconButton: { padding: 8, borderRadius: 50, backgroundColor: "rgba(255,255,255,0.08)" },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "800" },
  stepText: { color: "#e0e7ff", fontSize: 13, marginTop: 2 },

  content: { padding: 16 },

  card: {
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#c4b5fd", marginLeft: 8 },
  text: { color: "#f1f5f9", fontSize: 15, lineHeight: 23 },

  quizCard: {
    backgroundColor: "rgba(30,27,75,0.8)",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  quizHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  quizTitle: { fontSize: 19, fontWeight: "800", color: "#fff", marginLeft: 8 },

  quizBlock: {
    backgroundColor: "rgba(17,24,39,0.6)",
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  question: { color: "#fff", fontWeight: "700", marginBottom: 12, fontSize: 16 },

  option: {
    backgroundColor: "rgba(51,65,85,0.7)",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "transparent",
  },
  optionText: { color: "#f1f5f9", marginLeft: 8, fontSize: 15 },

  submitButton: {
    backgroundColor: "#7c3aed",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#7c3aed",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  submitText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  resultText: {
    color: "#22c55e",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
    marginTop: 8,
  },

  uploadButton: {
    backgroundColor: "#4f46e5",
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#4f46e5",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 3,
  },
});
