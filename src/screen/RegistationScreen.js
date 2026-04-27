import {
  Animated,
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Pressable,
  BackHandler,
} from 'react-native';
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Feather';
import {Baseurl} from '../../config/BaseUrl';

import {authActions} from '../redux/authentication/AuthenticationSlice';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import {Orderget} from '../redux/order/OrderSlice';
import {useDispatch, useSelector} from 'react-redux';

const RegistationScreen = () => {
  const {mob, otp, isAuth} = useSelector(state => state.Athentication);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [nameError, setNameError] = useState(true);
  const [emailError, setEmailError] = useState(true);
  const [btnLoading, setbtnLoading] = useState(false);

  const handleNameChange = text => {
    setName(text);
    if (text === '') {
      setNameError(true);
    } else {
      setNameError(false);
    }
  };

  const validateEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = text => {
    setEmail(text);
    if (validateEmail(text)) {
      setEmailError(false);
    } else {
      setEmailError(true);
    }
  };

  const isFormValid = () => {
    return name !== '' && validateEmail(email) && emailError === false;
  };

  const submitpress = async () => {
    if (!isFormValid()) {
      return;
    }
    setbtnLoading(true);
    try {
      const formData = {
        Name: name.charAt(0).toUpperCase() + name.slice(1).toLowerCase(),
        Email: email,
        Mobile: mob,
      };
      const config = {
        Headers: {'Content-Type': 'application/json'},
      };
      const url = `${Baseurl}/api/v1/client/new`;

      const ClientDetails = await axios.post(url, formData, config);
      if (ClientDetails.data.success) {
        const loginDeatails = {
          ...ClientDetails.data.client,
          isAuth: true,
        };
        console.log(loginDeatails, 'loginDeatails');
        dispatch(authActions.signin(loginDeatails));
        navigation.navigate('homeScreen');
      } else {
        console.error('Failed to register client:', ClientDetails.data.message);
      }
    } catch (error) {}
    setbtnLoading(false);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  function handleBackButtonClick() {
    navigation.goBack();
    return true;
  }

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener(
        'hardwareBackPress',
        handleBackButtonClick,
      );
    };
  }, []);

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('otpScreen');
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', e => {
      return true;
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <View>
      <StatusBar barStyle="light-content" backgroundColor="#009933" />
      <View style={styles.totalscren}>
        <ImageBackground
          source={require('../../assets/images/forbackground.png')}>
          <View style={styles.splash}>
            <View style={styles.centertext}>
              <View style={styles.signupcontet}>
                <View style={styles.imgmacontainertop}>
                  <View style={styles.imagessstop}>
                    <Image
                      source={require('../../assets/images/1.png')}
                      style={styles.imagetop}
                    />
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.subtextss}>
              <View style={styles.textbellow}>
                <View style={styles.inputcontainer}>
                  <View>
                    <Text style={styles.labelcontent}>Your Name</Text>
                  </View>
                  <View style={nameError ? styles.inputcon1 : styles.inputcon}>
                    <TextInput
                      style={styles.inputstyles}
                      placeholder="Enter Name"
                      placeholderTextColor="#000"
                      value={name}
                      onChangeText={e => handleNameChange(e)}
                    />
                  </View>
                </View>

                <View style={styles.inputcontainer}>
                  <View>
                    <Text style={styles.labelcontent}>Email Address</Text>
                  </View>
                  <View style={emailError ? styles.inputcon1 : styles.inputcon}>
                    <TextInput
                      style={styles.inputstyles}
                      placeholder="Enter Email"
                      placeholderTextColor="#000"
                      value={email}
                      onChangeText={e => handleEmailChange(e)}
                    />
                  </View>
                </View>
                <View style={styles.detailsProductItem}>
                  {isFormValid() ? (
                    <>
                      {btnLoading ? (
                        <>
                          <Pressable>
                            <View style={styles.button}>
                              <View style={styles.buttonChild}>
                                <Text style={styles.buttonChildText}>
                                  Submitting...
                                </Text>
                              </View>
                            </View>
                          </Pressable>
                        </>
                      ) : (
                        <>
                          <Pressable onPress={() => submitpress()}>
                            <View style={styles.button}>
                              <View style={styles.buttonChild}>
                                <Text style={styles.buttonChildText}>
                                  Register
                                </Text>
                              </View>
                            </View>
                          </Pressable>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <Pressable>
                        <View style={styles.buttondisable}>
                          <View style={styles.buttonChild}>
                            <Text style={styles.buttonChildText}>Register</Text>
                          </View>
                        </View>
                      </Pressable>
                    </>
                  )}
                </View>

                {/* <View style={styles.centerbtn}>
                  <View style={styles.btnforthat}>
                    <Text style={styles.insidesign}>Sign Up</Text>
                  </View>
                </View> */}

                <View style={styles.heightfordown}>
                  <View>
                    <Text style={styles.fontcolor}>Other Sign Up Options</Text>
                  </View>
                  <View style={styles.subcontainer}>
                    <View style={styles.imgmacontainer}>
                      <View style={styles.imagesss}>
                        <Image
                          source={require('../../assets/images/face.png')}
                          style={styles.image}
                        />
                      </View>
                    </View>

                    <View style={styles.imgmacontainer}>
                      <View style={styles.imagesss}>
                        <Image
                          source={require('../../assets/images/google.png')}
                          style={styles.image}
                        />
                      </View>
                    </View>

                    <View style={styles.imgmacontainer}>
                      <View style={styles.imagesss}>
                        <Image
                          source={require('../../assets/images/apple.png')}
                          style={styles.image}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );
};

export default RegistationScreen;

const styles = StyleSheet.create({
  splash: {
    height: '100%',
    width: '100%',
  },
  totalscren: {
    height: '100%',
    width: '100%',
    backgroundColor: '#ffff',
  },
  centertext: {
    height: responsiveHeight(20),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupcontet: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  stylesforsingup: {
    fontSize: responsiveFontSize(3),
    color: '#fff',
    fontWeight: 'bold',
    fontFamily: 'JosefinSans-Bold',
  },
  subtext: {
    width: '75%',
  },
  forcontent: {
    color: '#fff',
    paddingTop: responsiveHeight(2.5),
    textAlign: 'center',
    fontFamily: 'JosefinSans-Bold',
  },
  subtextss: {
    marginTop: responsiveHeight(6),
    height: responsiveHeight(60),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textbellow: {
    height: '100%',
    width: '90%',
    borderRadius: 30,
    backgroundColor: '#ffff',
    elevation: 5,
    paddingTop: responsiveHeight(1.5),
  },
  inputcontainer: {
    padding: responsiveHeight(2),
    // marginTop:responsiveHeight(0),
    width: '100%',
    height: responsiveHeight(13),
  },
  labelcontent: {
    color: '#000',
    fontSize: responsiveFontSize(2),
    fontWeight: '600',
    fontFamily: 'Roboto-Medium',
  },
  passwordcontainer: {
    color: '#000',
    fontWeight: '100',
    fontSize: responsiveFontSize(2),
  },
  passcreate: {
    marginTop: responsiveHeight(2),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveWidth(1.5),
    height: responsiveHeight(6),
    width: '100%',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
  },
  inputstyles: {
    color: '#000',
    fontWeight: '100',
    fontSize: responsiveHeight(1.8),
    fontFamily: 'Roboto-Medium',
  },
  btnforthat: {
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(7),
    width: '90%',
    borderRadius: 10,
    backgroundColor: '#009933',
    elevation: 5,
  },
  insidesign: {
    color: '#ffff',
    fontSize: responsiveFontSize(1.8),
  },
  centerbtn: {
    marginTop: responsiveHeight(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
  heightfordown: {
    paddingTop: responsiveHeight(1),
    height: '100%',
    alignItems: 'center',
  },
  fontcolor: {
    color: '#000',
    fontSize: responsiveFontSize(1.5),
    fontFamily: 'Roboto-Medium',
  },
  subcontainer: {
    flexDirection: 'row',
    width: '48%',
    height: responsiveHeight(10),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imagesss: {
    height: responsiveHeight(5),
    width: responsiveHeight(5),
    borderRadius: responsiveHeight(2),
    paddingRight: responsiveWidth(1),
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: responsiveHeight(2),
  },

  inputshouldup: {
    height: responsiveHeight(10),
    width: '100%',
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputcode: {
    height: responsiveHeight(8),
    width: '90%',
    borderWidth: 1,
  },
  detailsProductItem: {
    display: 'flex',
    // justifyContent: "center",
    alignItems: 'center',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    detailsProductItem: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical:
        Platform.OS === 'ios' ? responsiveHeight(3) : responsiveHeight(3),
    },
    button: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      borderRadius: 30,
      backgroundColor: '#009933',
      width: responsiveWidth(90),
      marginVertical: 10,
    },
    buttonChild: {
      borderRadius: 28,
      marginTop: responsiveHeight(10),
      backgroundColor: '#009933',
      width: responsiveWidth(80),
      paddingVertical: 10,
    },
    buttonChild: {
      paddingVertical: 10,
    },
    buttonChildText: {
      color: '#fff',
      fontSize: 16,
      letterSpacing: 0,
      textAlign: 'center',
      fontWeight: '500',
    },
    buttondisable: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      borderRadius: 30,
      backgroundColor: '#009933',
      width: responsiveWidth(90),
      marginVertical: 10,
      opacity: 0.4,
      elevation: 10,
    },
    backgroundColor: 'silver',
    width: responsiveWidth(100),
    height: responsiveHeight(40),
    // borderWidth: 1,
  },
  detailsProductItem: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical:
      Platform.OS === 'ios' ? responsiveHeight(3) : responsiveHeight(3),
  },
  button: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 15,
    backgroundColor: '#009933',
    width: responsiveWidth(82),
    marginVertical: 10,
  },
  buttonChild: {
    borderRadius: 15,
    marginTop: responsiveHeight(10),
    backgroundColor: '#009933',
    width: responsiveWidth(80),
    paddingVertical: 10,
  },
  buttonChild: {
    paddingVertical: 10,
  },
  buttonChildText: {
    color: '#fff',
    fontSize: responsiveFontSize(2),
    letterSpacing: 0,
    textAlign: 'center',
    fontFamily: 'Roboto-Bold',
  },
  buttondisable: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 15,
    backgroundColor: '#009933',
    width: responsiveWidth(82),
    marginVertical: 10,
    opacity: 0.4,
    elevation: 10,
  },
  inputcon: {
    backgroundColor: '#fff',
    elevation: 5,
    borderRadius: 12,
    marginTop: responsiveHeight(2),
  },
  inputcon1: {
    elevation: 5,
    borderRadius: 12,
    marginTop: responsiveHeight(2),
    backgroundColor: '#ffe6e6',
  },
  imgmacontainer: {
    height: responsiveHeight(6),
    width: responsiveWidth(12),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#fff',
    elevation: 14,
  },
  imgmacontainertop: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagessstop: {
    height: responsiveHeight(20),
    width: responsiveHeight(50),
    marginTop: responsiveHeight(6),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: responsiveWidth(5),
  },
  imagetop: {
    height: '100%',
    width: '80%',
  },
  errorText: {
    color: 'red',
    marginVertical: 2,
  },
});
