import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { MotiView } from "moti";
import * as Haptics from "expo-haptics";

const groups = [
  { id: "1", title: "Python Developers", members: 128, active: 23 },
  { id: "2", title: "UX Design Circle", members: 94, active: 15 },
  { id: "3", title: "ML Enthusiasts", members: 210, active: 42 },
];

export default function CommunityScreen() {
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);
  const [loadingGroup, setLoadingGroup] = useState<string | null>(null);

  const handleJoinGroup = async (groupId: string) => {
    if (joinedGroups.includes(groupId)) return;

    setLoadingGroup(groupId);
    Haptics.selectionAsync();

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setJoinedGroups((prev) => [...prev, groupId]);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.error("Failed to join group:", error);
    } finally {
      setLoadingGroup(null);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Community</Text>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialCommunityIcons
            name="account-multiple"
            size={24}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      {/* Your Groups Section */}
      <View style={{ marginBottom: 24 }}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons
            name="account-group-outline"
            size={22}
            color="#7c3aed"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.sectionTitle}>Your Groups</Text>
        </View>

        {/* Horizontal scroll of groups */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 8 }}
        >
          {groups.map((group, index) => {
            const joined = joinedGroups.includes(group.id);
            const loading = loadingGroup === group.id;

            return (
              <MotiView
                key={group.id}
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: index * 150, type: "timing" }}
              >
                <View style={styles.groupCard}>
                  {/* Members & Title */}
                  <View style={styles.groupHeaderRow}>
                    <MaterialCommunityIcons
                      name="account-multiple-outline"
                      size={18}
                      color="#60a5fa"
                      style={{ marginRight: 6 }}
                    />
                    <Text style={styles.membersText}>
                      {group.members} members
                    </Text>
                  </View>

                  <Text style={styles.groupTitle}>{group.title}</Text>

                  {/* Active badge */}
                  <View style={styles.activeRow}>
                    <View style={styles.activeBadge} />
                    <Text style={styles.activeText}>
                      {group.active} active now
                    </Text>
                  </View>

                  {/* Join / Joined Button */}
                  <TouchableOpacity
                    activeOpacity={0.8}
                    disabled={joined || loading}
                    onPress={() => handleJoinGroup(group.id)}
                  >
                    <LinearGradient
                      colors={
                        joined
                          ? ["#10b981", "#059669"]
                          : ["#7c3aed", "#9333ea"]
                      }
                      style={styles.joinButton}
                    >
                      {loading ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : joined ? (
                        <>
                          <MaterialCommunityIcons
                            name="check"
                            size={18}
                            color="#fff"
                            style={{ marginRight: 6 }}
                          />
                          <Text style={styles.joinButtonText}>Joined</Text>
                        </>
                      ) : (
                        <>
                          <MaterialCommunityIcons
                            name="plus"
                            size={18}
                            color="#fff"
                            style={{ marginRight: 6 }}
                          />
                          <Text style={styles.joinButtonText}>Join</Text>
                        </>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </MotiView>
            );
          })}
        </ScrollView>

        {/* Find more groups button */}
        <TouchableOpacity style={styles.findMoreButton} activeOpacity={0.8}>
          <MaterialCommunityIcons
            name="account-search-outline"
            size={20}
            color="#7c3aed"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.findMoreText}>Find more groups</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  iconButton: {
    backgroundColor: "#7c3aed",
    padding: 10,
    borderRadius: 9999,
    shadowColor: "#7c3aed",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#7c3aed",
    fontSize: 20,
    fontWeight: "600",
  },
  groupCard: {
    minWidth: 220,
    backgroundColor: "#1f2937",
    borderRadius: 16,
    padding: 16,
    marginRight: 16,
    shadowColor: "#9333ea",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  groupHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  membersText: {
    color: "#60a5fa",
    fontSize: 13,
    fontWeight: "500",
  },
  groupTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 4,
  },
  activeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  activeBadge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4ade80",
    marginRight: 6,
  },
  activeText: {
    color: "#4ade80",
    fontSize: 12,
    fontWeight: "500",
  },
  joinButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 12,
  },
  joinButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  findMoreButton: {
    marginTop: 16,
    backgroundColor: "#1f2937",
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#7c3aed",
  },
  findMoreText: {
    color: "#7c3aed",
    fontSize: 16,
    fontWeight: "600",
  },
});
