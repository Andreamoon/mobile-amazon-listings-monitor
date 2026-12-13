import React from "react";
import { View, Text, TextInput, TextInputProps } from "react-native";

interface CustomInputProps extends TextInputProps {
  label: string;
}

export function CustomInput({ label, ...props }: CustomInputProps) {
  return (
    <View className="mb-4">
      <Text className="text-slate-700 font-medium mb-1">{label}</Text>
      <TextInput
        className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-800"
        placeholderTextColor="#94a3b8"
        {...props}
      />
    </View>
  );
}
