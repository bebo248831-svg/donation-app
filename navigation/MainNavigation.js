import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screen/Home/Home";
import DonationCard from "../screen/donationcard/donationcard";
import Login from "../screen/login/login";
import Register from "../screen/Register/register";
import { useSelector } from "react-redux";
import CardPayment from "../screen/CardPayment/cardpayment";

const Stack = createNativeStackNavigator(); // ✅ تعديل هنا

const MainNavigation = () => {
  const isLoggedIn = useSelector(state => state.user.isLoggedIn);

  return (
    <Stack.Navigator
      initialRouteName={isLoggedIn ? "Home" : "Login"}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="DonationCard" component={DonationCard} />
      <Stack.Screen name="CardPayment" component={CardPayment} />
    </Stack.Navigator>
  );
};

export default MainNavigation;
