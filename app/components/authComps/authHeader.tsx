// CreditBridgeHeader.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const CreditBridgeHeader = () => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <View style={styles.iconWrapper}>
            <Icon name="account-balance" size={32} color="#ffffff" />
          </View>
          <Text style={styles.title}>CreditBridge</Text>
          <Text style={styles.subtitle}>Building Financial Futures</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default CreditBridgeHeader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2937', // gray-900
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: '#374151', // gray-800
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 64,
    height: 64,
    backgroundColor: '#2563eb', // primary-600
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#60a5fa', // primary-400
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af', // gray-400
  },
});
