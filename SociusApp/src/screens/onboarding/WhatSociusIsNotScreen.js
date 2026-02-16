import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useResponsive } from '../../utils/responsive';
import Button from '../../components/common/Button';
import Header from '../../components/common/Header';

const WhatSociusIsNotScreen = ({ navigation }) => {
  const notItems = [
    'Socius is not an emergency service',
    'Socius does not dispatch responders',
    'Socius does not direct or coordinate actions',
    'Socius does not replace police or authorities',
    'Socius does not ask anyone to intervene'
  ];

  const { contentWidth, titleFont, bodyFont, smallFont, scale, vscale, spacing, height } = useResponsive();
  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="" 
        onBackPress={() => navigation.goBack()} 
        style={{ borderBottomWidth: 0 }}
      />
      
      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { alignItems: 'center', paddingHorizontal: spacing(20), paddingTop: vscale(10), paddingBottom: vscale(120) }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ alignItems: 'center', width: '100%', flex: 1, justifyContent: height > 700 ? 'center' : 'flex-start' }}>
          {/* Main Card */}
          <View style={[styles.card, { 
            width: contentWidth, 
            paddingVertical: vscale(24), 
            paddingHorizontal: spacing(20), 
            borderRadius: scale(24),
            borderWidth: scale(1),
            shadowOffset: { width: 0, height: vscale(2) },
            shadowRadius: scale(8),
            elevation: scale(3)
          }]}>
            {/* Card Title */}
            <Text style={[styles.sectionTitle, { fontSize: titleFont(22), marginBottom: vscale(12) }]}>What Socius is NOT</Text>
            
            {/* Divider */}
            <View style={[styles.divider, { marginVertical: vscale(12), height: scale(1) }]} />

            {/* Items Container */}
            <View style={[styles.itemsContainer, { marginVertical: vscale(4) }]}>
              {notItems.map((item, index) => (
                <View key={index} style={[styles.bulletItem, { marginBottom: vscale(12), paddingVertical: vscale(2) }]}>
                  <View style={[styles.bulletDot, { width: scale(8), height: scale(8), borderRadius: scale(4), marginTop: vscale(6), marginRight: scale(12) }]} />
                  <Text style={[styles.bulletText, { fontSize: bodyFont(15), lineHeight: bodyFont(22) }]}>{item}</Text>
                </View>
              ))}
            </View>

            {/* Divider */}
            <View style={[styles.divider, { marginVertical: vscale(12), height: scale(1) }]} />

            {/* Disclaimer Text */}
            <Text style={[styles.disclaimer, { fontSize: smallFont(13), lineHeight: smallFont(18) }] }>
              All participation is voluntary {'\n'} and based on personal judgment.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={[styles.footer, { paddingHorizontal: spacing(20), paddingVertical: vscale(12), paddingBottom: vscale(24), borderTopWidth: scale(1) }]}>
        <View style={{ width: contentWidth, alignSelf: 'center' }}>
          <Button 
            title="I Understand" 
            onPress={() => navigation.navigate('Principles')}
            fullWidth
          />
        </View>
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

  // ===== CARD SECTION =====
  card: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    borderColor: '#E8EAED',
  },
  
  sectionTitle: {
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },
  
  divider: {
    backgroundColor: '#E8EAED',
  },

  // ===== ITEMS SECTION =====
  itemsContainer: {
  },
  
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  
  bulletDot: {
    backgroundColor: '#DC5C69',
    flexShrink: 0,
  },
  
  bulletText: {
    fontWeight: '400',
    color: '#2C3E50',
    flex: 1,
  },

  // ===== DISCLAIMER =====
  disclaimer: {
    fontWeight: '400',
    color: '#999999',
    textAlign: 'center',
  },

  // ===== FOOTER SECTION =====
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopColor: '#E8EAED',
  },
});

export default WhatSociusIsNotScreen;
