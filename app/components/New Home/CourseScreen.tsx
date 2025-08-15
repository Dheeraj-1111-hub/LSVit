import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

// Enable LayoutAnimation on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function CourseScreen({ course, onClose }) {
  const [expandedModule, setExpandedModule] = useState(
    course.modules?.length ? course.modules[0].id : null
  );
  const [selectedLessons, setSelectedLessons] = useState({});

  const toggleModule = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedModule(expandedModule === id ? null : id);
  };

  const getProgress = (module) => {
    if (!module.totalLessons || module.totalLessons === 0) return 0;
    return (module.lessonsCompleted / module.totalLessons) * 100;
  };

  const selectLesson = (moduleId, lessonIndex) => {
    setSelectedLessons((prev) => ({
      ...prev,
      [moduleId]: lessonIndex,
    }));
  };

  const renderModule = (module, mIdx) => {
    const isExpanded = expandedModule === module.id;
    const progressPercent = getProgress(module);
    const selectedLessonIndex = selectedLessons[module.id];

    return (
      <View
        key={`${module.id}-${mIdx}`} // ✅ Unique module key
        style={[
          styles.moduleCard,
          module.status === "locked" && styles.moduleCardLocked,
        ]}
      >
        <TouchableOpacity
          activeOpacity={module.status === "locked" ? 1 : 0.7}
          style={styles.moduleHeader}
          onPress={() => module.status !== "locked" && toggleModule(module.id)}
        >
          <View style={styles.moduleHeaderLeft}>
            <View
              style={[
                styles.moduleIcon,
                module.status === "completed" && styles.moduleIconCompleted,
                module.status === "current" && styles.moduleIconCurrent,
                module.status === "locked" && styles.moduleIconLocked,
              ]}
            >
              {module.status === "completed" && (
                <Icon name="check" size={18} color="#fff" />
              )}
              {module.status === "current" && (
                <Icon name="play-arrow" size={20} color="#60a5fa" />
              )}
              {module.status === "locked" && (
                <Icon name="lock" size={18} color="#9ca3af" />
              )}
            </View>
            <View style={{ flexShrink: 1 }}>
              <Text
                style={styles.moduleTitle}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {module.title}
              </Text>
              {module.status !== "locked" ? (
                <Text style={styles.moduleSubText}>
                  {module.lessonsCompleted}/{module.totalLessons} lessons
                  completed
                </Text>
              ) : (
                <Text style={styles.moduleSubText}>{module.lockedMsg}</Text>
              )}
            </View>
          </View>

          <Icon
            name="expand-more"
            size={28}
            color="#9ca3af"
            style={{ transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] }}
          />
        </TouchableOpacity>

        {/* Progress Bar */}
        {module.status !== "locked" && (
          <View style={styles.progressBarContainer}>
            <View
              style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
            />
          </View>
        )}

        {/* Lessons */}
        {isExpanded && module.lessons?.length > 0 && (
          <View style={styles.lessonList}>
            {module.lessons.map((lesson, idx) => {
              const selected = selectedLessonIndex === idx;
              return (
                <TouchableOpacity
                  key={`${module.id}-${idx}-${lesson}`} // ✅ Unique lesson key
                  style={styles.lessonItem}
                  activeOpacity={0.7}
                  onPress={() => selectLesson(module.id, idx)}
                >
                  <View
                    style={[
                      styles.radioOuter,
                      selected && styles.radioOuterSelected,
                    ]}
                  >
                    {selected && <View style={styles.radioInner} />}
                  </View>
                  <Text
                    style={[
                      styles.lessonText,
                      selected && styles.lessonTextSelected,
                    ]}
                  >
                    {lesson}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onClose}
        activeOpacity={0.8}
        style={styles.backButton}
      >
        <Icon name="arrow-back-ios" size={18} color="#fff" />
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.headerTitle}>{course.title}</Text>

        {course.modules && course.modules.length === 0 && (
          <Text style={styles.noModulesText}>No modules available.</Text>
        )}

        {course.modules?.map((module, mIdx) => renderModule(module, mIdx))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827" },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#7c3aed",
    borderRadius: 8,
    margin: 16,
    alignSelf: "flex-start",
    elevation: 3,
    shadowColor: "#7c3aed",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 6,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  noModulesText: {
    color: "#9ca3af",
    fontSize: 14,
    textAlign: "center",
    marginTop: 40,
  },
  moduleCard: {
    backgroundColor: "#1f2937",
    borderRadius: 12,
    marginTop: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#374151",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  moduleCardLocked: {
    opacity: 0.6,
  },
  moduleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: "center",
  },
  moduleHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 1,
  },
  moduleIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: "#374151",
  },
  moduleIconCompleted: {
    backgroundColor: "#7c3aed",
    shadowColor: "#7c3aed",
    shadowOpacity: 0.7,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  moduleIconCurrent: {
    backgroundColor: "rgba(96,165,250,0.25)",
    shadowColor: "#60a5fa",
    shadowOpacity: 0.7,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  moduleIconLocked: {
    backgroundColor: "#374151",
  },
  moduleTitle: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 17,
    maxWidth: 250,
  },
  moduleSubText: {
    color: "#9ca3af",
    fontSize: 13,
    marginTop: 3,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: "#374151",
    borderRadius: 4,
    marginHorizontal: 18,
    marginBottom: 8,
  },
  progressBarFill: {
    height: 6,
    backgroundColor: "#7c3aed",
    borderRadius: 4,
  },
  lessonList: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#111827",
    borderTopWidth: 1,
    borderColor: "#374151",
  },
  lessonItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#9ca3af",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  radioOuterSelected: {
    borderColor: "#7c3aed",
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#7c3aed",
  },
  lessonText: {
    color: "#d1d5db",
    fontSize: 15,
    fontWeight: "500",
    flexShrink: 1,
  },
  lessonTextSelected: {
    color: "#60a5fa",
    fontWeight: "700",
  },
});
