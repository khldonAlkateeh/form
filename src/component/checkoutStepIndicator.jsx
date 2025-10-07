import { useSegments } from 'expo-router';
import { useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const steps = [
  { key: 'personalScreen', title: 'Personal' },
  { key: 'paymentScreen', title: 'Payment' },
  { key: 'confirmScreen', title: 'Confirm' },
];

export default function CheckoutStepIndicator() {
  const segments = useSegments();
  const currentScreen = segments[segments.length - 1];
  const currentStep = steps.findIndex((step) => step.key == currentScreen);
  return (
    <SafeAreaView edges={['top']} className=" flex-row justify-around gap-5 px-5">
      {steps.map((step, index) => {
        return (
          <View key={index} className="flex-1 flex-row items-center">
            <View className="flex-1 items-center">
              <View
                className={`h-10 w-10 items-center justify-center rounded-full ${
                  currentStep >= index ? 'bg-blue-600' : 'bg-gray-300'
                }`}>
                <Text
                  className={`text-base font-bold ${
                    currentStep >= index ? 'text-white' : 'text-gray-600'
                  }`}>
                  {index + 1}
                </Text>
              </View>
              <Text
                className={`mt-2 text-xs font-semibold ${
                  currentStep >= index ? 'text-blue-600' : 'text-gray-500'
                }`}>
                {step.title}
              </Text>
            </View>

            {index !== steps.length - 1 && (
              <View
                className={`-mt-6 h-1  flex-1 ${
                  currentStep > index ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            )}
          </View>
        );
      })}
    </SafeAreaView>
  );
}
