import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Backbutton from "../../component/backbutton/backbutton";
import Button from "../../component/Button/Button";
import Badge from "../../component/Badge/Badge";
import Style from "./Style";
import Header from "../../component/header/Header"
import { useSelector, useDispatch, shallowEqual } from "react-redux";

const DonationCard = ({ navigation, route }) => {
  const { categoriesInformation, donationItem } = route.params;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24 }}
      >
        <Backbutton onPress={() => navigation.goBack()} />

        <View style={{ marginTop: 8 }}>
          <Badge title={categoriesInformation.name} />
        </View>

        <Image
          source={{ uri: donationItem.image }}
          style={{
            width: "100%",
            height: 240,
            borderRadius: 16,
            marginVertical: 16,
          }}
          resizeMode="cover"
        />

        <Header title={donationItem.name} type={1} />

        <Text
          style={{
            marginTop: 8,
            fontSize: 15,
            lineHeight: 22,
            color: "#555",
          }}
        >
          {donationItem.description}
        </Text>

        <View style={{ marginTop: 32, marginBottom: 24 }}>
          <Button
            title="Donate"
            onPress={() => navigation.navigate("CardPayment")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default DonationCard;