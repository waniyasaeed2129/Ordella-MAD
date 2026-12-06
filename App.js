import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ShopProfileScreen from './src/screens/ShopProfileScreen';
import TemplateScreen from './src/screens/TemplateScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import AddProductScreen from './src/screens/AddProductScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import OrderDetailsScreen from './src/screens/OrderDetailsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import StorefrontPreviewScreen from './src/screens/StorefrontPreviewScreen';
import { ShopProvider } from './src/context/ShopContext';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ShopProvider>
    <NavigationContainer>
      <StatusBar style="dark" backgroundColor={colors.cream} />
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: { backgroundColor: colors.cream },
          headerTintColor: colors.ink,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.cream },
          animation: 'slide_from_right'
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Welcome back' }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Create account' }} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: 'Reset password' }} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Ordella', headerBackVisible: false }} />
        <Stack.Screen name="ShopProfile" component={ShopProfileScreen} options={{ title: 'Your shop' }} />
        <Stack.Screen name="Templates" component={TemplateScreen} options={{ title: 'Choose a template' }} />
        <Stack.Screen name="Products" component={ProductsScreen} options={{ title: 'Products' }} />
        <Stack.Screen name="AddProduct" component={AddProductScreen} options={{ title: 'Add product' }} />
        <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'Orders' }} />
        <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} options={{ title: 'Order details' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
        <Stack.Screen name="StorefrontPreview" component={StorefrontPreviewScreen} options={{ title: 'Customer storefront' }} />
      </Stack.Navigator>
    </NavigationContainer>
    </ShopProvider>
  );
}