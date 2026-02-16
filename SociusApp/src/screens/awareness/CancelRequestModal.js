import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useResponsive } from '../../utils/responsive';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CancelRequestModal = ({ visible, onClose, onConfirm }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { width: contentWidth, padding: spacing(24), borderRadius: scale(20) }]}>
          <View style={[styles.iconContainer, { marginBottom: vscale(16) }]}>
            <Icon name="alert-circle-outline" size={scale(48)} color="#E74C3C" />
          </View>
          
          <Text style={[styles.modalTitle, { fontSize: ms(20), marginBottom: vscale(12) }]}>Cancel Awareness Request?</Text>
          
          <Text style={[styles.modalDescription, { fontSize: ms(14), marginBottom: vscale(24) }]}>
            This will stop sharing your location and status with nearby community members.
          </Text>

          <TouchableOpacity 
            style={[styles.confirmButton, { paddingVertical: vscale(14), borderRadius: scale(30), marginBottom: vscale(12) }]} 
            onPress={onConfirm}
          >
            <Text style={[styles.confirmButtonText, { fontSize: ms(16) }]}>Yes, Cancel Request</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.cancelButton, { paddingVertical: vscale(14), borderRadius: scale(30) }]} 
            onPress={onClose}
          >
            <Text style={[styles.cancelButtonText, { fontSize: ms(16) }]}>No, Keep Active</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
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
    shadowRadius: 10,
    elevation: 5,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },
  modalDescription: {
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 20,
  },
  confirmButton: {
    backgroundColor: '#E74C3C',
    width: '100%',
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  cancelButton: {
    backgroundColor: '#F2F2F2',
    width: '100%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#7F8C8D',
    fontWeight: '600',
  },
});

export default CancelRequestModal;
