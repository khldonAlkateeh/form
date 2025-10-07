import { View, Text, Pressable } from 'react-native';
import { Checkbox } from 'expo-checkbox';
import { useController } from 'react-hook-form';

export default function CustomCheckBox({ name }) {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ name });
  const isChecked = false;
  return (
    <View>
      <Pressable onPress={() => onChange(!value)} className="flex-row gap-2">
        <Checkbox value={value} onValueChange={onChange} color={isChecked ? 'blue' : undefined} />
        <Text>Save My Credit Card</Text>
      </Pressable>
      <Text onPress={onChange} className="mt-1 font-bold text-red-800">
        {error && error.message}
      </Text>
    </View>
  );
}
