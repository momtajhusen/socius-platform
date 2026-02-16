import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, Animated, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useResponsive } from '../../utils/responsive';
import AsyncStorage from '@react-native-async-storage/async-storage';

import * as ExpoSplashScreen from 'expo-splash-screen';

const { width, height } = Dimensions.get('window');

const SplashScreen = () => {
  const navigation = useNavigation();
  const { scale, ms, spacing } = useResponsive();
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    // Hide native splash screen as soon as our custom component is mounted
    const hideNativeSplash = async () => {
      try {
        await ExpoSplashScreen.hideAsync();
      } catch (e) {
        console.warn('Error hiding native splash:', e);
      }
    };
    hideNativeSplash();

    // Start fade in animation for logo and text
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Navigate after some time based on onboarding status
    const timer = setTimeout(async () => {
      try {
        const hasCompleted = await AsyncStorage.getItem('HAS_COMPLETED_ONBOARDING');
        if (hasCompleted) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainApp', params: { screen: 'HomeTab' } }],
          });
        } else {
          navigation.replace('WhatSociusIs');
        }
      } catch (e) {
        navigation.replace('WhatSociusIs');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/icons/icon-03.png')}
            style={{ width: scale(150), height: scale(150) }}
            resizeMode="contain"
          />
        </View>
        
        <View style={styles.textContainer}>
          <Text style={[styles.title, { fontSize: ms(48) }]}>
            Socius
          </Text>
          <Text style={[styles.subtitle, { fontSize: ms(20), marginTop: spacing.xs }]}>
            You're not alone.
          </Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    // Figma looks like it's slightly above the absolute center
    marginTop: -height * 0.05,
  },
  logoContainer: {
    padding: 0,
    margin: 0,
    marginBottom: -10, // Negative margin to bring text even closer to logo
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    color: '#4A4A4A',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontWeight: '400',
    color: '#000000',
    marginTop:10
  },
});

export default SplashScreen;
