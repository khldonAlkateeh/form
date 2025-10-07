import { useController } from 'react-hook-form';
import { View, Switch, Text } from 'react-native';

export default function CustomSwitch({ name }) {
  const {
    field: { value, onChange },
  } = useController({ name });
  return (
    <View className="flex-row items-center justify-between">
      <Text>Remember Me</Text>
      <Switch
        trackColor={{ false: '#767577', true: '#81b0ff' }}
        thumbColor={value ? '#4630EB' : '#f4f3f4'}
        onValueChange={onChange}
        value={value}
      />
    </View>
  );
}
