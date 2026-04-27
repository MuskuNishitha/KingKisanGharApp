import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './src/screen/SplashScreen';
import LoginScreen from './src/screen/LoginScreen';
import OtpScreen from './src/screen/OtpScreen';
import RegistationScreen from './src/screen/RegistationScreen';
import HomeScreen from './src/screen/HomeScreen';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './src/redux/Store';
import MainCart from './src/screen/MainCart';
import ProductDetails from './src/screen/ProductDetails';
import MainProfile from './src/screen/MainProfile';
import ProfileAccountPage from './src/screen/profile/ProfileAccountPage';
import CategoryPage from './src/screen/CategoryPage';
import SelectedAddress from './src/screen/Address/SelectedAddress';
import AddAddress from './src/screen/Address/AddAddress';
import CheckoutLocationSearch from './src/screen/Address/CheckoutLocationSearch';
import CheckoutAddressInfo from './src/screen/Address/CheckoutAddressInfo';
import LocationSearch from './src/screen/Address/LocationSearch ';
import AddressInformation from './src/screen/Address/AddressInformation';
import SubCategoryInsideProducts from './src/screen/sub_category/SubCategoryInsideProducts';
import ReturnsPage from './src/screen/profile/ReturnsPage';
import PrivacyPolicy from './src/screen/profile/PrivacyPolicy';
import TermsandConditions from './src/screen/profile/TermsandConditions';
import UpdateAddress from './src/screen/Address/UpdateAddress';
import PaymentScreen from './src/screen/PaymentScreen';
import SearchScreen from './src/screen/search/SearchScreen';

import Aboutus from './src/screen/profile/Aboutus';
import OrderSuccess from './src/screen/orders/OrderSuccess';
import MainOrder from './src/screen/MainOrder';
import OrderDeliveredDetails from './src/screen/orders/OrderDeliveredDetails';
import OrderCancelDetails from './src/screen/orders/OrderCancelDetails';
import MainNotification from './src/screen/MainNotification';
import AllCategories from './src/screen/Category/AllCategories';

const Stack = createNativeStackNavigator();

const App = () => {
  const { isAuth, loginData } = useSelector(state => state.Athentication);

  const dispatch = useDispatch();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="loginScreen" component={LoginScreen} />
        <Stack.Screen name="otpScreen" component={OtpScreen} />
        <Stack.Screen name="registationScreen" component={RegistationScreen} />
        <Stack.Screen name="homeScreen" component={HomeScreen} />
        <Stack.Screen name="mainCart" component={MainCart} />
        <Stack.Screen name="productDetails" component={ProductDetails} />
        <Stack.Screen name="mainProfile" component={MainProfile} />
        <Stack.Screen name="categoryPage" component={CategoryPage} />
        <Stack.Screen name="allCategories" component={AllCategories} />
        <Stack.Screen name="addAddress" component={AddAddress} />
        <Stack.Screen name="updateAddress" component={UpdateAddress} />
        <Stack.Screen name="selectedAddress" component={SelectedAddress} />
        <Stack.Screen
          name="checkoutLocationSearch"
          component={CheckoutLocationSearch}
        />
        <Stack.Screen
          name="CheckoutAddressInfo"
          component={CheckoutAddressInfo}
        />
        <Stack.Screen name="LocationSearch" component={LocationSearch} />
        <Stack.Screen
          name="AddressInformation"
          component={AddressInformation}
        />
        <Stack.Screen
          name="subCategoryInsideProducts"
          component={SubCategoryInsideProducts}
        />
        <Stack.Screen name="returnsPage" component={ReturnsPage} />
        <Stack.Screen name="privacyPolicy" component={PrivacyPolicy} />
        <Stack.Screen
          name="termsandConditions"
          component={TermsandConditions}
        />
        <Stack.Screen name="paymentScreen" component={PaymentScreen} />
        <Stack.Screen name="searchScreen" component={SearchScreen} />
        <Stack.Screen name="orderSuccess" component={OrderSuccess} />
        <Stack.Screen name="aboutus" component={Aboutus} />
        <Stack.Screen name="mainOrder" component={MainOrder} />
        <Stack.Screen name="orderDeliveredDetails" component={OrderDeliveredDetails} />
        <Stack.Screen name="orderCancelDetails" component={OrderCancelDetails} />
        <Stack.Screen name="mainNotification" component={MainNotification} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default () => {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};
