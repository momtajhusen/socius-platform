import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useResponsive } from '../../utils/responsive';

const VolunteerCodeOfConductScreen = ({ navigation, onAccept, onCancel }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const [checkboxChecked, setCheckboxChecked] = useState(false);

  const handleAccept = () => {
    if (checkboxChecked) {
      const consentRecord = {
        type: 'volunteer_code',
        accepted: true,
        timestamp: new Date().toISOString(),
        version: 'v1.0',
      };

      if (onAccept) {
        onAccept(consentRecord);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          paddingHorizontal: spacing(16),
          paddingVertical: vscale(16),
          borderBottomWidth: scale(1),
          borderBottomColor: '#E8EAED',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: ms(18), fontWeight: '700', color: '#2C3E50' }}>
          Volunteer Agreement
        </Text>
        <Pressable onPress={onCancel} hitSlop={8}>
          <Icon name="close" size={scale(24)} color="#2C3E50" />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            alignItems: 'center',
            paddingHorizontal: spacing(16),
            paddingTop: vscale(20),
            paddingBottom: vscale(40),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth }}>
          <View
            style={{
              marginBottom: vscale(20),
              padding: spacing(14),
              borderRadius: scale(12),
              backgroundColor: '#F0F7FF',
              borderWidth: scale(1),
              borderColor: '#E3F2FD',
            }}
          >
            <Text style={{ fontSize: ms(16), fontWeight: '700', color: '#1976D2', marginBottom: vscale(6) }}>
              Your Role as a Volunteer
            </Text>
            <Text style={{ fontSize: ms(13), color: '#444444', lineHeight: ms(20) }}>
              Volunteers help people feel safer by being present, observing, and supporting when needed — not by intervening in risky situations.
            </Text>
          </View>

          <Text style={{ fontSize: ms(15), fontWeight: '600', color: '#2C3E50', marginBottom: vscale(10) }}>
            Code of Conduct
          </Text>

          <View style={{ marginBottom: vscale(14) }}>
            <Text style={styles.sectionTitle}>1. Respect & Boundaries</Text>
            <Text style={styles.sectionText}>
              • Always respect people&apos;s personal space and boundaries.{'\n'}
              • Do not pressure anyone to talk or share more than they are comfortable with.{'\n'}
              • Never touch someone without clear consent, unless there is an immediate safety risk.
            </Text>
          </View>

          <View style={{ marginBottom: vscale(14) }}>
            <Text style={styles.sectionTitle}>2. No Confrontation</Text>
            <Text style={styles.sectionText}>
              • You are not expected to confront anyone causing discomfort or harm.{'\n'}
              • Your primary role is to be a calm presence, observe, and support from a safe distance.{'\n'}
              • If things become unsafe, move away and encourage the person to contact emergency services.
            </Text>
          </View>

          <View style={{ marginBottom: vscale(14) }}>
            <Text style={styles.sectionTitle}>3. Safety First</Text>
            <Text style={styles.sectionText}>
              • Do not put yourself in danger to help someone.{'\n'}
              • If you feel unsafe, leave immediately and update your status in the app.{'\n'}
              • Call local emergency numbers if there is an immediate threat to life or safety.
            </Text>
          </View>

          <View style={{ marginBottom: vscale(14) }}>
            <Text style={styles.sectionTitle}>4. Confidentiality</Text>
            <Text style={styles.sectionText}>
              • Do not record, post, or share photos, videos, or details of people&apos;s situations on social media.{'\n'}
              • Only share information when necessary for safety and only through appropriate channels.
            </Text>
          </View>

          <View style={{ marginBottom: vscale(14) }}>
            <Text style={styles.sectionTitle}>5. No Misuse of Role</Text>
            <Text style={styles.sectionText}>
              • Do not use Socius or your volunteer role for personal gain, harassment, or to control others.{'\n'}
              • Any misuse may lead to suspension or permanent removal from the platform.
            </Text>
          </View>

          <View style={{ marginBottom: vscale(20) }}>
            <Text style={styles.sectionTitle}>6. When in Doubt</Text>
            <Text style={styles.sectionText}>
              • If you are unsure what to do, choose the safest option for yourself and others.{'\n'}
              • You can always decline or step away from a situation.
            </Text>
          </View>

          <View
            style={{
              marginTop: vscale(6),
              padding: spacing(12),
              borderRadius: scale(10),
              backgroundColor: '#FFF8E1',
              borderWidth: scale(1),
              borderColor: '#FFE082',
            }}
          >
            <Text style={{ fontSize: ms(13), color: '#795548', lineHeight: ms(20) }}>
              By accepting, you confirm that you understand this is a voluntary role and you remain responsible for your own safety and decisions at all times.
            </Text>
          </View>

          <Pressable
            onPress={() => setCheckboxChecked(!checkboxChecked)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: vscale(20),
            }}
          >
            <View
              style={{
                width: scale(22),
                height: scale(22),
                borderRadius: scale(6),
                borderWidth: scale(2),
                borderColor: checkboxChecked ? '#1976D2' : '#B0BEC5',
                backgroundColor: checkboxChecked ? '#1976D2' : '#FFFFFF',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: spacing(10),
              }}
            >
              {checkboxChecked && <Icon name="check" size={scale(14)} color="#FFFFFF" />}
            </View>
            <Text style={{ fontSize: ms(13), color: '#455A64', flex: 1, lineHeight: ms(20) }}>
              I understand and agree to follow this Volunteer Code of Conduct.
            </Text>
          </Pressable>

          <View
            style={{
              marginTop: vscale(24),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Pressable
              onPress={onCancel}
              style={{
                flex: 1,
                paddingVertical: vscale(12),
                borderRadius: scale(8),
                borderWidth: scale(1),
                borderColor: '#CFD8DC',
                marginRight: spacing(8),
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
              }}
            >
              <Text style={{ fontSize: ms(14), color: '#607D8B', fontWeight: '500' }}>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={handleAccept}
              disabled={!checkboxChecked}
              style={{
                flex: 1,
                paddingVertical: vscale(12),
                borderRadius: scale(8),
                backgroundColor: checkboxChecked ? '#1976D2' : '#B0BEC5',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: ms(14), color: '#FFFFFF', fontWeight: '600' }}>Accept & Continue</Text>
            </Pressable>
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
  scrollContent: {
    flexGrow: 1,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 20,
  },
});

export default VolunteerCodeOfConductScreen;

