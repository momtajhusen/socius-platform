import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withDelay,
  Easing 
} from 'react-native-reanimated';
import { useResponsive } from '../../utils/responsive';

const PulseRing = ({ delay, size }) => {
  const pulseScale = useSharedValue(0.8);
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    pulseScale.value = withDelay(
      delay,
      withRepeat(
        withTiming(1.5, {
          duration: 2000,
          easing: Easing.out(Easing.ease),
        }),
        -1,
        false
      )
    );
    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(0, {
          duration: 2000,
          easing: Easing.out(Easing.ease),
        }),
        -1,
        false
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseScale.value }],
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View
      style={[
        styles.pulseRing,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        animatedStyle,
      ]}
    />
  );
};

const RequestSharedScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();

  const handleCancelPress = () => {
    setModalVisible(true);
  };

  const confirmCancel = () => {
    setModalVisible(false);
    navigation.navigate('RequestClosed');
  };

  const keepActive = () => {
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Cancel Request Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={keepActive}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { width: contentWidth, padding: spacing(24), borderRadius: scale(20) }]}>
            <Text style={[styles.modalTitle, { fontSize: ms(20), marginBottom: vscale(16) }]}>Cancel Request?</Text>
            
            <Text style={[styles.modalDescription, { fontSize: ms(15), marginBottom: vscale(24), lineHeight: vscale(22) }]}>
              People nearby may have already seen your request.
              {'\n'}
              You can stop sharing awareness at any time.
            </Text>

            <TouchableOpacity 
              style={[styles.modalKeepButton, { paddingVertical: vscale(14), borderRadius: scale(25), marginBottom: vscale(12) }]} 
              onPress={keepActive}
              activeOpacity={0.8}
            >
              <Text style={[styles.modalKeepButtonText, { fontSize: ms(16) }]}>Keep Request Active</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.modalCancelButton, { paddingVertical: vscale(14), borderRadius: scale(25), marginBottom: vscale(20) }]} 
              onPress={confirmCancel}
              activeOpacity={0.8}
            >
              <Text style={[styles.modalCancelButtonText, { fontSize: ms(16) }]}>Cancel Request</Text>
            </TouchableOpacity>

            <View style={[styles.modalDivider, { height: scale(1), marginBottom: vscale(16) }]} />
            
            <Text style={[styles.modalFooterText, { fontSize: ms(13) }]}>
              You can request awareness again anytime.
            </Text>
          </View>
        </View>
      </Modal>
      
      {/* Header */}
      <View style={[styles.header, { paddingHorizontal: spacing(16), paddingVertical: vscale(12) }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { padding: scale(4) }]}>
          <Icon name="arrow-left" size={scale(24)} color="#5A5A5A" />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { fontSize: ms(18) }]}>Socius</Text>
        <View style={[styles.headerRight, { width: scale(32) }]} />
      </View>

      <View style={[styles.content, { paddingHorizontal: spacing(24), paddingTop: vscale(30), paddingBottom: vscale(20) }]}>
        <View style={{ width: contentWidth, alignSelf: 'center', alignItems: 'center' }}>
          {/* Pulse Animation Section */}
          <View style={[styles.pulseContainer, { width: scale(120), height: scale(120), marginBottom: vscale(20) }]}>
            <PulseRing delay={0} size={scale(100)} />
            <PulseRing delay={500} size={scale(100)} />
            <PulseRing delay={1000} size={scale(100)} />
            <View style={[styles.centerDot, { width: scale(32), height: scale(32), borderRadius: scale(16) }]} />
          </View>

          <Text style={[styles.mainTitle, { fontSize: ms(22), marginBottom: vscale(8) }]}>Your request has been shared.</Text>
          <Text style={[styles.subTitle, { fontSize: ms(15), marginBottom: vscale(30) }]}>People nearby may choose to view it.</Text>

          {/* Info Card */}
          <View style={[styles.card, { borderRadius: scale(16), marginBottom: vscale(24) }]}>
            <View style={[styles.cardHeader, { paddingHorizontal: spacing(16), paddingVertical: vscale(12) }]}>
              <Text style={[styles.cardHeaderTitle, { fontSize: ms(16) }]}>What this means</Text>
            </View>
            <View style={[styles.cardBody, { padding: spacing(16) }]}>
              <View style={[styles.bulletItem, { marginBottom: vscale(10) }]}>
                <View style={[styles.bullet, { width: scale(6), height: scale(6), borderRadius: scale(3), marginRight: spacing(10) }]} />
                <Text style={[styles.bulletText, { fontSize: ms(14) }]}>
                  This is <Text style={{fontWeight: '700'}}>not</Text> an emergency dispatch.
                </Text>
              </View>
              <View style={[styles.bulletItem, { marginBottom: vscale(10) }]}>
                <View style={[styles.bullet, { width: scale(6), height: scale(6), borderRadius: scale(3), marginRight: spacing(10) }]} />
                <Text style={[styles.bulletText, { fontSize: ms(14) }]}>No one is required to respond.</Text>
              </View>
              <View style={[styles.bulletItem, { marginBottom: vscale(10) }]}>
                <View style={[styles.bullet, { width: scale(6), height: scale(6), borderRadius: scale(3), marginRight: spacing(10) }]} />
                <Text style={[styles.bulletText, { fontSize: ms(14) }]}>You can cancel at any time.</Text>
              </View>
              <View style={styles.bulletItem}>
                <View style={[styles.bullet, { width: scale(6), height: scale(6), borderRadius: scale(3), marginRight: spacing(10) }]} />
                <Text style={[styles.bulletText, { fontSize: ms(14) }]}>You can contact authorities anytime.</Text>
              </View>
            </View>
          </View>

          {/* View Count */}
          <View style={[styles.viewCountContainer, { marginBottom: vscale(12) }]}>
            <Icon name="eye" size={scale(20)} color="#78909C" />
            <Text style={[styles.viewCountText, { fontSize: ms(14), marginLeft: spacing(8) }]}>Viewed by people nearby</Text>
          </View>
          <View style={[styles.divider, { height: scale(1), marginBottom: vscale(24) }]} />

          {/* Action Buttons */}
          <TouchableOpacity 
            style={[styles.waitingButton, { height: vscale(52), borderRadius: scale(26), marginBottom: vscale(16) }]} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('AwarenessShared')}
          >
            <Text style={[styles.waitingButtonText, { fontSize: ms(16) }]}>Continue waiting</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.cancelButton, { height: vscale(52), borderRadius: scale(26) }]} 
            activeOpacity={0.8}
            onPress={handleCancelPress}
          >
            <Text style={[styles.cancelButtonText, { fontSize: ms(16) }]}>Cancel request</Text>
          </TouchableOpacity>

          {/* Spacer */}
          <View style={{ flex: 1 }} />

          {/* Bottom Emergency Bar */}
          <View style={[styles.emergencyBar, {marginTop:scale(40), borderRadius: scale(24), paddingVertical: vscale(12), paddingHorizontal: spacing(8) }]}>
            <TouchableOpacity style={styles.emergencyItem} onPress={() => navigation.navigate('EmergencyHelp')}>
              <Icon name="shield-account" size={scale(20)} color="#78909C" />
              <Text style={[styles.emergencyText, { fontSize: ms(13) }]}>Police</Text>
            </TouchableOpacity>
            
            <View style={[styles.verticalDivider, { width: scale(1), height: vscale(20) }]} />
            
            <TouchableOpacity style={styles.emergencyItem} onPress={() => navigation.navigate('EmergencyHelp')}>
              <Icon name="ambulance" size={scale(20)} color="#78909C" />
              <Text style={[styles.emergencyText, { fontSize: ms(13) }]}>Ambulance</Text>
            </TouchableOpacity>
            
            <View style={[styles.verticalDivider, { width: scale(1), height: vscale(20) }]} />
            
            <TouchableOpacity style={styles.emergencyItem} onPress={() => navigation.navigate('EmergencyHelp')}>
              <Icon name="phone" size={scale(20)} color="#78909C" />
              <Text style={[styles.emergencyText, { fontSize: ms(13) }]}>Local Helpline</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
  },
  headerTitle: {
    fontWeight: '600',
    color: '#333333',
  },
  headerRight: {
  },
  content: {
    flex: 1,
  },
  pulseContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerDot: {
    backgroundColor: '#EF5350', // Red color
    zIndex: 10,
    shadowColor: '#EF5350',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 5,
  },
  pulseRing: {
    position: 'absolute',
    backgroundColor: '#FFEBEE', // Light red
    borderColor: '#FFCDD2',
    borderWidth: 1,
  },
  mainTitle: {
    fontWeight: '600',
    color: '#37474F',
    textAlign: 'center',
  },
  subTitle: {
    color: '#78909C',
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#F5F7FA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  cardHeaderTitle: {
    fontWeight: '600',
    color: '#37474F',
  },
  cardBody: {
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bullet: {
    backgroundColor: '#546E7A',
  },
  bulletText: {
    color: '#546E7A',
    flex: 1,
  },
  viewCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  viewCountText: {
    color: '#78909C',
  },
  divider: {
    width: '100%',
    backgroundColor: '#F0F0F0',
  },
  waitingButton: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#CFD8DC',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  waitingButtonText: {
    color: '#546E7A',
    fontWeight: '500',
  },
  cancelButton: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#FFCDD2',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFEBEE', // Very light red tint
  },
  cancelButtonText: {
    color: '#C62828', // Red text
    fontWeight: '500',
  },
  emergencyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    width: '100%',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0', 
  },
  emergencyItem: {
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 6,
  },
  emergencyText: {
    color: '#546E7A',
    fontWeight: '500',
  },
  verticalDivider: {
    backgroundColor: '#CFD8DC',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 10,
  },
  modalTitle: {
    fontWeight: 'bold',
    color: '#37474F',
  },
  modalDescription: {
    color: '#546E7A',
    textAlign: 'center', 
  },
  modalKeepButton: {
    width: '100%',
    backgroundColor: '#D32F2F', // Red color matching screenshot
    alignItems: 'center',
    shadowColor: '#D32F2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  modalKeepButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalCancelButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  modalCancelButtonText: {
    color: '#546E7A',
    fontWeight: '600',
  },
  modalDivider: {
    width: '100%',
    backgroundColor: '#EEEEEE',
  },
  modalFooterText: {
    color: '#90A4AE',
    textAlign: 'center',
  },
});

export default RequestSharedScreen;
