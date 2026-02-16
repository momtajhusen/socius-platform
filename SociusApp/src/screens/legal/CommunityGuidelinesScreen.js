import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../../components/common/Header';
import { useResponsive } from '../../utils/responsive';

const CommunityGuidelinesScreen = ({ navigation }) => {
  const { contentWidth, ms, spacing, vscale, scale } = useResponsive();
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const GuidelineSection = ({ id, number, title, icon, description, details, examples }) => {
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
                styles.numberBadge,
                {
                  width: scale(32),
                  height: scale(32),
                  borderRadius: scale(16),
                  marginRight: spacing(12),
                  backgroundColor: isExpanded ? '#1976D2' : '#E3F2FD',
                  justifyContent: 'center',
                  alignItems: 'center',
                },
              ]}
            >
              <Text
                style={{
                  fontSize: ms(14),
                  fontWeight: '700',
                  color: isExpanded ? '#FFFFFF' : '#1976D2',
                }}
              >
                {number}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.sectionTitle,
                  {
                    fontSize: ms(15),
                    fontWeight: '600',
                    color: isExpanded ? '#1976D2' : '#2C3E50',
                  },
                ]}
              >
                {title}
              </Text>
            </View>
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
            <Text style={[styles.descriptionText, { fontSize: ms(14), lineHeight: ms(22) }]}>
              {description}
            </Text>

            {details && details.length > 0 && (
              <View style={{ marginTop: vscale(12) }}>
                <Text
                  style={{
                    fontSize: ms(13),
                    fontWeight: '600',
                    color: '#2C3E50',
                    marginBottom: vscale(8),
                  }}
                >
                  You must not:
                </Text>
                {details.map((detail, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      marginBottom: index < details.length - 1 ? vscale(8) : 0,
                    }}
                  >
                    <Text style={{ fontSize: ms(13), color: '#E74C3C', marginRight: spacing(8) }}>
                      •
                    </Text>
                    <Text
                      style={[styles.detailText, { fontSize: ms(13), lineHeight: ms(20), flex: 1 }]}
                    >
                      {detail}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {examples && examples.length > 0 && (
              <View
                style={{
                  marginTop: vscale(12),
                  paddingVertical: vscale(10),
                  paddingHorizontal: spacing(12),
                  backgroundColor: '#E8F5E9',
                  borderRadius: scale(8),
                  borderLeftWidth: scale(3),
                  borderLeftColor: '#4CAF50',
                }}
              >
                <Text
                  style={{
                    fontSize: ms(13),
                    fontWeight: '600',
                    color: '#2E7D32',
                    marginBottom: vscale(6),
                  }}
                >
                  What this looks like in practice:
                </Text>
                {examples.map((example, index) => (
                  <Text
                    key={index}
                    style={{
                      fontSize: ms(12),
                      lineHeight: ms(18),
                      color: '#2E7D32',
                      marginBottom: index < examples.length - 1 ? vscale(6) : 0,
                    }}
                  >
                    ✓ {example}
                  </Text>
                ))}
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  const guidelines = [
    {
      id: 'no-hate',
      number: '1',
      title: 'No Hate or Harassment',
      icon: 'hand-okay',
      description: 'Socius does not tolerate hate or harassment of any kind.',
      details: [
        'Target or stereotype people based on religion, caste, gender, ethnicity, language, or belief',
        'Use abusive, threatening, or demeaning language',
        'Promote violence, exclusion, or hostility',
      ],
      examples: [
        'Respecting all members regardless of background',
        'Speaking with civility even during disagreement',
        'Reporting hateful behavior instead of engaging with it',
      ],
    },
    {
      id: 'no-moral-policing',
      number: '2',
      title: 'No Moral Policing',
      icon: 'gavel',
      description: 'Socius is not a place to enforce personal, cultural, or religious beliefs.',
      details: [
        'Judge how people dress, speak, or live',
        'Shame or "correct" others for personal choices',
        'Act as a guardian of morality or behavior',
      ],
      examples: [
        'Accepting diverse lifestyles and choices',
        'Letting people make their own decisions',
        'Focusing on safety, not judgment',
      ],
    },
    {
      id: 'no-confrontation',
      number: '3',
      title: 'No Confrontation or Intimidation',
      icon: 'hand-left',
      description: 'Socius does not support confrontation or physical intimidation.',
      details: [
        'Threaten or challenge others verbally or physically',
        'Physically block, follow, or surround anyone',
        'Escalate situations through aggression or dominance',
      ],
      examples: [
        'Speaking calmly and respectfully to others',
        'Stepping back if someone feels threatened',
        'De-escalating tension, not creating it',
      ],
    },
    {
      id: 'respect-privacy',
      number: '4',
      title: 'Respect Privacy at All Times',
      icon: 'lock-outline',
      description: "Privacy is fundamental to trust. Protect everyone's personal information.",
      details: [
        'Record, photograph, or film people without consent',
        'Share names, faces, phone numbers, or addresses',
        'Post details on social media or messaging apps outside Socius',
      ],
      examples: [
        'Keeping alert details within the app only',
        'Never taking photos or videos of community members',
        'Asking before sharing any identifying information',
      ],
    },
    {
      id: 'no-misuse',
      number: '5',
      title: 'No Misuse of the Platform',
      icon: 'alert-circle-outline',
      description: 'The platform exists for genuine safety awareness. Misuse harms everyone.',
      details: [
        'Share false or misleading information',
        'Trigger alerts as a joke, threat, or test',
        'Use the platform to settle personal disputes',
        'Coordinate unauthorized groups, patrols, or gatherings',
      ],
      examples: [
        'Only reporting real safety concerns',
        'Using alerts for actual incidents, not false alarms',
        'Resolving personal conflicts outside the app',
        'Not organizing unauthorized groups',
      ],
    },
    {
      id: 'safety-first',
      number: '6',
      title: 'Safety First — Always',
      icon: 'shield-check',
      description: 'Your safety is the priority. Never compromise it for the platform.',
      details: [
        'Put yourself in danger by responding to alerts',
        'Ignore warning signs or escalation',
        'Feel pressured to respond or participate',
      ],
      examples: [
        'Disengaging immediately if a situation escalates',
        'Contacting emergency services directly if needed',
        'Trusting your instincts about danger',
        'Knowing you can always step away',
      ],
    },
    {
      id: 'respect-choice',
      number: '7',
      title: 'Respect Choice & Boundaries',
      icon: 'hand-heart',
      description: 'Everyone has the right to opt in, opt out, or change their mind.',
      details: [
        'Pressure anyone to respond to alerts',
        'Judge people for choosing not to participate',
        'Expect commitment beyond what they can offer',
      ],
      examples: [
        'Accepting when someone says "no" or ignores an alert',
        'Supporting different levels of participation',
        'Letting people join or leave without judgment',
      ],
    },
    {
      id: 'report-responsibly',
      number: '8',
      title: 'Report Concerns Responsibly',
      icon: 'flag-outline',
      description:
        "If something is wrong, use the right tools. Don't retaliate or confront.",
      details: [
        'Confront people about violations directly',
        'Retaliate or escalate against others',
        'Post about incidents on other platforms',
      ],
      examples: [
        'Using the in-app reporting tools for violations',
        'Giving moderators time to investigate',
        'Keeping reports factual and specific',
        'Not publicly naming or shaming anyone',
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Community Guidelines"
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
              styles.principleBanner,
              {
                paddingVertical: vscale(16),
                paddingHorizontal: spacing(16),
                borderRadius: scale(14),
                backgroundColor: '#F3E5F5',
                borderWidth: scale(1),
                borderColor: '#E1BEE7',
                marginBottom: vscale(20),
              },
            ]}
          >
            <View
              style={{
                width: scale(44),
                height: scale(44),
                borderRadius: scale(12),
                backgroundColor: '#FFFFFF',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: vscale(12),
              }}
            >
              <Icon name="leaf" size={scale(26)} color="#7B1FA2" />
            </View>
            <Text
              style={[
                styles.principleTitle,
                {
                  fontSize: ms(16),
                  fontWeight: '700',
                  color: '#7B1FA2',
                  marginBottom: vscale(8),
                },
              ]}
            >
              Core Principle
            </Text>
            <Text
              style={{
                fontSize: ms(14),
                fontWeight: '400',
                color: '#6A1B9A',
                lineHeight: ms(22),
              }}
            >
              Socius is about awareness and presence, not control or judgment. If something
              encourages fear, aggression, or domination, it does not belong here.
            </Text>
          </View>

          <View
            style={{
              marginBottom: vscale(20),
              paddingVertical: vscale(12),
              paddingHorizontal: spacing(14),
              borderRadius: scale(12),
              backgroundColor: '#F5F5F5',
              borderWidth: scale(1),
              borderColor: '#E0E0E0',
            }}
          >
            <Text
              style={{
                fontSize: ms(14),
                lineHeight: ms(22),
                color: '#555555',
                fontWeight: '400',
              }}
            >
              These guidelines explain how everyone is expected to behave on the platform. They are
              about <Text style={{ fontWeight: '600' }}>respect</Text>,{' '}
              <Text style={{ fontWeight: '600' }}>restraint</Text>, and{' '}
              <Text style={{ fontWeight: '600' }}>responsibility</Text>.
            </Text>
          </View>

          <View style={{ marginBottom: vscale(16) }}>
            {guidelines.map((guideline) => (
              <GuidelineSection
                key={guideline.id}
                id={guideline.id}
                number={guideline.number}
                title={guideline.title}
                icon={guideline.icon}
                description={guideline.description}
                details={guideline.details}
                examples={guideline.examples}
              />
            ))}
          </View>

          <View
            style={[
              styles.consequencesSection,
              {
                paddingVertical: vscale(16),
                paddingHorizontal: spacing(16),
                borderRadius: scale(12),
                backgroundColor: '#FFEBEE',
                borderWidth: scale(1),
                borderColor: '#FFCDD2',
                marginBottom: vscale(20),
              },
            ]}
          >
            <View
              style={{
                width: scale(40),
                height: scale(40),
                borderRadius: scale(10),
                backgroundColor: '#FFFFFF',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: vscale(12),
              }}
            >
              <Icon name="alert" size={scale(24)} color="#C62828" />
            </View>
            <Text
              style={{
                fontSize: ms(16),
                fontWeight: '700',
                color: '#C62828',
                marginBottom: vscale(8),
              }}
            >
              When Guidelines Are Violated
            </Text>
            <Text
              style={{
                fontSize: ms(14),
                fontWeight: '400',
                color: '#B71C1C',
                lineHeight: ms(22),
              }}
            >
              Violations of these guidelines may result in:
            </Text>
            <View style={{ marginTop: vscale(10) }}>
              {[
                'Warnings for first-time or minor violations',
                'Temporary suspension to allow reflection',
                'Permanent removal to protect the community',
              ].map((consequence, index) => (
                <View key={index} style={{ flexDirection: 'row', marginBottom: vscale(6) }}>
                  <Text style={{ fontSize: ms(13), color: '#C62828', marginRight: spacing(8) }}>
                    •
                  </Text>
                  <Text
                    style={{
                      fontSize: ms(13),
                      color: '#B71C1C',
                      flex: 1,
                      fontWeight: '500',
                    }}
                  >
                    {consequence}
                  </Text>
                </View>
              ))}
            </View>
            <Text
              style={{
                fontSize: ms(12),
                fontWeight: '400',
                color: '#D32F2F',
                lineHeight: ms(18),
                marginTop: vscale(10),
              }}
            >
              These actions are taken to protect the community, not to punish.
            </Text>
          </View>

          <View
            style={[
              styles.finalNoteSection,
              {
                paddingVertical: vscale(14),
                paddingHorizontal: spacing(14),
                borderRadius: scale(12),
                backgroundColor: '#E8F5E9',
                borderLeftWidth: scale(4),
                borderLeftColor: '#4CAF50',
              },
            ]}
          >
            <Text
              style={{
                fontSize: ms(14),
                fontWeight: '600',
                color: '#2E7D32',
                marginBottom: vscale(6),
              }}
            >
              Socius works only when people act with restraint, empathy, and responsibility.
            </Text>
            <Text
              style={{
                fontSize: ms(13),
                fontWeight: '400',
                color: '#388E3C',
                lineHeight: ms(20),
              }}
            >
              This is a space for calm humans, not loud authority. Together, we build a community
              where everyone feels safer.
            </Text>
          </View>

          <View
            style={{
              marginTop: vscale(20),
              paddingVertical: vscale(12),
              paddingHorizontal: spacing(14),
              borderRadius: scale(12),
              backgroundColor: '#F5F5F5',
              borderWidth: scale(1),
              borderColor: '#E0E0E0',
            }}
          >
            <Text style={{ fontSize: ms(12), color: '#999999', fontWeight: '600' }}>
              Last Updated: February 2025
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
  numberBadge: {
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
  descriptionText: {
    fontWeight: '400',
    color: '#555555',
  },
  detailText: {
    fontWeight: '400',
    color: '#555555',
  },
  principleBanner: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  principleTitle: {
    fontWeight: '700',
    color: '#7B1FA2',
  },
  consequencesSection: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  finalNoteSection: {
    justifyContent: 'center',
  },
});

export default CommunityGuidelinesScreen;

