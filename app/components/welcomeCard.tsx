import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function WelcomeCard() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#7c3aed', '#5b21b6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientCard}
      >
        <Text style={styles.title}>Welcome to Safe Credit</Text>
        <Text style={styles.subtitle}>
          Transition from informal borrowing to secure, government-backed credit solutions
        </Text>

        <View style={styles.featuresContainer}>
          <View style={styles.featureBox}>
            <View style={styles.featureRow}>
              <MaterialCommunityIcons name="shield-check" size={20} color="#e9d5ff" />
              <Text style={styles.featureText} numberOfLines={2}>
                Safe & Secure
              </Text>
            </View>
          </View>

          <View style={styles.featureBox}>
            <View style={styles.featureRow}>
              <Ionicons name="school-outline" size={20} color="#e9d5ff" />
              <Text style={styles.featureText} numberOfLines={2}>
                Learn & Grow
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom:0,
  },
  gradientCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    color: '#ddd6fe',
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featureBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    flexShrink: 1,
    marginLeft: 8,
    color: 'white',
    fontSize: 13,
    fontWeight: '500',
  },
});
