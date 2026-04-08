import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (validate()) {
      Alert.alert("Success", "Login successful!");
    }
  };

  const isDisabled = !email.trim() || !password;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        keyboardShouldPersistTaps="handled"
        className="px-7"
      >
        <View className="mb-9">
          <Text className="text-3xl font-bold text-gray-900 mb-1">
            Welcome Back
          </Text>
          <Text className="text-base text-gray-500">Sign in to continue</Text>
        </View>

        <View className="w-full">
          {/* Email */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-700 mb-2">
              Email
            </Text>
            <TextInput
              className={`border rounded-xl px-4 py-3.5 text-base text-gray-900 bg-gray-50 ${
                errors.email ? "border-red-500" : "border-gray-200"
              }`}
              placeholder="you@example.com"
              placeholderTextColor="#999"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {errors.email ? (
              <Text className="text-red-500 text-xs mt-1">{errors.email}</Text>
            ) : null}
          </View>

          {/* Password */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-gray-700 mb-2">
              Password
            </Text>
            <View className="relative">
              <TextInput
                className={`border rounded-xl px-4 py-3.5 text-base text-gray-900 bg-gray-50 pr-16 ${
                  errors.password ? "border-red-500" : "border-gray-200"
                }`}
                placeholder="Enter your password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password)
                    setErrors((prev) => ({ ...prev, password: "" }));
                }}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                className="absolute right-4 top-3.5"
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text className="text-sm font-semibold text-blue-500">
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </TouchableOpacity>
            </View>
            {errors.password ? (
              <Text className="text-red-500 text-xs mt-1">
                {errors.password}
              </Text>
            ) : null}
          </View>

          {/* Forgot Password */}
          <TouchableOpacity className="self-end mb-7">
            <Text className="text-sm font-medium text-blue-500">
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            className={`rounded-xl py-4 items-center mb-6 ${
              isDisabled ? "bg-blue-300" : "bg-blue-500"
            }`}
            onPress={handleLogin}
            disabled={isDisabled}
            activeOpacity={0.8}
          >
            <Text className="text-white text-lg font-semibold">Log In</Text>
          </TouchableOpacity>

          {/* Sign Up */}
          <View className="flex-row justify-center">
            <Text className="text-sm text-gray-500">
              Don't have an account?{" "}
            </Text>
            <TouchableOpacity>
              <Text className="text-sm font-semibold text-blue-500">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
