// TrendingNow.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function TrendingNow() {
  const trends = [
    { title: "AI Ethics: Responsible Development", learners: 1240 },
    { title: "Blockchain Fundamentals", learners: 890 },
    { title: "Mobile UI Animation Techniques", learners: 756 },
  ];

  const handleAdd = (item) => {
    console.log("Added:", item.title);
    
  };

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.trendCard}
      activeOpacity={0.8}
      onPress={() => console.log("Open:", item.title)}
    >
      {/* Rank Circle */}
      <View style={styles.rankCircle}>
        <Text style={styles.rankText}>{index + 1}</Text>
      </View>

      {/* Trend Info */}
      <View style={styles.trendInfo}>
        <Text style={styles.trendTitle}>{item.title}</Text>
        <Text style={styles.trendLearners}>{item.learners} learners</Text>
      </View>

      
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <MaterialIcons name="trending-up" size={22} color="#7c3aed" />
        <Text style={styles.headerText}>Trending Now</Text>
      </View>

      {/* List */}
      <FlatList
        data={trends}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        showsVerticalScrollIndicator={false}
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
    marginLeft: 8,
    color: "#fff",

  },
  trendCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1f2937", 
    borderRadius: 8,
    padding: 10,
    marginHorizontal: 10,
  },
  rankCircle: {
    backgroundColor: "#374151", 
    borderRadius: 50,
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  rankText: {
    color: "#7c3aed", 
    fontWeight: "bold",
  },
  trendInfo: {
    flex: 1,
  },
  trendTitle: {
    fontWeight: "500",
    color: "#fff",
    fontSize: 15,
  },
  trendLearners: {
    fontSize: 13,
    color: "#9ca3af", 
  },
  addButton: {
    padding: 4,
  },
});
