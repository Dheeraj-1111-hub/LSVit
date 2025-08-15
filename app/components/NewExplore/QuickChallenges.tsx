import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const challenges = [
  { title: "Code Refactoring", time: "15 min", xp: 50 },
  { title: "Debug Challenge", time: "20 min", xp: 75 },
  { title: "Design Sprint", time: "30 min", xp: 100 },
  { title: "API Integration", time: "25 min", xp: 85 },
];

export default function QuickChallenges() {
  const renderChallenge = ({ item }) => (
    <View style={styles.challengeCard}>
      <Text style={styles.challengeTitle}>{item.title}</Text>
      <View style={styles.challengeInfo}>
        <View style={styles.timeContainer}>
          <MaterialIcons
            name="timer"
            size={12}
            color="#9ca3af" 
            style={{ marginRight: 4 }}
          />
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
        <Text style={styles.xpText}>+{item.xp} XP</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialIcons
          name="emoji-events"
          size={20}
          color="#7c3aed" 
          style={{ marginRight: 6 }}
        />
        <Text style={styles.headerText}>Quick Challenges</Text>
      </View>

      <FlatList
        data={challenges}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderChallenge}
        numColumns={2}
        columnWrapperStyle={styles.row}
        scrollEnabled={false} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 40, 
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
    color: "white",
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12, 
    marginHorizontal: 6, 
    
  },
  challengeCard: {
    backgroundColor: "#27272a", 
    borderRadius: 12,
    padding: 12,
    flex: 1,
    marginHorizontal: 6,
  },
  challengeTitle: {
    fontSize: 14, 
    fontWeight: "500", 
    marginBottom: 8,
    color: "white",
  },
  challengeInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeText: {
    fontSize: 10, 
    color: "#9ca3af", 
  },
  xpText: {
    fontSize: 12,
    color: "#60a5fa", 
    fontWeight: "600",
  },
});
