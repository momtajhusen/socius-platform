import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';

const LocalRequestScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const handleOpenDetails = () => navigation.navigate('ReviewRequest');
  const handleStayAway = () => navigation.navigate('StayAway');

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        onBackPress={() => navigation.goBack()}
        rightComponent={
          <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={{ padding: 8 }}>
            <Icon name="cog" size={24} color="#999999" />
          </TouchableOpacity>
        }
        style={{ borderBottomWidth: 1, borderBottomColor: '#E8EAED' }}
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
          <Text style={[styles.title, { fontSize: ms(22), marginBottom: vscale(6) }]}>Local help nearby?</Text>
          <Text style={[styles.subtitle, { fontSize: ms(14), marginBottom: vscale(14) }]}>A short request around your area.</Text>

          <View style={[styles.requestCard, { 
            borderRadius: scale(18),
            borderWidth: scale(1),
            paddingHorizontal: spacing(18),
            paddingVertical: vscale(16),
            marginBottom: vscale(16),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.requestLabel, { 
              fontSize: ms(14), 
              marginBottom: vscale(8),
              paddingBottom: vscale(8),
              borderBottomWidth: scale(1)
            }]}>Nearby request</Text>
            <View style={[styles.requestRow, { 
              marginTop: vscale(8),
              marginBottom: vscale(10),
              gap: spacing(10)
            }]}>
              <Icon name="printer" size={scale(22)} color="#DC5C69" />
              <Text style={[styles.requestText, { fontSize: ms(15), lineHeight: vscale(22) }]}>Need a quick printout near the bus stop</Text>
            </View>
            <View style={[styles.metaRow, { gap: spacing(6) }]}>
              <Icon name="map-marker" size={scale(18)} color="#999999" />
              <Text style={[styles.metaText, { fontSize: ms(13) }]}>Approximate location, visible temporarily</Text>
            </View>
          </View>

          <View style={[styles.infoBox, { 
            gap: spacing(10),
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(14),
            marginBottom: vscale(16)
          }]}>
            <Icon name="information" size={scale(20)} color="#999999" />
            <Text style={[styles.infoText, { fontSize: ms(14), lineHeight: vscale(22) }]}>
              You can choose to open details or stay away. There’s no obligation.
            </Text>
          </View>

          <Button title="Open Details" onPress={handleOpenDetails} fullWidth />
          <Button title="Stay Away" onPress={handleStayAway} variant="white" fullWidth />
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
  title: {
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },
  subtitle: {
    color: '#666666',
    textAlign: 'center',
  },
  requestCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },
  requestLabel: {
    fontWeight: '500',
    color: '#999999',
    borderBottomColor: '#E8EAED',
  },
  requestRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  requestText: {
    flex: 1,
    fontWeight: '600',
    color: '#2C3E50',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    color: '#666666',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
  },
  infoText: {
    flex: 1,
    color: '#2C3E50',
  },
});

export default LocalRequestScreen;
