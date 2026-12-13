import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { CustomInput, CustomButton } from "./common";
import { useDispatch } from "react-redux";

export function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = () => {
    if (!email || !password || (!isLogin && !name)) {
      Alert.alert("Errore", "Compila tutti i campi richiesti.");
      return;
    }
    dispatch({
      type: "AUTH_LOGIN_REQUEST",
      payload: {
        email,
        password,
      },
    });
    if (isLogin) {
      Alert.alert("Login effettuato", `Bentornato, ${email}`);
    } else {
      Alert.alert("Registrazione completata", `Account creato per ${name}`);
    }
  };

  return (
    <View className="bg-white p-8 rounded-3xl shadow-md w-full">
      <Text className="text-3xl font-bold text-slate-800 mb-2 text-center">
        {isLogin ? "Bentornato" : "Crea Account"}
      </Text>
      <Text className="text-slate-500 text-center mb-8">
        {isLogin
          ? "Accedi per monitorare i tuoi prodotti"
          : "Registrati per iniziare"}
      </Text>

      {!isLogin && (
        <CustomInput
          label="Nome"
          placeholder="Mario Rossi"
          value={name}
          onChangeText={setName}
        />
      )}

      <CustomInput
        label="Email"
        placeholder="nome@esempio.it"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <CustomInput
        label="Password"
        placeholder="••••••••"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton
        title={isLogin ? "Accedi" : "Registrati"}
        onPress={handleSubmit}
      />

      <View className="flex-row justify-center mt-6">
        <Text className="text-slate-600">
          {isLogin ? "Non hai un account? " : "Hai già un account? "}
        </Text>
        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text className="text-blue-600 font-bold">
            {isLogin ? "Registrati" : "Accedi"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
