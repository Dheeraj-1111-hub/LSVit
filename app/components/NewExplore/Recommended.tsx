// RecommendedForYou.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Pressable,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.78;

export default function RecommendedForYou() {
  const topics = [
    { title: "Advanced Python for Data Science", level: "Intermediate", time: "4 weeks" },
    { title: "UX Design Principles", level: "Beginner", time: "6 weeks" },
    { title: "Machine Learning Basics", level: "Advanced", time: "8 weeks" },
  ];

  
  const levelGradients = {
    Beginner: ["#34d399", "#059669"], 
    Intermediate: ["#60a5fa", "#2563eb"], 
    Advanced: ["#f59e0b", "#b45309"], 
  };

  const renderItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [
        { transform: [{ scale: pressed ? 0.97 : 1 }] },
        { marginRight: 18 },
      ]}
    >
      <LinearGradient
        colors={[
          levelGradients[item.level][0] + "33", 
          "rgba(17,24,39,0.95)",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Level Tag */}
        <LinearGradient
          colors={levelGradients[item.level]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.badge}
        >
          <Text style={styles.badgeText}>{item.level}</Text>
        </LinearGradient>

        {/* Course Title */}
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>

        {/* Time Info */}
        <View style={styles.timeRow}>
          <MaterialIcons name="schedule" size={16} color="#cbd5e1" style={{ marginRight: 6 }} />
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </LinearGradient>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <LinearGradient
          colors={["#7c3aed", "#4f46e5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.iconWrapper}
        >
          <MaterialIcons name="recommend" size={22} color="#fff" />
        </LinearGradient>
        <Text style={styles.headerText}>Recommended for You</Text>
      </View>

      {/* Horizontal Scroll */}
      <FlatList
        data={topics}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 14 }}
      />

      {/* View All */}
      <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.85}>
        <Text style={styles.viewAllText}>View All</Text>
        <MaterialIcons name="arrow-forward-ios" size={16} color="#7c3aed" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 40,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 14,
    marginTop: 10,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  card: {
  width: CARD_WIDTH,
  height: 160, 
  borderRadius: 20,
  padding: 14,
  shadowColor: "#000",
  shadowOpacity: 0.35,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 6 },
  elevation: 8,
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.05)",
  justifyContent: "flex-start",
},
badge: {
  alignSelf: "flex-start",
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 14,
  marginBottom: 8,
},
title: {
  fontWeight: "700",
  fontSize: 16,
  color: "#fff",
  lineHeight: 21,
  flexShrink: 1,
  marginBottom: 8,
},
timeRow: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: "auto", 
},


  time: {
    fontSize: 13,
    color: "#cbd5e1",
    
  },
  viewAllButton: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(124,58,237,0.12)",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 8,
  },
  viewAllText: {
    fontSize: 14,
    color: "#7c3aed",
    fontWeight: "600",
    marginRight: 4,
  },
});
