import { Stack } from 'expo-router';
import CheckoutProvider from '../../context/checkoutInfoProvider';
import { View, Text } from 'react-native';
import CheckoutStepIndicator from '../../component/checkoutStepIndicator';

export default function RootLayout() {
  return (
    <CheckoutProvider>
      <CheckoutStepIndicator />
      <Stack screenOptions={{ headerShown: false }} />
    </CheckoutProvider>
  );
}
