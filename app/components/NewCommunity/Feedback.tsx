import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  ScrollView,
  TextInput,
} from "react-native";
import { MaterialIcons, Ionicons, FontAwesome } from "@expo/vector-icons";

const resources = [
  { id: "1", title: "JS Array Methods Cheatsheet", author: "Mahesh Babu", rating: 4.8, reviews: 24 },
  { id: "2", title: "CSS Grid Visual Guide", author: "George.A", rating: 4.6, reviews: 18 },
];

export default function PeerFeedback() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  const [rating, setRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewContent, setReviewContent] = useState("");
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "John D.",
      initials: "JD",
      title: "Very helpful!",
      content: "This cheatsheet clarified all my doubts.",
      rating: 5,
      date: "2 days ago",
      color: "#7c3aed",
    },
    {
      id: 2,
      name: "Sarah M.",
      initials: "SM",
      title: "Good reference",
      content: "Helpful, but could include more examples.",
      rating: 4,
      date: "1 week ago",
      color: "#f59e0b",
    },
  ]);

  const renderStars = (rating, size = 16) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FontAwesome
        key={i}
        name={i < rating ? "star" : "star-o"}
        size={size}
        color="#fbbf24"
        style={{ marginRight: 2 }}
      />
    ));
  };

  const handleRateReview = (resource) => {
    setSelectedResource(resource);
    setModalVisible(true);
    setRating(Math.round(resource.rating));
  };

  const handleSubmitReview = () => {
    if (!reviewTitle || !reviewContent || rating === 0) return;
    const newReview = {
      id: reviews.length + 1,
      name: "Anonymous",
      initials: "AN",
      title: reviewTitle,
      content: reviewContent,
      rating,
      date: "Just now",
      color: "#3b82f6",
    };
    setReviews([newReview, ...reviews]);
    setReviewTitle("");
    setReviewContent("");
    setRating(0);
  };

  const renderItem = ({ item }) => (
    <View style={styles.resourceCard}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.author}>Created by {item.author}</Text>
      <View style={styles.ratingRow}>
        <View style={styles.starsRow}>{renderStars(item.rating)}</View>
        <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
        <Text style={styles.reviewCount}>{item.reviews} reviews</Text>
      </View>
      <TouchableOpacity
        style={styles.rateButton}
        activeOpacity={0.8}
        onPress={() => handleRateReview(item)}
      >
        <Text style={styles.rateButtonText}>Rate & Review</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <MaterialIcons name="rate-review" size={24} color="#7c3aed" style={{ marginRight: 6 }} />
        <Text style={styles.headerText}>Peer Feedback</Text>
      </View>

      <FlatList
        data={resources}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        scrollEnabled={false}
      />

      {/* Modal */}
      <Modal visible={modalVisible} animationType="slide">
        <ScrollView style={{ flex: 1, backgroundColor: "#111827" }}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={20} color="#7c3aed" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          {/* Selected Resource */}
          {selectedResource && (
            <View style={styles.resourceCard}>
              <Text style={styles.title}>{selectedResource.title}</Text>
              <Text style={styles.author}>Created by {selectedResource.author}</Text>
              <View style={styles.ratingRow}>
                <View style={styles.starsRow}>{renderStars(selectedResource.rating, 20)}</View>
                <Text style={styles.ratingText}>{selectedResource.rating.toFixed(1)}</Text>
                <Text style={styles.reviewCount}>{selectedResource.reviews} reviews</Text>
              </View>
            </View>
          )}

          {/* Add Review */}
          <View style={styles.resourceCard}>
            <Text style={[styles.headerText, { fontSize: 16, marginBottom: 12 }]}>
              Add Your Rating & Review
            </Text>

            <Text style={styles.author}>Your rating</Text>
            <View style={styles.starsRow}>
              {Array.from({ length: 5 }, (_, i) => (
                <TouchableOpacity key={i} onPress={() => setRating(i + 1)}>
                  <FontAwesome
                    name={i < rating ? "star" : "star-o"}
                    size={28}
                    color={i < rating ? "#fbbf24" : "#9ca3af"}
                    style={{ marginRight: 6 }}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.author}>Review title</Text>
            <TextInput
              value={reviewTitle}
              onChangeText={setReviewTitle}
              placeholder="Summarize your experience"
              placeholderTextColor="#9ca3af"
              style={styles.input}
            />

            <Text style={styles.author}>Your review</Text>
            <TextInput
              value={reviewContent}
              onChangeText={setReviewContent}
              placeholder="What did you like or dislike?"
              placeholderTextColor="#9ca3af"
              style={[styles.input, { height: 100 }]}
              multiline
            />

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmitReview}>
              <Text style={styles.submitButtonText}>Submit Review</Text>
            </TouchableOpacity>
          </View>

          {/* Community Reviews */}
          <View style={{ marginHorizontal: 10 }}>
            <Text style={[styles.headerText, { fontSize: 18, marginBottom: 12 }]}>
              Community Reviews
            </Text>
            {reviews.map((rev) => (
              <View key={rev.id} style={[styles.resourceCard, { padding: 12 }]}>
                <View style={styles.reviewHeader}>
                  <Text style={[styles.title, { fontSize: 14 }]}>{rev.title}</Text>
                  <View style={styles.starsRow}>{renderStars(rev.rating)}</View>
                </View>
                <Text style={[styles.author, { fontSize: 12 }]}>{rev.name} • {rev.date}</Text>
                <Text style={[styles.author, { fontSize: 14, marginTop: 6 }]}>{rev.content}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 40, marginBottom: 40 },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 12, marginHorizontal: 14 },
  headerText: { fontSize: 20, fontWeight: "600", color: "#7c3aed" },
  resourceCard: { backgroundColor: "#1f2937", borderRadius: 14, padding: 16, marginHorizontal: 10, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 5 },
  title: { fontWeight: "500", fontSize: 16, marginBottom: 4, color: "white" },
  author: { fontSize: 14, color: "#9ca3af", marginBottom: 12 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  starsRow: { flexDirection: "row", marginRight: 8 },
  ratingText: { fontSize: 14, fontWeight: "600", color: "white", marginRight: 12 },
  reviewCount: { fontSize: 12, color: "#9ca3af" },
  rateButton: { borderWidth: 1, borderColor: "#7c3aed", borderRadius: 12, paddingVertical: 12, alignItems: "center", flexDirection: "row", justifyContent: "center", marginTop: 6 },
  rateButtonText: { color: "#7c3aed", fontWeight: "600", fontSize: 14 },
  backButton: { flexDirection: "row", alignItems: "center", margin: 16 },
  backText: { color: "#7c3aed", fontWeight: "600", marginLeft: 6 },
  input: { backgroundColor: "#374151", borderRadius: 12, padding: 12, color: "#fff", borderWidth: 1, borderColor: "#4B5563", marginBottom: 12 },
  submitButton: { backgroundColor: "#7c3aed", paddingVertical: 12, borderRadius: 12, alignItems: "center", marginTop: 8 },
  submitButtonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  reviewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 4 },
});
