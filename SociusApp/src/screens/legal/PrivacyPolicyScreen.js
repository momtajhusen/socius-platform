import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import { useResponsive } from '../../utils/responsive';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const PrivacyPolicyScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionId) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const Section = ({ id, title, icon, content, subsections }) => {
    const isExpanded = expandedSections[id];

    return (
      <View style={{ marginBottom: vscale(12) }}>
        <Pressable
          onPress={() => toggleSection(id)}
          style={[
            styles.sectionHeader,
            {
              paddingVertical: vscale(14),
              paddingHorizontal: spacing(16),
              borderRadius: scale(12),
              backgroundColor: isExpanded ? '#F0F7FF' : '#FFFFFF',
              borderWidth: scale(1),
              borderColor: isExpanded ? '#E3F2FD' : '#E8EAED',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            },
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <View
              style={[
                styles.sectionIconContainer,
                {
                  width: scale(36),
                  height: scale(36),
                  borderRadius: scale(8),
                  marginRight: spacing(12),
                  backgroundColor: isExpanded ? '#E3F2FD' : '#F8F9FA',
                },
              ]}
            >
              <Icon name={icon} size={scale(20)} color={isExpanded ? '#1976D2' : '#2C3E50'} />
            </View>
            <Text
              style={[
                styles.sectionTitle,
                {
                  fontSize: ms(15),
                  fontWeight: '600',
                  color: isExpanded ? '#1976D2' : '#2C3E50',
                  flex: 1,
                },
              ]}
            >
              {title}
            </Text>
          </View>

          <Icon
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={scale(24)}
            color={isExpanded ? '#1976D2' : '#999999'}
          />
        </Pressable>

        {isExpanded && (
          <View
            style={[
              styles.sectionContent,
              {
                paddingVertical: vscale(14),
                paddingHorizontal: spacing(16),
                borderRadius: scale(12),
                backgroundColor: '#FAFBFC',
                borderWidth: scale(1),
                borderColor: '#E8EAED',
                marginTop: vscale(8),
              },
            ]}
          >
            <Text style={[styles.sectionText, { fontSize: ms(14), lineHeight: ms(22) }]}>
              {content}
            </Text>

            {subsections && subsections.length > 0 && (
              <View style={{ marginTop: vscale(12) }}>
                {subsections.map((subsection, index) => (
                  <View
                    key={index}
                    style={{
                      marginBottom: index < subsections.length - 1 ? vscale(12) : 0,
                      paddingLeft: spacing(12),
                      borderLeftWidth: scale(2),
                      borderLeftColor: '#E3F2FD',
                    }}
                  >
                    <Text style={[styles.subsectionTitle, { fontSize: ms(13), fontWeight: '600' }]}>
                      {subsection.title}
                    </Text>
                    <Text
                      style={[
                        styles.sectionText,
                        { fontSize: ms(13), lineHeight: ms(20), marginTop: vscale(6) },
                      ]}
                    >
                      {subsection.content}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  const sections = [
    {
      id: 'what-we-collect',
      title: 'What Information We Collect',
      icon: 'database-outline',
      content:
        'Socius collects only the information necessary to support community safety and connectivity. This includes:',
      subsections: [
        {
          title: 'Account Information',
          content:
            'Name, phone number, email, and location (optional). Phone verification ensures verified users only.',
        },
        {
          title: 'Activity Data',
          content:
            'Your alerts, availability status, and participation in community activities. This data helps improve safety features.',
        },
        {
          title: 'Device Data',
          content:
            'Device type, operating system, and app version for performance and troubleshooting.',
        },
        {
          title: 'Location Data (Optional)',
          content:
            'If you enable it, we collect your approximate location to show you relevant local alerts and help you find nearby community members.',
        },
      ],
    },
    {
      id: 'how-we-use',
      title: 'How We Use Your Information',
      icon: 'cog-outline',
      content: 'Your data is used only to deliver core Socius features and improve safety:',
      subsections: [
        {
          title: 'Alert Delivery',
          content:
            'To notify you of community safety incidents relevant to your location.',
        },
        {
          title: 'Community Connection',
          content:
            'To connect you with nearby volunteers and community members.',
        },
        {
          title: 'Safety Improvement',
          content:
            'To analyze patterns and strengthen community safety features.',
        },
        {
          title: 'Legal Compliance',
          content:
            'To comply with Indian laws and respond to lawful government requests.',
        },
        {
          title: 'Emergency Response',
          content:
            'Your information may be shared with emergency services if you request help within the app.',
        },
      ],
    },
    {
      id: 'data-sharing',
      title: 'Who We Share Your Data With',
      icon: 'share-variant-outline',
      content: 'We protect your privacy by limiting data sharing:',
      subsections: [
        {
          title: 'Other Volunteers',
          content:
            'Only your name and first initial of your last name are visible to other volunteers on the platform.',
        },
        {
          title: 'Emergency Services',
          content:
            'If you request help in the app, we may share your location and contact information with emergency responders (police, medical services).',
        },
        {
          title: 'Service Providers',
          content:
            'We use third-party services for analytics, crash reporting, and app hosting. These providers are contractually bound to keep data confidential.',
        },
        {
          title: 'Legal Authorities',
          content:
            'We comply with lawful requests from Indian law enforcement and government agencies in accordance with applicable law.',
        },
        {
          title: 'No Sale of Data',
          content:
            'We never sell your personal information to advertisers, brokers, or commercial entities.',
        },
      ],
    },
    {
      id: 'data-security',
      title: 'Data Security & Protection',
      icon: 'shield-lock-outline',
      content:
        'We implement industry-standard security measures to protect your data from unauthorized access, alteration, or loss:',
      subsections: [
        {
          title: 'Encryption',
          content:
            'All data transmitted between your device and our servers is encrypted using HTTPS/TLS protocols.',
        },
        {
          title: 'Secure Storage',
          content:
            'Data is stored in secure, access-controlled servers with regular backups and monitoring.',
        },
        {
          title: 'Access Controls',
          content:
            'Only authorized Socius employees can access user data, and only when necessary for support or security.',
        },
        {
          title: 'No Guarantees',
          content:
            'While we use best-effort security, no system is 100% secure. Use Socius at your own discretion regarding sensitive information.',
        },
      ],
    },
    {
      id: 'your-rights',
      title: 'Your Privacy Rights',
      icon: 'account-check-outline',
      content:
        'You have the following rights regarding your personal data under Indian law and our commitment to privacy:',
      subsections: [
        {
          title: 'Access Your Data',
          content:
            'You can request to view all personal information we hold about you.',
        },
        {
          title: 'Correct Your Data',
          content:
            'You can update or correct inaccurate information in your profile at any time.',
        },
        {
          title: 'Delete Your Account',
          content:
            'You can request deletion of your account and associated data. We will delete it within 30 days, except where legally required to retain it.',
        },
        {
          title: 'Withdraw Consent',
          content:
            'You can withdraw consent for optional data collection (e.g., location sharing) at any time in settings.',
        },
        {
          title: 'Data Portability',
          content:
            'You can request your data in a portable format to transfer to another service.',
        },
        {
          title: 'How to Exercise Rights',
          content:
            'Contact us at privacy@socius.app or through the in-app "Help" section with your request.',
        },
      ],
    },
    {
      id: 'retention',
      title: 'How Long We Keep Your Data',
      icon: 'calendar-clock-outline',
      content:
        'We retain your data only as long as necessary to provide services and comply with legal obligations:',
      subsections: [
        {
          title: 'Active Accounts',
          content: 'Data is retained while your account is active.',
        },
        {
          title: 'After Account Deletion',
          content:
            'We delete most data within 30 days. Some data may be retained for legal, safety, or operational reasons (up to 12 months).',
        },
        {
          title: 'Backup Data',
          content:
            'Backup copies may persist longer but are not actively used or accessed without legal requirement.',
        },
        {
          title: 'Legal Holds',
          content:
            'If required by law or court order, we may retain data longer than normal periods.',
        },
      ],
    },
    {
      id: 'children',
      title: 'Children & Minors',
      icon: 'account-child-outline',
      content:
        'Socius is designed for users aged 18 and above. We do not knowingly collect data from minors. If we become aware that a minor has registered, we will delete the account and associated data immediately. Parents or guardians who believe their child has registered can contact us at privacy@socius.app.',
    },
    {
      id: 'international',
      title: 'International Data Transfers',
      icon: 'earth',
      content:
        'Socius operates primarily within India. If data is transferred internationally for technical or operational reasons, we ensure it receives the same level of protection as in India through appropriate safeguards and legal agreements.',
    },
    {
      id: 'third-party',
      title: 'Third-Party Links & Services',
      icon: 'link-variant',
      content:
        'Socius may contain links to external websites or services. We are not responsible for their privacy practices. Please review their privacy policies before sharing your information.',
    },
    {
      id: 'policy-changes',
      title: 'Policy Updates & Changes',
      icon: 'file-document-outline',
      content:
        'We may update this Privacy Policy to reflect changes in our practices or applicable law. We will notify you via the app or email for material changes. Your continued use of Socius after notification constitutes acceptance of the updated policy.',
    },
    {
      id: 'contact',
      title: 'Contact & Grievance Redressal',
      icon: 'email-outline',
      content: 'If you have privacy concerns, questions, or want to exercise your rights:',
      subsections: [
        {
          title: 'Email',
          content: 'Contact us at privacy@socius.app',
        },
        {
          title: 'In-App Support',
          content: 'Use the Help section in your profile to submit a privacy request.',
        },
        {
          title: 'Response Time',
          content: 'We aim to respond to all privacy requests within 15 days.',
        },
        {
          title: 'Escalation',
          content:
            'If you are unsatisfied with our response, you may file a complaint with the appropriate data protection authority in India.',
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Privacy Policy"
        onBackPress={() => navigation.goBack()}
        style={{ borderBottomWidth: scale(1), borderBottomColor: '#E8EAED' }}
      />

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
            style={[
              styles.headerSection,
              {
                marginBottom: vscale(24),
                paddingVertical: vscale(16),
                paddingHorizontal: spacing(16),
                borderRadius: scale(14),
                backgroundColor: '#F0F7FF',
                borderWidth: scale(1),
                borderColor: '#E3F2FD',
              },
            ]}
          >
            <View
              style={{
                width: scale(48),
                height: scale(48),
                borderRadius: scale(12),
                backgroundColor: '#FFFFFF',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: vscale(12),
              }}
            >
              <Icon name="shield-account-outline" size={scale(28)} color="#1976D2" />
            </View>
            <Text style={[styles.headerTitle, { fontSize: ms(18), marginBottom: vscale(8) }]}>
              Your Privacy Matters
            </Text>
            <Text style={[styles.headerSubtitle, { fontSize: ms(14), lineHeight: ms(22) }]}>
              Socius is committed to protecting your data and respecting your privacy rights. This
              policy explains how we collect, use, and safeguard your information.
            </Text>
          </View>

          <View
            style={[
              styles.commitmentBox,
              {
                paddingVertical: vscale(12),
                paddingHorizontal: spacing(14),
                borderRadius: scale(12),
                backgroundColor: '#E8F5E9',
                borderLeftWidth: scale(4),
                borderLeftColor: '#4CAF50',
                marginBottom: vscale(20),
              },
            ]}
          >
            <Text style={[styles.commitmentText, { fontSize: ms(13), lineHeight: ms(20) }]}>
              <Text style={{ fontWeight: '700' }}>Our Core Commitment:</Text> We never sell your
              data. We only use your information to improve safety and serve our community. Your
              privacy is protected by Indian law and our strict internal policies.
            </Text>
          </View>

          <View style={{ marginBottom: vscale(8) }}>
            {sections.map((section) => (
              <Section
                key={section.id}
                id={section.id}
                title={section.title}
                icon={section.icon}
                content={section.content}
                subsections={section.subsections}
              />
            ))}
          </View>

          <View
            style={[
              styles.footerSection,
              {
                paddingVertical: vscale(16),
                paddingHorizontal: spacing(14),
                borderRadius: scale(12),
                backgroundColor: '#F5F5F5',
                borderWidth: scale(1),
                borderColor: '#E0E0E0',
                marginTop: vscale(20),
              },
            ]}
          >
            <Text style={[styles.footerText, { fontSize: ms(12), lineHeight: ms(18), color: '#666666' }]}>
              <Text style={{ fontWeight: '600' }}>Last Updated:</Text> February 2025
            </Text>
            <Text
              style={[
                styles.footerText,
                { fontSize: ms(12), lineHeight: ms(18), color: '#999999', marginTop: vscale(8) },
              ]}
            >
              This Privacy Policy is governed by Indian law. For questions, contact privacy@socius.app
            </Text>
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
  sectionHeader: {
    elevation: 0,
  },
  sectionIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontWeight: '600',
    color: '#2C3E50',
  },
  sectionContent: {
    backgroundColor: '#FAFBFC',
  },
  sectionText: {
    fontWeight: '400',
    color: '#555555',
  },
  subsectionTitle: {
    fontWeight: '600',
    color: '#2C3E50',
  },
  headerSection: {
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontWeight: '700',
    color: '#1976D2',
  },
  headerSubtitle: {
    fontWeight: '400',
    color: '#555555',
  },
  commitmentBox: {
    justifyContent: 'center',
  },
  commitmentText: {
    fontWeight: '400',
    color: '#2E7D32',
  },
  footerSection: {
    justifyContent: 'center',
  },
  footerText: {
    fontWeight: '400',
    color: '#666666',
  },
});

export default PrivacyPolicyScreen;

