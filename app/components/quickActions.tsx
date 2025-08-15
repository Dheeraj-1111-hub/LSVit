import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const quickActions = [
  {
    title: 'Find Lenders',
    icon: 'search',
    backgroundColor: '#7c3aed', // purple
    onPress: () => console.log('Find Lenders tapped'),
  },
  {
    title: 'Take Quiz',
    icon: 'quiz',
    backgroundColor: '#16a34a', // green
    onPress: () => console.log('Take Quiz tapped'),
  },
  {
    title: 'EMI Calculator',
    icon: 'calculate',
    backgroundColor: '#2563eb', // blue
    onPress: () => console.log('EMI Calculator tapped'),
  },
  {
    title: 'Get Help',
    icon: 'support-agent',
    backgroundColor: '#9333ea', // purple
    onPress: () => console.log('Get Help tapped'),
  },
];

export default function QuickActions() {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <MaterialIcons name="campaign" size={20} color="#f87171" />
        <Text style={styles.headerText}>Quick Actions</Text>
      </View>

      {/* Grid layout: two items per row */}
      <View style={styles.grid}>
        {quickActions.map((action, index) => (
          <View key={index} style={styles.itemWrapper}>
            <TouchableOpacity
              onPress={action.onPress}
              style={[styles.actionBtn, { backgroundColor: action.backgroundColor }]}
              activeOpacity={0.85}
            >
              <MaterialIcons name={action.icon} size={24} color="white" />
              <Text style={styles.btnLabel}>{action.title}</Text>
            </TouchableOpacity>
          </View>
        ))}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  itemWrapper: {
    width: '48%',
    marginBottom: 12,
  },
  actionBtn: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnLabel: {
    color: 'white',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 6,
    textAlign: 'center',
  },
});
