import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';

const CommunityScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleRequestHelp = () => {
    navigation.navigate('HelpType');
  };

  const presenceTypes = [
    {
      id: 'calm',
      name: 'Calm presence',
      image: require('../../assets/images/community/Screenshot 2026-02-16 at 2.57.36 PM.png'),
    },
    {
      id: 'care',
      name: 'Care & support',
      image: require('../../assets/images/community/5.png'),
    },
    {
      id: 'medical',
      name: 'Medical awareness',
      image: require('../../assets/images/community/4.png'),
    },
    {
      id: 'language',
      name: 'Language support',
      image: require('../../assets/images/community/3.png'),
    },
    {
      id: 'elder',
      name: 'Elder assistance',
      image: require('../../assets/images/community/Screenshot 2026-02-16 at 2.58.04 PM.png'),
    },
    {
      id: 'community',
      name: 'Community upkeep',
      image: require('../../assets/images/community/1.png'),
    },
  ];

  const communityPoints = [
    'Voluntary participation',
    'No public activity',
    'No confrontation',
    'Respect and restraint',
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        backButton={false}
        rightComponent={
          <TouchableOpacity onPress={handleSettings} style={{ padding: scale(8) }}>
            <Icon name="cog" size={scale(24)} color="#999999" />
          </TouchableOpacity>
        }
        style={{ borderBottomWidth: scale(1), borderBottomColor: '#E8EAED' }}
      />

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { alignItems: 'center', paddingHorizontal: spacing(20), paddingTop: vscale(20), paddingBottom: vscale(100) }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth }}>
          {/* Title Section */}
          <View style={[styles.titleSection, { marginBottom: vscale(24) }]}>
            <Text style={[styles.mainTitle, { fontSize: ms(25), marginBottom: vscale(8) }]}>Community Around You</Text>
            <Text style={[styles.subtitle, { fontSize: ms(16), lineHeight: ms(24) }]}>Awareness without exposure.</Text>
          </View>

          {/* Local Awareness Network Card */}
          <View style={[styles.awarenessCard, { 
            borderRadius: scale(16), 
            paddingHorizontal: spacing(16), 
            paddingVertical: vscale(16), 
            marginBottom: vscale(20),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.awarenessTitle, { fontSize: ms(16), marginBottom: vscale(8), lineHeight: ms(22) }]}>Local awareness network</Text>
            <Text style={[styles.awarenessDescription, { fontSize: ms(14), lineHeight: ms(20) }]}>
              Socius helps people stay aware and supportive without public feeds, groups, or coordination.
            </Text>
          </View>

          {/* Ask for Local Help Card */}
          <View style={[styles.helpCard, { 
            borderRadius: scale(20), 
            paddingHorizontal: spacing(20), 
            paddingVertical: vscale(24), 
            marginBottom: vscale(20),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(4) },
            shadowRadius: scale(12),
            elevation: scale(4)
          }]}>
            {/* Icon Image */}
            <View style={[styles.iconContainer, { width: scale(120), height: scale(100), marginBottom: vscale(16) }]}>
              <Image 
                source={require('../../assets/images/community/AskHelpIcon.png')}
                style={styles.helpIcon}
                resizeMode="contain"
              />
            </View>

            {/* Card Title */}
            <Text style={[styles.cardTitle, { fontSize: ms(22), marginBottom: vscale(12), lineHeight: ms(28) }]}>Ask for Local Help</Text>

            {/* Card Description */}
            <Text style={[styles.cardDescription, { fontSize: ms(14), marginBottom: vscale(4), lineHeight: ms(22) }]}>
              Request small, everyday help from people nearby.
            </Text>
            <Text style={[styles.cardSubtext, { fontSize: ms(15), marginBottom: vscale(16), lineHeight: ms(22) }]}>
              No money. No obligation.
            </Text>

            {/* Request Help Button */}
            <Button
              title="Request Help"
              onPress={handleRequestHelp}
              fullWidth
            />
          </View>

          {/* Types of Presence Nearby Section */}
          <View style={{ marginBottom: vscale(20) }}>
            <Text style={[styles.sectionTitle, { fontSize: ms(15), marginBottom: vscale(12) }]}>Types of presence nearby</Text>
            
            <View style={styles.gridContainer}>
              {presenceTypes.map((item) => (
                <View
                  key={item.id}
                  style={[
                    styles.gridItem,
                    {
                      borderRadius: scale(16),
                      paddingVertical: vscale(16),
                      paddingHorizontal: spacing(12),
                    },
                  ]}
                >
                  <Image
                    source={item.image}
                    style={styles.gridItemIcon}
                    resizeMode="contain"
                  />
                  <Text style={[styles.gridItemText, { fontSize: ms(12), lineHeight: ms(16) }]}>
                    {item.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* How This Community Works Section */}
          <View style={[styles.guidelinesCard, { 
            borderRadius: scale(16), 
            paddingHorizontal: spacing(16), 
            paddingVertical: vscale(16), 
            marginBottom: vscale(16),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.guidelinesTitle, { fontSize: ms(16), marginBottom: vscale(12), lineHeight: ms(22) }]}>How this community works</Text>
            
            {communityPoints.map((point, index) => (
              <View key={index} style={{ flexDirection: 'row', marginBottom: vscale(8) }}>
                <Text style={[styles.bulletPoint, { fontSize: ms(14), marginRight: spacing(8) }]}>•</Text>
                <Text style={[styles.guidelinesText, { fontSize: ms(14), flex: 1, lineHeight: ms(20) }]}>
                  {point}
                </Text>
              </View>
            ))}

            <TouchableOpacity style={{ marginTop: vscale(12) }}>
              <Text style={[styles.guidelinesLink, { fontSize: ms(14) }]}>Read community guidelines ›</Text>
            </TouchableOpacity>
          </View>

          {/* Privacy Message */}
          <View style={[styles.privacyCard, { 
            borderRadius: scale(12), 
            paddingHorizontal: spacing(16), 
            paddingVertical: vscale(12),
            borderWidth: scale(1),
          }]}>
            <Text style={[styles.privacyText, { fontSize: ms(13), lineHeight: ms(20) }]}>
              There are no feeds, rankings, or visibility of individuals.
            </Text>
          </View>

          {/* Spacer */}
          <View style={[styles.spacer, { height: vscale(40) }]} />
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

  // ===== TITLE SECTION =====
  titleSection: {
    alignItems: 'center',
  },

  mainTitle: {
    fontWeight: '500',
    color: '#2C3E50',
    textAlign: 'center',
  },

  subtitle: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
  },

  // ===== AWARENESS NETWORK CARD =====
  awarenessCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  awarenessTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  awarenessDescription: {
    fontWeight: '400',
    color: '#666666',
  },

  // ===== HELP CARD =====
  helpCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.1,
  },

  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  helpIcon: {
    width: '200%',
    height: '110%',
  },

  cardTitle: {
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },

  cardDescription: {
    fontWeight: '400',
    color: '#2C3E50',
    textAlign: 'center',
  },

  cardSubtext: {
    fontWeight: '400',
    color: '#2C3E50',
    textAlign: 'center',
  },

  // ===== TYPES OF PRESENCE SECTION =====
  sectionTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  gridItem: {
    width: '31%',
    backgroundColor: '#F8F9FA',
    borderColor: '#E8EAED',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
  },

  gridItemIcon: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },

  gridItemText: {
    fontWeight: '500',
    color: '#2C3E50',
    textAlign: 'center',
  },

  // ===== GUIDELINES CARD =====
  guidelinesCard: {
    backgroundColor: '#F8F9FA',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  guidelinesTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  bulletPoint: {
    fontWeight: '400',
    color: '#999999',
    marginTop: -4,
  },

  guidelinesText: {
    fontWeight: '400',
    color: '#666666',
  },

  guidelinesLink: {
    fontWeight: '600',
    color: '#DC5C69',
  },

  // ===== PRIVACY CARD =====
  privacyCard: {
    backgroundColor: '#F8F9FA',
    borderColor: '#E8EAED',
  },

  privacyText: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
  },

  // ===== SPACER =====
  spacer: {
  },
});

export default CommunityScreen;
