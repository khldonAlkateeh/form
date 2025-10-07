import { router } from 'expo-router';
import { View, Text, Pressable, TextInput, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomButton from '../../component/CustomButton';
import CustomTextInput from '../../component/CustomTextInput';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCheckoutContext } from '../../context/checkoutInfoProvider';
import CustomPicker from '../../component/customPicker';
import countries from '../../../assets/data/countries.json';
import CustomDatePicker from '../../component/CustomDatePicker';

const personalInfoSchema = z.object({
  fullName: z
    .string({ message: 'Full name is required' })
    .min(2, 'Name must be at least 2 characters'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  postalCode: z.coerce
    .number({ message: 'Postal code must be a number' })
    .int('Postal code must be a whole number')
    .positive('Postal code must be positive')
    .min(100, 'Postal code must be at least 100')
    .max(99999, 'Postal code must be at most 99999'),
  country: z.string().length(2, 'Please select a country'),
  phoneNumber: z
    .string()
    .min(10, 'Phone number must be 10 digits')
    .max(10, 'Phone number must be 10 digits')
    .regex(/^\d+$/, { message: 'Phone number must contain only numbers' }),
  date: z.date({ message: 'Please select a date' }),
});

export default function PersonalScreen() {
  const { setPersonalInfo, personalInfo } = useCheckoutContext();
  const form = useForm({ resolver: zodResolver(personalInfoSchema), defaultValues: personalInfo });
  const insests = useSafeAreaInsets();
  const Next = (data) => {
    setPersonalInfo(data);
    router.push('/checkout/paymentScreen');
  };
  return (
    <SafeAreaView edges={['bottom']} className="flex-1 bg-gray-50">
      <KeyboardAwareScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 20 }}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraScrollHeight={20}
        showsVerticalScrollIndicator={false}>
        <FormProvider {...form}>
          <View className="gap-5">
            <CustomTextInput
              name="fullName"
              placeholder="John Doe"
              label="Full Name"
              autoCapitalize="words"
              inputMode="text"
            />

            <CustomTextInput
              name="address"
              placeholder="123 Main Street"
              label="Address"
              autoCapitalize="words"
              inputMode="text"
            />

            <View className="flex-row gap-3">
              <CustomTextInput
                name="city"
                placeholder="New York"
                label="City"
                contentContainerStyle={{ flex: 1 }}
                autoCapitalize="words"
                inputMode="text"
              />
              <CustomTextInput
                name="postalCode"
                placeholder="12345"
                label="Postal Code"
                contentContainerStyle={{ flex: 1 }}
                inputMode="numeric"
              />
            </View>

            <CustomPicker
              name="country"
              placeholder={{ label: 'Select a country...', value: null }}
              items={countries}
            />

            <CustomTextInput
              name="phoneNumber"
              placeholder="1234567890"
              label="Phone Number"
              inputMode="tel"
              returnKeyType="done"
            />

            <CustomDatePicker name="date" />
          </View>

          <CustomButton title="Next" onPress={form.handleSubmit(Next)} style={{ marginTop: 32 }} />
        </FormProvider>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
