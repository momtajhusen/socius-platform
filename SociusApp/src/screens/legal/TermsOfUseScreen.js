import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import { useResponsive } from '../../utils/responsive';

const TermsOfUseScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionId) => {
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
              backgroundColor: isExpanded ? '#FFF3E0' : '#FFFFFF',
              borderWidth: scale(1),
              borderColor: isExpanded ? '#FFE0B2' : '#E8EAED',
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
                  backgroundColor: isExpanded ? '#FFE0B2' : '#F8F9FA',
                },
              ]}
            >
              <Icon name={icon} size={scale(20)} color={isExpanded ? '#E65100' : '#2C3E50'} />
            </View>
            <Text
              style={[
                styles.sectionTitle,
                {
                  fontSize: ms(15),
                  fontWeight: '600',
                  color: isExpanded ? '#E65100' : '#2C3E50',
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
            color={isExpanded ? '#E65100' : '#999999'}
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
                      borderLeftColor: '#FFE0B2',
                    }}
                  >
                    <Text style={[styles.subsectionTitle, { fontSize: ms(13), fontWeight: '600' }]}>
                      {subsection.title}
                    </Text>
                    <Text style={[styles.sectionText, { fontSize: ms(13), lineHeight: ms(20), marginTop: vscale(6) }]}>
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
      id: 'use-of-platform',
      title: 'Use of Platform',
      icon: 'laptop-outline',
      content:
        'Socius is a community information-sharing platform designed to increase awareness and foster calm, coordinated response to safety concerns. By using Socius, you agree to use it responsibly and lawfully.',
      subsections: [
        {
          title: 'Eligible Users',
          content:
            'You must be 18 years or older and a resident of India to use Socius. You are responsible for ensuring your account information is accurate and current.',
        },
        {
          title: 'Your Account',
          content:
            'You are responsible for maintaining the confidentiality of your account and password. You agree to notify us immediately of any unauthorized access or misuse.',
        },
        {
          title: 'Lawful Use Only',
          content:
            'You agree to comply with all applicable laws, including the Indian Penal Code, and all platform rules. You will not use Socius for illegal, defamatory, or harmful purposes.',
        },
      ],
    },
    {
      id: 'not-a-service',
      title: 'Socius Is Not a Professional Service',
      icon: 'information-outline',
      content:
        'Socius is a community platform, not a substitute for law enforcement, emergency services, mental health counseling, or other professional services.',
      subsections: [
        {
          title: 'No Legal Advice',
          content:
            'Nothing on Socius constitutes legal advice. Consult a qualified lawyer for legal matters.',
        },
        {
          title: 'No Medical Advice',
          content:
            'Nothing on Socius constitutes medical or mental health advice. Contact a healthcare provider for medical concerns.',
        },
        {
          title: 'Emergency Services',
          content:
            'In case of life-threatening emergency, do not rely on Socius. Dial 112 (Police), 101 (Fire), or 108 (Ambulance) directly.',
        },
        {
          title: 'No Guarantee of Response',
          content:
            'Socius does not guarantee that anyone will respond to your alert. Response depends on volunteer availability and their individual choices.',
        },
      ],
    },
    {
      id: 'user-content',
      title: 'User-Generated Content',
      icon: 'pencil-outline',
      content:
        'You are responsible for all content you post on Socius. You grant Socius permission to use, modify, and distribute your content for platform operations.',
      subsections: [
        {
          title: 'Your Responsibility',
          content:
            "You warrant that your content is truthful, accurate, and does not infringe on others' rights. You are liable for any false, defamatory, or illegal content you post.",
        },
        {
          title: 'Content Rights',
          content:
            'By posting on Socius, you grant us a royalty-free, worldwide license to use your content for operational, archival, and safety purposes.',
        },
        {
          title: 'Prohibited Content',
          content:
            'You must not post hate speech, threats, misinformation, explicit content, or anything that violates Community Guidelines or Indian law.',
        },
      ],
    },
    {
      id: 'volunteer-role',
      title: 'Volunteer Role & Responsibilities',
      icon: 'hand-heart',
      content:
        'Volunteers are not law enforcement or security personnel. Volunteering is entirely voluntary, and you may disengage at any time.',
      subsections: [
        {
          title: 'No Authority',
          content:
            'Volunteers have no legal authority to intervene, detain, or direct others. Your role is to provide information and calm presence only.',
        },
        {
          title: 'Personal Liability',
          content:
            'Any action you take as a volunteer is your personal responsibility. Socius does not direct, supervise, or coordinate your actions.',
        },
        {
          title: 'Safety First',
          content:
            'Never put yourself in danger. Disengage immediately if a situation escalates or feels unsafe. Contact emergency services directly if needed.',
        },
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property Rights',
      icon: 'copyright',
      content:
        'Socius owns or licenses all content, design, and functionality on the platform. You may not copy, modify, or distribute it without permission.',
      subsections: [
        {
          title: 'Our Rights',
          content:
            'Socius® name, logo, design, and all non-user-generated content are intellectual property owned by or licensed to Socius.',
        },
        {
          title: 'Your Rights',
          content:
            'You retain rights to content you create. You grant Socius a license to use it for platform operations.',
        },
        {
          title: 'No Unauthorized Use',
          content:
            'You may not scrape, copy, or redistribute Socius content without written permission. This includes automated data collection.',
        },
      ],
    },
    {
      id: 'limitation-liability',
      title: 'Limitation of Liability',
      icon: 'shield-alert',
      content:
        'Socius is provided "as is" without warranties. We are not liable for damages, losses, or injuries arising from platform use, misuse, or inability to use the platform.',
      subsections: [
        {
          title: 'No Warranty',
          content:
            'Socius does not warrant that the platform is error-free, uninterrupted, or suitable for your purposes.',
        },
        {
          title: 'Third-Party Content',
          content:
            'Socius is not responsible for user-generated content, third-party links, or external services accessed through the platform.',
        },
        {
          title: 'No Responsibility for Volunteer Actions',
          content:
            'Socius is not responsible for actions, inactions, or omissions of volunteers. Volunteers are independent agents.',
        },
        {
          title: 'Assumption of Risk',
          content:
            'By using Socius, you assume all risks associated with your participation, including physical, emotional, and legal risks.',
        },
      ],
    },
    {
      id: 'indemnity',
      title: 'Indemnification',
      icon: 'file-check-outline',
      content:
        'You agree to indemnify and hold harmless Socius from any claims, damages, or legal costs arising from your use of the platform or violation of these Terms.',
    },
    {
      id: 'data-processing',
      title: 'Data Processing & Legal Compliance',
      icon: 'database-lock',
      content:
        'Socius complies with the Digital Personal Data Protection Act, 2023 (DPDP Act) and other applicable Indian laws. We may share data with law enforcement if legally required.',
      subsections: [
        {
          title: 'Legal Requests',
          content:
            'We comply with lawful requests from Indian government agencies, courts, or law enforcement. We may share user data to comply with Indian law.',
        },
        {
          title: 'Data Retention',
          content:
            'We retain user data for as long as needed to provide services and comply with law. Deleted accounts are purged after 30 days.',
        },
        {
          title: 'No Data Sale',
          content:
            'We never sell personal data. We use it only for platform operations, safety, and legal compliance.',
        },
      ],
    },
    {
      id: 'prohibited-conduct',
      title: 'Prohibited Conduct',
      icon: 'close-circle-outline',
      content: 'You agree not to engage in any of the following on Socius:',
      subsections: [
        {
          title: 'Violence & Threats',
          content: 'Threatening, harassing, or inciting violence against any person.',
        },
        {
          title: 'Harassment & Hate',
          content:
            'Targeting people based on religion, caste, gender, ethnicity, or any protected characteristic.',
        },
        {
          title: 'Misinformation',
          content:
            'Posting false or misleading information, especially about safety incidents.',
        },
        {
          title: 'Privacy Violations',
          content:
            'Recording, identifying, or sharing information about others without consent.',
        },
        {
          title: 'Unauthorized Access',
          content:
            'Attempting to hack, scrape, or access Socius systems without authorization.',
        },
      ],
    },
    {
      id: 'termination',
      title: 'Account Suspension & Termination',
      icon: 'lock-alert',
      content:
        'Socius may suspend or terminate your account for violations of these Terms, Community Guidelines, or applicable law.',
      subsections: [
        {
          title: 'Grounds for Termination',
          content:
            'Grounds include: hate speech, violence, harassment, misinformation, privacy violations, illegal activity, or repeated Community Guideline breaches.',
        },
        {
          title: 'Your Right to Appeal',
          content:
            'You may appeal termination within 30 days by contacting legal@socius.app. We will review your appeal and respond within 15 days.',
        },
        {
          title: 'Data After Termination',
          content:
            'Upon termination, we delete your account data within 30 days, except where required by law to retain it.',
        },
      ],
    },
    {
      id: 'jurisdiction',
      title: 'Jurisdiction & Dispute Resolution',
      icon: 'gavel',
      content:
        'These Terms are governed by the laws of India. Any disputes shall be resolved through arbitration under the Arbitration and Conciliation Act, 1996, or Indian courts.',
      subsections: [
        {
          title: 'Indian Law',
          content:
            'These Terms are governed exclusively by Indian law, without regard to conflict of law principles.',
        },
        {
          title: 'Dispute Resolution',
          content:
            'For disputes, you agree to first attempt resolution through our in-app grievance mechanism. If unresolved, disputes proceed to arbitration or court.',
        },
        {
          title: 'Severability',
          content:
            'If any part of these Terms is invalid, the remainder remains in effect.',
        },
      ],
    },
    {
      id: 'changes-to-terms',
      title: 'Changes to Terms',
      icon: 'refresh',
      content:
        'We may update these Terms at any time. Material changes will be notified via app or email. Your continued use after notification means you accept the changes.',
    },
    {
      id: 'contact',
      title: 'Contact & Support',
      icon: 'email-outline',
      content:
        'For questions about these Terms, contact us at legal@socius.app or use the in-app Help section.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Terms of Use"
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
                backgroundColor: '#FFF3E0',
                borderWidth: scale(1),
                borderColor: '#FFE0B2',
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
              <Icon name="file-document-outline" size={scale(28)} color="#E65100" />
            </View>
            <Text style={[styles.headerTitle, { fontSize: ms(18), marginBottom: vscale(8) }]}>
              Terms of Use
            </Text>
            <Text style={[styles.headerSubtitle, { fontSize: ms(14), lineHeight: ms(22) }]}>
              These Terms explain how Socius works, what you can and cannot do on the platform, and the responsibilities of both users and Socius.
            </Text>
          </View>

          <View
            style={[
              styles.noticeBox,
              {
                paddingVertical: vscale(12),
                paddingHorizontal: spacing(14),
                borderRadius: scale(12),
                backgroundColor: '#FCE4EC',
                borderLeftWidth: scale(4),
                borderLeftColor: '#C2185B',
                marginBottom: vscale(20),
              },
            ]}
          >
            <Text style={[styles.noticeText, { fontSize: ms(13), lineHeight: ms(20) }]}>
              <Text style={{ fontWeight: '700' }}>Important:</Text> Socius is not a substitute for law enforcement or emergency services. In emergencies, contact 112 (Police), 101 (Fire), or 108 (Ambulance).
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
              These Terms are governed by Indian law. For questions, contact legal@socius.app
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
    color: '#E65100',
  },
  headerSubtitle: {
    fontWeight: '400',
    color: '#555555',
  },
  noticeBox: {
    justifyContent: 'center',
  },
  noticeText: {
    fontWeight: '400',
    color: '#880E4F',
  },
  footerSection: {
    justifyContent: 'center',
  },
  footerText: {
    fontWeight: '400',
    color: '#666666',
  },
});

export default TermsOfUseScreen;

