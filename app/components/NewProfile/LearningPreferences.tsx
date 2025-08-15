import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Switch,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const PRIMARY_COLOR = "#7c3aed";
const PRIMARY_COLOR_LIGHT = "#7c3aed";

export default function AccessibilityAndActivity() {
  const [voiceNarration, setVoiceNarration] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(0.5);
  const [sliderWidth, setSliderWidth] = useState(300);

  // Calculate display speed between 0.5x and 2.0x linearly
  const playbackSpeedDisplay = (0.5 + playbackSpeed * 1.5).toFixed(2);

  // Set playback speed based on touch location X relative to slider width
  const setPlaybackSpeedFromPosition = (locationX, width) => {
    let pos = locationX / width;
    if (pos < 0) pos = 0;
    if (pos > 1) pos = 1;
    setPlaybackSpeed(pos);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
    >
      {/* Weekly Activity Section */}
      <View style={styles.section}>
        <View style={styles.headerRow}>
          <MaterialIcons
            name="landscape"
            size={22}
            color={PRIMARY_COLOR}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.sectionTitle}>Weekly Activity</Text>

          <TouchableOpacity
            onPress={() => alert("Last 1 Week pressed")}
            style={styles.viewAllButton}
          >
            <Text style={styles.viewAllText}>Last 1 Week</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          {/* Summary Row */}
          <View style={[styles.cardHeader, { marginBottom: 16 }]}>
            <View>
              <Text style={styles.activityMainStat}>0 hrs</Text>
              <Text style={styles.cardSubtitle}>This week</Text>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <Text style={[styles.activityIncrease, { color: "#9CA3AF" }]}>
                +0%
              </Text>
              <Text style={styles.cardSubtitle}>vs last week</Text>
            </View>
          </View>

          {/* Empty Bar chart */}
          <View style={styles.barChartRow}>
            {[
              { day: "Mon", heightPercent: 0 },
              { day: "Tue", heightPercent: 0 },
              { day: "Wed", heightPercent: 0 },
              { day: "Thu", heightPercent: 0 },
              { day: "Fri", heightPercent: 0 },
              { day: "Sat", heightPercent: 0 },
              { day: "Sun", heightPercent: 0 },
            ].map(({ day, heightPercent }) => (
              <View key={day} style={styles.barColumn}>
                <View style={[styles.barBackground, { height: 128 }]}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: (128 * heightPercent) / 100,
                        backgroundColor: "#4B5563", 
                      },
                    ]}
                  />
                </View>
                <Text style={styles.barLabel}>{day}</Text>
              </View>
            ))}
          </View>

          {/* Friendly empty state message */}
          <Text
            style={{
              color: "#9CA3AF",
              fontSize: 13,
              marginTop: 12,
              textAlign: "center",
            }}
          >
            Your weekly activity will appear here after you start learning
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827", // bg-gray-900
    paddingHorizontal: 20,
    paddingTop: 0,
  },
  section: {
    marginBottom: 32,
    marginTop: 40,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    flex: 1,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  viewAllText: {
    color: PRIMARY_COLOR_LIGHT,
    fontSize: 14,
  },
  card: {
    backgroundColor: "#1F2937", // bg-gray-800
    borderRadius: 16,
    padding: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardTitle: {
    fontWeight: "600",
    color: "white",
    fontSize: 16,
  },
  cardSubtitle: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 4,
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleLabel: {
    color: "white",
    fontSize: 15,
  },
  sliderTrack: {
    height: 8,
    backgroundColor: "#374151", // bg-gray-700
    borderRadius: 12,
    position: "relative",
    width: "100%",
  },
  sliderProgress: {
    backgroundColor: PRIMARY_COLOR,
    height: 8,
    borderRadius: 12,
  },
  sliderThumb: {
    position: "absolute",
    top: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 2,
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingHorizontal: 4,
  },
  sliderLabelText: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  currentSpeedText: {
    color: "white",
    fontWeight: "600",
    marginTop: 6,
    textAlign: "right",
  },
  activityMainStat: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  activityIncrease: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#22C55E", // green-500
  },
  barChartRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 128,
    marginTop: 16,
  },
  barColumn: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: 2,
  },
  barBackground: {
    width: 32,
    backgroundColor: "#374151", // bg-gray-700
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  barFill: {
    backgroundColor: PRIMARY_COLOR,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  barLabel: {
    marginTop: 8,
    fontSize: 12,
    color: "#9CA3AF",
  },
});
