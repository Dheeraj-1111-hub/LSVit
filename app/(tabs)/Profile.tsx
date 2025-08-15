import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import FloatingAssistant from '../../../../Assistant';
import ProfileHeader from '../components/NewProfile/ProfileHeader';
import LearningOverview from '../components/NewProfile/LearningOverview';
import RecentAchievements from '../components/NewProfile/RecentAchievements';
import LearningPreferences from '../components/NewProfile/LearningPreferences';

const Profile = () => {
  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.headerContainer}>
        <ProfileHeader />
      </View>

      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: 150 }} /> 
        <LearningOverview />
        <RecentAchievements />
        <LearningPreferences />
      </ScrollView>

      
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: '#111827',
  },
  scrollContent: {
    paddingBottom: 20,
  },
});
