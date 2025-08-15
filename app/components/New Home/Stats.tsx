// StatsBar.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons"; // You can use Ionicons or Feather too

interface StatsBarProps {
  streak: number;
  xp: number;
  lessonsCompleted: number;
}

const StatsBar: React.FC<StatsBarProps> = ({ streak, xp, lessonsCompleted }) => {
  return (
    <View style={styles.container}>
      {/* Streak */}
      <View style={styles.item}>
        <View style={[styles.iconContainer, { backgroundColor: "#E14D2A" }]}>
          <Icon name="local-fire-department" size={28} color="#fff" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>Current Streak</Text>
          <Text style={styles.value}>{streak} Days</Text>
        </View>
      </View>

      {/* XP */}
      <View style={styles.item}>
        <View style={[styles.iconContainer, { backgroundColor: "#4F46E5" }]}>
          <Icon name="stars" size={28} color="#fff" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>XP Earned</Text>
          <Text style={styles.value}>{xp.toLocaleString()}</Text>
        </View>
      </View>

      {/* Lessons */}
      <View style={styles.item}>
        <View style={[styles.iconContainer, { backgroundColor: "#059669" }]}>
          <Icon name="task-alt" size={28} color="#fff" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>Completed</Text>
          <Text style={styles.value}>{lessonsCompleted} Lessons</Text>
        </View>
      </View>
    </View>
  );
};

export default StatsBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#111827", // gray-900
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    marginLeft: 8,
  },
  label: {
    fontSize: 12,
    color: "#9CA3AF", // gray-400
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});
