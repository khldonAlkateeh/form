import { Link } from 'expo-router';
import '../../global.css';
import { View, Text, Pressable } from 'react-native';
import CustomButton from '../component/CustomButton';
export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center">
      <Link href={'/checkout'} asChild>
        <CustomButton title="checkout" />
      </Link>
    </View>
  );
}
