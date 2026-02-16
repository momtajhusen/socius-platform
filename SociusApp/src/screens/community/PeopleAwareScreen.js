import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';

const PeopleAwareScreen = ({ navigation }) => {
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
          <Text style={[styles.title, { fontSize: ms(22), marginBottom: vscale(6) }]}>Who might be there</Text>
          <Text style={[styles.subtitle, { fontSize: ms(14), marginBottom: vscale(16) }]}>Nearby people aware of your request.</Text>

          <View style={[styles.profileRow, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(14),
            paddingVertical: vscale(12),
            marginBottom: vscale(12),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <View style={[styles.avatar, { 
              width: scale(44),
              height: scale(44),
              borderRadius: scale(22),
              marginRight: spacing(12)
            }]}>
              <Icon name="account" size={scale(26)} color="#DC5C69" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { fontSize: ms(16) }]}>Ravi</Text>
              <Text style={[styles.profileMeta, { fontSize: ms(13) }]}>Available nearby</Text>
            </View>
            <Icon name="check-circle" size={scale(20)} color="#5A6F7D" />
          </View>

          <View style={[styles.profileRow, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(14),
            paddingVertical: vscale(12),
            marginBottom: vscale(12),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <View style={[styles.avatar, { 
              backgroundColor: '#F1EEE8',
              width: scale(44),
              height: scale(44),
              borderRadius: scale(22),
              marginRight: spacing(12)
            }]}>
              <Icon name="account" size={scale(26)} color="#8B6F47" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { fontSize: ms(16) }]}>Tejal</Text>
              <Text style={[styles.profileMeta, { fontSize: ms(13) }]}>May choose to be nearby</Text>
            </View>
            <Icon name="clock-outline" size={scale(20)} color="#999999" />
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
              This is not public. People decide privately whether to be nearby.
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
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },
  avatar: {
    backgroundColor: '#EEF3F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontWeight: '700',
    color: '#2C3E50',
  },
  profileMeta: {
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

export default PeopleAwareScreen;
