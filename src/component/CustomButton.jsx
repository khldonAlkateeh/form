import { Text, View, Pressable, PressableProps } from 'react-native';

export default function CustomButton({ style = {}, title, ...PressableProps }) {
  return (
    <Pressable
      {...PressableProps}
      className="rounded-2xl bg-blue-600 px-8 py-4 shadow-sm active:bg-blue-700"
      style={style}>
      <Text className="text-center text-base font-bold text-white">{title}</Text>
    </Pressable>
  );
}
