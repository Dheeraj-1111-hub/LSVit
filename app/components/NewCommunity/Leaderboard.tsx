import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const leaderboardData = [
  { id: "1", name: "Alex M.", streak: 27, avatar: "👨‍💻" },
  { id: "2", name: "Jamie K.", streak: 24, avatar: "👩‍🎓" },
  { id: "3", name: "Sam W.", streak: 21, avatar: "🧑‍🔬" },
  { id: "4", name: "You", streak: 19, avatar: "🚀", highlight: true },
  { id: "5", name: "Taylor R.", streak: 18, avatar: "👩‍💼" },
];

export default function Leaderboard() {
  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity
        style={[
          styles.userRow,
          item.highlight ? styles.highlightRow : styles.normalRow,
        ]}
        activeOpacity={0.7}
      >
        <Text style={styles.rank}>{index + 1}</Text>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 16 }}>{item.avatar}</Text>
        </View>
        <Text style={styles.userName}>{item.name}</Text>
        <View style={styles.streak}>
          <MaterialIcons
            name="local-fire-department"
            size={18}
            color="#facc15" // yellow-500
            style={{ marginRight: 4 }}
          />
          <Text style={styles.streakNumber}>{item.streak}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const onViewFullLeaderboard = () => {
    // TODO: Implement navigation or modal for full leaderboard
    alert("View Full Leaderboard pressed");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <MaterialIcons
          name="leaderboard"
          size={22}
          color="#7c3aed" // text-primary-500
          style={{ marginRight: 6 }}
        />
        <Text style={styles.headerText}>Leaderboards</Text>
      </View>

      <View style={styles.leaderboardBox}>
        <View style={styles.titleRow}>
          <Text style={styles.challengeTitle}>Weekly Streak Challenge</Text>
          <Text style={styles.daysLeft}>2 days left</Text>
        </View>

        <FlatList
          data={leaderboardData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          scrollEnabled={false} // show all items without scrolling inside
        />

        <TouchableOpacity
          style={styles.viewButton}
          onPress={onViewFullLeaderboard}
          activeOpacity={0.7}
        >
          <Text style={styles.viewButtonText}>View Full Leaderboard</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    marginLeft:14,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#7c3aed", // primary-500
  },
  leaderboardBox: {
    backgroundColor: "#1f2937", // bg-gray-800
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#374151", // border-gray-700
  },
  challengeTitle: {
    fontWeight: "500",
    fontSize: 16,
    color: "white",
  },
  daysLeft: {
    fontSize: 12,
    color: "#9ca3af", // gray-400
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  normalRow: {
    // hover:bg-gray-750 simulation not possible, so we keep default bg transparent
  },
  highlightRow: {
    backgroundColor: "rgba(124, 58, 237, 0.3)", // bg-primary-800/30
    borderWidth: 1,
    borderColor: "#7c3aed", // border-primary-700
  },
  rank: {
    width: 24,
    fontWeight: "600",
    fontSize: 14,
    color: "white",
    textAlign: "center",
  },
  avatar: {
    width: 32,
    height: 32,
    backgroundColor: "#374151", // bg-gray-700
    borderRadius: 16,
    marginHorizontal: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  userName: {
    flex: 1,
    fontWeight: "500",
    fontSize: 16,
    color: "white",
  },
  streak: {
    flexDirection: "row",
    alignItems: "center",
  },
  streakNumber: {
    fontWeight: "700",
    color: "#facc15", // yellow-500
    fontSize: 14,
  },
  viewButton: {
    paddingVertical: 12,
    alignItems: "center",
  },
  viewButtonText: {
    color: "#7c3aed", // primary-500
    fontSize: 14,
  },
});
