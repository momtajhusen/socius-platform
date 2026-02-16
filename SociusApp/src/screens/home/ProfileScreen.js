import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Animated, Easing, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';
import { LinearGradient } from 'expo-linear-gradient';

const ProfileScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const [isAvailable, setIsAvailable] = useState(true);
  const [availabilityWidth, setAvailabilityWidth] = useState(0);
  const [toggleAnim] = useState(new Animated.Value(0));
  const [selectedCategories, setSelectedCategories] = useState([
    'Calm presence',
    'Care & support',
  ]);
  const [associationsExpanded, setAssociationsExpanded] = useState(false);
  const [collegeAssociation, setCollegeAssociation] = useState('');
  const [worshipAssociation, setWorshipAssociation] = useState('');
  const [workAssociation, setWorkAssociation] = useState('');

  const categories = [
    { id: 1, label: 'Calm presence' },
    { id: 2, label: 'Care & support' },
    { id: 3, label: 'Medical awareness' },
    { id: 4, label: 'Language support' },
    { id: 5, label: 'Elder assistance' },
  ];

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const toggleCategory = (label) => {
    if (selectedCategories.includes(label)) {
      setSelectedCategories(selectedCategories.filter(c => c !== label));
    } else {
      setSelectedCategories([...selectedCategories, label]);
    }
  };

  const handleSettingsControls = () => {
    navigation.navigate('Settings');
  };

  const handleAvailabilityToggle = (value) => {
    Animated.timing(toggleAnim, {
      toValue: value ? 0 : 1,
      duration: 220,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
    setIsAvailable(value);
  };

  const handleSaveAssociations = () => {
    setAssociationsExpanded(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingVertical: vscale(16), flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}>
        <Image 
          source={require('../../assets/icons/icon-03.png')} 
          style={{ width: scale(35), height: scale(35), resizeMode: 'contain', marginRight: spacing(8) }} 
        />
        <Text style={[styles.headerTitle, { fontSize: ms(28) }]}>Socius</Text>
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingHorizontal: spacing(16), paddingTop: vscale(20), paddingBottom: vscale(80) }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth, alignSelf: 'center' }}>
          {/* Profile Card */}
          <View style={[styles.profileCard, { paddingHorizontal: spacing(20), paddingVertical: vscale(16), borderRadius: scale(20) }]}>
            <View style={[styles.profileHeader, { marginBottom: vscale(14) }]}>
              <View style={[styles.avatarContainer, { width: scale(60), height: scale(60), borderRadius: scale(30), marginRight: spacing(12) }]}>
                <Image 
                  source={require('../../assets/icons/icon-01.png')} 
                  style={{ width: scale(60), height: scale(60), borderRadius: scale(30), resizeMode: 'cover' }} 
                />
              </View>
              <View style={styles.profileInfo}>
                <Text style={[styles.profileName, { fontSize: ms(20), marginBottom: vscale(2) }]}>Aman K.</Text>
                <Text style={[styles.profileRole, { fontSize: ms(14), marginBottom: vscale(6) }]}>Role: Volunteer</Text>
                <View style={styles.verifiedBadge}>
                  <Icon name="check-circle" size={ms(16)} color="#4CAF50" />
                  <Text style={[styles.verifiedText, { fontSize: ms(13) }]}>Verified</Text>
                </View>
              </View>
            </View>

            <View style={[styles.divider, { height: scale(1), marginVertical: vscale(12) }]} />

            <Text style={[styles.profileNotice, { fontSize: ms(11), lineHeight: ms(20) }]}>Your profile is visible only when you choose to share presence.</Text>
          </View>

          {/* Availability Card */}
          <View style={[styles.availabilityCard, { paddingHorizontal: spacing(20), paddingVertical: vscale(16), borderRadius: scale(20) }]}>
            <View style={styles.availabilityHeader}>
              <Text style={[styles.availabilityTitle, { fontSize: ms(16), marginBottom: vscale(4) }]}>Available to be aware</Text>
              <Text style={[styles.availabilitySubtext, { fontSize: ms(13) }]}>You can change this anytime.</Text>
            </View>
            <View
              style={[styles.availabilityToggleContainer, { padding: scale(2), borderRadius: scale(24), borderWidth: scale(1), marginTop: vscale(10) }]}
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
                  styles.availabilityToggleButton,
                  { paddingVertical: vscale(6), paddingHorizontal: spacing(14), borderRadius: scale(22) },
                ]}
                onPress={() => handleAvailabilityToggle(true)}
              >
                <Text
                  style={[
                    styles.availabilityToggleText,
                    isAvailable && styles.availabilityToggleTextActive,
                    { fontSize: ms(13) },
                  ]}
                >
                  Available
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.availabilityToggleButton,
                  { paddingVertical: vscale(6), paddingHorizontal: spacing(14), borderRadius: scale(22) },
                ]}
                onPress={() => handleAvailabilityToggle(false)}
              >
                <Text
                  style={[
                    styles.availabilityToggleText,
                    !isAvailable && styles.availabilityToggleTextActive,
                    { fontSize: ms(13) },
                  ]}
                >
                  Not Available
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* What I'm Open To */}
          <View style={[styles.categoriesCard, { paddingHorizontal: spacing(20), paddingVertical: vscale(20), borderRadius: scale(20) }]}>
            <Text style={[styles.categoriesTitle, { fontSize: ms(16), marginBottom: vscale(14) }]}>What I'm open to</Text>
            
            <View style={[styles.categoryGrid, { gap: spacing(8), marginBottom: vscale(14) }]}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryButton,
                    selectedCategories.includes(category.label) && styles.categoryButtonSelected,
                    { paddingVertical: vscale(10), paddingHorizontal: spacing(12), borderRadius: scale(22) }
                  ]}
                  onPress={() => toggleCategory(category.label)}
                >
                  <Text style={[
                    styles.categoryButtonText,
                    selectedCategories.includes(category.label) && styles.categoryButtonTextSelected,
                    { fontSize: ms(13) }
                  ]}>
                    {category.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.categoriesHint, { fontSize: ms(13), lineHeight: ms(20) }]}>This helps filter what you may see. Nothing is required.</Text>
          </View>

          {/* Verification Card */}
          <View style={[styles.verificationCard, { paddingHorizontal: spacing(20), paddingVertical: vscale(20), borderRadius: scale(20) }]}>
            <Text style={[styles.verificationTitle, { fontSize: ms(16), marginBottom: vscale(14), paddingBottom: vscale(10) }]}>Verification</Text>
            
            <View style={[styles.verificationRow, { marginBottom: vscale(12) }]}>
              <View style={[styles.verificationItem, { flex: 1, marginRight: spacing(8), gap: spacing(6) }]}>
                <Icon name="check-circle" size={ms(18)} color="#4CAF50" />
                <Text style={[styles.verificationText, { fontSize: ms(14) }]}>Identity verified</Text>
              </View>

              <View style={[styles.verificationItem, { flex: 1, marginLeft: spacing(8), gap: spacing(6) }]}>
                <Icon name="check-circle" size={ms(18)} color="#4CAF50" />
                <Text style={[styles.verificationText, { fontSize: ms(14) }]}>Phone verified</Text>
              </View>
            </View>

            <TouchableOpacity>
              <Text style={[styles.verificationLink, { fontSize: ms(13), marginTop: vscale(4) }]}>View verification details</Text>
            </TouchableOpacity>
          </View>

          {/* Associations Card */}
          <View style={[styles.associationsCard, { paddingHorizontal: spacing(20), paddingVertical: vscale(20), borderRadius: scale(20) }]}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setAssociationsExpanded((prev) => !prev)}
              style={[styles.associationsHeader, { paddingBottom: vscale(10), marginBottom: vscale(8) }]}
            >
              <Text style={[styles.associationsTitle, { fontSize: ms(16) }]}>
                Associations <Text style={[styles.optional, { fontSize: ms(14) }]}>({'(optional)'})</Text>
              </Text>
              <Icon
                name={associationsExpanded ? 'chevron-up' : 'chevron-down'}
                size={ms(20)}
                color="#999999"
              />
            </TouchableOpacity>

            {associationsExpanded ? (
              <>
                <View style={[styles.associationItem, { paddingVertical: vscale(10) }]}>
                  <TextInput
                    style={[styles.associationInput, { fontSize: ms(14) }]}
                    placeholder="College / University"
                    placeholderTextColor="#B0B0B0"
                    value={collegeAssociation}
                    onChangeText={setCollegeAssociation}
                  />
                </View>

                <View style={[styles.associationItem, { paddingVertical: vscale(10) }]}>
                  <TextInput
                    style={[styles.associationInput, { fontSize: ms(14) }]}
                    placeholder="Mosque / Temple / Church"
                    placeholderTextColor="#B0B0B0"
                    value={worshipAssociation}
                    onChangeText={setWorshipAssociation}
                  />
                </View>

                <View style={[styles.associationItem, { paddingVertical: vscale(10) }]}>
                  <TextInput
                    style={[styles.associationInput, { fontSize: ms(14) }]}
                    placeholder="Workplace / Local group"
                    placeholderTextColor="#B0B0B0"
                    value={workAssociation}
                    onChangeText={setWorkAssociation}
                  />
                </View>

                <TouchableOpacity
                  style={[styles.associationSaveButton, { marginTop: vscale(12), borderRadius: scale(24), paddingVertical: vscale(10), paddingHorizontal: spacing(20) }]}
                  onPress={handleSaveAssociations}
                >
                  <Text style={[styles.associationSaveText, { fontSize: ms(14) }]}>Save associations</Text>
                </TouchableOpacity>

                <Text style={[styles.associationHint, { fontSize: ms(13), marginTop: vscale(10), lineHeight: ms(20) }]}>
                  Used only for context. Not shown publicly.
                </Text>
              </>
            ) : (
              <>
                <View style={[styles.associationItem, { paddingVertical: vscale(10) }]}>
                  <Text style={[styles.associationText, { fontSize: ms(14) }]}>
                    {collegeAssociation || 'College / University'}
                  </Text>
                </View>

                <View style={[styles.associationItem, { paddingVertical: vscale(10) }]}>
                  <Text style={[styles.associationText, { fontSize: ms(14) }]}>
                    {worshipAssociation || 'Mosque / Temple / Church'}
                  </Text>
                </View>

                <View style={[styles.associationItem, { paddingVertical: vscale(10) }]}>
                  <Text style={[styles.associationText, { fontSize: ms(14) }]}>
                    {workAssociation || 'Workplace / Local group'}
                  </Text>
                </View>

                <Text style={[styles.associationHint, { fontSize: ms(13), marginTop: vscale(10), lineHeight: ms(20) }]}>
                  Used only for context. Not shown publicly.
                </Text>
              </>
            )}
          </View>

          {/* Settings & Controls */}
          <TouchableOpacity style={[styles.settingsButton, { paddingHorizontal: spacing(20), paddingVertical: vscale(20), borderRadius: scale(20), marginBottom: vscale(20) }]} onPress={handleSettingsControls}>
            <Text style={[styles.settingsButtonText, { fontSize: ms(16) }]}>Settings & Controls</Text>
            <Icon name="chevron-right" size={ms(22)} color="#DC5C69" />
          </TouchableOpacity>

          <View style={[styles.bottomSpacer, { height: vscale(40) }]} />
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

  // ===== HEADER =====
  header: {
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAED',
  },

  headerTitle: {
    fontWeight: '700',
    color: '#DC5C69',
  },

  scrollContent: {
    flexGrow: 1,
  },

  // ===== PROFILE CARD =====
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F2F5',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },

  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatarContainer: {
    backgroundColor: '#E8EAED',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D0D5DD',
  },

  profileInfo: {
    flex: 1,
  },

  profileName: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  profileRole: {
    fontWeight: '500',
    color: '#2C3E50',
  },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  verifiedText: {
    fontWeight: '600',
    color: '#4CAF50',
  },

  divider: {
    backgroundColor: '#E8EAED',
  },

  profileNotice: {
    fontWeight: '500',
    color: '#999999',
  },

  // ===== AVAILABILITY CARD =====
  availabilityCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },

  availabilityHeader: {
    alignItems: 'flex-start',
  },

  availabilityTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  availabilitySubtext: {
    fontWeight: '400',
    color: '#999999',
  },

  availabilityToggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#ECEFF4',
    borderColor: '#D0D5DD',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    elevation: 3,
    overflow: 'hidden',
  },

  availabilityToggleButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  availabilityToggleText: {
    fontWeight: '600',
    color: '#6B7280',
  },

  availabilityToggleTextActive: {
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

  // ===== CATEGORIES CARD =====
  categoriesCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F2F5',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },

  categoriesTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F2F5',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },

  categoryButtonSelected: {
    backgroundColor: '#DC5C69',
    borderColor: '#DC5C69',
  },

  categoryButtonText: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  categoryButtonTextSelected: {
    color: '#FFFFFF',
  },

  categoriesHint: {
    fontWeight: '400',
    color: '#999999',
  },

  // ===== VERIFICATION CARD =====
  verificationCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F2F5',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },

  verificationTitle: {
    fontWeight: '700',
    color: '#2C3E50',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAED',
  },

  verificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  verificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  verificationText: {
    fontWeight: '500',
    color: '#2C3E50',
  },

  verificationLink: {
    fontWeight: '600',
    color: '#0066CC',
    textDecorationLine: 'underline',
  },

  // ===== ASSOCIATIONS CARD =====
  associationsCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F2F5',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },

  associationsTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  optional: {
    fontWeight: '400',
    color: '#999999',
  },

  associationsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAED',
  },

  associationItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAED',
  },

  associationText: {
    fontWeight: '500',
    color: '#2C3E50',
  },

  associationInput: {
    fontWeight: '500',
    color: '#2C3E50',
  },

  associationHint: {
    fontWeight: '400',
    color: '#999999',
  },

  associationSaveButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#DC5C69',
    alignItems: 'center',
    justifyContent: 'center',
  },

  associationSaveText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // ===== SETTINGS BUTTON =====
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F2F5',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },

  settingsButtonText: {
    fontWeight: '700',
    color: '#2C3E50',
    flex: 1,
    textAlign: 'center',
  },

  bottomSpacer: {
  },
});

export default ProfileScreen;
