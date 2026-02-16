import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useResponsive } from '../../utils/responsive';
import Button from '../../components/common/Button';
import Header from '../../components/common/Header';

const UserProfileScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [selectedGender, setSelectedGender] = useState('Male');
  const [city, setCity] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const genderOptions = ['Male', 'Female', 'Other'];

  const handleContinue = async () => {
     setIsLoading(true);
     // Simulate saving profile data
     await new Promise(resolve => setTimeout(resolve, 1500));
     setIsLoading(false);
     navigation.navigate('ParticipationChoice');
  };

  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="" 
        onBackPress={() => navigation.goBack()} 
        style={{ borderBottomWidth: 0 }}
      />
      
      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { alignItems: 'center', paddingHorizontal: spacing(16), paddingTop: vscale(16) }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: contentWidth }}>
          <View style={[styles.titleSection, { marginBottom: vscale(28) }]}>
            <Text style={[styles.mainTitle, { fontSize: ms(26), lineHeight: ms(32) }]}>Tell us a bit about you</Text>
            <Text style={[styles.subtitle, { fontSize: ms(15), lineHeight: ms(22) }]}>This helps people recognize each other and builds trust in the community.</Text>
          </View>
          <View style={[styles.formContainer, { marginBottom: vscale(20) }]}>
          {/* Full Name Field */}
          <View style={[styles.fieldGroup, { 
            marginBottom: vscale(14), 
            borderRadius: scale(13), 
            padding: spacing(11), 
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.fieldLabel, { fontSize: ms(14), marginBottom: vscale(7) }]}>Full Name</Text>
            <TextInput
              style={[styles.input, { borderRadius: scale(11), paddingHorizontal: spacing(11), paddingVertical: vscale(9), fontSize: ms(14), height: vscale(45), borderWidth: scale(1) }]}
              placeholder="Enter your name"
              placeholderTextColor="#CCCCCC"
              value={fullName}
              onChangeText={setFullName}
              editable={!isLoading}
            />
          </View>

          {/* Age Field */}
          <View style={[styles.fieldGroup, { 
            marginBottom: vscale(14), 
            borderRadius: scale(13), 
            padding: spacing(11), 
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.fieldLabel, { fontSize: ms(14), marginBottom: vscale(7) }]}>Age</Text>
            <TextInput
              style={[styles.input, { borderRadius: scale(11), paddingHorizontal: spacing(11), paddingVertical: vscale(9), fontSize: ms(14), height: vscale(45), borderWidth: scale(1) }]}
              placeholder="Enter your age"
              placeholderTextColor="#CCCCCC"
              keyboardType="number-pad"
              maxLength={3}
              value={age}
              onChangeText={setAge}
              editable={!isLoading}
            />
          </View>

          {/* Gender Field */}
          <View style={[styles.fieldGroup, { 
            marginBottom: vscale(14), 
            borderRadius: scale(13), 
            padding: spacing(11), 
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <View style={[styles.genderHeader, { marginBottom: vscale(7) }]}>
              <Text style={[styles.fieldLabel, { fontSize: ms(14), marginBottom: vscale(7) }]}>Gender</Text>
              <Text style={[styles.optionalLabel, { fontSize: ms(13), marginLeft: spacing(4) }]}>(Optional)</Text>
            </View>
            <View style={[styles.genderButtonContainer, { gap: spacing(7) }]}>
              {genderOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.genderButton,
                    selectedGender === option && styles.genderButtonSelected,
                    { 
                      paddingVertical: vscale(9), 
                      paddingHorizontal: spacing(6), 
                      borderRadius: scale(10), 
                      borderWidth: scale(1),
                      shadowOffset: { width: 0, height: vscale(1) },
                      shadowRadius: scale(4),
                      elevation: scale(1)
                    }
                  ]}
                  onPress={() => setSelectedGender(option)}
                >
                  <Text style={[
                    styles.genderButtonText,
                    selectedGender === option && styles.genderButtonTextSelected,
                    { fontSize: ms(13) }
                  ]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* City/Area Field */}
          <View style={[styles.fieldGroup, { 
            marginBottom: vscale(14), 
            borderRadius: scale(13), 
            padding: spacing(11), 
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(6),
            elevation: scale(2)
          }]}>
            <Text style={[styles.fieldLabel, { fontSize: ms(14), marginBottom: vscale(7) }]}>Address</Text>
            <TextInput
              style={[styles.input, { borderRadius: scale(11), paddingHorizontal: spacing(11), paddingVertical: vscale(9), fontSize: ms(14), height: vscale(45), borderWidth: scale(1) }]}
              placeholder="Enter your address"
              placeholderTextColor="#CCCCCC"
              value={city}
              onChangeText={setCity}
            />
          </View>
          </View>
          <Text style={[styles.infoText, { fontSize: ms(13), lineHeight: ms(19), marginBottom: vscale(12) }]}>Your information is visible only during active requests and{"\n"}never shared publicly.</Text>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View style={[styles.footer, { paddingHorizontal: spacing(16), paddingVertical: vscale(14), paddingBottom: vscale(22), borderTopWidth: 0, backgroundColor: '#FFFFFF' }]}>
        <Button 
          title="Continue" 
          onPress={handleContinue}
          loading={isLoading}
          disabled={isLoading}
          fullWidth
        />
      </View>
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

  // ===== TITLE SECTION =====
  titleSection: {
    alignItems: 'center',
  },

  mainTitle: {
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },

  subtitle: {
    fontWeight: '400',
    color: '#666666',
    textAlign: 'center',
  },

  // ===== FORM CONTAINER =====
  formContainer: {
  },

  fieldGroup: {
    backgroundColor: '#F8F9FA',
    borderColor: '#E8EAED',
  },

  fieldLabel: {
    fontWeight: '600',
    color: '#2C3E50',
  },

  genderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionalLabel: {
    fontWeight: '400',
    color: '#999999',
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    fontWeight: '400',
    color: '#2C3E50',
  },

  // ===== GENDER BUTTONS =====
  genderButtonContainer: {
    flexDirection: 'row',
  },

  genderButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAED',
    alignItems: 'center',
    justifyContent: 'center',
  },

  genderButtonSelected: {
    backgroundColor: '#DC5C69',
    borderColor: '#DC5C69',
  },

  genderButtonText: {
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },

  genderButtonTextSelected: {
    color: '#FFFFFF',
  },

  // ===== INFO TEXT =====
  infoText: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
  },

  // ===== FOOTER BUTTON =====
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },

  buttonStyle: {
  },
});

export default UserProfileScreen;
