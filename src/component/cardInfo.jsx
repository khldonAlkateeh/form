import { Link } from 'expo-router';
import { View, Text } from 'react-native';
export default function CardInfo({ info, cardType }) {
  return (
    <View className="mb-4 mt-4 rounded-xl border p-3">
      {/* header */}
      <View className="flex-row justify-between">
        <Text className="text-2xl font-bold">{cardType}</Text>
        <Link
          href={cardType == 'Personal' ? '/checkout/personalScreen' : '/checkout/paymentScreen'}
          className="text-lg font-bold text-green-800">
          Edit
        </Link>
      </View>
      {/* body */}
      <View className="mt-3">
        {info &&
          Object.entries(info).map(([key, value]) => (
            <Text key={key}>
              {key}: {value?.toString()}
            </Text>
          ))}
      </View>
    </View>
  );
}
