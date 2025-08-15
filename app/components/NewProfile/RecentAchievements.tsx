import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const achievements = [
  {
    id: "1",
    title: "New Spark",
    icon: "star",
    gradientColors: ["#F59E0B", "#EA580C"], 
    isLocked: false,
  },
  {
    id: "2",
    title: "Critical Thinker",
    icon: "psychology",
    gradientColors: null, 
    isLocked: true,
  },
  {
    id: "3",
    title: "Consistent",
    icon: "timeline",
    gradientColors: null,
    isLocked: true,
  },
  {
    id: "4",
    title: "Coming Soon",
    icon: "lock",
    gradientColors: null,
    isLocked: true,
  },
];


export default function RecentAchievements() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerTitleRow}>
          <MaterialIcons
            name="workspace-premium"
            size={22}
            color="#7c3aed" // primary-500
            style={{ marginRight: 8 }}
          />
          <Text style={styles.headerText}>Recent Achievements</Text>
        </View>

        <TouchableOpacity
          onPress={() => alert("View All pressed")}
          activeOpacity={0.7}
          style={styles.viewAllButton}
        >
          <Text style={styles.viewAllText}>View All</Text>
          <MaterialIcons
            name="chevron-right"
            size={18}
            color="#7c3aed" // primary-400
            style={{ marginLeft: 4 }}
          />
        </TouchableOpacity>
      </View>

      {/* Achievements Scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {achievements.map(({ id, title, icon, gradientColors, isLocked }) => {
          const Content = (
            <View style={styles.iconWrapper}>
              <MaterialIcons name={icon} size={32} color="white" />
            </View>
          );

          return (
            <Pressable
              key={id}
              style={({ pressed }) => [
                styles.achievementItem,
                pressed && styles.pressed,
                isLocked && styles.lockedItem,
              ]}
              onPress={() =>
                alert(`${title}${isLocked ? " (Locked)" : ""}`)
              }
              android_ripple={{ color: "#555" }}
            >
              {gradientColors ? (
                <LinearGradient
                  colors={gradientColors}
                  style={styles.gradientCircle}
                  start={[0, 0]}
                  end={[1, 1]}
                >
                  {Content}
                </LinearGradient>
              ) : (
                <View style={[styles.gradientCircle, styles.lockedBackground]}>
                  {Content}
                </View>
              )}

              <Text style={styles.achievementTitle} numberOfLines={1}>
                {title}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32, // mb-8
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16, // mb-4
    marginLeft:14,
    
  },
  headerTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    
  },
  headerText: {
    fontSize: 18, // text-lg
    fontWeight: "bold",
    color: "white",
    
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  viewAllText: {
    color: "#7c3aed", // primary-400
    fontSize: 14,
  },
  scrollContainer: {
    paddingHorizontal: 8,
  },
  achievementItem: {
    alignItems: "center",
    minWidth: 80,
    marginHorizontal: 8,
  },
  pressed: {
    transform: [{ scale: 1.1 }],
  },
  lockedItem: {
    opacity: 0.6,
  },
  gradientCircle: {
    width: 64, // w-16 = 64px
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  lockedBackground: {
    backgroundColor: "#374151", // bg-gray-700
  },
  iconWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  achievementTitle: {
    fontSize: 12, // text-xs
    fontWeight: "500",
    color: "white",
    textAlign: "center",
    maxWidth: 80,
  },
});
