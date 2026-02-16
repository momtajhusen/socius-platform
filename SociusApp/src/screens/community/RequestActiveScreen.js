import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';

const RequestSuccessScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleEditRequest = () => {
    navigation.navigate('HelpDetails');
  };

  const handleBackToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainApp', params: { screen: 'HomeTab' } }],
    });
  };

  const handleCancelRequest = () => {
    navigation.navigate('CancelRequest');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        onBackPress={() => navigation.goBack()}
        rightComponent={
          <TouchableOpacity onPress={handleSettings} style={{ padding: scale(8) }}>
            <Icon name="cog" size={scale(24)} color="#999999" />
          </TouchableOpacity>
        }
        style={{ borderBottomWidth: scale(1), borderBottomColor: '#E8EAED' }}
      />

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { alignItems: 'center' }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth }}>
          {/* Success Animation Circle */}
          <View style={[styles.successContainer, { height: vscale(120), marginBottom: vscale(18) }]}>
            <View style={[styles.pulseRing1, { width: scale(90), height: scale(90), borderRadius: scale(45), shadowRadius: scale(14), elevation: scale(5) }]} />
            <View style={[styles.pulseRing2, { width: scale(68), height: scale(68), borderRadius: scale(34), shadowRadius: scale(8), elevation: scale(4) }]} />
            <LinearGradient
              colors={['#FF8A7A', '#D84D42']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.successCircle, { width: scale(36), height: scale(36), borderRadius: scale(18), shadowRadius: scale(8), elevation: scale(6) }]}
            >
              <View style={[styles.highlightDot, { width: scale(8), height: scale(8), borderRadius: scale(4) }]} />
            </LinearGradient>
          </View>

          {/* Success Message */}
          <View style={[styles.messageSection, { marginBottom: vscale(28) }]}>
            <Text style={[styles.successTitle, { fontSize: ms(22), marginBottom: vscale(6), lineHeight: ms(28) }]}>Your request has been shared.</Text>
            <Text style={[styles.successSubtitle, { fontSize: ms(15), lineHeight: ms(22) }]}>People nearby can now see it.</Text>
          </View>

          {/* Request Details Card */}
          <View style={[styles.requestDetailsCard, { 
            borderRadius: scale(22),
            borderWidth: scale(1),
            paddingHorizontal: spacing(20),
            paddingVertical: vscale(18),
            marginBottom: vscale(20),
            shadowOffset: { width: 0, height: vscale(3) },
            shadowRadius: scale(8),
            elevation: scale(3)
          }]}>
            <Text style={[styles.cardLabel, { fontSize: ms(13), marginBottom: vscale(10), paddingBottom: vscale(10), borderBottomWidth: scale(1) }]}>Your request</Text>
            <Text style={[styles.requestTitle, { fontSize: ms(17), marginTop: vscale(12), marginBottom: vscale(8), lineHeight: ms(26) }]}>Need a quick printout near the bus stop</Text>
            <Text style={[styles.requestSubtitle, { fontSize: ms(14), lineHeight: ms(21) }]}>Shared with nearby available people</Text>
          </View>

          {/* Notification Info */}
          <View style={[styles.infoSection, { marginBottom: vscale(18) }]}>
            <Text style={[styles.infoTitle, { fontSize: ms(15), marginBottom: vscale(4), lineHeight: ms(23) }]}>You'll be notified if someone chooses to be nearby.</Text>
            <Text style={[styles.infoSubtitle, { fontSize: ms(14), lineHeight: ms(21) }]}>There's no obligation for anyone to respond.</Text>
          </View>

          {/* Wait Card */}
          <View style={[styles.actionCard, { 
            borderRadius: scale(18),
            borderWidth: scale(1),
            paddingHorizontal: spacing(18),
            paddingVertical: vscale(16),
            marginBottom: vscale(12),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.actionTitle, { fontSize: ms(16), marginBottom: vscale(4) }]}>Wait</Text>
            <Text style={[styles.actionSubtitle, { fontSize: ms(13), lineHeight: ms(20) }]}>You can stay on this screen or continue using your phone.</Text>
          </View>

          {/* Edit Request Card */}
          <TouchableOpacity 
            style={[styles.actionCard, { 
              borderRadius: scale(18),
              borderWidth: scale(1),
              paddingHorizontal: spacing(18),
              paddingVertical: vscale(16),
              marginBottom: vscale(12),
              shadowOffset: { width: 0, height: vscale(2) },
              shadowRadius: scale(6),
              elevation: scale(2)
            }]} 
            onPress={handleEditRequest} 
            activeOpacity={0.85}
          >
            <Text style={[styles.actionTitle, { fontSize: ms(16), marginBottom: vscale(4) }]}>Edit Request</Text>
            <Text style={[styles.actionSubtitle, { fontSize: ms(13), lineHeight: ms(20) }]}>Change details if needed.</Text>
          </TouchableOpacity>

          {/* Cancel Request Card */}
          <TouchableOpacity 
            style={[styles.actionCard, { 
              borderRadius: scale(18),
              borderWidth: scale(1),
              paddingHorizontal: spacing(18),
              paddingVertical: vscale(16),
              marginBottom: vscale(12),
              shadowOffset: { width: 0, height: vscale(2) },
              shadowRadius: scale(6),
              elevation: scale(2)
            }]} 
            onPress={handleCancelRequest} 
            activeOpacity={0.85}
          >
            <Text style={[styles.actionTitle, { fontSize: ms(16), marginBottom: vscale(4) }]}>Cancel Request</Text>
            <Text style={[styles.actionSubtitle, { fontSize: ms(13), lineHeight: ms(20) }]}>End this request at any time.</Text>
          </TouchableOpacity>

          {/* Location Notice */}
          <Text style={[styles.locationNotice, { fontSize: ms(14), marginVertical: vscale(24), lineHeight: ms(22) }]}>Your location is shared only while this request is active.</Text>

          {/* Cancel Request Button */}
          <Button
            title="Cancel Request"
            onPress={handleCancelRequest}
            variant="gradient"
            size="large"
            fullWidth
          />

          {/* Back to Home Button */}
          <Button
            title="Back to Home"
            onPress={handleBackToHome}
            variant="white"
            fullWidth
          />

          <View style={[styles.bottomSpacer, { height: vscale(20) }]} />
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

  // ===== SUCCESS ANIMATION =====
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  pulseRing1: {
    position: 'absolute',
    backgroundColor: '#FFF0F2',
    opacity: 0.45,
    shadowColor: '#DC5C69',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.16,
  },

  pulseRing2: {
    position: 'absolute',
    backgroundColor: '#FFDBDF',
    opacity: 0.38,
    shadowColor: '#DC5C69',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.12,
  },

  successCircle: {
    shadowColor: '#DC5C69',
    shadowOpacity: 0.25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightDot: {
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
  },

  // ===== MESSAGE SECTION =====
  messageSection: {
    alignItems: 'center',
  },

  successTitle: {
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },

  successSubtitle: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
  },

  // ===== REQUEST DETAILS CARD =====
  requestDetailsCard: {
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
  },

  cardLabel: {
    fontWeight: '500',
    color: '#999999',
    borderBottomColor: '#E8EAED',
    letterSpacing: 0.2,
  },

  requestTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  requestSubtitle: {
    fontWeight: '400',
    color: '#999999',
  },

  // ===== INFO SECTION =====
  infoSection: {
  },

  infoTitle: {
    fontWeight: '500',
    color: '#2C3E50',
  },

  infoSubtitle: {
    fontWeight: '400',
    color: '#999999',
  },

  // ===== ACTION CARD =====
  actionCard: {
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  actionTitle: {
    fontWeight: '700',
    color: '#2C3E50',
  },

  actionSubtitle: {
    fontWeight: '400',
    color: '#666666',
  },

  // ===== LOCATION NOTICE =====
  locationNotice: {
    fontWeight: '400',
    color: '#2C3E50',
    textAlign: 'center',
  },

  // ===== CANCEL BUTTON =====
  cancelButton: {
    backgroundColor: '#DC5C69',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC5C69',
    shadowOpacity: 0.35,
  },

  cancelButtonText: {
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },

  // ===== BACK BUTTON =====
  backButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
  },

  backButtonText: {
    fontWeight: '700',
    color: '#2C3E50',
    letterSpacing: 0.3,
  },

  bottomSpacer: {
  },
});

export default RequestSuccessScreen;
