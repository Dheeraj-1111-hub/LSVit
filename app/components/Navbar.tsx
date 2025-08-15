import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Modal,
  Animated,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from './../context/ThemeContext';

const { width } = Dimensions.get('window');

const languages = [
  { label: 'English', name: 'English' },
  { label: 'हिन्दी', name: 'Hindi' },
  { label: 'தமிழ்', name: 'Tamil' },
  { label: 'বাংলা', name: 'Bengali' },
  { label: 'తెలుగు', name: 'Telugu' },
  { label: 'मराठी', name: 'Marathi' },
  { label: 'ಕನ್ನಡ', name: 'Kannada' },
];

export default function CustomHeader() {
  const { theme, toggleTheme } = useTheme();
  const [notifVisible, setNotifVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [languageVisible, setLanguageVisible] = useState(false);
  const [slideAnim] = useState(new Animated.Value(-width));

  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -width,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setDrawerVisible(false));
  };

  return (
    <View style={[styles.headerWrapper, { backgroundColor: theme.background }]}>
      <View style={styles.headerContent}>
        {/* Left - Logo + Title */}
        <View style={styles.leftSection}>
          <Image
            source={require('../../assets/images/logo.jpg')} // <-- replace with your logo path
            style={styles.appLogo}
            resizeMode="contain"
          />
          <View>
            <Text style={[styles.appTitle, { color: theme.text }]}>LearnSphere</Text>
            <Text style={[styles.tagline, { color: theme.text }]}>
              Empowering Learning Everywhere
            </Text>
          </View>
        </View>

        {/* Right - Icons */}
        <View style={styles.iconRow}>
  {/* Hamburger Menu in place of Globe */}
  

  {/* Notifications */}
  <TouchableOpacity
    onPress={() => setNotifVisible(true)}
    style={[styles.iconButton, { backgroundColor: theme.secondary }]}
  >
    <MaterialIcons name="notifications" size={20} color={theme.text} />
    <View style={styles.notificationDot} />
  </TouchableOpacity>
  <TouchableOpacity
    onPress={openDrawer}
    style={[styles.iconButton, { backgroundColor: theme.secondary }]}
  >
    <MaterialIcons name="menu" size={20} color={theme.text} />
  </TouchableOpacity>

  {/* Replace Hamburger Menu with Settings */}
  
</View>

      </View>

      {/* Drawer Modal */}
      <Modal visible={drawerVisible} transparent animationType="fade">
        <View style={styles.drawerOverlay}>
          <TouchableOpacity style={styles.drawerBackground} onPress={closeDrawer} />
          <Animated.View
            style={[
              styles.drawerSlideRight,
              { right: slideAnim, backgroundColor: theme.secondary },
            ]}
          >
            {/* Profile */}
            <View style={styles.profileCard}>
              <View style={[styles.avatarCircle, { backgroundColor: theme.card }]}>
                <MaterialIcons name="account-circle" size={48} color={theme.primary} />
              </View>
              <View>
                <Text style={[styles.profileName, { color: theme.text }]}>Guest Learner</Text>
                <Text style={{ color: theme.text }}>Student</Text>
              </View>
            </View>

            {/* Drawer Items */}
            <TouchableOpacity style={styles.drawerItem}>
              <MaterialIcons name="menu-book" size={22} color={theme.text} />
              <Text style={[styles.drawerText, { color: theme.text }]}>My Courses</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.drawerItem}>
              <MaterialIcons name="quiz" size={22} color={theme.text} />
              <Text style={[styles.drawerText, { color: theme.text }]}>Quizzes</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.drawerItem} onPress={() => setLanguageVisible(true)}>
              <MaterialIcons name="language" size={22} color={theme.text} />
              <Text style={[styles.drawerText, { color: theme.text }]}>Language Selector</Text>
            </TouchableOpacity>

            {/* Theme Toggle */}
            <TouchableOpacity style={styles.drawerItem} onPress={toggleTheme}>
              <MaterialIcons name="brightness-6" size={22} color={theme.text} />
              <Text style={[styles.drawerText, { color: theme.text }]}>
                Switch to {theme.background === '#0f172a' ? 'Light' : 'Dark'} Theme
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.drawerItem, { marginTop: 30 }]}
              onPress={closeDrawer}
            >
              <MaterialIcons name="close" size={22} color="#ef4444" />
              <Text style={[styles.drawerText, { color: '#ef4444' }]}>Close</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    padding: 14,
    paddingTop: 40,
    elevation: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: { flexDirection: 'row', alignItems: 'center' },
  appLogo: {
    width: 42,
    height: 42,
    marginRight: 12,
    borderRadius:50,
  },
  appTitle: { fontSize: 19, fontWeight: 'bold' },
  tagline: { fontSize: 12 },
  iconRow: { flexDirection: 'row', alignItems: 'center' },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  notificationDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#facc15',
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: 'row-reverse',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  drawerBackground: { flex: 1 },
  drawerSlideRight: {
    width: '72%',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    borderBottomWidth: 1,
    paddingBottom: 20,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: { fontSize: 16, fontWeight: '600' },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  drawerText: { fontSize: 15, fontWeight: '500' },
});
