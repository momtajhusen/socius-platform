import React, { useMemo } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useResponsive } from '../../utils/responsive';

const RoutesMapScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { contentWidth, spacing, vscale, scale } = useResponsive();

  const title = route?.params?.title || 'Flows';
  const routes = Array.isArray(route?.params?.routes) ? route.params.routes : [];

  const formatRouteName = useMemo(() => {
    return (name) => {
      return name
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/_/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title={title} 
        onBackPress={() => navigation.goBack()}
        style={{ borderBottomWidth: 0 }}
      />

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, {
          paddingHorizontal: spacing(16),
          paddingTop: vscale(10),
          paddingBottom: vscale(20),
          alignItems: 'center'
        }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.list, { width: contentWidth, gap: scale(8) }]}>
          {routes.map((routeName, idx) => (
            <View key={routeName} style={[styles.listItem, { marginBottom: vscale(2) }]}>
              <Button
                title={`${idx + 1}. ${formatRouteName(routeName)}`}
                onPress={() => {
                  if (routeName === 'ProfileScreen') {
                    navigation.navigate('MainApp', { screen: 'ProfileTab' });
                  } else {
                    navigation.navigate(routeName, { fromDevLauncher: true });
                  }
                }}
                variant="white"
                size="small"
                fullWidth
                style={{ borderRadius: 0 }}
              />
            </View>
          ))}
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
    flexGrow: 0,
  },
  list: {
  },
  listItem: {
  },
});

export default RoutesMapScreen;
