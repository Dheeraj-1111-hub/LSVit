import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const pastCourses = [
  { title: "JavaScript Fundamentals", completed: "100%", date: "Aug 2023" },
  { title: "HTML & CSS Masterclass", completed: "100%", date: "Jun 2023" },
  { title: "UI/UX Basics", completed: "75%", date: "Apr 2023" },
];

export default function PastCourses() {
  const handleReplay = (title) => {
    Alert.alert("Replay Course", `Replay pressed for "${title}"`);
  };

  const renderCourse = ({ item }) => (
    <View style={styles.courseCard}>
      <View>
        <Text style={styles.courseTitle}>{item.title}</Text>
        <Text style={styles.courseDate}>{item.date}</Text>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.completedText}>{item.completed}</Text>
        <TouchableOpacity
          onPress={() => handleReplay(item.title)}
          activeOpacity={0.7}
        >
          <MaterialIcons
            name="replay"
            size={22}
            color="#9ca3af" 
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialIcons
          name="history"
          size={22}
          color="#7c3aed"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.headerText}>Past Courses</Text>
      </View>
      <FlatList
        data={pastCourses}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderCourse}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        scrollEnabled={false} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16, 
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12, 
    marginLeft: 14, 
  },
  headerText: {
    fontSize: 18, 
    fontWeight: "600", 
  },
  courseCard: {
    backgroundColor: "#1f2937", 
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16, 
  },
  courseTitle: {
    fontWeight: "500", 
    color: "white",
    fontSize: 16,
  },
  courseDate: {
    color: "#9ca3af", 
    fontSize: 14,
    marginTop: 4,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  completedText: {
    color: "#60a5fa", 
    fontSize: 14,
    marginRight: 12,
  },
});
