import { View, Text } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';

import { MaterialIcons } from '@expo/vector-icons';
import { useController } from 'react-hook-form';

export default function CustomPicker({ name, ...pickerProps }) {
  const {
    field: { value, onChange, onBlur },
    fieldState: { error },
  } = useController({ name });

  return (
    <View className="">
      <RNPickerSelect
        {...pickerProps}
        value={value}
        onClose={onBlur}
        onValueChange={onChange}
        useNativeAndroidPickerStyle={false}
        Icon={() => <MaterialIcons name="arrow-drop-down" size={30} color="gray" />}
        style={{
          inputAndroid: { color: 'black', paddingHorizontal: 5 },
          inputAndroidContainer: {
            borderWidth: 1,
            borderColor: error ? 'red' : 'gray',
            borderRadius: 8,
            paddingHorizontal: 10,
          },
          iconContainer: {
            right: 5,
            top: '50%',
            transform: [{ translateY: -15 }],
          },
          placeholder: { color: 'gray' },
        }}
      />
      <Text className="mt-1 font-bold text-red-800">{error && error.message}</Text>
    </View>
  );
}
