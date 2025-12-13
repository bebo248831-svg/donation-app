import React, { useState } from "react";
import Input from "../../component/input/input";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";
import Header from "../../component/header/Header";
import Button from "../../component/Button/Button";
import Style from "./registerstyle";
import { View, Text } from "react-native";
import Backbutton from "../../component/backbutton/backbutton";

import { createUser} from "../../api/user";


const Register = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setName] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  return (
    <SafeAreaView>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={Style.container}
      >
        <Backbutton onPress={() => navigation.goBack()} />
        <Header title={"Hello and Welcome !"} />

        {/* Full Name */}
        <Input
          label={"First & Last Name"}
          onChangeText={(value) => setName(value)}
          placeHolder={"Enter your full name"}
          keyboardType={"default"}
          secureTextEntry={false}
        />

        {/* Email */}
        <Input
          label={"Email"}
          onChangeText={(value) => setEmail(value)}
          placeHolder={"Enter your @email"}
          keyboardType={"email-address"}
          secureTextEntry={false}
        />

        {/* Password */}
        <Input
          label={"Password"}
          placeHolder={"*********"}
          onChangeText={(value) => setPassword(value)}
          secureTextEntry={true}
        />

        {/* Error / Success Messages */}
        {error.length > 0 && (
          <Text style={Style.error}>{error}</Text>
        )}

        {success.length > 0 && (
          <Text style={Style.success}>{success}</Text>
        )}

        {/* Register Button */}
        <View style={Style.button}>
          <Button
            title={"Registration"}
            isDisabled={
              fullName.length <= 2 ||
              email.length <= 5 ||
              password.length <= 3
            }
            onPress={async () => {
              setError("");
              setSuccess("");

              console.log("NAME:", fullName);
              console.log("EMAIL:", email);
              console.log("PASSWORD:", password);

              let user = await createUser(fullName, email, password);

              if (user.error) {
                setError(user.error);
              } else {
                setError("");
                setSuccess("You have successfully registered!");

                setTimeout(() => navigation.goBack(), 3000);
              }
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Register;
