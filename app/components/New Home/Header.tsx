// LearningPathHeader.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";

export default function LearningPathHeader({
  title = "Your Learning Path",
  subtitle = "Personalized for your goals",
  streakDays = 1,
  xpPoints = 20,
  isDark = true,
  theme = {},
  DARK = {
    sectionTitle: "#fff",
    subtitle: "#9CA3AF",
    statusText: "#fff",
    gradientColors: ["#f59e0b", "#ef4444"],
  },
  LIGHT = {
    sectionTitle: "#111827",
    subtitle: "#4B5563",
    statusText: "#111827",
    gradientColors: ["#fbbf24", "#f97316"],
  },
}) {
  const colors = isDark ? DARK : LIGHT;

  return (
    <View style={styles.container}>
      {/* Left section */}
      <View style={styles.textBlock}>
        <Text style={[styles.cardTitle, { color: colors.sectionTitle }]}>{title}</Text>
        <Text style={[styles.subtitle, { color: colors.subtitle }]}>{subtitle}</Text>
      </View>

      {/* Right section - Gradient badge */}
      <LinearGradient
        colors={colors.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.statusBadge}
      >
        <Icon
          name="local-fire-department"
          size={18}
          color="#fff"
          style={styles.badgeIcon}
        />
        <Text style={[styles.statusText, { color: colors.statusText }]}>
          {streakDays}d | {xpPoints} XP
        </Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 10,
  },
  textBlock: {
    flexDirection: "column",
    gap: 4, // adds space between title and subtitle
    marginRight: 0,

  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "400",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14, // more horizontal space
    paddingVertical: 7, // slightly taller badge
    borderRadius: 50,
    shadowColor: "#f97316",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  badgeIcon: {
    marginRight: 8, // more space between icon and text
    textShadowColor: "rgba(255, 255, 255, 0.6)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
