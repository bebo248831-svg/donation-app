import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screen/Home/Home";
import DonationCard from "../screen/donationcard/donationcard";
import Login from "../screen/login/login";
import Register from "../screen/Register/register";
import { useSelector } from "react-redux";
import CardPayment from "../screen/CardPayment/cardpayment";
import AdminDashboard from "../screen/AdminDashboard/AdminDashboard"
import CategoriesManagement from "../screen/AdminDashboard/Categoriesmangment"
import DonationsManagement from "../screen/AdminDashboard/DonationMengment"
import UsersManagement from "../screen/AdminDashboard/UserManagement"
import ReportsManagement from "../screen/AdminDashboard/ReporetsMengment"

const Stack = createNativeStackNavigator(); 

const MainNavigation = () => {
  const isLoggedIn = useSelector(state => state.user.isLoggedIn);
  const role= useSelector(state => state.user.role)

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
       <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      <Stack.Screen name="CategoriesManagement" component={CategoriesManagement}/>
      <Stack.Screen name="DonationsManagement" component={DonationsManagement} />
      <Stack.Screen name="UsersManagement" component={UsersManagement} />
      <Stack.Screen name="ReportsManagement" component={ReportsManagement} />


    </Stack.Navigator>
  );
};

export default MainNavigation;
