import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
  Modal,
  Pressable,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL2 } from "@/config/api";

const PRIMARY_COLOR = "#7c3aed";

export default function ProfileHeader() {
  const [activeTab, setActiveTab] = useState("Profile");
  const [userId, setUserId] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [name, setName] = useState("Guest User");
  const [isEditingName, setIsEditingName] = useState(false);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false); // Accessibility modal
  const [voiceNarration, setVoiceNarration] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(0.5);
  const [sliderWidth, setSliderWidth] = useState(0);

  const playbackSpeedDisplay = (0.5 + playbackSpeed * 1.5).toFixed(1); // scale 0.5x to 2.0x

  const setPlaybackSpeedFromPosition = (x, width) => {
    let value = Math.max(0, Math.min(1, x / width));
    setPlaybackSpeed(value);
  };

  // Load user data
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const session = await AsyncStorage.getItem("session");
        if (!session) throw new Error("No user session found");
        const sessionJson = JSON.parse(session);
        setUserId(sessionJson.user_id);
        setPhoneNumber(sessionJson.phone_number || "Unknown");
        if (sessionJson.name) setName(sessionJson.name);
      } catch (err) {
        console.error("Error loading session", err);
      }
    };
    loadUserData();
  }, []);

  // Fetch dashboard info
  useEffect(() => {
    if (!userId) return;

    const fetchDashboard = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL2}/dashboard/${userId}`);
        if (!res.ok)
          throw new Error(`Failed to fetch dashboard: ${res.status}`);
        const json = await res.json();
        // If XP is missing or 0, default to 20
        const xpValue = json.profile?.total_xp > 0 ? json.profile.total_xp : 20;
        setXp(xpValue);
        setLevel(json.profile?.current_level || 1);
      } catch (err) {
        console.error(err);
        setXp(20); // fallback if fetch fails
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [userId]);

  const saveName = async () => {
    if (!name.trim()) {
      Alert.alert("Name cannot be empty");
      return;
    }
    setIsEditingName(false);
    try {
      const session = await AsyncStorage.getItem("session");
      if (!session) return;
      const sessionJson = JSON.parse(session);
      sessionJson.name = name;
      await AsyncStorage.setItem("session", JSON.stringify(sessionJson));
    } catch (err) {
      console.error("Failed to save name", err);
    }
  };

  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1690687505782-b7cc62530e0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcGljdHVyZXxlbnwwfHx8fDE3NTQ5NDYzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
              }}
              style={styles.avatar}
            />
            <View style={styles.onlineIndicator} />
          </View>

          <View style={styles.userInfo}>
            {isEditingName ? (
              <TextInput
                value={name}
                onChangeText={setName}
                onSubmitEditing={saveName}
                onBlur={saveName}
                style={[styles.userName, styles.input]}
                autoFocus
                maxLength={30}
              />
            ) : (
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={styles.userName}>{name}</Text>
                <TouchableOpacity
                  onPress={() => setIsEditingName(true)}
                  style={{ marginLeft: 8 }}
                  accessibilityLabel="Edit Name"
                >
                  <MaterialIcons name="edit" size={18} color={PRIMARY_COLOR} />
                </TouchableOpacity>
              </View>
            )}

            <Text style={styles.membership}>
              Phone: {phoneNumber || "Unknown"}
            </Text>

            {loading ? (
              <Text style={styles.levelText}>Loading XP...</Text>
            ) : (
              <View style={styles.levelRow}>
                <MaterialIcons name="star" size={16} color="#FBBF24" />
                <Text style={styles.levelText}>
                  Level {level} • {xp} XP
                </Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => setModalVisible(true)} // Open modal
            accessibilityLabel="Settings"
          >
            <MaterialIcons name="settings" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Accessibility Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>Accessibility</Text>
                <Text style={styles.cardSubtitle}>
                  Personalize your experience
                </Text>
              </View>
            </View>

            <View style={{ marginTop: 16 }}>
              {/* Voice Narration Toggle */}
              <View style={[styles.toggleRow, { marginBottom: 20 }]}>
                <Text style={styles.toggleLabel}>Voice Narration</Text>
                <Switch
                  value={voiceNarration}
                  onValueChange={setVoiceNarration}
                  trackColor={{ false: "#374151", true: PRIMARY_COLOR }}
                  thumbColor="white"
                />
              </View>

              {/* High Contrast Mode Toggle */}
              <View style={[styles.toggleRow, { marginBottom: 20 }]}>
                <Text style={styles.toggleLabel}>High Contrast Mode</Text>
                <Switch
                  value={highContrast}
                  onValueChange={setHighContrast}
                  trackColor={{ false: "#374151", true: PRIMARY_COLOR }}
                  thumbColor="white"
                />
              </View>

              {/* Playback Speed Slider */}
              <View>
                <Text style={[styles.toggleLabel, { marginBottom: 8 }]}>
                  Playback Speed
                </Text>

                <View
                  style={styles.sliderTrack}
                  onLayout={(e) => setSliderWidth(e.nativeEvent.layout.width)}
                  onStartShouldSetResponder={() => true}
                  onResponderGrant={(evt) => {
                    setPlaybackSpeedFromPosition(
                      evt.nativeEvent.locationX,
                      sliderWidth
                    );
                  }}
                  onResponderMove={(evt) => {
                    setPlaybackSpeedFromPosition(
                      evt.nativeEvent.locationX,
                      sliderWidth
                    );
                  }}
                >
                  <View
                    style={[
                      styles.sliderProgress,
                      { width: playbackSpeed * sliderWidth },
                    ]}
                  />
                  <View
                    style={[
                      styles.sliderThumb,
                      { left: playbackSpeed * sliderWidth - 10 },
                    ]}
                  />
                </View>

                <View style={styles.sliderLabels}>
                  <Text style={styles.sliderLabelText}>0.5x</Text>
                  <Text style={styles.sliderLabelText}>1.0x</Text>
                  <Text style={styles.sliderLabelText}>2.0x</Text>
                </View>

                <Text style={styles.currentSpeedText}>
                  Current: {playbackSpeedDisplay}x
                </Text>
              </View>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    paddingTop: 48,
    paddingHorizontal: 24,
  },
  header: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#374151",
  },
  topRow: { flexDirection: "row", alignItems: "center" },
  avatarWrapper: { position: "relative" },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#111827",
  },
  userInfo: { flex: 1, marginLeft: 16 },
  userName: { fontSize: 20, fontWeight: "bold", color: "white" },
  input: {
    borderBottomWidth: 1,
    borderColor: PRIMARY_COLOR,
    color: "white",
    fontSize: 20,
    paddingVertical: 0,
  },
  membership: { color: "#9CA3AF", fontSize: 14, marginTop: 2 },
  levelRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  levelText: { marginLeft: 4, fontSize: 14, color: "#FBBF24" },
  settingsButton: { backgroundColor: "#374151", padding: 8, borderRadius: 24 },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "#1F2937",
    borderRadius: 16,
    padding: 24,
    width: "100%",
  },
  cardHeader: { flexDirection: "row", alignItems: "center" },
  cardTitle: { fontSize: 20, fontWeight: "bold", color: "white" },
  cardSubtitle: { fontSize: 14, color: "#9CA3AF", marginTop: 4 },

  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleLabel: { fontSize: 16, color: "white" },

  sliderTrack: { height: 4, backgroundColor: "#374151", borderRadius: 2 },
  sliderProgress: {
    height: 4,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 2,
  },
  sliderThumb: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: PRIMARY_COLOR,
    top: -8,
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  sliderLabelText: { color: "#9CA3AF", fontSize: 12 },
  currentSpeedText: { color: "white", marginTop: 8 },

  closeButton: {
    marginTop: 16,
    backgroundColor: PRIMARY_COLOR,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  closeButtonText: { color: "white", fontWeight: "bold" },
});
