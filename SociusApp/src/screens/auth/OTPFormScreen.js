import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useResponsive } from '../../utils/responsive';
import Button from '../../components/common/Button';
import Header from '../../components/common/Header';

const OTPVerificationScreen = ({ navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const otpInputs = useRef([]);

  useEffect(() => {
    let interval;
    if (timer > 0 && !canResend) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [canResend]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (otpInputs.current[0]) {
        otpInputs.current[0].focus();
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, []);

  const handleOTPChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }

    if (value) {
      const isComplete = newOtp.every(digit => digit !== '');
      if (isComplete) {
        Keyboard.dismiss();
      }
    }
  };

  const handleBackspace = (index) => {
    const newOtp = [...otp];

    if (index > 0) {
      if (newOtp[index] !== '') {
        newOtp[index] = '';
      } else {
        newOtp[index - 1] = '';
      }
      setOtp(newOtp);
      otpInputs.current[index - 1]?.focus();
      return;
    }

    if (index === 0 && newOtp[0] !== '') {
      newOtp[0] = '';
      setOtp(newOtp);
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');
    if (otpCode.length === 6) {
      setIsVerifying(true);
      // Simulate API verification
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsVerifying(false);
      navigation.navigate('ProfileInfo');
    }
  };

  const handleResendOTP = async () => {
    setIsResending(true);
    // Simulate API resend
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsResending(false);
    
    setOtp(['', '', '', '', '', '']);
    setTimer(30);
    setCanResend(false);
    otpInputs.current[0]?.focus();
    console.log('Resending OTP...');
  };

  const otpFilled = otp.every(digit => digit !== '');

  const { contentWidth, ms, spacing, vscale, scale, otpSize, radius } = useResponsive();
  const otpFont = Math.round(otpSize * 0.42);

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="" 
        onBackPress={() => navigation.goBack()} 
        style={{ borderBottomWidth: 0 }}
      />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={[styles.content, { alignItems: 'center', paddingHorizontal: spacing(20), paddingTop: vscale(32) }]}>        
          <View style={{ width: contentWidth }}>
            <View style={[styles.titleSection, { marginBottom: vscale(36) }]}>
              <Text style={[styles.mainTitle, { fontSize: ms(28), lineHeight: ms(36) }]}>Enter verification code</Text>
              <Text style={[styles.subtitle, { fontSize: ms(16), lineHeight: ms(24) }]}>We've sent a 6-digit code to your phone.</Text>
            </View>
            <View style={[styles.otpContainer, { gap: spacing(10), marginBottom: vscale(48) }]}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={ref => otpInputs.current[index] = ref}
                  style={[styles.otpInput, { 
                    width: otpSize, 
                    height: otpSize, 
                    fontSize: otpFont, 
                    borderRadius: 10, 
                    borderWidth: scale(2),
                    shadowOffset: { width: 0, height: vscale(2) },
                    shadowRadius: scale(4),
                    elevation: scale(2)
                  }]}
                  maxLength={1}
                  keyboardType="number-pad"
                  value={digit}
                  onChangeText={(value) => handleOTPChange(value, index)}
                  onFocus={() => {
                    const ref = otpInputs.current[index];
                    if (ref) {
                      const length = digit ? digit.length : 0;
                      ref.setNativeProps({ selection: { start: length, end: length } });
                    }
                  }}
                  onSelectionChange={({ nativeEvent }) => {
                    const { selection } = nativeEvent;
                    if (digit && selection.start === 0 && selection.end === 0) {
                      const ref = otpInputs.current[index];
                      if (ref) {
                        ref.setNativeProps({ selection: { start: 1, end: 1 } });
                      }
                    }
                  }}
                  onKeyPress={({ nativeEvent }) => {
                    if (nativeEvent.key === 'Backspace') {
                      handleBackspace(index);
                    }
                  }}
                  placeholder=""
                  placeholderTextColor="#E8EAED"
                />
              ))}
            </View>
            <View style={styles.resendSection}>
              <Text style={[styles.resendLabel, { fontSize: ms(14), marginBottom: vscale(12) }]}>Didn't receive the code?</Text>
              <TouchableOpacity 
                onPress={handleResendOTP}
                disabled={!canResend || isResending}
                style={[
                  styles.resendButtonContainer,
                  (!canResend || isResending) && styles.resendButtonDisabled,
                  { paddingHorizontal: spacing(24), paddingVertical: vscale(10), borderRadius: scale(24), marginBottom: vscale(8), borderWidth: scale(2) }
                ]}
              >
                <Text style={[styles.resendButton, { fontSize: ms(16) }]}>
                  {isResending ? 'Resending...' : 'Resend OTP'}
                </Text>
              </TouchableOpacity>
              {!canResend && (
                <Text style={[styles.timerText, { fontSize: ms(14) }]}>Resend available in {timer}s</Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingHorizontal: spacing(20), paddingVertical: vscale(16), paddingBottom: vscale(24), backgroundColor: '#FFFFFF' }]}>
        <Button 
          title="Verify" 
          onPress={handleVerify}
          loading={isVerifying}
          disabled={!otpFilled || isVerifying || isResending}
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
  
  content: {
    flex: 1,
    justifyContent: 'flex-start',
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

  // ===== OTP INPUT =====
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  otpInput: {
    borderColor: '#E8EAED',
    fontWeight: '600',
    textAlign: 'center',
    color: '#2C3E50',
    backgroundColor: '#F8F9FA',
  },

  // ===== RESEND SECTION =====
  resendSection: {
    alignItems: 'center',
  },

  resendLabel: {
    fontWeight: '400',
    color: '#999999',
  },

  resendButtonContainer: {
    borderColor: '#E8EAED',
  },

  resendButtonDisabled: {
    borderColor: '#E8EAED',
    opacity: 0.5,
  },

  resendButton: {
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },

  timerText: {
    fontWeight: '400',
    color: '#999999',
    fontStyle: 'italic',
  },

  // ===== FOOTER BUTTON =====
  footer: {
  },

  buttonStyle: {
  },
});

export default OTPVerificationScreen;
