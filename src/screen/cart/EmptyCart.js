import {Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';
import React from 'react';

import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import LottieView from 'lottie-react-native';
import {useNavigation} from '@react-navigation/native';
const EmptyCart = () => {
  const navigation = useNavigation();
  return (
    <View>
      <StatusBar
        barStyle="light-content"
        backgroundColor={'#009933'}></StatusBar>
      <View style={styles.tocardcontent}>
        <View style={styles.topcarrowcontent}>
          <View style={styles.subconatiner}>
            <Pressable onPress={() => navigation.goBack()}>
              <View>
                <Icon name="arrow-back-ios" style={styles.iconcolor} />
              </View>
            </Pressable>
            <View>
              <Text style={styles.cartcontent}>Cart</Text>
            </View>
          </View>
          <View style={styles.subcentercontent}>
            <View style={styles.tocenter}>
              <View style={styles.animation}>
                <LottieView
                  style={styles.animationimg}
                  source={require('../../../assets/animation/Animation1.json')}
                  autoPlay
                  loop
                />
              </View>

              <View>
                <Text style={styles.emptycardcontent}>Your cart is empty</Text>
              </View>
              <Pressable onPress={() => navigation.navigate('homeScreen')}>
                <View style={styles.browseproducts}>
                  <Text style={styles.browesertext}>Browse Products</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EmptyCart;

const styles = StyleSheet.create({
  tocardcontent: {
    height: '100%',
    width: '100%',
    backgroundColor: '#ffff',
  },
  topcarrowcontent: {
    width: '100%',
    height: responsiveHeight(9),
    elevation: 10,
    backgroundColor: '#ffff',
  },
  iconcolor: {
    color: '#000',
    fontSize: responsiveFontSize(2.8),
  },
  cartcontent: {
    fontSize: responsiveFontSize(2.5),
    color: '#000',
    fontWeight: '600',
  },
  subconatiner: {
    width: '50%',
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingLeft: responsiveWidth(4),
  },
  subcentercontent: {
    height: responsiveHeight(80),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tocenter: {
    height: responsiveHeight(50),
    width: responsiveWidth(80),
    alignItems: 'center',
    gap: 18,
    justifyContent: 'center',
  },
  emptycardcontent: {
    color: '#000',
    fontWeight: '600',
    fontSize: responsiveFontSize(2.3),
  },
  browseproducts: {
    width: responsiveWidth(55),
    height: responsiveHeight(6),
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#009933',
    alignItems: 'center',
    justifyContent: 'center',
  },
  browesertext: {
    color: '#009933',
    textAlign: 'center',
    fontSize: responsiveFontSize(1.9),
    fontWeight: '600',
  },
  animation: {
    height: responsiveHeight(25),
    width: responsiveWidth(45),
  },
  animationimg: {
    height: responsiveHeight(26),
    width: responsiveWidth(45),
  },
});
