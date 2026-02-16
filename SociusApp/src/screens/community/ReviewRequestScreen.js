import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useResponsive } from '../../utils/responsive';

const ReviewRequestScreen = ({ navigation, route }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const { description, time, helpType } = route?.params || {};
  const requestText = description && description.trim().length > 0
    ? description
    : 'Need a quick printout near the bus stop';
  const timeText = time && time.trim().length > 0 ? time : '10–15 minutes';
  const helpTypeLabel = helpType?.label || 'Everyday Help';
  const helpTypeIcon = helpType?.icon || 'flower';
  const helpTypeColor = helpType?.color || '#DC5C69';
  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleShareRequest = () => {
    navigation.navigate('RequestActive');
  };

  const handleEditDetails = () => {
    navigation.goBack();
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
            <Text style={[styles.mainTitle, { fontSize: ms(22), marginBottom: vscale(8) }]}>Review your request</Text>
            <Text style={[styles.subtitle, { fontSize: ms(16) }]}>This is what nearby people will see.</Text>
          </View>

          {/* Request Detail Card */}
          <View style={[styles.requestCard, { 
            borderRadius: scale(18),
            borderWidth: scale(1),
            paddingHorizontal: spacing(18),
            paddingVertical: vscale(18),
            marginBottom: vscale(16),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.requestLabel, { fontSize: ms(14), marginBottom: vscale(6), paddingBottom: vscale(8), borderBottomWidth: scale(1) }]}>Request</Text>
            <Text style={[styles.requestText, { fontSize: ms(15), marginTop: vscale(8), lineHeight: ms(26) }]}>{requestText}</Text>
          </View>

          {/* Category Item */}
          <View style={[styles.itemContainer, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(14),
            marginBottom: vscale(12),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Icon name={helpTypeIcon} size={scale(24)} color={helpTypeColor} />
            <Text style={[styles.itemText, { fontSize: ms(16), marginLeft: spacing(12) }]}>{helpTypeLabel}</Text>
          </View>

          {/* Time Item */}
          <View style={[styles.itemContainer, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(14),
            marginBottom: vscale(12),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Icon name="clock-outline" size={scale(24)} color="#DC5C69" />
            <Text style={[styles.itemText, { fontSize: ms(16), marginLeft: spacing(12) }]}>{timeText}</Text>
          </View>

          {/* Location Item */}
          <View style={[styles.itemContainer, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(14),
            marginBottom: vscale(12),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Icon name="map-marker" size={scale(24)} color="#DC5C69" />
            <Text style={[styles.itemText, { fontSize: ms(16), marginLeft: spacing(12) }]}>Current location (shared temporarily)</Text>
          </View>

          {/* Info Box 1 */}
          <View style={[styles.infoBox, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(16),
            marginBottom: vscale(10),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.infoText, { fontSize: ms(14), lineHeight: ms(22) }]}>This request will be visible only to nearby available people. You can cancel it anytime.</Text>
          </View>

          {/* Info Box 2 */}
          <View style={[styles.infoBox, { 
            borderRadius: scale(16),
            borderWidth: scale(1),
            paddingHorizontal: spacing(16),
            paddingVertical: vscale(16),
            marginBottom: vscale(10),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.infoText, { fontSize: ms(14), lineHeight: ms(22) }]}>This is for small, everyday help. For emergencies, use <Text style={styles.emergencyLink}>Emergency Contacts</Text>.</Text>
          </View>

          {/* Spacer */}
          <View style={[styles.spacer, { height: vscale(20) }]} />

          {/* Buttons Container */}
          <View style={[styles.buttonsContainer, { gap: vscale(12), marginBottom: vscale(20) }]}>
            <Button
              title="Share Request"
              onPress={handleShareRequest}
              variant="gradient"
            />

            <Button
              title="Edit Details"
              onPress={handleEditDetails}
              variant="white"
            />
          </View>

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
    paddingTop: 24,
    paddingBottom: 100,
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

  // ===== REQUEST CARD =====
  requestCard: {
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  requestLabel: {
    fontWeight: '500',
    color: '#999999',
    borderBottomColor: '#E8EAED',
  },

  requestText: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  // ===== ITEM CONTAINER =====
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  itemText: {
    fontWeight: '500',
    color: '#2C3E50',
  },

  // ===== INFO BOX =====
  infoBox: {
    backgroundColor: '#F9F9F9',
    borderColor: '#E8EAED',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
  },

  infoText: {
    fontWeight: '400',
    color: '#2C3E50',
    textAlign: 'center',
  },

  emergencyLink: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  // ===== SPACER =====
  spacer: {
  },

  // ===== BUTTONS CONTAINER =====
  buttonsContainer: {
  },

  shareButton: {
    backgroundColor: '#DC5C69',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC5C69',
    shadowOpacity: 0.3,
  },

  shareButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },

  editButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
  },

  editButtonText: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  bottomSpacer: {
  },
});

export default ReviewRequestScreen;
