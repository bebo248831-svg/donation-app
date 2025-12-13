import React, { useState } from "react";
import { View, Button, Alert, Text } from "react-native";
import { CardField, useStripe } from "@stripe/stripe-react-native";
import Backbutton from "../../component/backbutton/backbutton"

const API_URL = "http://10.0.2.2:4242";

export default function CardPayment({navigation}) {
  const { confirmPayment } = useStripe();
  const [loading, setLoading] = useState(false);

  // جلب clientSecret من السيرفر
  const fetchClientSecret = async () => {
    const res = await fetch(`${API_URL}/create-payment-intent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 1000 }), // 10$
    });

    const data = await res.json();
    return data.clientSecret;
  };

  // تنفيذ عملية الدفع
  const handlePay = async () => {
    setLoading(true);

    const clientSecret = await fetchClientSecret();

    const { error, paymentIntent } = await confirmPayment(clientSecret, {
      paymentMethodType: "Card",
    });

    setLoading(false);

    if (error) {
      Alert.alert("Payment failed", error.message);
    } else if (paymentIntent) {
      Alert.alert("Success 🎉", "Payment completed successfully");
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 60}}>
      <View 
      style={{ marginBottom:70 }}
      >
      <Backbutton onPress={() => navigation.goBack("DonationCard")} />

      </View>
         
      
      {/* عنوان */}
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
        Card Payment
      </Text>

      {/* تعليمات للمستخدم */}
      <Text style={{ color: "#555", marginBottom: 20 }}>
        Please enter your card details below to complete the payment.
      </Text>

      {/* حقل إدخال بيانات البطاقة */}
      <CardField
        postalCodeEnabled={false}
        style={{ height: 50, marginVertical: 30 }}
      />

      {/* زر الدفع */}
      <Button
        title={loading ? "Processing..." : "Pay 10$"}
        onPress={handlePay}
        disabled={loading}
      />
    </View>
  );
}
