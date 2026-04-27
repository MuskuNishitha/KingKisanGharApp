import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  Image,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  authActions,
  setOrigin,
} from '../redux/authentication/AuthenticationSlice';
import {
  getSubCatSmallBanners,
  getSuperCatBanners,
} from '../redux/allbanners/AllBannerSlice';
import {getFeatureInWeekBanners} from '../redux/allbanners/FeatureInWeekSlice';
import {getTodayFeaturerBanners} from '../redux/allbanners/TodayFeatureSlice';
import {getBrand} from '../redux/brand/BrandSlice';
import {getCategory} from '../redux/category/CategorySlice';
import {
  getProduct,
  setHotProduct,
  setHotProductLoading,
  setOfferProduct,
  setOfferProductLoading,
  setOrganicFruitsLoading,
  setOrganicFruitsProduct,
  setOrganicLoading,
  setOrganicProduct,
  setRecommendProduct,
  setRecommendProductLoading,
  setTrendingProduct,
  setTrendLoading,
} from '../redux/cart/CartSlice';
import {getSubCategory} from '../redux/subCategory/SubCategorySlice';
import {getSubCatBanners} from '../redux/subcatSlider/SubCatSlider';
import {getOrderbyClId} from '../redux/order/OrderSlice';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import {Baseurl, Google_MAPS_APIKEY} from '../../config/BaseUrl';

const SplashScreen = () => {
  const {loginData, isAuth, clientid} = useSelector(
    state => state.Athentication,
  );

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [location, setLocation] = useState(null);

  useEffect(() => {
    checkAndRequestLocationPermission();
  }, []);

  const checkAndRequestLocationPermission = async () => {
    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (hasPermission) {
      getCurrentLocation();
    } else {
      requestLocationPermission();
    }
  };

  const requestLocationPermission = async (retry = false) => {
    Alert.alert(
      'Location Permission',
      'We need access to your location to show your current position on the map',
      [
        {
          text: 'Cancel',
          onPress: () => {
            if (retry) {
              BackHandler.exitApp(); // Close the app if the user cancels twice
            }
          },
        },
        {
          text: 'OK',
          onPress: async () => {
            try {
              const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                  title: 'Location Permission',
                  message:
                    'App needs access to your location to function properly.',
                  buttonNeutral: 'Ask Me Later',
                  buttonNegative: 'Cancel',
                  buttonPositive: 'OK',
                },
              );
              if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                getCurrentLocation();
              } else {
                requestLocationPermission(true);
              }
            } catch (err) {
              console.warn(err);
            }
          },
        },
      ],
      {cancelable: false},
    );
  };

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        getAddressFromCoordinates(
          position.coords.latitude,
          position.coords.longitude,
        );
      },
      error => console.log(error),
      // {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  const getAddressFromCoordinates = async (latitude, longitude) => {
    axios
      .get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${Google_MAPS_APIKEY}`,
      )

      .then(async response => {
        if (response.data.results.length > 0) {
          const formData = {
            address: response.data.results[0].formatted_address,
            lat: response.data.results[0].geometry.location.lat,
            lng: response.data.results[0].geometry.location.lng,
          };
          await dispatch(setOrigin(formData));
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  //above location

  useEffect(() => {
    displayData = async () => {
      try {
        let user = await AsyncStorage.getItem('loginData');
        let curUser = JSON.parse(user);
        if (curUser.isAuth === true) {
          dispatch(authActions.signin(curUser));
          window.setTimeout(function () {
            navigation.navigate('homeScreen');
          }, 500);
        } else {
          window.setTimeout(function () {
            navigation.navigate('loginScreen');
          }, 1000);
        }
      } catch (error) {
        window.setTimeout(function () {
          navigation.navigate('loginScreen');
        }, 1500);
      }
    };
    displayData();
    if (isAuth) {
    }
  }, []);

  useEffect(() => {
    try {
      dispatch(getSuperCatBanners());
      dispatch(getSubCatSmallBanners());
      dispatch(getFeatureInWeekBanners());
      dispatch(getTodayFeaturerBanners());
      dispatch(getBrand());
      dispatch(getCategory());
      dispatch(getProduct());
      dispatch(getSubCategory());
      dispatch(getSubCatBanners());
    } catch (error) {}
  }, []);

  useEffect(() => {
    try {
      if (isAuth) {
        dispatch(getOrderbyClId(clientid));
      }
    } catch (error) {}
  }, [isAuth]);

  useEffect(() => {
    const getTrendingProd = async () => {
      try {
        dispatch(setTrendLoading(true));
        const url = `${Baseurl}/api/v1/grocery/treanding`;
        const respo = await axios.get(url);
        if (respo.data.success === true) {
          const respoData = respo.data.grocery;
          dispatch(setTrendingProduct(respoData));
        }
      } catch (error) {
        console.error('Error fetching trending products:', error);
      } finally {
        dispatch(setTrendLoading(false));
      }
    };
    getTrendingProd();

    const getOrganicProd = async () => {
      try {
        dispatch(setOrganicLoading(true));
        const url = `${Baseurl}/api/v1/grocery/grocerybysubcatid/66d556e7187ebd7324e25b39`;
        const respo = await axios.get(url);
        if (respo.data.success === true) {
          const respoData = respo.data.grocery;
          dispatch(setOrganicProduct(respoData));
        }
      } catch (error) {
        console.error('Error fetching organic products:', error);
      } finally {
        dispatch(setOrganicLoading(false));
      }
    };
    getOrganicProd();

    const getOrganicFruitsProd = async () => {
      try {
        dispatch(setOrganicFruitsLoading(true));
        const url = `${Baseurl}/api/v1/grocery/grocerybysubcatid/66d55678187ebd7324e259de`;
        const respo = await axios.get(url);
        if (respo.data.success === true) {
          const respoData = respo.data.grocery;
          dispatch(setOrganicFruitsProduct(respoData));
        }
      } catch (error) {
        console.error('Error fetching organic fruits products:', error);
      } finally {
        dispatch(setOrganicFruitsLoading(false));
      }
    };
    getOrganicFruitsProd();

    const getHotProd = async () => {
      try {
        dispatch(setHotProductLoading(true));
        const url = `${Baseurl}/api/v1/grocery/hotproducts`;
        const respo = await axios.get(url);
        if (respo.data.success === true) {
          const respoData = respo.data.grocery;
          dispatch(setHotProduct(respoData));
        }
      } catch (error) {
        console.error('Error fetching Hot products:', error);
      } finally {
        dispatch(setHotProductLoading(false));
      }
    };
    getHotProd();

    const getOfferProd = async () => {
      try {
        dispatch(setOfferProductLoading(true));
        const url = `${Baseurl}/api/v1/grocery/offerproducts`;
        const respo = await axios.get(url);
        if (respo.data.success === true) {
          const respoData = respo.data.grocery;
          dispatch(setOfferProduct(respoData));
        }
      } catch (error) {
        console.error('Error fetching offer products:', error);
      } finally {
        dispatch(setOfferProductLoading(false));
      }
    };
    getOfferProd();

    const getRecommenddProd = async () => {
      try {
        dispatch(setRecommendProductLoading(true));
        const url = `${Baseurl}/api/v1/grocery/dealoftheday`;
        const respo = await axios.get(url);
        if (respo.data.success === true) {
          const respoData = respo.data.grocery;
          dispatch(setRecommendProduct(respoData));
        }
      } catch (error) {
        console.error('Error fetching Recommend  products:', error);
      } finally {
        dispatch(setRecommendProductLoading(false));
      }
    };
    getRecommenddProd();
  }, []);

  return (
    <View>
      <StatusBar barStyle="light-content" backgroundColor="#009933" />
      <View style={styles.imagecontainer}>
        <Image
          source={require('../../assets/images/splash1.png')}
          style={styles.Image}
        />
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  imagecontainer: {
    height: '100%',
    width: '100%',
  },
  Image: {
    height: '100%',
    width: '100%',
  },
});
