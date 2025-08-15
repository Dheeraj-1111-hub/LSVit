// ProjectsSection.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  useWindowDimensions,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function ProjectsSection({ projects = [], onContinue }) {
  const { width } = useWindowDimensions();

  const isSmallScreen = width < 380;
  const numColumns = isSmallScreen ? 1 : width < 600 ? 2 : 3;
  const CARD_MARGIN = 10;
  const CARD_WIDTH =
    numColumns === 1
      ? width - CARD_MARGIN * 2 // Full width for single column
      : (width - CARD_MARGIN * (numColumns + 1)) / numColumns;

  const renderProject = ({ item }) => (
    <View
      style={[
        styles.card,
        {
          borderColor: item.borderColor || "#2e2e3e",
          width: CARD_WIDTH,
        },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.projectTitle} numberOfLines={2}>
          {item.title}
        </Text>
        {item.statusIcon ? (
          <Icon name={item.statusIcon} size={22} color={item.statusColor} />
        ) : (
          <View
            style={[
              styles.statusTag,
              { backgroundColor: item.statusBg || "#2e2e3e" },
            ]}
          >
            <Text style={[styles.statusText, { color: item.statusColor }]}>
              {item.statusText}
            </Text>
          </View>
        )}
      </View>

      {/* Description */}
      <Text style={styles.description} numberOfLines={3}>
        {item.description}
      </Text>

      {/* Badge */}
      {item.badge && (
        <View style={styles.badgeRow}>
          <Icon
            name="star"
            size={18}
            color="#fbbf24"
            style={{ marginRight: 4 }}
          />
          <Text style={styles.badgeText}>Earned: {item.badge}</Text>
        </View>
      )}

      {/* Footer */}
      {item.dueDate && (
        <View style={styles.footer}>
          <Text style={styles.dueText}>Due in {item.dueDate}</Text>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => onContinue(item)}
            activeOpacity={0.7}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <View style={{ marginBottom: 20 }}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Icon
          name="folder"
          size={22}
          color="#7c3aed"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.sectionTitle}>Your Projects</Text>
      </View>

      <FlatList
        data={projects}
        renderItem={renderProject}
        keyExtractor={(_, index) => index.toString()}
        numColumns={numColumns}
        columnWrapperStyle={
          numColumns > 1
            ? {
                gap: CARD_MARGIN,
                justifyContent: "flex-start",
              }
            : undefined
        }
        scrollEnabled={false}
        contentContainerStyle={{
          paddingBottom: 10,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  card: {
    backgroundColor: "#1f1f29",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  projectTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
    flex: 1,
    marginRight: 6,
  },
  description: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 4,
    lineHeight: 18,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  badgeText: {
    fontSize: 12,
    color: "#fbbf24",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  dueText: {
    fontSize: 12,
    color: "#9ca3af",
  },
  continueButton: {
    backgroundColor: "#7c3aed",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  continueText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "500",
  },
});
