import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert, Image, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeHeader from '../../components/common/HomeHeader';
import { LinearGradient } from 'expo-linear-gradient';
import { useResponsive } from '../../utils/responsive';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const [isAvailable, setIsAvailable] = useState(true);
  const [availabilityWidth, setAvailabilityWidth] = useState(0);
  const [toggleAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const hasCompleted = await AsyncStorage.getItem('HAS_COMPLETED_ONBOARDING');
      if (!hasCompleted) {
        navigation.navigate('AvailabilityRoles');
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
    }
  };

  const handleAvailabilityToggle = async (value) => {
    if (value === true) {
      try {
        const hasCompleted = await AsyncStorage.getItem('HAS_COMPLETED_ONBOARDING');
        if (!hasCompleted) {
          navigation.navigate('AvailabilityRoles');
          return;
        }
      } catch (error) {
        console.error('Error checking onboarding status:', error);
      }
    }
    Animated.timing(toggleAnim, {
      toValue: value ? 0 : 1,
      duration: 220,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
    setIsAvailable(value);
  };

  const emergencyContacts = [
    { id: 1, label: 'Police', icon: require('../../assets/home_icons/2.png'), phone: '100' },
    { id: 2, label: 'Ambulance', icon: require('../../assets/home_icons/4.png'), phone: '108' },
    { id: 3, label: "Women's Safety", icon: require('../../assets/home_icons/5.png'), phone: '1091' },
    { id: 4, label: 'Local Helpline', icon: require('../../assets/home_icons/3.png'), phone: '112' }
  ];

  const quickActions = [
    { id: 1, label: 'Unsafe walk', icon: require('../../assets/home_icons/shoose.png') },
    { id: 2, label: 'Blood needed', icon: require('../../assets/home_icons/bolld.png') },
    { id: 3, label: 'Car issue', icon: require('../../assets/home_icons/car.png') }
  ];

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleQuickAction = (action) => {
    navigation.navigate('BeingFollowed', { source: 'quick_action', action: action?.label });
  };

  const handleEmergencyContact = (contact) => {
    const url = `tel:${contact.phone}`;
    Linking.openURL(url).catch(() => {
      Alert.alert(contact.label, `Dial ${contact.phone}`);
    });
  };

  const handlePresence = () => {
    navigation.navigate('WhatsHappening');
  };

  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader 
        onSettingsPress={handleSettings} 
        onLogoPress={() => navigation.navigate('DevLauncher')}
      />

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingHorizontal: spacing(20), paddingTop: vscale(12) }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth, alignSelf: 'center' }}>
          {/* Connected Message */}
          <Text style={[styles.connectedMessage, { fontSize: ms(18), marginBottom: vscale(12), lineHeight: ms(26) }]}>
            You're connected to people nearby.
          </Text>

          <View
            style={[styles.availabilityContainer, { padding: scale(2), marginBottom: vscale(15), borderRadius: scale(24), borderWidth: scale(1), shadowRadius: scale(8) }]}
            onLayout={(event) => {
              setAvailabilityWidth(event.nativeEvent.layout.width);
            }}
          >
            {availabilityWidth > 0 && (
              <Animated.View
                style={[
                  styles.availabilitySlider,
                  {
                    width: availabilityWidth / 2 - scale(4),
                    transform: [
                      {
                        translateX: toggleAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [scale(2), availabilityWidth / 2],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <LinearGradient
                  colors={['#EC6E63', '#D84D42']}
                  start={{ x: 0.2, y: 0.0 }}
                  end={{ x: 0.8, y: 1.0 }}
                  style={styles.availabilitySliderGradient}
                />
              </Animated.View>
            )}
            <TouchableOpacity
              style={[
                styles.availabilityButton,
                { paddingVertical: vscale(8), paddingHorizontal: spacing(16), borderRadius: scale(22) }
              ]}
              onPress={() => handleAvailabilityToggle(true)}
            >
              <Text style={[
                styles.availabilityButtonText,
                isAvailable && styles.availabilityButtonTextActive,
                { fontSize: ms(14) }
              ]}>
                Available
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.availabilityButton,
                { paddingVertical: vscale(8), paddingHorizontal: spacing(16), borderRadius: scale(22) }
              ]}
              onPress={() => handleAvailabilityToggle(false)}
            >
              <Text style={[
                styles.availabilityButtonText,
                !isAvailable && styles.availabilityButtonTextActive,
                { fontSize: ms(14) }
              ]}>
                Not Available
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={[{ fontSize: ms(12), marginBottom: vscale(5) }]}>
            Bookmarks
          </Text>
          {/* Quick Actions */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: spacing(10), paddingRight: spacing(20) }}
            style={[styles.quickActionsContainer, { marginBottom: vscale(12) }]}
          >
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.quickActionButton, { paddingHorizontal: spacing(10), height: vscale(40), borderRadius: scale(24), borderWidth: scale(1), shadowRadius: scale(6) }]}
                onPress={() => handleQuickAction(action)}
              >
                <Image 
                  source={action.icon} 
                  style={{ width: scale(22), height: scale(22) }} 
                  resizeMode="contain" 
                />
                <Text 
                  style={[styles.quickActionLabel, { fontSize: ms(12), marginLeft: spacing(8) }]}
                  numberOfLines={1}
                >
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={[styles.quickActionSubtext, { fontSize: ms(13), marginBottom: vscale(20) }]}>
            Quick actions based on what you face often.
          </Text>

          {/* Need Presence Section */}
          <View style={[styles.presenceSection, { marginBottom: vscale(40) }]}>
            <TouchableOpacity onPress={handlePresence} activeOpacity={0.9}>
              <View style={[styles.presenceButtonContainer, { width: scale(180), height: scale(180), borderRadius: scale(90), marginBottom: vscale(5) }]}>
                <Image 
                  source={require('../../assets/home_icons/1.png')} 
                  style={{ width: scale(180), height: scale(180) }} 
                  resizeMode="contain" 
                />
              </View>
            </TouchableOpacity>

            {/* Title and Description */}
            <Text style={[styles.presenceTitle, { fontSize: ms(20), marginBottom: vscale(6) }]}>Need Presence</Text>
            <Text style={[styles.presenceSubtitle, { fontSize: ms(13), lineHeight: ms(22), marginBottom: vscale(8)  }]}>
              Calm local support, no escalation
            </Text>
          </View>

          {/* Emergency Contacts Grid */}
          <View style={[styles.emergencyContactsContainer, { gap: spacing(12) }]}>
            {emergencyContacts.map((contact) => (
              <TouchableOpacity
                key={contact.id}
                style={[styles.emergencyContactButton, { paddingVertical: vscale(8), paddingHorizontal: spacing(14), borderRadius: scale(18), borderWidth: scale(1), shadowRadius: scale(6) }]}
                onPress={() => handleEmergencyContact(contact)}
              >
                <View style={[styles.emergencyContactIconWrapper, { marginRight: spacing(12) }]}>
                  <Image 
                    source={contact.icon} 
                    style={{ width: scale(30), height: scale(30) }} 
                    resizeMode="contain" 
                  />
                </View>
                <Text style={[styles.emergencyContactLabel, { fontSize: ms(13) }]}>{contact.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Spacer */}
          <View style={[styles.spacer, { height: vscale(20) }]} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
  },

  // ===== CONNECTED MESSAGE =====
  connectedMessage: {
    fontWeight: '400',
    color: '#2C3E50',
    textAlign: 'center',
  },

  // ===== AVAILABILITY TOGGLE =====
  availabilityContainer: {
    flexDirection: 'row',
    backgroundColor: '#ECEFF4',
    borderColor: '#D0D5DD',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    elevation: 3,
  },

  availabilityButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  availabilityButtonActive: {
  },
  availabilityGradientFill: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },

  availabilityButtonText: {
    fontWeight: '600',
    color: '#6B7280',
  },

  availabilityButtonTextActive: {
    color: '#FFFFFF',
  },

  availabilitySlider: {
    position: 'absolute',
    top: 2,
    bottom: 2,
    left: 0,
    borderRadius: 22,
    shadowColor: 'rgba(0,0,0,0.25)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },

  availabilitySliderGradient: {
    flex: 1,
    borderRadius: 22,
  },

  // ===== QUICK ACTIONS =====
  quickActionsContainer: {
  },

  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderColor: '#D0D5DD',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    elevation: 2,
  },

  quickActionLabel: {
    fontWeight: '500',
    color: '#2C3E50',
    textAlign: 'left',
  },

  quickActionSubtext: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },

  // ===== PRESENCE SECTION =====
  presenceSection: {
    alignItems: 'center',
  },

  presenceButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },

  presenceTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  presenceSubtitle: {
    fontWeight: '400',
    color: '#666666',
    textAlign: 'center',
  },

  // ===== EMERGENCY CONTACTS GRID =====
  emergencyContactsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  emergencyContactButton: {
    width: '48%',
    borderColor: '#D0D5DD',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    elevation: 2,
  },

  emergencyContactIconWrapper: {
    flexShrink: 0,
  },

  emergencyContactLabel: {
    fontWeight: '600',
    color: '#2C3E50',
    flex: 1,
  },

  // ===== SPACER =====
  spacer: {
  },
});

export default HomeScreen;
