import { View, TextInput, Text } from 'react-native';
import { useController, useForm, useFormContext } from 'react-hook-form';

export default function CustomTextInput({
  label = '',
  contentContainerStyle = {},
  name,
  ...textinputprops
}) {
  const { control } = useFormContext();
  const {
    field: { value, onChange, onBlur },
    fieldState: { error },
  } = useController({
    name,
    control,
  });
  return (
    <View style={contentContainerStyle}>
      {label && <Text className="mb-2 text-sm font-semibold text-gray-700">{label}</Text>}
      <TextInput
        {...textinputprops}
        className="rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-base text-gray-900"
        style={[
          textinputprops.style,
          error && { borderColor: '#ef4444', backgroundColor: '#fef2f2' },
        ]}
        placeholderTextColor="#9ca3af"
        value={value}
        onChangeText={onChange}
        onBlur={onBlur}
      />
      {error && <Text className="mt-1.5 text-xs font-medium text-red-600">{error.message}</Text>}
    </View>
  );
}
