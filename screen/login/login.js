import React, { useState } from "react";
import Input from "../../component/input/input";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, ScrollView } from "react-native-gesture-handler";
import Header from "../../component/header/Header";
import Button from "../../component/Button/Button";
import Style from "./style";
import { View, Text } from "react-native";
import { loginUser } from "../../api/user";
import { useDispatch } from "react-redux";
import { logIn, resetinitalState } from "../../redux/user"

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }
  
    // إرسال طلب تسجيل الدخول
    const user = await loginUser(email, password);
  
    if (user.status) {
      setError("");
  
      // ✅ خزّني بيانات المستخدم بالـ Redux
      dispatch(
        logIn({
          fullName: user.data.displayName,
          email: user.data.email,
          uid: user.data.uid,
          isLoggedIn: true, // مهم جداً ليبقى المستخدم مسجل دخول
          role:user.data.role,
        })
      );
  
      // الانتقال لصفحة Home
      if (user.data.role === 'admin') {
        navigation.replace('AdminDashboard');
      } else {
        navigation.replace('Home');
      }
    } else {
      setError(user.error || "Login failed");
    }
  };
  
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={Style.container}
      >
        <Header title="Welcome Back" />

        <Input
          label="Email"
          placeHolder="Enter your email"
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Input
          label="Password"
          placeHolder="********"
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* رسالة الخطأ */}
        {error !== "" && (
          <Text style={{ color: "red", marginBottom: 10 }}>{error}</Text>
        )}

        <View style={Style.button}>
          <Button title="Login" onPress={handleLogin} />
        </View>

        <View style={Style.pressaple}>
          <Pressable onPress={() => navigation.navigate("Register")}>
            <Header
              type={3}
              color="#156CF7"
              title="Don’t have an account?"
            />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login