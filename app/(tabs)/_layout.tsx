// Layout.tsx
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import {
  Text,
  View,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";
import { useRouter } from "expo-router";
import Home from "./Home";
import Search from "./Search";
import Explore from "./Explore";
import Profile from "./Profile";
import FloatingAssistant from "../../../../Assistant";

const Tab = createBottomTabNavigator();

export default function Layout() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const router = useRouter();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopColor: theme.border || "#374151",
          borderTopWidth: 1,
          height: (Platform.OS === "ios" ? 80 : 60) + insets.bottom,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 6,
          paddingTop: 6,
        },
        tabBarLabel: ({ focused }) => (
          <Text
            style={[
              styles.label,
              { color: focused ? theme.primary : theme.text },
            ]}
          >
            {route.name}
          </Text>
        ),
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.text,
      })}
    >
      <Tab.Screen
        name="Learn"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="school"
              size={focused ? 26 : 22}
              color={focused ? theme.primary : theme.text}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Explore"
        component={Explore}
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="explore"
              size={focused ? 26 : 22}
              color={focused ? theme.primary : theme.text}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Community"
        component={Search}
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="people"
              size={focused ? 26 : 22}
              color={focused ? theme.primary : theme.text}
            />
          ),
        }}
      />
      

      
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="person"
              size={focused ? 26 : 22}
              color={focused ? theme.primary : theme.text}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: "500",
  },
  centerButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Platform.OS === "ios" ? 20 : 0,
    elevation: 4,
  },
});
