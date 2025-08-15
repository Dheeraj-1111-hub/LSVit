// pages/topics.tsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TouchableOpacity,
  Platform,
  Alert,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { MotiView } from "moti";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL2 } from "@/config/api";
const PRIMARY_COLOR = "#7c3aed";
const BACKGROUND_COLOR = "#0f172a";
const CARD_BG = "rgba(31,41,55,0.8)";

const gradientSets = [
  ["#FF512F", "#DD2476"], // pink-red
  ["#2193b0", "#6dd5ed"], // blue-cyan
  ["#FF9A8B", "#FF6A88", "#FF99AC"], // pink shades
  ["#f7971e", "#ffd200"], // orange-yellow
  ["#654ea3", "#eaafc8"], // purple-pink
  ["#43cea2", "#185a9d"], // green-blue
];

export default function TopicsScreen() {
  const { goal } = useLocalSearchParams<{ goal?: string }>();
  const router = useRouter();

  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [topics, setTopics] = useState<
    { title: string; description: string; icon?: string; gradient?: string[] }[]
  >([]);
  const [loading, setLoading] = useState(true);

  const currentGoal = goal || "Skill Building";

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const res = await fetch(`${API_BASE_URL2}/topics/available`);
        if (!res.ok) throw new Error(`Failed to fetch topics: ${res.status}`);

        const data = await res.json();
        console.log("Fetched topics response:", data);

        if (!data.data || !Array.isArray(data.data.available_topics)) {
          throw new Error("Invalid topics format from API");
        }

        const mappedTopics = data.data.available_topics.map((topic: any, i: number) => ({
          title: topic.title || topic.display_name || topic.name || "Untitled",
          description: topic.description || "No description provided.",
          icon: topic.icon || "menu-book",
          gradient: gradientSets[i % gradientSets.length], // cycle through gradients
        }));

        setTopics(mappedTopics);
      } catch (error) {
        console.error("Error fetching topics:", error);
        Alert.alert("Error", "Failed to load topics from server.");
      } finally {
        setLoading(false);
      }
    };

    fetchTopics();
  }, []);

  const toggleTopicSelection = (topicTitle: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicTitle)
        ? prev.filter((t) => t !== topicTitle)
        : [...prev, topicTitle]
    );
    Haptics.selectionAsync();
  };

  const handleContinue = async () => {
  if (selectedTopics.length === 0) {
    Alert.alert("Please select at least one topic to continue.");
    return;
  }

  try {
    const session = await AsyncStorage.getItem("session");
    const { user_id } = session ? JSON.parse(session) : {};

    if (!user_id) {
      Alert.alert("Error", "User session not found.");
      return;
    }

    const payload = {
      user_id,
      topic: selectedTopics[0],
      subtopics: [],
    };
    console.log("Payload for /test-understanding/start:", payload);

    // First request: select topic
    const selectRes = await fetch(`${API_BASE_URL2}/learning/select-topic`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const selectData = await selectRes.json();
    console.log("Select Topic API response:", selectData, "Status:", selectRes.status);

    if (!selectRes.ok) {
      Alert.alert("Error", selectData.message || "Failed to select topic.");
      return;
    }
    const params = new URLSearchParams({
  user_id,
  topic: selectedTopics[0],
}).toString();

const testRes = await fetch(`${API_BASE_URL2}/test-understanding/start?${params}`, {
    method: "POST",
  }
);


    const testData = await testRes.json();
    console.log("Start Test API response:", testData, "Status:", testRes.status);

    if (!testRes.ok) {
      Alert.alert("Error", testData.message || "Failed to start test.");
      return;
    }

    // Navigate to Quiz with topic
    router.push({
      pathname: "/(initial)/Quiz",
      params: { topic: selectedTopics[0] },
    });
  } catch (error) {
    console.error(error);
    Alert.alert("Error", "Something went wrong while processing your request.");
  }
};


  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <MaterialIcons name="library-books" size={24} color={PRIMARY_COLOR} />
          <Text style={styles.sectionTitle}>
            Choose Topics for {currentGoal}
          </Text>
        </View>
        <Text style={styles.sectionDescription}>
          Pick the topics you’re most interested in. We’ll personalize your
          learning journey based on these.
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color={PRIMARY_COLOR} />
        ) : (
          topics.map((topic, index) => {
            const isSelected = selectedTopics.includes(topic.title);
            return (
              <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{
                  opacity: 1,
                  translateY: 0,
                  scale: isSelected ? 1.03 : 1,
                }}
                transition={{ delay: index * 100 }}
                key={topic.title}
              >
                <Pressable onPress={() => toggleTopicSelection(topic.title)}>
                  <LinearGradient
                    colors={isSelected ? topic.gradient! : [CARD_BG, CARD_BG]}
                    style={[
                      styles.card,
                      isSelected && {
                        shadowColor: topic.gradient?.[0] || "#000",
                        shadowOpacity: 0.8,
                        shadowRadius: 15,
                        elevation: 10,
                      },
                    ]}
                  >
                    <View style={styles.iconContainer}>
                      <MaterialIcons
                        name={topic.icon as any}
                        size={24}
                        color={isSelected ? "#fff" : "#9ca3af"}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          styles.cardTitle,
                          isSelected && { color: "#fff" },
                        ]}
                      >
                        {topic.title}
                      </Text>
                      <Text style={styles.cardDescription}>
                        {topic.description}
                      </Text>
                    </View>
                    {isSelected && (
                      <MaterialIcons
                        name="check-circle"
                        size={22}
                        color="#fff"
                      />
                    )}
                  </LinearGradient>
                </Pressable>
              </MotiView>
            );
          })
        )}
      </ScrollView>

      {/* FIXED CONTINUE BUTTON */}
      {!loading && topics.length > 0 && (
        <View style={styles.fixedButtonContainer}>
          <TouchableOpacity
            onPress={handleContinue}
            activeOpacity={0.85}
            style={styles.continueButton}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
            <MaterialIcons
              name="arrow-forward"
              size={20}
              color="white"
              style={{ marginLeft: 6 }}
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// ---------- STYLES ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    paddingTop: Platform.OS === "ios" ? 50 : 40,
  },
  scrollContent: { padding: 20, paddingBottom: 100 }, // leave space for fixed button
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "white" },
  sectionDescription: {
    color: "#9ca3af",
    marginBottom: 20,
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 6,
    height: 110,
  },
  iconContainer: {
    borderRadius: 9999,
    padding: 8,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
    width: 40,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "white" },
  cardDescription: {
    marginTop: 4,
    color: "#d1d5db",
    fontSize: 13,
    lineHeight: 18,
  },
  fixedButtonContainer: {
    position: "absolute",
    bottom: 60,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  continueButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 14,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    shadowColor: PRIMARY_COLOR,
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 8,
  },
  continueButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
