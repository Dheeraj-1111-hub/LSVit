
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ProgressCard({
  progress = {
    literacy: 75,
    creditScore: 60,
  },
}) {
  return (
    <View style={styles.card}>
      {/* Title */}
      <View style={styles.titleRow}>
        <MaterialCommunityIcons name="trending-up" size={20} color="#facc15" />
        <Text style={styles.title}>Your Progress</Text>
      </View>

      {/* Literacy Progress */}
      <View style={styles.metricRow}>
        <Text style={styles.metricLabel}>Financial Literacy</Text>
        <Text style={styles.metricValue}>{progress.literacy}%</Text>
      </View>
      <View style={styles.progressBarBackground}>
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${progress.literacy}%`,
              backgroundColor: '#7c3aed', // purple
            },
          ]}
        />
      </View>

      {/* Credit Score Progress */}
      <View style={styles.metricRow}>
        <Text style={styles.metricLabel}>Credit Score Building</Text>
        <Text style={styles.metricValue}>{progress.creditScore}%</Text>
      </View>
      <View style={styles.progressBarBackground}>
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${progress.creditScore}%`,
              backgroundColor: '#16a34a', // green
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1f2937', // gray-800
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#374151', // gray-700
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  metricLabel: {
    fontSize: 13,
    color: '#d1d5db',
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '600',
    color: 'white',
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#374151', // gray-700
    borderRadius: 12,
    marginTop: 6,
  },
  progressBarFill: {
    height: 8,
    borderRadius: 12,
  },
});
