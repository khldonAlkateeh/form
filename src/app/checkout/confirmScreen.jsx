import { router } from 'expo-router';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../component/CustomButton';
import { useCheckoutContext } from '../../context/checkoutInfoProvider';
import CardInfo from '../../component/cardInfo';

export default function ConfirmScreen() {
  const { personalInfo, paymentInfo, onSubmit } = useCheckoutContext();
  return (
    <SafeAreaView edges={['bottom']} className="flex-1 bg-gray-50">
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}>
        <View className="gap-4">
          <CardInfo info={personalInfo} cardType="Personal" />
          <CardInfo info={paymentInfo} cardType="Payment" />
        </View>

        <CustomButton title="Submit" onPress={onSubmit} style={{ marginTop: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
