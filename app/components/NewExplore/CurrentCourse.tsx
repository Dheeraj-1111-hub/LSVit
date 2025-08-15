import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router"; 
export default function CurrentCourse() {
  const router = useRouter(); 

  const handleChangeCourse = () => {
   
    router.push("/(initial)/Goals");
  };

  return (
    <View style={styles.container}>
      <View style={styles.courseBox}>
        <Text style={styles.courseTitle}>Current Course: Front-end Development</Text>
        <Text style={styles.progressText}>Progress: 68% complete</Text>
        <TouchableOpacity style={styles.button} onPress={handleChangeCourse} activeOpacity={0.7}>
          <MaterialIcons
            name="swap-horiz"
            size={20}
            color="white"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.buttonText}>Change Course</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const PRIMARY_600 = "#7c3aed"; 
const PRIMARY_700 = "#7c3aed"; 
const PRIMARY_800 = "rgba(29, 78, 216, 0.3)"; 

const styles = StyleSheet.create({
  container: {
    marginBottom: 40, 
  },
  courseBox: {
    backgroundColor: PRIMARY_800,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#7c3aed", 
  },
  courseTitle: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 8,
    color: "white",
  },
  progressText: {
    color: "#d1d5db", 
    fontSize: 12,
    marginBottom: 12,
  },
  button: {
    width: "100%",
    backgroundColor: PRIMARY_600,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
});
