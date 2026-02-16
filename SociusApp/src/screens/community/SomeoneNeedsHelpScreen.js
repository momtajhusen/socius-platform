import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';

const SomeoneNeedsHelpScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();

  const handleOpenDetails = () => navigation.navigate('MatchingMap');
  const handleNotAvailable = () => navigation.navigate('Availability');

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        onBackPress={() => navigation.goBack()}
        rightComponent={
          <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={{ padding: spacing(8) }}>
            <Icon name="cog" size={scale(24)} color="#999999" />
          </TouchableOpacity>
        }
        style={{ borderBottomWidth: scale(1), borderBottomColor: '#E8EAED' }}
      />
      <ScrollView 
        contentContainerStyle={[styles.scroll, {
          paddingHorizontal: spacing(20),
          paddingTop: vscale(20),
          paddingBottom: vscale(60),
          alignItems: 'center'
        }]} 
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth }}>
          <Text style={[styles.pageTitle, { fontSize: ms(22), marginBottom: vscale(20) }]}>Local Help Request</Text>
          
          <View style={[styles.summaryCard, {
            borderRadius: scale(16),
            padding: spacing(16),
            marginBottom: vscale(24),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <View style={[styles.summaryRow, { marginBottom: vscale(12) }]}>
              <Icon name="wrench" size={scale(20)} color="#5A6F7D" />
              <Text style={[styles.summaryText, { fontSize: ms(15), marginLeft: spacing(12) }]}>Tool to loosen a stuck bolt</Text>
            </View>
            <View style={styles.summaryRow}>
              <Icon name="map-marker" size={scale(20)} color="#5A6F7D" />
              <Text style={[styles.summaryText, { fontSize: ms(15), marginLeft: spacing(12) }]}>0.2 miles away</Text>
            </View>
          </View>

          <View style={[styles.detailSection, { marginBottom: vscale(32) }]}>
            <Text style={[styles.sectionLabel, { fontSize: ms(12), marginBottom: vscale(8) }]}>DESCRIPTION</Text>
            <Text style={[styles.description, { fontSize: ms(14), lineHeight: vscale(20) }]}>
              I'm trying to fix a leak under the sink but the main pipe bolt is stuck. I need a larger wrench or some WD-40 if anyone nearby has one.
            </Text>
          </View>

          <View style={[styles.buttonContainer, { gap: vscale(12) }]}>
            <TouchableOpacity 
              style={[styles.primaryButton, {
                height: vscale(56),
                borderRadius: scale(12)
              }]} 
              onPress={handleOpenDetails}
            >
              <Text style={[styles.primaryButtonText, { fontSize: ms(16) }]}>View on Map</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.secondaryButton, {
                height: vscale(56),
                borderRadius: scale(12),
                borderWidth: scale(1)
              }]} 
              onPress={handleNotAvailable}
            >
              <Text style={[styles.secondaryButtonText, { fontSize: ms(16) }]}>I'm Not Available</Text>
            </TouchableOpacity>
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
  scroll: {
    flexGrow: 1,
  },
  pageTitle: {
    fontFamily: 'Inter-Bold',
    color: '#1A1C1E',
  },
  summaryCard: {
    backgroundColor: '#F8F9FA',
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryText: {
    fontFamily: 'Inter-Medium',
    color: '#495057',
  },
  detailSection: {
    width: '100%',
  },
  sectionLabel: {
    fontFamily: 'Inter-SemiBold',
    color: '#8C9199',
    letterSpacing: 0.5,
  },
  description: {
    fontFamily: 'Inter-Regular',
    color: '#495057',
  },
  buttonContainer: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E9ECEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontFamily: 'Inter-SemiBold',
    color: '#495057',
  },
});

export default SomeoneNeedsHelpScreen;
