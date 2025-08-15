import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL2 } from "@/config/api";


export default function LearningOverview() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
  const getUserId = async () => {
    try {
      const session = await AsyncStorage.getItem("session");
      if (!session) throw new Error("No user session found.");
      console.log("Session:", session);
      const { user_id } = JSON.parse(session);
      console.log("Parsed user_id:", user_id);
      setUserId(user_id);
    } catch (err) {
      console.error("Error fetching user_id:", err);
    }
  };

  getUserId();
}, []);


  useEffect(() => {
    if (!userId) return;

    const fetchDashboard = async () => {
      try {
        const res = await fetch(`${API_BASE_URL2}/dashboard/${userId}`);
        if (!res.ok) {
          throw new Error(`Failed to fetch dashboard: ${res.status}`);
        }
        const json = await res.json();
        console.log(json);
        const mappedData = [
  {
    id: "1",
    title: "Current Streak",
    icon: "local-fire-department",
    iconColor: "#F97316",
    mainStat: `${json.profile.learning_streak || 1} days`,
    subStat: `Level: ${json.profile.current_level || 1}`,
  },
  {
    id: "2",
    title: "Completed",
    icon: "task-alt",
    iconColor: "#22C55E",
    mainStat: `${json.profile.courses_completed || 0} courses`,
    subStat: `${json.profile.avg_performance || 0}% avg performance`,
  },
  {
    id: "3",
    title: "Time Spent",
    icon: "schedule",
    iconColor: "#3B82F6",
    mainStat: `${json.profile.total_study_time || 0} hrs`,
    subStat: "This month",
  },
  {
    id: "4",
    title: "Achievements",
    icon: "emoji-events",
    iconColor: "#A78BFA",
    mainStat: `${(json.achievements || []).length} badges`,
    subStat: `${Math.max(0, 5 - (json.achievements || []).length)} pending`,
  },
];


        setData(mappedData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [userId]);

  const renderItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => alert(`${item.title} pressed`)}
      android_ripple={{ color: "#555" }}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <MaterialIcons
          name={item.icon}
          size={24}
          color={item.iconColor}
          style={{ marginLeft: 8 }}
        />
      </View>
      <Text style={styles.mainStat}>{item.mainStat}</Text>
      <Text style={styles.subStat}>{item.subStat}</Text>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7c3aed" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <MaterialIcons
          name="insights"
          size={22}
          color="#7c3aed"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.headerText}>Learning Overview</Text>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={{ paddingBottom: 16 }}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: "#1F2937",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 6,
  },
  cardPressed: {
    transform: [{ scale: 1.02 }],
    backgroundColor: "#374151",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardTitle: {
    color: "#9CA3AF",
    fontSize: 13,
  },
  mainStat: {
    marginTop: 8,
    color: "white",
    fontWeight: "bold",
    fontSize: 24,
  },
  subStat: {
    marginTop: 4,
    color: "#6B7280",
    fontSize: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
