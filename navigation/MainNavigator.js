import React from "react";

import { View } from "react-native";
import ChatListScreen from "../screens/ChatListScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { MaterialIcons } from "@expo/vector-icons";
import { TouchableRipple } from "react-native-paper"; // or react-native-ripple
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import ChatSettingsScreen from "../screens/ChatSettingsScreen";
import ChatScreen from "../screens/ChatScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
     
    >
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: "Settings",
          tabBarIcon: ({ color, focused, size }) => (
            <View
              style={{
                width: size, // Give some padding
                height: size,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <MaterialIcons
                name={focused ? "settings" : "settings-applications"}
                color={focused ? "blue" : color}
                size={size}
              />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="ChatList"
        component={ChatListScreen}
        options={{
          tabBarLabel: "Chat List",
          tabBarIcon: ({ color, focused, size }) => (
            <View
              style={{
                width: size,
                height: size,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <MaterialIcons
                name={focused ? "chat" : "chat-bubble-outline"}
                color={focused ? "blue" : color}
                size={size}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};
const MainNavigator = () => {
  return (

      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="ChatSettings"
          component={ChatSettingsScreen}
          options={{
            headerShown: false,
            
          }}

        
        />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{
            headerShown: false,
            title:'',
            headerBackTitle:'Back'
          }}
        />
      </Stack.Navigator>
  
  );
};

export default MainNavigator;
