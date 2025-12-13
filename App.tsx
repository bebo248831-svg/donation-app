/**
 * @format
 */
import React from "react";
import MainNavigation from "./navigation/MainNavigation";
import { NavigationContainer } from '@react-navigation/native';
import { enableScreens } from 'react-native-screens';
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "./redux/Store";   
import store from "./redux/Store";
import { StripeProvider } from '@stripe/stripe-react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler"; // ✅ إضافة GestureHandlerRootView

enableScreens();

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}> {/* ✅ لف كل التطبيق */}
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <StripeProvider publishableKey="pk_test_51ScZI2CEdDWE87vCLE5YtBBuJCngJy48mxDvXGgPwPM6xN9D6gy84g3urtodkRQ263gBZntEL8oiX6ebgv6Hq8xk00TkmvGZcn">
            <NavigationContainer>
              <MainNavigation />
            </NavigationContainer>
          </StripeProvider>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}

export default App;
