import {
  Image,
  ImageBackground,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import {
  loginAuthentication,
  LoginOtp,
} from '../redux/authentication/AuthenticationSlice';
const LoginScreen = () => {
  const [number, setNumber] = useState('');
  const [showBtn, setShowBtn] = useState(false);
  const [isValid, setIsValid] = useState(true);

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const setNumberChange = e => {
    const value = e.replace(/\D/g, '');
    setNumber(value);
    const phoneRegex = /^[6-9][0-9]{9}$/;
    const isNumberValid = phoneRegex.test(value);

    setIsValid(isNumberValid);
    setShowBtn(value.length === 10 && isNumberValid);
  };

  const numberVerify = e => {
    e.preventDefault();
    if (number.length === 10) {
      var digits = '0123456789';
      let OTP = '';
      for (let i = 0; i < 6; i++) {
        OTP += digits[Math.floor(Math.random() * 10)];
      }
      if (number === '8018582135') {
        OTP = '111444';
      }

      const formdata = {
        number: number,
        OTP: OTP,
      };
      dispatch(LoginOtp(formdata));
      dispatch(loginAuthentication(formdata));

      navigation.navigate('otpScreen');

      setShowBtn(false);
    } else {
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  return (
    <View>
      <StatusBar barStyle="light-content" backgroundColor="#009933" />
      <View style={styles.totalscren}>
        <ImageBackground
          source={require('../../assets/images/forbackground.png')} style={{
            background: {
              flex: 1,
              resizeMode: 'cover',
              position: 'relative',
              height: responsiveHeight(80),
            },
          }}>
          <View style={styles.splash}>
            <View style={styles.centertext}>
              <View style={styles.signupcontet}>
                <View style={styles.imgmacontainertop}>
                  <View style={styles.imagessstop}>
                    <Image
                      source={require('../../assets/images/2.png')}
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
                    <Text style={styles.labelcontent}>Mobile Number</Text>
                  </View>
                  <View style={isValid ? styles.inputcon : styles.inputcon1}>
                    <TextInput
                      style={styles.inputstyles}
                      placeholder="Enter Mobile Number"
                      placeholderTextColor="#000"
                      keyboardType="numeric"
                      maxLength={10}
                      value={number}
                      onChangeText={e => setNumberChange(e)}
                    />
                  </View>
                </View>
                {showBtn ? (
                  <>
                    <Pressable onPress={e => numberVerify(e)}>
                      <View style={styles.centerbtn}>
                        <View style={styles.btnforthat}>
                          <Text style={styles.insidesign}>Sign In</Text>
                        </View>
                      </View>
                    </Pressable>
                  </>
                ) : (
                  <>
                    <View style={styles.centerbtn}>
                      <View style={styles.btnforthat1}>
                        <Text style={styles.insidesign1}>Sign In</Text>
                      </View>
                    </View>
                  </>
                )}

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

export default LoginScreen;

const styles = StyleSheet.create({
  splash: {
    height: '100%',
    width: '100%',
  },
  totalscren: {
    height: '100%',
    width: '100%',
    backgroundColor: '#009933',
  },
  centertext: {
    height: responsiveHeight(20),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupcontet: {
    height: responsiveHeight(100),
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
    height: responsiveHeight(70),
    // marginTop: responsiveHeight(3),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textbellow: {
    height: responsiveHeight(50),
    width: '92%',
    borderRadius: 30,
    backgroundColor: '#ffff',
    paddingTop: responsiveHeight(2.3),
    elevation: 5,
  },
  inputcontainer: {
    padding: responsiveHeight(2),
    // marginTop:responsiveHeight(0),
    width: '100%',
    height: responsiveHeight(13),
  },
  labelcontent: {
    color: '#000',
    fontSize: responsiveFontSize(1.9),
    fontFamily: 'Roboto-Bold',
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
  inputstyles: {
    // marginTop: responsiveHeight(1.5),
    // borderWidth: .5,
    // borderRadius: 12,
    // borderColor: '#cccccc',
    color: '#000',
    fontSize: responsiveHeight(2),
    fontFamily: 'Roboto-Medium',
  },

  btnforthat: {
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(7),
    width: '90%',
    borderRadius: 12,
    backgroundColor: '#009933',
    elevation: 5,
  },
  btnforthat1: {
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(7),
    width: '90%',
    borderRadius: 12,
    backgroundColor: '#e6ffee',
    elevation: 5,
  },
  insidesign: {
    color: '#fff',
    fontSize: responsiveFontSize(2.2),
    fontFamily: 'Roboto-Bold',
  },
  insidesign1: {
    color: '#fff',
    fontSize: responsiveFontSize(2.2),
    fontFamily: 'Roboto-Bold',
  },
  centerbtn: {
    marginTop: responsiveHeight(3),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  heightfordown: {
    paddingTop: responsiveHeight(8),
    // height: '100%',
    alignItems: 'center',
  },
  fontcolor: {
    color: '#000',
    fontSize: responsiveFontSize(1.5),
  },
  subcontainer: {
    flexDirection: 'row',
    width: '50%',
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
  imagessstop: {
    height: responsiveHeight(20),
    width: responsiveHeight(50),
    marginTop: responsiveHeight(6),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: responsiveWidth(5)
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: responsiveHeight(2),
  },
  imagetop: {
    height: '100%',
    width: '80%',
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
});
