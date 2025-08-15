import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Dimensions,
  ScrollView,
  LayoutAnimation,
  Platform,
  UIManager,
  Pressable,
} from "react-native";
import { MaterialIcons, Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeOutDown, Layout } from "react-native-reanimated";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import LessonScreen from "./Lesson";
import { API_BASE_URL2 } from "@/config/api";
// Enable LayoutAnimation on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get("window");

// ---------- FALLBACK CONTENT ----------
const initialCourses = [
  {
    id: "1",
    title: "JavaScript Fundamentals",
    progress: 2,
    totalModules: 4,
    color: "#7c3aed",
    iconType: "MaterialIcons",
    iconName: "code",
  },
  {
    id: "2",
    title: "UX Design Principles",
    progress: 1,
    totalModules: 3,
    color: "#ec4899",
    iconType: "Ionicons",
    iconName: "color-palette-outline",
  },
];

// ---------- COURSE SCREEN ----------
function CourseScreen({ courseId, onClose }) {
  const [course, setCourse] = useState(null);
  const [expandedModule, setExpandedModule] = useState(null);
  const [lessonModalVisible, setLessonModalVisible] = useState(false);
  const [lessonData, setLessonData] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`${API_BASE_URL2}/access-course?course_id=${courseId}`);
        if (!res.ok) throw new Error("Failed to fetch course");
        const data = await res.json();
        setCourse(data);
        setExpandedModule(data.modules?.[0]?.id || null);
      } catch (err) {
        console.error("Failed to fetch course:", err);
      }
    };
    fetchCourse();
  }, [courseId]);

  const toggleModule = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedModule(expandedModule === id ? null : id);
  };

  const selectLesson = (moduleId, lessonIndex) => {
    const module = course.modules?.find((m) => m.id === moduleId);
    setLessonData({
      lessons: module?.lessons || [],
      quizzes: module?.quizzes || [],
      project: module?.project || null,
      startIndex: lessonIndex,
    });
    setLessonModalVisible(true);
  };

  const renderModule = (module) => {
    const isExpanded = expandedModule === module.id;
    return (
      <Animated.View
        key={module.id}
        entering={FadeInUp.duration(400)}
        exiting={FadeOutDown}
        layout={Layout.springify()}
        style={styles.moduleCard}
      >
        <Pressable style={styles.moduleHeader} onPress={() => toggleModule(module.id)}>
          <Text style={styles.moduleTitle}>{module.title}</Text>
          <MaterialIcons
            name="expand-more"
            size={28}
            color="#9ca3af"
            style={{ transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] }}
          />
        </Pressable>
        {isExpanded && module.lessons?.length > 0 && (
          <View style={styles.lessonList}>
            {module.lessons.map((lesson, idx) => (
              <Pressable
                key={idx}
                style={({ pressed }) => [
                  styles.lessonItem,
                  { opacity: pressed ? 0.6 : 1 },
                ]}
                onPress={() => selectLesson(module.id, idx)}
              >
                <View style={styles.radioOuter}>
                  <View style={styles.radioInner} />
                </View>
                <Text style={styles.lessonText}>{lesson.title}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </Animated.View>
    );
  };

  if (!course)
    return <Text style={{ color: "#fff", padding: 16 }}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Pressable onPress={onClose} style={styles.backButton}>
        <MaterialIcons name="arrow-back-ios" size={18} color="#fff" />
        <Text style={styles.backButtonText}>Back</Text>
      </Pressable>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.headerTitle}>{course.title}</Text>
        {course.modules?.map(renderModule)}
      </ScrollView>

      <Modal visible={lessonModalVisible} animationType="slide">
        {lessonData && (
          <LessonScreen
            lesson={lessonData}
            onClose={() => setLessonModalVisible(false)}
          />
        )}
      </Modal>
    </View>
  );
}

// ---------- MAIN SCREEN ----------
export default function MyLearningScreen() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const loadCourses = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem("userCourses");
      setCourses(stored ? JSON.parse(stored) : initialCourses);
    } catch {
      setCourses(initialCourses);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCourses();
    }, [loadCourses])
  );

  const renderIcon = (iconType, iconName) => {
    switch (iconType) {
      case "MaterialIcons":
        return <MaterialIcons name={iconName} size={48} color="white" />;
      case "Ionicons":
        return <Ionicons name={iconName} size={48} color="white" />;
      case "FontAwesome5":
        return <FontAwesome5 name={iconName} size={48} color="white" />;
      default:
        return null;
    }
  };

  const renderCourseCard = ({ item }) => {
    const progressPercent =
      item.totalModules > 0 ? (item.progress / item.totalModules) * 100 : 0;

    return (
      <Pressable
        onPress={() => setSelectedCourse(item)}
        style={({ pressed }) => [
          styles.card,
          { transform: [{ scale: pressed ? 0.97 : 1 }] },
        ]}
      >
        <LinearGradient
          colors={[item.color, "#111827"]}
          style={styles.cardHeader}
        >
          {renderIcon(item.iconType, item.iconName)}
        </LinearGradient>
        <View style={styles.cardBody}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <View style={styles.progressRow}>
            <Text style={styles.progressText}>
              {item.progress}/{item.totalModules} modules
            </Text>
            <View style={styles.progressBar}>
              <Animated.View
                style={[styles.progressFill, { width: `${progressPercent}%`, backgroundColor: item.color }]}
              />
            </View>
          </View>
          <View style={styles.continueRow}>
            <Ionicons name="play-circle" size={20} color="lightgreen" />
            <Text style={styles.continueText}>Continue Learning</Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Courses</Text>
        <Text style={styles.headerSubtitle}>Continue where you left off</Text>
      </View>

      <FlatList
        data={courses}
        renderItem={renderCourseCard}
        keyExtractor={(item) => String(item.id)}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      <Modal visible={!!selectedCourse} animationType="slide">
        {selectedCourse && (
          <CourseScreen
            courseId={selectedCourse.id}
            onClose={() => setSelectedCourse(null)}
          />
        )}
      </Modal>
    </View>
  );
}

// ---------- STYLES ----------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827", padding: 8 },
  header: { marginBottom: 16 },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  headerSubtitle: { color: "#9CA3AF", marginTop: 4, fontSize: 14 },
  card: {
    backgroundColor: "#1F2937",
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 16,
    width: width * 0.7,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  cardHeader: { height: 100, alignItems: "center", justifyContent: "center" },
  cardBody: { padding: 16 },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "#fff", marginBottom: 8 },
  progressRow: { marginTop: 12 },
  progressText: { fontSize: 12, color: "#9CA3AF", marginBottom: 6 },
  progressBar: { width: "100%", height: 10, backgroundColor: "#374151", borderRadius: 5 },
  progressFill: { height: "100%", borderRadius: 5 },
  continueRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    backgroundColor: "#7c3aed",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  continueText: { color: "#fff", fontSize: 14, fontWeight: "600", marginLeft: 6 },
  backButton: { flexDirection: "row", alignItems: "center", padding: 12, backgroundColor: "#7c3aed", borderRadius: 10, margin: 16 },
  backButtonText: { color: "#fff", fontWeight: "600", fontSize: 16, marginLeft: 6 },
  moduleCard: { backgroundColor: "#1f2937", borderRadius: 12, marginTop: 14, borderWidth: 1, borderColor: "#374151", overflow: "hidden" },
  moduleHeader: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 16, paddingHorizontal: 18, alignItems: "center" },
  moduleTitle: { color: "#fff", fontWeight: "600", fontSize: 17, maxWidth: 250 },
  lessonList: { paddingVertical: 12, paddingHorizontal: 24, backgroundColor: "#111827", borderTopWidth: 1, borderColor: "#374151" },
  lessonItem: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#9ca3af", alignItems: "center", justifyContent: "center", marginRight: 14 },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#7c3aed" },
  lessonText: { color: "#d1d5db", fontSize: 15, fontWeight: "500" },
});
