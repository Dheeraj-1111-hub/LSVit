import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons, MaterialCommunityIcons, Entypo } from "@expo/vector-icons";
import NetInfo from "@react-native-community/netinfo";
import CustomHeader from "../components/Navbar";
import { useTheme, darkTheme } from "./../context/ThemeContext";
import StreakCard from "../components/home tab/Streak";
import LearningPathHeader from "../components/New Home/Header";
import LessonsSection from "../components/New Home/LearningProgress";
import ProjectsSection from "../components/New Home/Projects";
import MyLearningScreen from "../components/New Home/Cards";

export default function CreditBridgeDashboard() {
  const { width } = useWindowDimensions();
  const padding = 16;
  const gap = 12;
  const statBoxWidth = (width - padding * 2 - gap) / 2;
  const { theme } = useTheme();
  const isDark = theme === darkTheme;

  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const stats = [
    { label: "Modules Completed", value: "4/10", icon: <MaterialIcons name="school" size={20} color="#7c3aed" /> },
    { label: "Simulations Done", value: "1/2", icon: <MaterialCommunityIcons name="brain" size={20} color="#4ADE80" /> },
    { label: "Streak", value: "5 days", icon: <MaterialIcons name="local-fire-department" size={20} color="#F87171" />, isStreak: true },
  ];

  const checkConnection = async () => {
    const state = await NetInfo.fetch();
    setIsConnected(state.isConnected);
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });
    checkConnection();
    return () => unsubscribe();
  }, []);

  const handleRetry = useCallback(async () => {
    setRefreshing(true);
    await checkConnection();
    setRefreshing(false);
  }, []);

  if (loading) {
    return (
      <View style={[styles.loader, { backgroundColor: isDark ? "#0b0f1c" : theme.background }]}>
        <ActivityIndicator size="large" color={isDark ? "#7c3aed" : theme.primary} />
        <Text style={{ color: isDark ? "#ffffff" : theme.text, marginTop: 10 }}>Loading Dashboard...</Text>
      </View>
    );
  }

  const lessons = [
    {
      type: "lesson",
      tag: "In Progress",
      tagBg: "rgba(217,119,6,0.2)",
      tagColor: "#fbbf24",
      title: "Advanced Data Analysis",
      subtitle: "Continue where you left off - 65% complete",
      icon: "analytics",
      iconBg: "rgba(37,99,235,0.2)",
      iconColor: "#7c3aed",
      progress: 65,
      progressColor: "#7c3aed",
      borderColor: "#030404ff",
      buttonText: "Continue",
      buttonIcon: "play-arrow",
      buttonBg: "#7c3aed",
    },
    {
      type: "quiz",
      tag: "Quiz",
      tagBg: "rgba(37,99,235,0.2)",
      tagColor: "#60a5fa",
      title: "Statistical Methods Quiz",
      subtitle: "Test your knowledge - Estimated 15 min",
      icon: "quiz",
      iconBg: "rgba(37,99,235,0.2)",
      iconColor: "#7c3aed",
      borderColor: "#374151",
      buttonText: "Start Quiz",
      buttonIcon: "timer",
      buttonBg: "#7c3aed",
    },
  ];

  const projects = [
    {
      title: "Data Visualization",
      description: "Create interactive charts from sample dataset",
      statusIcon: "check-circle",
      statusColor: "#4ade80",
      badge: "Advanced Visualization Badge",
    },
    {
      title: "Predictive Model",
      description: "Build a model to predict customer behavior",
      statusText: "In Progress",
      statusBg: "rgba(147,51,234,0.2)",
      statusColor: "#a855f7",
      dueDate: "3 days",
    },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: isDark ? "#0b0f1c" : theme.background }]}>
      <CustomHeader />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRetry} />}
      >
        {/* Welcome Card */}
        <View style={[styles.card, { backgroundColor: isDark ? "#0b0f1c" : theme.card }]}>
          <LearningPathHeader />
          <MyLearningScreen />
          <LessonsSection lessons={lessons} onContinue={(lesson) => console.log("Continue lesson:", lesson)} onStartQuiz={(quiz) => console.log("Start quiz:", quiz)} />
          <ProjectsSection projects={projects} onContinue={(project) => console.log("Continue project:", project)} />
        </View>

        {/* Offline Info Banner */}
        {!isConnected && (
          <View
            style={[
              styles.offlineBox,
              { backgroundColor: isDark ? "#1e293b" : theme.secondary, borderColor: isDark ? "#334155" : theme.border },
            ]}
          >
            <View style={styles.offlineLeft}>
              <MaterialIcons name="wifi-off" size={20} color="#facc15" style={{ marginRight: 10 }} />
              <View>
                <Text style={[styles.infoTitle, { color: isDark ? "#f8fafc" : theme.text }]}>Offline Mode Active</Text>
                <Text style={[styles.infoSubtitle, { color: isDark ? "#cbd5e1" : theme.text }]}>Some features are disabled</Text>
              </View>
            </View>
            <TouchableOpacity style={[styles.retryBtn, { backgroundColor: isDark ? "#4f46e5" : theme.primary }]} onPress={handleRetry}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { paddingHorizontal: 0 },
  card: { borderRadius: 18, padding: 16, marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 8, elevation: 6, marginTop: 10 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
  offlineBox: { flexDirection: "row", padding: 14, borderRadius: 14, borderWidth: 1, marginHorizontal: 16, marginBottom: 20, alignItems: "center" },
  offlineLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  infoTitle: { fontSize: 15, fontWeight: "700" },
  infoSubtitle: { fontSize: 13 },
  retryBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  retryText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
});
