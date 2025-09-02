import React, { useState } from "react";
import { View, TextInput, Button, Text, TouchableOpacity , KeyboardAvoidingView, Platform } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { login , signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleLogin = async () => {
    setError("");
    try {
      await login(email, password);
    } catch (e) {
      setError(e.message);
    }
  };

  const handleSignup = async () => {
    setError("");
    try {
      await signup(email, password)

      setIsSignup(false);
      setEmail("");
      setPassword("");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1, justifyContent: "center", padding: 16 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}  
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}  
    >
      <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 32 }}>
        {isSignup ? "Sign Up" : "Login"}
      </Text>
      <TextInput
        placeholder="Email"
        placeholderTextColor= "#888"
        value={email}
        onChangeText={setEmail}
        style={{ marginBottom: 8, borderWidth: 1, borderRadius: 8, padding: 8 }}
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor= "#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ marginBottom: 16, borderWidth: 1, borderRadius: 8, padding: 8 }}
      />
      <Button 
        title={isSignup ? "Sign Up" : "Login"} 
        onPress={isSignup ? handleSignup : handleLogin}
      />
      {error ? 
       <Text style={{ color: "red", marginTop: 8, textAlign: "center" }}>{error}</Text> 
       : null
      }
      <TouchableOpacity 
        onPress={() => setIsSignup(!isSignup)} 
        style={{ marginTop: 16 }}
        >
        <Text style={{ color: "#007AFF", textAlign: "center" }}>
          {isSignup ? "Already have an account? Login" : "Don't have an account? Sign Up"}
        </Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}