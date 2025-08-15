// DiscussionRooms.mjs
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  StyleSheet,
  ScrollView,
  Animated,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { API_BASE_URL } from "@/config/api";
// change this to your real backend API base URL
const API_BASE = `${API_BASE_URL}/api/discussions`;

export default function DiscussionRooms() {
  const [rooms, setRooms] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [inputText, setInputText] = useState("");
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // fetch rooms on mount
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoadingRooms(true);
        const res = await fetch(`${API_BASE}/rooms`);
        const data = await res.json();
        setRooms(data);
      } catch (err) {
        console.error("Error fetching rooms:", err);
      } finally {
        setLoadingRooms(false);
      }
    };
    fetchRooms();
  }, []);

  // fetch messages when a room is selected
  const openRoom = async (room) => {
    try {
      setSelectedRoom(room);
      setLoadingMessages(true);
      const res = await fetch(`${API_BASE}/rooms/${room._id || room.id}/messages`);

      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Error fetching messages:", err);
    } finally {
      setLoadingMessages(false);
    }
  };

  const sendMessage = async () => {
    if (!inputText.trim() || !selectedRoom) return;
    try {
      const newMsg = {
        text: inputText,
        name: "You",
        initials: "U",
      };
      setInputText("");

      // optimistic UI update
      setMessages((prev) => [
        ...prev,
        { ...newMsg, id: Date.now().toString(), time: "Just now", likes: 0 },
      ]);

      await fetch(`${API_BASE}/rooms/${selectedRoom.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMsg),
      });
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  const RoomCard = ({ room }) => {
    const scaleAnim = useState(new Animated.Value(1))[0];

    const onPressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.97,
        useNativeDriver: true,
      }).start();
    };
    const onPressOut = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.roomCard}
          onPress={() => openRoom(room)}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
        >
          <View style={styles.roomHeader}>
            <Text style={styles.roomTitle}>{room.title}</Text>
            {room.active && <Text style={styles.activeBadge}>Active Now</Text>}
          </View>
          <View style={styles.roomParticipants}>
            <MaterialIcons name="group" size={16} color="#60A5FA" />
            <Text style={styles.participantText}>
              {room.participants} participating
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderMessage = ({ item }) => (
    <View style={styles.messageCard}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.initials}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.messageName}>{item.name}</Text>
        <Text style={styles.messageText}>{item.text}</Text>
        <View style={styles.messageMeta}>
          <Text style={styles.messageTime}>{item.time}</Text>
          <TouchableOpacity style={styles.metaButton}>
            <MaterialIcons name="favorite" size={14} color="#9CA3AF" />
            <Text style={styles.metaText}>{item.likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.metaButton}>
            <MaterialIcons name="chat" size={14} color="#9CA3AF" />
            <Text style={styles.metaText}>Reply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <MaterialIcons name="forum" size={26} color="#3B82F6" />
        <Text style={styles.headerText}>Discussion Rooms</Text>
      </View>

      {/* Rooms List */}
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 20 }}>
        {loadingRooms ? (
          <Text style={{ color: "#94A3B8" }}>Loading rooms...</Text>
        ) : (
          rooms.map((room) => (
            <RoomCard key={room._id || room.id} room={room} />
          ))
        )}
      </ScrollView>

      {/* Room Modal */}
      <Modal visible={!!selectedRoom} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedRoom?.title}</Text>
              {selectedRoom?.active && (
                <Text style={styles.activeBadge}>Active Now</Text>
              )}
            </View>

            {/* Participants */}
            <View style={styles.participantRow}>
              <MaterialIcons name="group" size={14} color="#60A5FA" />
              <Text style={styles.participantText}>
                {selectedRoom?.participants} participants
              </Text>
            </View>

            {/* Messages */}
            {loadingMessages ? (
              <Text style={{ color: "#94A3B8", padding: 16 }}>
                Loading messages...
              </Text>
            ) : (
              <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderMessage}
                contentContainerStyle={{ padding: 16 }}
                showsVerticalScrollIndicator={false}
              />
            )}

            {/* Chat Input */}
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Type your message..."
                placeholderTextColor="#9CA3AF"
                value={inputText}
                onChangeText={setInputText}
              />
              <TouchableOpacity
                style={styles.sendButton}
                onPress={sendMessage}
                activeOpacity={0.8}
              >
                <MaterialIcons name="send" size={20} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footerButtons}>
              <TouchableOpacity style={styles.participantsButton}>
                <MaterialIcons name="people" size={16} color="#fff" />
                <Text style={styles.footerText}>Participants</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.leaveButton}
                onPress={() => setSelectedRoom(null)}
              >
                <MaterialIcons name="logout" size={16} color="#fff" />
                <Text style={styles.footerText}>Leave Room</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// --- styles remain exactly the same as your version ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A", padding: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  headerText: { fontSize: 20, fontWeight: "700", color: "#3B82F6" },
  roomCard: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  roomHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  roomTitle: { color: "#fff", fontSize: 16, fontWeight: "600" },
  activeBadge: {
    backgroundColor: "rgba(5, 150, 105, 0.25)",
    color: "#34D399",
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  roomParticipants: { flexDirection: "row", alignItems: "center", gap: 4 },
  participantText: { color: "#60A5FA", fontSize: 14 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#1E293B",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "90%",
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  participantRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  messageCard: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontSize: 13, fontWeight: "bold" },
  messageName: { color: "#fff", fontWeight: "600" },
  messageText: { color: "#CBD5E1", fontSize: 14, marginTop: 2 },
  messageMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 4,
  },
  messageTime: { color: "#94A3B8", fontSize: 12 },
  metaButton: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { color: "#94A3B8", fontSize: 12 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    backgroundColor: "#0F172A",
    borderTopWidth: 1,
    borderTopColor: "#334155",
  },
  input: {
    flex: 1,
    backgroundColor: "#334155",
    color: "#fff",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: "#3B82F6",
    borderRadius: 999,
    padding: 10,
  },
  footerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#334155",
    backgroundColor: "#0F172A",
  },
  participantsButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#334155",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  leaveButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EF4444",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  footerText: { color: "#fff", fontSize: 14 },
});
