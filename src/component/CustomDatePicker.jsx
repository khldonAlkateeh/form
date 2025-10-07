import { View, Text, Button, Platform, Pressable } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import { useState } from 'react';
import CustomTextInput from './CustomTextInput';
import { useController } from 'react-hook-form';
import { TextInput } from 'react-native-web';

export default function CustomDatePicker({ name }) {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const {
    field: { value, onChange, onBlur },
    fieldState: { error },
  } = useController({ name });
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date) => {
    onChange(date);
    hideDatePicker();
  };

  return (
    <View>
      <Text
        className={`border-red-80 rounded-xl border px-3 ${error && 'border-red-600'} py-3`}
        style={{ borderColor: error ? 'red' : 'gray' }}
        onPress={showDatePicker}>
        {value?.toLocaleDateString() || 'select a date'}
      </Text>
      <Text onPress={onChange} className="mt-1 font-bold text-red-800">
        {error && error.message}
      </Text>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
    </View>
  );
}
