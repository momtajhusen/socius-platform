import React from 'react';
import { Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';

// Tab Screens
import HomeScreen from '../screens/home/HomeScreen';
import PrepareStayReadyScreen from '../screens/home/PrepareStayReadyScreen';
import CommunityScreen from '../screens/community/CommunityScreen';
import ProfileScreen from '../screens/home/ProfileScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          left: 10,
          right: 10,
          bottom: 6,
          height: 72,
          backgroundColor: '#FFFFFF',
          borderRadius: 28,
          borderWidth: 1,
          borderColor: '#E8EAED',
          paddingVertical: 8,
          elevation: 20,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
        },
        tabBarBackground: () => (
          <LinearGradient
            colors={['#FFFFFF', '#FFFFFF']}
            start={{ x: 0.5, y: 0.0 }}
            end={{ x: 0.5, y: 1.0 }}
            style={{ flex: 1, borderRadius: 28 }}
          />
        ),
        tabBarActiveTintColor: '#DC5C69',
        tabBarInactiveTintColor: '#6B7A8F',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarIcon: ({ focused }) => {
          let iconSource;

          if (route.name === 'HomeTab') {
            iconSource = focused 
              ? require('../assets/navigation_iocns/1.png') 
              : require('../assets/navigation_iocns/5.png');
          } else if (route.name === 'PrepareTab') {
            iconSource = focused 
              ? require('../assets/navigation_iocns/2.png') 
              : require('../assets/navigation_iocns/6.png');
          } else if (route.name === 'CommunityTab') {
            iconSource = focused 
              ? require('../assets/navigation_iocns/3.png') 
              : require('../assets/navigation_iocns/7.png');
          } else if (route.name === 'ProfileTab') {
            iconSource = focused 
              ? require('../assets/navigation_iocns/4.png') 
              : require('../assets/navigation_iocns/8.png');
          }

          const isCommunity = route.name === 'CommunityTab';

          return (
            <Image 
              source={iconSource} 
              style={{ width: isCommunity ? 36 : 28, height: isCommunity ? 36 : 28 }} 
              resizeMode="contain" 
            />
          );
        },
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen}
        options={{ 
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen 
        name="PrepareTab" 
        component={PrepareStayReadyScreen}
        options={{ 
          tabBarLabel: 'Prepare',
        }}
      />
      <Tab.Screen 
        name="CommunityTab" 
        component={CommunityScreen}
        options={{ 
          tabBarLabel: 'Community',
        }}
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen}
        options={{ 
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
