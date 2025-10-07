import { router } from 'expo-router';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../component/CustomButton';
import CustomTextInput from '../../component/CustomTextInput';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useForm, FormProvider } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCheckoutContext } from '../../context/checkoutInfoProvider';
import CustomCheckBox from '../../component/CustomCheckBox';
import CustomSwitch from '../../component/customSwitch';

const paymentInfoSchema = z.object({
  cardNumber: z
    .string()
    .min(1, 'Card number is required')
    .length(16, 'Card number must be 16 digits')
    .regex(/^\d+$/, { message: 'Card number must contain only numbers' }),
  expires: z
    .string()
    .min(1, 'Expiry date is required')
    .regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, { message: 'Invalid format. Use MM/YY' }),
  cvv: z
    .string()
    .min(3, 'CVV must be 3 digits')
    .max(4, 'CVV must be 3-4 digits')
    .regex(/^\d+$/, { message: 'CVV must contain only numbers' }),
  saveMyCreditCard: z.boolean().optional(),
  rememberMe: z.boolean().optional(),
});

export default function PersonalScreen() {
  const { setPaymentInfo, paymentInfo } = useCheckoutContext();
  const form = useForm({ resolver: zodResolver(paymentInfoSchema), defaultValues: paymentInfo });
  const Next = (data) => {
    setPaymentInfo(data);
    router.push('/checkout/confirmScreen');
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
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              label="Card Number"
              inputMode="numeric"
              keyboardType="number-pad"
            />

            <View className="flex-row gap-3">
              <CustomTextInput
                name="expires"
                placeholder="MM/YY"
                label="Expiry Date"
                contentContainerStyle={{ flex: 1 }}
                inputMode="text"
                keyboardType="number-pad"
              />
              <CustomTextInput
                name="cvv"
                placeholder="123"
                label="CVV"
                contentContainerStyle={{ flex: 1 }}
                inputMode="numeric"
                keyboardType="number-pad"
                secureTextEntry
              />
            </View>

            <View className="mt-2 gap-4">
              <CustomCheckBox name="saveMyCreditCard" />
              <CustomSwitch name="rememberMe" />
            </View>
          </View>

          <CustomButton onPress={form.handleSubmit(Next)} title="Next" style={{ marginTop: 32 }} />
        </FormProvider>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
