import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import { useResponsive } from '../../utils/responsive';

const CommunityAroundScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const presenceTypes = [
    { label: 'Calm presence', icon: 'meditation', color: '#5A6F7D', bg: '#EEF3F6' },
    { label: 'Care & support', icon: 'hand-heart', color: '#8B6F47', bg: '#F1EEE8' },
    { label: 'Medical awareness', icon: 'medical-bag', color: '#C94D4D', bg: '#F8EAEA' },
    { label: 'Language support', icon: 'translate', color: '#5A6F7D', bg: '#EEF3F6' },
    { label: 'Elder assistance', icon: 'human-greeting-proximity', color: '#C94D4D', bg: '#F8EAEA' },
    { label: 'Community upkeep', icon: 'home-heart', color: '#8B6F47', bg: '#F1EEE8' },
  ];

  const guidelines = [
    'Voluntary participation',
    'No public activity',
    'No confrontation',
    'Respect and restraint',
  ];

  const handleReadGuidelines = () => {
    navigation.navigate('CommunityPrinciples');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="" onBackPress={() => navigation.goBack()} style={{ borderBottomWidth: 0 }} />

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { 
          paddingHorizontal: spacing(20),
          paddingTop: vscale(12),
          paddingBottom: vscale(30),
          alignItems: 'center'
        }]} 
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth }}>
          <Text style={[styles.pageTitle, { fontSize: ms(24), marginBottom: vscale(6) }]}>Community Around You</Text>
          <Text style={[styles.pageSubtitle, { fontSize: ms(14), marginBottom: vscale(18) }]}>Awareness without exposure.</Text>

          <View style={[styles.infoCard, { 
            borderRadius: scale(16),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(14),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(8),
            elevation: scale(2),
            marginBottom: vscale(16)
          }]}>
            <Text style={[styles.cardTitle, { fontSize: ms(15) }]}>Local awareness network</Text>
            <View style={[styles.cardDivider, { height: scale(1), marginVertical: vscale(10) }]} />
            <Text style={[styles.cardText, { fontSize: ms(13), lineHeight: vscale(20) }]}>
              Socius helps people stay aware and supportive without public feeds, groups, or coordination.
            </Text>
          </View>

          <Text style={[styles.sectionTitle, { fontSize: ms(15), marginBottom: vscale(12) }]}>Types of presence nearby</Text>
          <View style={[styles.grid, { rowGap: vscale(12), marginBottom: vscale(16) }]}>
            {presenceTypes.map((item, idx) => (
              <View key={idx} style={[styles.gridItem, { 
                borderRadius: scale(16),
                paddingVertical: vscale(12),
                borderWidth: scale(1),
                shadowOffset: { width: 0, height: vscale(2) },
                shadowRadius: scale(6),
                elevation: scale(2)
              }]}>
                <View style={[styles.iconCircle, { 
                  backgroundColor: item.bg,
                  width: scale(42),
                  height: scale(42),
                  borderRadius: scale(21),
                  marginBottom: vscale(8)
                }]}>
                  <Icon name={item.icon} size={scale(24)} color={item.color} />
                </View>
                <Text style={[styles.gridLabel, { fontSize: ms(13), paddingHorizontal: spacing(4) }]}>{item.label}</Text>
              </View>
            ))}
          </View>

          <View style={[styles.infoCard, { 
            borderRadius: scale(16),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(14),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(8),
            elevation: scale(2),
            marginBottom: vscale(16)
          }]}>
            <Text style={[styles.cardTitle, { fontSize: ms(15) }]}>How this community works</Text>
            <View style={[styles.cardDivider, { height: scale(1), marginVertical: vscale(10) }]} />

            <View style={[styles.pointsContainer, { marginBottom: vscale(8) }]}>
              {guidelines.map((text, i) => (
                <View key={i} style={[styles.pointRow, { marginBottom: vscale(10), gap: spacing(8) }]}>
                  <Icon name="check-circle" size={scale(18)} color="#5A6F7D" />
                  <Text style={[styles.pointText, { fontSize: ms(13), lineHeight: vscale(20) }]}>{text}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={[styles.linkRow, { gap: spacing(4), marginTop: vscale(4) }]} onPress={handleReadGuidelines}>
              <Text style={[styles.linkText, { fontSize: ms(14) }]}>Read community guidelines</Text>
              <Icon name="chevron-right" size={scale(20)} color="#DC5C69" />
            </TouchableOpacity>
          </View>

          <View style={[styles.footerNote, { 
            borderRadius: scale(16),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(12),
            borderWidth: scale(1)
          }]}>
            <Text style={[styles.footerNoteText, { fontSize: ms(13) }]}>
              There are no feeds, rankings, or visibility of individuals.
            </Text>
          </View>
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
  pageTitle: {
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },
  pageSubtitle: {
    color: '#666666',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },
  cardTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },
  cardDivider: {
    backgroundColor: '#E8EAED',
  },
  cardText: {
    color: '#2C3E50',
  },
  sectionTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '31.5%',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },
  iconCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridLabel: {
    color: '#2C3E50',
    textAlign: 'center',
  },
  pointsContainer: {
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  pointText: {
    color: '#2C3E50',
    flex: 1,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkText: {
    fontWeight: '600',
    color: '#DC5C69',
  },
  footerNote: {
    backgroundColor: '#F8F9FA',
    borderColor: '#E8EAED',
  },
  footerNoteText: {
    color: '#666666',
    textAlign: 'center',
  },
});

export default CommunityAroundScreen;
