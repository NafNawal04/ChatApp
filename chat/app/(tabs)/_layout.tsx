import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ContactsScreen from "./index";
import ChatScreen from "./chat";
import React from 'react';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';

const Tab = createBottomTabNavigator();

export default function TabLayout() {

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="index"
        component={ContactsScreen}
        options={{
          title: 'Chat Contacts',
          tabBarIcon: ({ color }) => <FontAwesome5 size={28} name="history" color={color} />,
        }}
      />
      <Tab.Screen
        name="chat"
        component={ChatScreen}
        options={{
          title: 'Conversation',
          tabBarIcon: ({ color }) => <Entypo size={28} name="chat" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
