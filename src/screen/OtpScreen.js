import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Pressable,
  Image,
  TextInput,
  BackHandler,
} from 'react-native';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { getHash, startOtpListener, useOtpVerify } from 'react-native-otp-verify';
import {
  authActions,
  loginAuthentication,
} from '../redux/authentication/AuthenticationSlice';
import axios from 'axios';
import { Baseurl } from '../../config/BaseUrl';
import { Orderget } from '../redux/order/OrderSlice';

const OtpScreen = () => {
  const { mob, otp, otpLogin } = useSelector(state => state.Athentication);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const otp1Ref = useRef();
  const otp2Ref = useRef();
  const otp3Ref = useRef();
  const otp4Ref = useRef();
  const otp5Ref = useRef();
  const otp6Ref = useRef();

  const [otpvalue1, setOtpvalue1] = useState('');
  const [otpvalue2, setOtpvalue2] = useState('');
  const [otpvalue3, setOtpvalue3] = useState('');
  const [otpvalue4, setOtpvalue4] = useState('');
  const [otpvalue5, setOtpvalue5] = useState('');
  const [otpvalue6, setOtpvalue6] = useState('');

  const [otpWithHash, setOtpWithHash] = useState('');

  const [logerror, setLogerror] = useState('');
  const [logerrorcolor, setLogerrorcolor] = useState('red');
  const [btnLoading, setbtnLoading] = useState(false);
  const [btnShow, setbtnShow] = useState(false);

  const [counter, setCounter] = useState(30);

  const resendClick = async e => {
    e.preventDefault();
    setCounter(30);

    const formdata = {
      number: mob,
      OTP: otp,
    };
    dispatch(loginAuthentication(formdata));
  };

  useEffect(() => {
    const timer =
      counter > 0 && setInterval(() => setCounter(counter - 1), 1000);
    return () => clearInterval(timer);
  }, [counter]);

  const otpchange1 = e => {
    const value = e.nativeEvent.text;
    setOtpvalue1(value);
    if (value !== '' && value >= 0) {
      let values = +value % 10;
      setOtpvalue1(values);
      otp2Ref.current.focus();
    } else if (value === '') {
      setOtpvalue1('');
      otp1Ref.current.focus();
    }
  };

  const otpchange2 = e => {
    const value = e.nativeEvent.text;
    setOtpvalue2(value);
    if (value !== '' && value >= 0) {
      let values = +value % 10;
      setOtpvalue2(values);
      otp3Ref.current.focus();
    } else if (value === '') {
      setOtpvalue2('');
      otp2Ref.current.focus();
    }
  };

  const otpchange3 = e => {
    const value = e.nativeEvent.text;
    setOtpvalue3(value);
    if (value !== '' && value >= 0) {
      let values = +value % 10;
      setOtpvalue3(values);
      otp4Ref.current.focus();
    } else if (value === '') {
      setOtpvalue3('');
      otp3Ref.current.focus();
    }
  };

  const otpchange4 = e => {
    const value = e.nativeEvent.text;
    setOtpvalue4(value);
    if (value !== '' && value >= 0) {
      let values = +value % 10;
      setOtpvalue4(values);
      otp5Ref.current.focus();
    } else if (value === '') {
      setOtpvalue4('');
      otp4Ref.current.focus();
    }
  };

  const otpchange5 = e => {
    const value = e.nativeEvent.text;
    setOtpvalue5(value);
    if (value !== '' && value >= 0) {
      let values = +value % 10;
      setOtpvalue5(values);
      otp6Ref.current.focus();
    } else if (value === '') {
      setOtpvalue5('');
      otp5Ref.current.focus();
    }
  };

  const otpchange6 = e => {
    const value = e.nativeEvent.text;

    if (value !== '' && value >= 0) {
      let values = +value % 10;
      setOtpvalue6(values);
      if (
        otpvalue1 !== '' &&
        otpvalue2 !== '' &&
        otpvalue3 !== '' &&
        otpvalue4 !== '' &&
        otpvalue5 !== ''
      ) {
        let otpvalue =
          String(otpvalue1) +
          otpvalue2 +
          otpvalue3 +
          otpvalue4 +
          otpvalue5 +
          values;
        verifyClickstwo(otpvalue);
      }
    } else if (value === '') {
      setOtpvalue6('');
    }
  };

  const verifyClickstwo = async otpvalue => {
    if (!btnLoading) {
      setbtnLoading(true);

      if (otpvalue.length === 6) {
        setLogerrorcolor('green');
        setLogerror('');

        if (otpvalue === otpLogin) {
          setbtnShow(true);
          const config = {
            Headers: { 'Content-Type': 'application/json' },
          };

          try {
            const formData = {
              Mobile: mob,
            };
            const userDetails = await axios.post(
              `${Baseurl}/api/v1/client/loginclient`,
              formData,
              config,
            );
            if (userDetails.data.success) {
              const loginDeatails = {
                ...userDetails.data.client,
                isAuth: true,
              };

              dispatch(authActions.signin(loginDeatails));
              try {
                const fetchOrder = async () => {
                  const url = `${Baseurl}/api/v1/order/tenOrderbyclient/${loginDeatails._id}`;
                  try {
                    const response = await axios.get(url);

                    if (response.data.success) {
                      dispatch(Orderget(response.data.order));
                    }
                  } catch (error) { }
                };
                fetchOrder();
              } catch (error) { }
              navigation.navigate('homeScreen');
            } else {
              navigation.navigate('registationScreen');
            }
          } catch (error) {
            navigation.navigate('registationScreen');
          }
        } else {
          setbtnShow(false);
          setLogerrorcolor('red');
          setLogerror('please enter correct OTP');
        }
      }
    }
    setbtnLoading(false);
  };
  const verifyClicks = async () => {
    if (!btnLoading) {
      setbtnLoading(true);
      let optvalue =
        String(otpvalue1) +
        otpvalue2 +
        otpvalue3 +
        otpvalue4 +
        otpvalue5 +
        otpvalue6;
      if (optvalue.length === 6) {
        setLogerror('');
        if (optvalue === otpLogin) {
          setbtnShow(true);
          try {
            const config = {
              Headers: { 'Content-Type': 'application/json' },
            };

            const formData = {
              Mobile: mob,
            };
            const userDetails = await axios.post(
              `${Baseurl}/api/v1/client/loginclient`,
              formData,
              config,
            );
            if (userDetails.data.success) {
              const loginDetails = {
                ...userDetails.data.client,
                isAuth: true,
              };
              dispatch(authActions.signin(loginDetails));

              try {
                const fetchOrder = async () => {
                  const url = `${Baseurl}/api/v1/order/tenOrderbyclient/${loginDetails._id}`;
                  try {
                    const response = await axios.get(url);

                    if (response.data.success) {
                      dispatch(Orderget(response.data.order));
                    }
                  } catch (error) { }
                };
                fetchOrder();
              } catch (error) { }
              navigation.navigate('homeScreen');
            } else {
              navigation.navigate('registationScreen');
            }
          } catch (error) {
            navigation.navigate('registationScreen');
          }
        } else {
          setbtnShow(false);
          setLogerrorcolor('red');
          setLogerror('please enter correct OTP');
        }
      }
    }
    setbtnLoading(false);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('loginScreen');
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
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
    const unsubscribe = navigation.addListener('beforeRemove', e => {
      return true;
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.totalscren}>
      <ImageBackground
        source={require('../../assets/images/forbackground.png')}
        style={{
          background: {
            flex: 1,
            resizeMode: 'cover',
            position: 'relative',
            height: responsiveHeight(130),
          },
        }}>
        <View style={{ height: responsiveHeight(90) }}>
          <View style={styles.imgmacontainertop}>
            <View style={styles.imagessstop}>
              <Image
                source={require('../../assets/images/2.png')}
                style={styles.imagetop}
              />
            </View>
          </View>
          <View style={styles.maincontainer}>
            <View style={styles.welcomecontainer}>
              <Text style={styles.welcometext1}>
                An OTP has been sent to your mobile number: +91-{mob}. Please
                enter it below
              </Text>
            </View>

            <View style={styles.inputRow}>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  id="first"
                  placeholderTextColor="#d6480b"
                  maxLength={1}
                  ref={otp1Ref}
                  value={otpvalue1}
                  onChange={e => otpchange1(e)}
                />
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  id="second"
                  placeholderTextColor="#d6480b"
                  maxLength={1}
                  ref={otp2Ref}
                  value={otpvalue2}
                  onChange={e => otpchange2(e)}
                />
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  id="third"
                  placeholderTextColor="#d6480b"
                  maxLength={1}
                  ref={otp3Ref}
                  value={otpvalue3}
                  onChange={e => otpchange3(e)}
                />
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  id="four"
                  placeholderTextColor="#d6480b"
                  maxLength={1}
                  ref={otp4Ref}
                  value={otpvalue4}
                  onChange={e => otpchange4(e)}
                />
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  id="five"
                  placeholderTextColor="#d6480b"
                  maxLength={1}
                  ref={otp5Ref}
                  value={otpvalue5}
                  onChange={e => otpchange5(e)}
                />
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  id="six"
                  placeholderTextColor="#d6480b"
                  maxLength={1}
                  ref={otp6Ref}
                  value={otpvalue6}
                  onChange={e => otpchange6(e)}
                />
              </View>
            </View>
            {logerror !== '' ? (
              <>
                <View>
                  <Text style={styles.RetryConterror}>{logerror}</Text>
                </View>
              </>
            ) : (
              <></>
            )}

            {/* {counter > 0 ? (
            <>
              <View>
                <Text style={styles.RetryCont}>
                  Did't receive the OTP? Retry in 00:{counter}
                </Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.RetryCont}>
                Did't receive the OTP? Retry via:
              </Text>
              <View style={{display: 'flex'}}>
                <Pressable onPress={e => resendClick(e)}>
                  <View style={styles.SmsContain}>
                    <Text style={styles.RetryContSms}>Resend OTP</Text>
                  </View>
                </Pressable>
              </View>
            </>
          )} */}

            <View>
              <Text style={styles.RetryCont}>
                Did't receive the OTP ?
                {counter > 0 ? (
                  <Text>Retry in 00:{counter}</Text>
                ) : (
                  <>
                    <Pressable onPress={e => resendClick(e)} style={{ marginTop: responsiveHeight(5) }}>
                      <View style={styles.SmsContain}>
                        <Text style={styles.RetryContSms}>Resend OTP</Text>
                      </View>
                    </Pressable>
                  </>
                )}
              </Text>
            </View>

            {btnShow ? (
              <>
                {btnLoading === true ? (
                  <>
                    <Pressable>
                      <View style={styles.BtnCont}>
                        <Text style={styles.BtnContText}>OTP Verifing...</Text>
                      </View>
                    </Pressable>
                  </>
                ) : (
                  <>
                    <Pressable
                      onPress={e => verifyClicks(e)}
                      onMagicTap={e => verifyClicks(e)}>
                      <View style={styles.BtnCont}>
                        <Text style={styles.BtnContText}>ENTER OTP</Text>
                      </View>
                    </Pressable>
                  </>
                )}
              </>
            ) : (
              <>
                <Pressable>
                  <View style={styles.BtnContdisable}>
                    <Text style={styles.BtnContText}>ENTER OTP</Text>
                  </View>
                </Pressable>
              </>
            )}
            {/* <Pressable>
            <View style={styles.mainlogincontainer}>
              <View style={styles.logincontainer}>
                <Text style={styles.logintext}>Verify</Text>
              </View>
            </View>
          </Pressable>
          <View style={{marginTop: responsiveHeight(2)}}>
            <Text
              style={{
                textAlign: 'center',
                color: '#000',
                fontFamily: 'Roboto-Bold',
              }}>
              Resend
            </Text>
          </View> */}
          </View>
        </View>
      </ImageBackground>
    </View>

  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  totalscren: {
    height: '100%',
    width: '100%',
    backgroundColor: '#009933',
  },
  maincontainer: {
    backgroundColor: '#fff',
    height: responsiveHeight(50),
    width: responsiveWidth(90),
    borderRadius: 30,
    margin: 'auto',
    elevation: 10,
    // marginBottom:responsiveHeight(35)
  },
  imageContainer: {
    height: '30%',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomecontainer: {
    // margin: 'auto',
    marginTop: responsiveHeight(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcometext: {
    color: '#000',
    fontFamily: 'Roboto-BoldItalic',
    fontSize: responsiveFontSize(2.5),
  },
  welcometext1: {
    color: '#000',
    fontFamily: 'Roboto-Medium',
    textAlign: 'center',
  },
  logincontainer: {
    height: responsiveHeight(6),
    width: responsiveWidth(80),
    backgroundColor: '#862E47',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  logintext: {
    color: '#fff',
    fontSize: responsiveFontSize(2),
    fontFamily: 'Roboto-Bold',
  },
  mainlogincontainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsiveHeight(2.5),
  },

  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    width: responsiveWidth(12),
    height: responsiveHeight(5),
    marginTop: responsiveHeight(3),
    // position: 'relative',
    backgroundColor: '#fff',
    borderRadius: 5,
    margin: responsiveHeight(0.7),
  },
  input: {
    flex: 1,
    textAlign: 'center',
    color: '#555',
  },
  imagecontainer1: {
    height: responsiveHeight(26),
    width: responsiveWidth(40),
    margin: 'auto',
  },
  Image1: {
    height: responsiveHeight(26),
    width: responsiveWidth(40),
  },
  RetryConterror: {
    paddingHorizontal: 15,
    marginTop: 15,
    fontFamily: 'Kanit-Light',
    color: 'tomato',
    fontSize: 13,
  },
  RetryCont: {
    paddingHorizontal: 15,
    marginTop: responsiveHeight(1),
    fontFamily: 'Kanit-Light',
    color: '#000',
    fontSize: responsiveFontSize(2.2),
    fontFamily: 'Roboto-Bold',
  },
  SmsContain: {
    paddingHorizontal: responsiveWidth(2.5),
  },
  RetryContSms: {
    fontSize: responsiveFontSize(2.2),
    padding: 5,
    borderColor: '#a5b9dc',
    // color: '#a5b9dc',
    fontWeight: '600',
    borderRadius: 5,
    fontFamily: 'Roboto-Bold',
    color: '#000',
  },
  BtnCont: {
    marginHorizontal: 15,
    padding: 12,
    marginTop: 35,
    borderRadius: 50,
    backgroundColor: '#009933',
  },
  BtnContText: {
    textAlign: 'center',
    fontFamily: 'Roboto-Bold',
    fontSize: 15,
    color: '#fff',
  },
  BtnContdisable: {
    marginHorizontal: 15,
    padding: 12,
    marginTop: 35,
    borderRadius: 50,
    backgroundColor: '#0da487',
    opacity: 0.4,
  },
  imgmacontainertop: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagessstop: {
    height: responsiveHeight(20),
    width: responsiveHeight(50),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: responsiveWidth(8),
  },
  imagetop: {
    height: '100%',
    width: '85%',
  },
});
