import React, {useCallback} from 'react';
import {Image, Linking, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import ProgramScreen from './src/screens/ProgramScreen';
import PrestasiScreen from './src/screens/PrestasiScreen';
import {colors} from './src/theme/colors';
import {RootStackParamList} from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function HeaderLogo() {
  return (
    <View style={styles.headerLogoWrap}>
      <Image source={require('./src/assets/images/logo.jpeg')} style={styles.headerLogo} />
      <Text style={styles.headerTitle}>Darut Thalib</Text>
    </View>
  );
}

function WhatsAppButton() {
  return (
    <TouchableOpacity
      style={styles.waFab}
      onPress={() => Linking.openURL('https://wa.me/6282287196964')}>
      <Text style={styles.waText}>💬</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const renderHeaderTitle = useCallback(() => <HeaderLogo />, []);
  const renderHeaderRight = useCallback(() => <WhatsAppButton />, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {backgroundColor: colors.primaryDark},
            headerTintColor: colors.white,
            headerTitleStyle: {fontWeight: '700'},
            contentStyle: {backgroundColor: colors.cream},
          }}>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              headerTitle: renderHeaderTitle,
              headerRight: renderHeaderRight,
            }}
          />
          <Stack.Screen
            name="Program"
            component={ProgramScreen}
            options={{title: 'Program Pendidikan'}}
          />
          <Stack.Screen
            name="Prestasi"
            component={PrestasiScreen}
            options={{title: 'Prestasi Santri'}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  headerLogoWrap: {flexDirection: 'row', alignItems: 'center'},
  headerLogo: {width: 34, height: 34, borderRadius: 17, marginRight: 10},
  headerTitle: {color: colors.white, fontSize: 18, fontWeight: '800'},
  waFab: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#25d366',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  waText: {fontSize: 20},
});
