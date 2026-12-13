import "./global.css";

import React from "react";
import { KeyboardAvoidingView, Platform } from "react-native";
import { Provider } from "react-redux";

import { AuthForm } from "./src/components/AuthForm";
import { store } from "./src/redux/store";

export default function App() {
  return (
    <Provider store={store}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center bg-slate-100 px-6"
      >
        <AuthForm />
      </KeyboardAvoidingView>
    </Provider>
  );
}
