import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useResponsive } from '../../utils/responsive';

const AwarenessSharedScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const [modalVisible, setModalVisible] = useState(false);

  const handleEmergency = () => navigation.navigate('EmergencyHelp');
  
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

  // Placeholder data for community members
  const members = [
    { id: 1, name: 'Aman', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
    { id: 2, name: 'Riya', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
    { id: 3, name: 'Josh', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop' },
  ];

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
        <View style={[styles.modalOverlay, { paddingHorizontal: spacing(20) }]}>
          <View style={[styles.modalContent, { 
            width: contentWidth,
            borderRadius: scale(20),
            padding: spacing(24),
            shadowRadius: scale(8),
            elevation: scale(10)
          }]}>
            <Text style={[styles.modalTitle, { fontSize: ms(20), marginBottom: vscale(16) }]}>Cancel Request?</Text>
            
            <Text style={[styles.modalDescription, { fontSize: ms(15), lineHeight: vscale(22), marginBottom: vscale(24) }]}>
              People nearby may have already seen your request.
              {'\n'}
              You can stop sharing awareness at any time.
            </Text>

            <TouchableOpacity 
              style={[styles.modalKeepButton, { 
                paddingVertical: vscale(14),
                borderRadius: scale(25),
                marginBottom: vscale(12),
                shadowRadius: scale(6),
                elevation: scale(4)
              }]} 
              onPress={keepActive}
              activeOpacity={0.8}
            >
              <Text style={[styles.modalKeepButtonText, { fontSize: ms(16) }]}>Keep Request Active</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.modalCancelButton, { 
                paddingVertical: vscale(14),
                borderRadius: scale(25),
                borderWidth: scale(1),
                marginBottom: vscale(20),
                shadowRadius: scale(2),
                elevation: scale(1)
              }]} 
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
      <View style={[styles.header, { paddingHorizontal: spacing(16), paddingVertical: vscale(12), borderBottomWidth: scale(1) }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { padding: scale(4) }]}>
          <Icon name="arrow-left" size={scale(24)} color="#5A5A5A" />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { fontSize: ms(18) }]}>Socius</Text>
        <View style={[styles.headerRight, { width: scale(32) }]} />
      </View>

      <ScrollView contentContainerStyle={[styles.scroll, { paddingHorizontal: spacing(24), paddingTop: vscale(30), paddingBottom: vscale(40) }]} showsVerticalScrollIndicator={false}>
        <View style={{ width: contentWidth, alignItems: 'center' }}>
          <View style={[styles.topContent, { marginBottom: vscale(24) }]}>
            <Text style={[styles.title, { fontSize: ms(24), marginBottom: vscale(8) }]}>Awareness Shared</Text>
            <Text style={[styles.subtitle, { fontSize: ms(15) }]}>People nearby may choose to stay aware.</Text>
          </View>

          {/* Status Card */}
          <View style={[styles.statusCard, { 
            borderRadius: scale(16), 
            paddingVertical: vscale(20), 
            paddingHorizontal: spacing(16), 
            marginBottom: vscale(30),
            shadowRadius: scale(8),
            elevation: scale(3),
            borderWidth: scale(1)
          }]}>
            <Text style={[styles.statusCardTitle, { fontSize: ms(16), marginBottom: vscale(6) }]}>Some people nearby have seen this.</Text>
            <Text style={[styles.statusCardDesc, { fontSize: ms(14) }]}>They may or may not choose to come.</Text>
          </View>

          {/* Community Members Section */}
          <View style={[styles.membersSection, { marginBottom: vscale(30) }]}>
            <View style={[styles.sectionHeader, { marginBottom: vscale(20) }]}>
              <View style={[styles.line, { height: scale(1) }]} />
              <Text style={[styles.sectionTitle, { fontSize: ms(14), marginHorizontal: spacing(12) }]}>Nearby community members</Text>
              <View style={[styles.line, { height: scale(1) }]} />
            </View>
            
            <View style={styles.membersRow}>
              {members.map((member) => (
                <View key={member.id} style={styles.memberItem}>
                  <View style={[styles.avatarContainer, { 
                    width: scale(70), 
                    height: scale(70), 
                    borderRadius: scale(35), 
                    marginBottom: vscale(8),
                    shadowRadius: scale(4),
                    elevation: scale(3),
                    borderWidth: scale(2)
                  }]}>
                    <Image 
                      source={{ uri: member.image }} 
                      style={styles.avatarImage} 
                      blurRadius={15} // Strong blur effect
                    />
                  </View>
                  <Text style={[styles.memberName, { fontSize: ms(14) }]}>{member.name}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Info Card */}
          <View style={[styles.infoCard, { 
            borderRadius: scale(16), 
            paddingVertical: vscale(20), 
            paddingHorizontal: spacing(16), 
            marginBottom: vscale(30),
            borderWidth: scale(1),
            shadowRadius: scale(4),
            elevation: scale(2)
          }]}>
            <Text style={[styles.infoCardTitle, { fontSize: ms(15), marginBottom: vscale(6) }]}>You can cancel this at any time.</Text>
            <Text style={[styles.infoCardDesc, { fontSize: ms(14), lineHeight: vscale(20) }]}>
              You can also contact emergency services whenever needed.
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={[styles.actionButtons, { gap: vscale(12) }]}>
            <TouchableOpacity 
              style={[styles.cancelButton, { 
                height: vscale(52), 
                borderRadius: scale(26), 
                borderWidth: scale(1),
                shadowRadius: scale(4),
                elevation: scale(2)
              }]} 
              activeOpacity={0.8}
              onPress={handleCancelPress}
            >
              <Text style={[styles.cancelButtonText, { fontSize: ms(16) }]}>Cancel Awareness</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.emergencyButton, { 
                height: vscale(52), 
                borderRadius: scale(26), 
                borderWidth: scale(1),
                shadowRadius: scale(2),
                elevation: scale(1)
              }]} 
              activeOpacity={0.8}
              onPress={handleEmergency}
            >
              <Text style={[styles.emergencyButtonText, { fontSize: ms(16) }]}>Contact Emergency Services</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
  },
  topContent: {
    alignItems: 'center',
  },
  title: {
    fontWeight: '600',
    color: '#37474F',
    textAlign: 'center',
  },
  subtitle: {
    color: '#78909C',
    textAlign: 'center',
  },
  statusCard: {
    width: '100%',
    backgroundColor: '#FDF8F8', // Very light warm/reddish tint
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    borderColor: '#FBE9E7',
  },
  statusCardTitle: {
    fontWeight: '700',
    color: '#37474F',
    textAlign: 'center',
  },
  statusCardDesc: {
    color: '#78909C',
    textAlign: 'center',
  },
  membersSection: {
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    flex: 1,
    backgroundColor: '#E0E0E0',
  },
  sectionTitle: {
    fontWeight: '600',
    color: '#546E7A',
  },
  membersRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  memberItem: {
    alignItems: 'center',
  },
  avatarContainer: {
    backgroundColor: '#ECEFF1',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  memberName: {
    fontWeight: '600',
    color: '#37474F',
  },
  infoCard: {
    width: '100%',
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    borderColor: '#E0E0E0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
  },
  infoCardTitle: {
    fontWeight: '600',
    color: '#37474F',
    textAlign: 'center',
  },
  infoCardDesc: {
    color: '#546E7A',
    textAlign: 'center',
  },
  actionButtons: {
    width: '100%',
  },
  cancelButton: {
    width: '100%',
    borderColor: '#EF5350', // Red border
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFEBEE', // Light red bg
    shadowColor: '#EF5350',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  cancelButtonText: {
    color: '#C62828', // Red text
    fontWeight: '600',
  },
  emergencyButton: {
    width: '100%',
    borderColor: '#CFD8DC',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
  },
  emergencyButtonText: {
    color: '#546E7A',
    fontWeight: '600',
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
  },
  modalKeepButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalCancelButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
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

export default AwarenessSharedScreen;
