import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';

const AddDetailsScreen = ({ navigation, route }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const helpType = route?.params?.helpType;
  const [description, setDescription] = useState('');
  const [selectedTime, setSelectedTime] = useState('30 minutes');
  const [locationConfirmed, setLocationConfirmed] = useState(false);
  const [customTimeVisible, setCustomTimeVisible] = useState(false);

  const timeOptions = [
    { id: 1, label: '10–15 minutes' },
    { id: 2, label: '30 minutes' },
    { id: 3, label: 'About 1 hour' },
    { id: 4, label: 'Custom time' },
  ];

  const customTimeOptions = [
    { id: 'c1', label: '5–10 minutes' },
    { id: 'c2', label: '10–15 minutes' },
    { id: 'c3', label: '15–30 minutes' },
    { id: 'c4', label: '30–45 minutes' },
    { id: 'c5', label: '45–60 minutes' },
    { id: 'c6', label: '1–2 hours' },
    { id: 'c7', label: '2–3 hours' },
    { id: 'c8', label: '3–5 hours' },
    { id: 'c9', label: 'More than 5 hours' },
  ];

  const baseTimeLabels = timeOptions.filter(t => t.label !== 'Custom time').map(t => t.label);

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleConfirmLocation = () => {
    setLocationConfirmed(true);
  };

  const handleReviewRequest = () => {
    navigation.navigate('ReviewRequest', {
      description,
      time: selectedTime,
      helpType,
    });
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
          {/* Title Section */}
          <View style={[styles.titleSection, { marginBottom: vscale(28) }]}>
            <Text style={[styles.mainTitle, { fontSize: ms(22), marginBottom: vscale(5) }]}>Add a short detail</Text>
            <Text style={[styles.subtitle, { fontSize: ms(16) }]}>One clear line helps nearby people understand.</Text>
          </View>

          {/* Text Input */}
          <View style={[styles.inputContainer, { marginBottom: vscale(20) }]}>
            <TextInput
              style={[styles.textInput, { 
                borderRadius: scale(20),
                borderWidth: scale(1),
                paddingHorizontal: spacing(16),
                paddingVertical: vscale(14),
                fontSize: ms(15),
                minHeight: vscale(80),
                paddingRight: spacing(60),
                shadowOffset: { width: 0, height: vscale(2) },
                shadowRadius: scale(6),
                elevation: scale(2)
              }]}
              placeholder="Example: Need a quick printout near the bus stop"
              placeholderTextColor="#999999"
              value={description}
              onChangeText={setDescription}
              maxLength={120}
              multiline={true}
            />
            <Text style={[styles.charCount, { bottom: vscale(12), right: spacing(16), fontSize: ms(13) }]}>{description.length} / 120</Text>
          </View>

          {/* How Long Section */}
          <View style={[styles.timeSection, { marginBottom: vscale(24) }]}>
            <Text style={[styles.timeSectionTitle, { fontSize: ms(18), marginBottom: vscale(16) }]}>How long will this take?</Text>
            <View style={[styles.timeButtonsContainer, { gap: spacing(10) }]}>
              {timeOptions.map((option) => {
                const isCustom = option.label === 'Custom time';
                const isBaseSelected = selectedTime === option.label;
                const isCustomSelected = !baseTimeLabels.includes(selectedTime);
                const isSelected = isCustom ? isCustomSelected : isBaseSelected;
                return (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.timeButton,
                      { 
                        paddingVertical: vscale(10), 
                        paddingHorizontal: spacing(17), 
                        borderRadius: scale(24),
                        borderWidth: scale(1),
                        shadowOffset: { width: 0, height: vscale(2) },
                        shadowRadius: scale(6),
                        elevation: scale(2)
                      },
                      isSelected && styles.timeButtonActive
                    ]}
                    onPress={() => {
                      if (isCustom) {
                        setCustomTimeVisible(true);
                      } else {
                        setSelectedTime(option.label);
                      }
                    }}
                  >
                    <Text
                      style={[
                        styles.timeButtonText,
                        { fontSize: ms(14) },
                        isSelected && styles.timeButtonTextActive,
                      ]}
                    >
                      {isCustom && isCustomSelected ? selectedTime : option.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Location Card */}
          <View style={[styles.locationCard, { 
            borderRadius: scale(18),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(16),
            marginBottom: vscale(12),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <View style={[styles.locationIconContainer, { marginRight: spacing(14), paddingTop: vscale(2) }]}>
              <Icon name="map-marker" size={scale(28)} color="#DC5C69" />
            </View>
            <View style={styles.locationContent}>
              <Text style={[styles.locationTitle, { fontSize: ms(15), marginBottom: vscale(4), lineHeight: ms(22) }]}>Your current location will be shared with nearby helpers.</Text>
              <Text style={[styles.locationSubtext, { fontSize: ms(13), lineHeight: ms(20) }]}>Location is visible only during this request.</Text>
            </View>
          </View>

          {/* Confirm Location Button */}
          <Button
            title={`${locationConfirmed ? '✓ ' : ''}Confirm Location`}
            onPress={handleConfirmLocation}
            fullWidth
          />

          {/* Warning Box */}
          <View style={[styles.warningBox, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(14),
            marginBottom: vscale(20),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Icon name="information" size={scale(24)} color="#999999" />
            <View style={[styles.warningContent, { marginLeft: spacing(12) }]}>
              <Text style={[styles.warningText, { fontSize: ms(15), marginBottom: vscale(2), lineHeight: ms(22) }]}>Please request only small, everyday help.</Text>
              <Text style={[styles.warningSubtext, { fontSize: ms(13), lineHeight: ms(20) }]}>This is not for emergencies.</Text>
            </View>
          </View>

          {/* Review Request Button */}
          <Button
            title="Review Request"
            onPress={handleReviewRequest}
            fullWidth
            disabled={!locationConfirmed || description.trim().length === 0}
          />

          <View style={[styles.bottomSpacer, { height: vscale(40) }]} />
        </View>
      </ScrollView>

      <Modal
        visible={customTimeVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCustomTimeVisible(false)}
      >
        <View style={styles.customModalOverlay}>
          <View style={[styles.customModalContent, { width: contentWidth, borderRadius: scale(20), padding: spacing(20) }]}>
            <Text style={[styles.customModalTitle, { fontSize: ms(18), marginBottom: vscale(12) }]}>Select a time</Text>
            {customTimeOptions.map((option) => {
              const isSelected = selectedTime === option.label;
              return (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.customOption,
                    { paddingVertical: vscale(10), borderRadius: scale(12), marginBottom: vscale(8), borderWidth: scale(1) },
                    isSelected && styles.customOptionSelected,
                  ]}
                  onPress={() => {
                    setSelectedTime(option.label);
                    setCustomTimeVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.customOptionText,
                      { fontSize: ms(14) },
                      isSelected && styles.customOptionSelectedText,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity
              style={[styles.customCancelButton, { paddingVertical: vscale(10), borderRadius: scale(20), marginTop: vscale(4), borderWidth: scale(1) }]}
              onPress={() => setCustomTimeVisible(false)}
            >
              <Text style={[styles.customCancelText, { fontSize: ms(14) }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingTop: 24,
    paddingBottom: 80,
  },

  // ===== TITLE SECTION =====
  titleSection: {
    alignItems: 'center',
  },

  mainTitle: {
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },

  subtitle: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
  },

  // ===== TEXT INPUT =====
  inputContainer: {
    position: 'relative',
  },

  textInput: {
    borderColor: '#E8EAED',
    fontWeight: '400',
    color: '#2C3E50',
    backgroundColor: '#F9F9F9',
    textAlignVertical: 'top',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  charCount: {
    position: 'absolute',
    fontWeight: '400',
    color: '#999999',
  },

  // ===== TIME SECTION =====
  timeSection: {
  },

  timeSectionTitle: {
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },

  timeButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },

  timeButton: {
    borderColor: '#E8EAED',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  timeButtonActive: {
    backgroundColor: '#DC5C69',
    borderColor: '#DC5C69',
  },

  timeButtonText: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  timeButtonTextActive: {
    color: '#FFFFFF',
  },

  customModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  customModalContent: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 10,
  },

  customModalTitle: {
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },

  customOption: {
    borderColor: '#E0E0E0',
    backgroundColor: '#F9F9F9',
  },

  customOptionText: {
    color: '#2C3E50',
    textAlign: 'center',
    fontWeight: '500',
  },

  customOptionSelected: {
    borderColor: '#DC5C69',
    backgroundColor: '#FFE8EA',
  },

  customOptionSelectedText: {
    color: '#C0392B',
  },

  customCancelButton: {
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
  },

  customCancelText: {
    color: '#999999',
    textAlign: 'center',
    fontWeight: '500',
  },

  // ===== LOCATION CARD =====
  locationCard: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  locationIconContainer: {
    justifyContent: 'flex-start',
  },

  locationContent: {
    flex: 1,
  },

  locationTitle: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  locationSubtext: {
    fontWeight: '400',
    color: '#999999',
  },

  // ===== CONFIRM BUTTON =====
  confirmButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  confirmButtonActive: {
    backgroundColor: '#F0F0F0',
  },

  confirmButtonText: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  // ===== WARNING BOX =====
  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  warningContent: {
    flex: 1,
  },

  warningText: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  warningSubtext: {
    fontWeight: '400',
    color: '#2C3E50',
    fontStyle: 'italic',
  },

  // ===== REVIEW BUTTON =====
  reviewButton: {
    backgroundColor: '#E8EAED',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  reviewButtonText: {
    fontWeight: '600',
    color: '#999999',
  },

  bottomSpacer: {
  },
});

export default AddDetailsScreen;
