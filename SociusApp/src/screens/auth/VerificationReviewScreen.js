import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useResponsive } from '../../utils/responsive';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Button from '../../components/common/Button';

const VerificationReviewScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();

  const handleDone = () => {
    // Navigate to main app or home screen
    // navigation.navigate('MainApp');
    console.log('Navigate to MainApp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { alignItems: 'center', paddingHorizontal: spacing(20), justifyContent: 'center' }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth, alignItems: 'center' }}>
          <View style={[styles.iconContainer, { width: scale(100), height: scale(100), borderRadius: scale(50), marginBottom: vscale(32), borderWidth: scale(1) }]}>
            <Icon name="clock-outline" size={scale(50)} color="#DC5C69" />
          </View>

          <Text style={[styles.title, { fontSize: ms(26), lineHeight: ms(34), marginBottom: vscale(16) }]}>Verification in Review</Text>
          
          <Text style={[styles.description, { fontSize: ms(16), lineHeight: ms(24), marginBottom: vscale(40) }]}>
            We're reviewing your information to ensure community safety. This usually takes less than 24 hours.
          </Text>

          <View style={[styles.infoCard, { 
            padding: spacing(20), 
            borderRadius: scale(16), 
            marginBottom: vscale(32),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(8),
            elevation: scale(3)
          }]}>
            <View style={[styles.infoRow, { marginBottom: vscale(16) }]}>
              <Icon name="check-circle" size={scale(20)} color="#4CAF50" style={{ marginRight: spacing(12) }} />
              <Text style={[styles.infoText, { fontSize: ms(15) }]}>Phone Verified</Text>
            </View>
            <View style={[styles.infoRow, { marginBottom: vscale(16) }]}>
              <Icon name="check-circle" size={scale(20)} color="#4CAF50" style={{ marginRight: spacing(12) }} />
              <Text style={[styles.infoText, { fontSize: ms(15) }]}>Profile Info Submitted</Text>
            </View>
            <View style={styles.infoRow}>
              <Icon name="clock" size={scale(20)} color="#FF9800" style={{ marginRight: spacing(12) }} />
              <Text style={[styles.infoText, { fontSize: ms(15) }]}>ID & Selfie Under Review</Text>
            </View>
          </View>

          <Button 
            title="Done" 
            onPress={handleDone}
            fullWidth
            size="large"
          />

          <Text style={[styles.footerText, { fontSize: ms(14), marginTop: vscale(24) }]}>
            We'll notify you once your account is ready.
          </Text>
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
  iconContainer: {
    backgroundColor: '#FFF5F5',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#FFEAEA',
  },
  title: {
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },
  description: {
    fontWeight: '400',
    color: '#666666',
    textAlign: 'center',
  },
  infoCard: {
    width: '100%',
    backgroundColor: '#F8F9FA',
    borderColor: '#E8EAED',
    shadowColor: '#000',
    shadowOpacity: 0.1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontWeight: '500',
    color: '#2C3E50',
  },
  footerText: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default VerificationReviewScreen;
