import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon1 from 'react-native-vector-icons/Ionicons';
import Icon2 from 'react-native-vector-icons/FontAwesome6';
import Icon5 from 'react-native-vector-icons/Entypo';
import Icon3 from 'react-native-vector-icons/FontAwesome';
import Icon4 from 'react-native-vector-icons/AntDesign';
import Swiper from 'react-native-swiper';
import { authActions } from '../redux/authentication/AuthenticationSlice';
import { useDispatch, useSelector } from 'react-redux';
import HomeBanner from './homeScreen/HomeBanner';
import HomeCategories from './homeScreen/HomeCategories';
import TrendingProduct from './homeScreen/TrendingProduct';
import OrganicVegetableProducts from './homeScreen/OrganicVegetableProducts';
import OrganicFruitsProducts from './homeScreen/OrganicFruitsProducts';
import HotProducts from './homeScreen/HotProducts';
import OfferProducts from './homeScreen/OfferProducts';
import RecommendProducts from './homeScreen/RecommendProducts';
import Dryfruitsoilsandmasalas from './homeScreen/Dryfruitsoilsandmasalas';
import InstantfoodSubCategories from './homeScreen/InstantfoodSubCategories';
import Chocolates_desserts from './homeScreen/Chocolates_desserts';
import MunchiesSubCategory from './homeScreen/MunchiesSubCategory';
import TeacoffeeSubCat from './homeScreen/TeacoffeeSubCat';
import BiscuitsSubCat from './homeScreen/BiscuitsSubCat';
import BathbodySubCat from './homeScreen/BathbodySubCat';
import HomeandkitchenSubCat from './homeScreen/HomeandkitchenSubCat';
import { useNavigation } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import { useNavigationState } from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';

const HomeScreen = () => {
  const { VegBannerTotal, VegSubcatBannerTotal } = useSelector(
    state => state.HomeBanner,
  );
  const { ProductTotal, CartItems } = useSelector(store => store.Cart);

  const { origin, isAuth } = useSelector(store => store.Athentication);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [location, setLocation] = useState(null);
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState('');

  const [placeholder, setPlaceholder] = useState('Search here...');

  const placeholders = [
    "I'm searching for Organic Vegetable..",
    "I'm searching for Organic Fruits..",
    "I'm searching for Dry Fruits...",
    "I'm searching for Chocolates Desserts...",
  ];
  let placeholderIndex = 0;

  useEffect(() => {
    const interval = setInterval(() => {
      placeholderIndex = (placeholderIndex + 1) % placeholders.length;
      setPlaceholder(placeholders[placeholderIndex]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const currentRoute = useNavigationState(
    state => state.routes[state.index].name,
  );

  useEffect(() => {
    if (currentRoute === 'homeScreen') {
      const backAction = () => {
        BackHandler.exitApp();
        return true;
      };
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => backHandler.remove();
    }
  }, [currentRoute]);

  return (
    <View style={{ backgroundColor: '#ffff', height: '100%' }}>
      <StatusBar barStyle="light-content" backgroundColor="#009933" />
      <View>
        <View style={styles.fortopcontent}>
          <View style={styles.subcontainerr}>
            <View style={styles.locationcontent}>
              <Pressable
                style={styles.locationcontent1}
                onPress={() => navigation.navigate('LocationSearch')}>
                <View>
                  <Icon2 name="location-dot" style={styles.loc} />
                </View>
                <View>
                  {origin !== '' ? (
                    <Text style={styles.forcontent}>{origin.slice(0, 35)}</Text>
                  ) : (
                    <Text style={styles.forcontent}>Fetching location...</Text>
                  )}
                </View>
              </Pressable>
            </View>
            <Pressable onPress={() => navigation.navigate('mainNotification')}>
              <View style={styles.fornotfication}>
                <Icon1 name="notifications" style={styles.fornoti} />
              </View>
            </Pressable>
          </View>

          <View style={styles.searchcontent}>
            <Pressable onPress={() => navigation.navigate('searchScreen')}>
              <View style={styles.subtextcon}>
                <View style={styles.inputserarcch}>
                  <Text style={styles.inputsearchh}>{placeholder}</Text>
                </View>
                <View style={styles.searchcircle}>
                  <View style={styles.subcircle}>
                    <Icon3 name="search" style={styles.iconssearch} />
                  </View>
                </View>
              </View>
            </Pressable>
          </View>
        </View>
        <View style={styles.scrollbarheight}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.containersub}>
              <HomeBanner />
              <HomeCategories />
              <OrganicVegetableProducts />
              <OrganicFruitsProducts />
              <Dryfruitsoilsandmasalas />
              <TrendingProduct />
              <MunchiesSubCategory />
              <HotProducts />
              <TeacoffeeSubCat />
              <OfferProducts />
              <InstantfoodSubCategories />
              <Chocolates_desserts />
              <BiscuitsSubCat />
              <RecommendProducts />
              <BathbodySubCat />
              <HomeandkitchenSubCat />
            </View>
          </ScrollView>
        </View>

        <View style={styles.downcontent}>
          <View style={styles.toflexdown}>
            <View style={styles.homecontainer}>
              <View style={styles.imagefooter}>
                {/* <Icon5 name="home" style={styles.coloricon} /> */}
                <Image
                  source={require('../../assets/images/kisanlogo3.jpg')}
                  style={styles.footerimage}
                />
              </View>
              <View>
                <Text style={styles.colorfcontentt}>Home</Text>
              </View>
            </View>
            <Pressable onPress={() => navigation.navigate('allCategories')}>
              <View style={styles.homecontainer}>
                <View>
                  <Icon name="category" style={styles.coloricon} />
                </View>
                <View>
                  <Text style={styles.colorfcontentt}>Category</Text>
                </View>
              </View>
            </Pressable>
            <View style={styles.homecontainer}>
              <View>
                <Icon4 name="hearto" style={styles.coloricon} />
              </View>
              <View>
                <Text style={styles.colorfcontentt}>Order Again</Text>
              </View>
            </View>
            <View style={styles.homecontainer}>
              <View>
                <Icon4 name="shoppingcart" style={styles.coloricon} />
              </View>
              <Pressable onPress={() => navigation.navigate('mainCart')}>
                <View>
                  <Text style={styles.colorfcontentt}>Cart</Text>
                  {CartItems.length > 0 ? (
                    <>
                      <View style={styles.Badgewall}>
                        <Text style={styles.BadgeText}>{CartItems.length}</Text>
                      </View>
                    </>
                  ) : (
                    <></>
                  )}
                </View>
              </Pressable>
            </View>
            <View style={styles.homecontainer}>
              {isAuth ? (
                <>
                  <Pressable onPress={() => navigation.navigate('mainProfile')}>
                    <View style={{ alignItems: 'center' }}>
                      <Icon4 name="user" style={styles.coloricon} />
                    </View>
                    <View>
                      <Text style={styles.colorfcontentt}>Profile</Text>
                    </View>
                  </Pressable>
                </>
              ) : (
                <>
                  <Pressable onPress={() => navigation.navigate('loginScreen')}>
                    <View style={{ alignItems: 'center' }}>
                      <Icon4 name="user" style={styles.coloricon} />
                    </View>
                    <View>
                      <Text style={styles.colorfcontentt}>Profile</Text>
                    </View>
                  </Pressable>
                </>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  fortopcontent: {
    width: '100%',
    height: responsiveHeight(16),
    backgroundColor: '#009933',
    padding: responsiveHeight(1),
  },
  subcontainerr: {
    // height: responsiveHeight(12),
    flexDirection: 'row',
    alignItems: 'center',
    padding: responsiveWidth(3),
    justifyContent: 'space-between',
    // borderWidth: 1,
  },
  forroundarrow: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveHeight(4.5),
    borderWidth: 1,
    borderColor: '#4dffa6',
    backgroundColor: '#80ff80',
  },
  forarrow: {
    color: '#fff',
    fontSize: responsiveFontSize(2.9),
  },
  fornotfication: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveHeight(4.5),
    borderWidth: 1,
    borderColor: '#4dffa6',
    backgroundColor: '#80ff80',
  },
  fornoti: {
    color: '#fff',
    fontSize: responsiveFontSize(2.9),
  },
  locationcontent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationcontent1: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loc: {
    color: '#fff',
    fontSize: responsiveFontSize(2.3),
  },
  forcontent: {
    color: '#fff',
    fontSize: responsiveFontSize(2.1),
    paddingLeft: responsiveWidth(2),
    fontFamily: 'Roboto-Bold',
  },
  content: {
    // marginTop: responsiveHeight(0.5),
    height: responsiveHeight(4),
    width: '100%',
    paddingLeft: responsiveWidth(5),
    marginTop: responsiveHeight(-2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationcontentdowb: {
    color: '#fff',
    fontWeight: '800',
    letterSpacing: 1,
    fontSize: responsiveFontSize(2.1),
  },
  searchcontent: {
    height: responsiveHeight(5),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtextcon: {
    width: '95%',
    height: responsiveHeight(5.8),
    backgroundColor: '#ffff',
    elevation: 7,
    borderRadius: 30,
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: responsiveHeight(1.5),
  },
  inputserarcch: {
    width: '80%',
    height: '100%',
    borderRightWidth: 1,
    paddingLeft: responsiveWidth(3),
    justifyContent: 'center',
    borderColor: '#009933',
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
  },
  inputsearchh: {
    color: '#000',
    fontSize: responsiveFontSize(1.7),
    fontFamily: 'Roboto-Light',
  },
  iconssearch: {
    color: '#009933',
    fontSize: responsiveFontSize(2),
  },
  searchcircle: {
    height: '100%',
    width: '20%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subcircle: {
    width: responsiveHeight(4),
    height: responsiveHeight(4),
    borderRadius: responsiveHeight(2),
    borderWidth: 1,
    borderColor: '#009933',
    alignItems: 'center',
    justifyContent: 'center',
  },
  swippercontent: {
    marginTop: responsiveHeight(1),
    height: responsiveHeight(25),
    // backgroundColor: "red",
    alignItems: 'center',
    justifyContent: 'center',
  },
  insidecontent: {
    width: '95%',
    alignItems: 'center',
    height: responsiveHeight(25),
    justifyContent: 'center',
    borderRadius: 20,
  },
  imgswipper: {
    height: '100%',
    width: '100%',
    borderRadius: 20,
  },
  swippercontainer: {
    height: '100%',
    width: '100%',
    borderRadius: 20,
  },
  scrollbarheight: {
    height: responsiveHeight(75),
    width: '100%',
  },
  containersub: {
    height: '100%',
    width: '100%',
  },
  forcategory: {
    height: responsiveHeight(30),
    width: '100%',
  },
  categories: {
    fontSize: responsiveFontSize(2.1),
    color: '#000',
    padding: responsiveHeight(2.2),
    fontWeight: '600',
  },

  sidescoroll: {
    width: '100%',
    height: responsiveHeight(20),
  },
  subcategories: {
    marginLeft: responsiveWidth(2),
    flexDirection: 'row',
    gap: 15,
  },
  forconatiner: {
    height: responsiveHeight(18),
    width: responsiveWidth(23),
    backgroundColor: '#ffff',
    elevation: 5,
    borderWidth: 1,
    alignItems: 'center',
    borderColor: '#cccccc',
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
  },
  subconten: {
    height: responsiveHeight(9),
    width: responsiveHeight(9),
    borderRadius: responsiveHeight(5),
    borderWidth: 1,
    borderColor: '#ccffeb',
    backgroundColor: '#ccffeb',
    marginTop: responsiveHeight(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgcat: {
    height: responsiveHeight(6.5),
    width: responsiveHeight(6.5),
    borderRadius: responsiveHeight(4),
  },
  viewcat: {
    height: responsiveHeight(7),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegeies: {
    width: '100%',
    color: '#000',
    textAlign: 'center',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    fontSize: responsiveFontSize(1.9),
  },
  popularfor: {
    height: responsiveHeight(38),
    width: '100%',
  },
  popular: {
    fontSize: responsiveFontSize(2.1),
    color: '#000',
    padding: responsiveHeight(1.3),
    fontWeight: '600',
  },
  conatinertoflex: {
    height: responsiveHeight(50),
    width: '100%',
  },

  
  downcontent: {
    height: '100%',
    width: '100%',
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
  },
  scrollrelatedpro: {
    height: '100%',
    width: '100%',
    flexDirection: 'row',
    gap: 15,
  },
  // for productapp
  imagecontainer: {
    height: responsiveHeight(28),
    width: responsiveWidth(40),
    backgroundColor: '#ffff',
    elevation: 5,
    borderRadius: 10,
  },
  imgess: {
    height: '100%',
    width: '100%',
    borderRadius: 10,
  },
  subcontainerssssssss: {
    height: '60%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  img1: {
    height: '90%',
    width: '90%',
    borderRadius: 15,
    backgroundColor: '#AED1B9',
  },
  imageeee: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgsty: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flextoend: {
    position: 'absolute',
    marginLeft: responsiveWidth(25.5),
    marginTop: responsiveHeight(0.5),
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  conatiner: {
    height: responsiveHeight(6),
    width: responsiveHeight(6),
    borderWidth: 1,
    borderColor: '#BADEC5',
    borderRadius: responsiveHeight(3),
    backgroundColor: '#BADEC5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconlove: {
    color: '#009933',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2.6),
  },
  img2: {
    height: '40%',
    width: '100%',
    gap: 6,
    padding: responsiveHeight(1.2),
  },
  colorcontent: {
    color: '#000',
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
  },
  starcolor: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
  },
  containertext: {
    fontSize: responsiveFontSize(1.8),
    color: '#000',
  },
  forabove: {
    marginLeft: responsiveWidth(29),
  },
  plusss: {
    color: '#ffff',
    fontSize: responsiveFontSize(2.2),
  },
  sideplus: {
    height: responsiveHeight(5),
    width: responsiveHeight(4.5),
    borderWidth: 1,
    marginTop: responsiveHeight(-4.2),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#009933',
    borderColor: '#009933',
    borderBottomRightRadius: 15,
  },
  homecontainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagefooter: {
    height: responsiveHeight(3.5),
    width: responsiveWidth(17),
  },
  footerimage: {
    height: responsiveHeight(3.5),
    width: responsiveWidth(17),
  },
  coloricon: {
    color: '#000',
    fontWeight: '300',
    fontSize: responsiveFontSize(2.5),
  },
  colorfcontentt: {
    color: '#000',
    fontWeight: '300',
    fontSize: responsiveFontSize(1.5),
  },
  toflexdown: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveWidth(3),
    paddingLeft: responsiveWidth(3),
    backgroundColor: '#fff',
    elevation: 9,
  },
  Badgewall: {
    height: Platform.OS === 'ios' ? 20 : 20,
    width: Platform.OS === 'ios' ? 20 : 20,
    position: 'absolute',
    right: Platform.OS === 'ios' ? -10 : -10,
    top: -30,
    zIndex: 999,
    backgroundColor: Platform.OS === 'ios' ? '#009933' : '#009933',
    borderRadius: Platform.OS === 'ios' ? 50 : 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  BadgeText: {
    color: '#fcf2f5',
  },
});
