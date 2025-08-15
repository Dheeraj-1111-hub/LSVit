// LessonsSection.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function LessonsSection({ onContinue, onStartQuiz }) {
  // Static lessons for a new user
  const lessons = [
    {
      id: "1",
      tag: "New",
      tagBg: "#7c3aed33",
      tagColor: "#7c3aed",
      title: "Get Started With Basics",
      subtitle: "Learn the basics",
      icon: "school",
      iconBg: "#7c3aed33",
      iconColor: "#7c3aed",
      progress: 0,
      progressColor: "#7c3aed",
      buttonText: "Start Lesson",
      buttonBg: "#7c3aed",
      buttonIcon: "play-arrow",
      type: "lesson",
      borderColor: "#7c3aed33",
    },
    {
      id: "2",
      tag: "Quiz",
      tagBg: "#f59e0b33",
      tagColor: "#f59e0b",
      title: "Basics Quiz",
      subtitle: "Test your knowledge",
      icon: "quiz",
      iconBg: "#f59e0b33",
      iconColor: "#f59e0b",
      progress: 0,
      progressColor: "#f59e0b",
      buttonText: "Start Quiz",
      buttonBg: "#f59e0b",
      buttonIcon: "play-arrow",
      type: "quiz",
      borderColor: "#f59e0b33",
    },
  ];

  const renderLesson = ({ item }) => (
    <View
      style={[
        styles.card,
        { borderColor: item.borderColor, backgroundColor: "#1f2937" },
      ]}
    >
      {/* Card header */}
      <View style={styles.rowBetween}>
        <View>
          <View style={[styles.tag, { backgroundColor: item.tagBg }]}>
            <Text style={[styles.tagText, { color: item.tagColor }]}>{item.tag}</Text>
          </View>
          <Text style={styles.lessonTitle}>{item.title}</Text>
          <Text style={styles.lessonSubtitle}>{item.subtitle}</Text>
        </View>
        <View style={[styles.iconCircle, { backgroundColor: item.iconBg }]}>
          <Icon name={item.icon} size={28} color={item.iconColor} />
        </View>
      </View>

      {/* Empty Progress bar */}
      <View style={styles.progressWrap}>
        <View style={styles.progressBarOuter}>
          <View
            style={[styles.progressBarInner, { width: `0%`, backgroundColor: item.progressColor }]}
          />
        </View>
      </View>

      {/* Footer */}
      <View style={styles.cardFooter}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: item.buttonBg }]}
          onPress={() => (item.type === "lesson" ? onContinue(item) : onStartQuiz(item))}
        >
          <Icon name={item.buttonIcon} size={20} color="#fff" style={{ marginRight: 6 }} />
          <Text style={styles.buttonText}>{item.buttonText}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <Icon name="more-vert" size={24} color="#aaa" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ marginBottom: 20 }}>
      <View style={styles.sectionHeader}>
        <Icon name="today" size={22} color="#7c3aed" style={{ marginRight: 8 }} />
        <Text style={styles.sectionTitle}>Today's Lessons</Text>
      </View>

      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        renderItem={renderLesson}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    marginTop: 10,
    borderWidth: 1,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  tagText: {
    fontSize: 12,
    fontWeight: "500",
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginTop: 6,
  },
  lessonSubtitle: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 4,
  },
  iconCircle: {
    height: 48,
    width: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  progressWrap: {
    marginTop: 20,
  },
  progressBarOuter: {
    height: 10,
    borderRadius: 5,
    backgroundColor: "#374151",
  },
  progressBarInner: {
    height: 10,
    borderRadius: 5,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  iconButton: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: "transparent",
  },
});
