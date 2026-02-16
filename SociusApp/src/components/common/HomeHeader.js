import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeHeader = ({ onSettingsPress, onLogoPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.logoSection} onPress={onLogoPress} activeOpacity={0.8}>
        <Image 
          source={require('../../assets/icons/icon-03.png')} 
          style={styles.logoImage} 
        />
        <Text style={styles.logoText}>Socius</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.settingsButton}
        onPress={onSettingsPress}
      >
        <Icon name="cog" size={24} color="#999999" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal: 20,
    paddingVertical: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAED',
  },

  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  logoImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },

  logoText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2C3E50',
  },

  settingsButton: {
    padding: 8,
    position: 'absolute',
    right: 20,
  },
});

export default HomeHeader;
