import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Swiper from 'react-native-swiper';
import { authActions } from '../redux/authentication/AuthenticationSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Banner } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const HomeBanner = () => {
  const { VegBannerTotal, VegSubcatBannerTotal } = useSelector(
    state => state.HomeBanner,
  );
  const handleBanner = (banner) => {
    const formData = {
      _id: banner.categoryId,
      name: banner.name
    }
    navigation.navigate('categoryPage', formData)
  }


  const navigation = useNavigation();

  const dispatch = useDispatch();

  return (
    <>
      {/* <View style={styles.swippercontent}>
        <View style={styles.insidecontent}>
          <Swiper showsPagination={false} loop={true} autoplay={true}>
            {VegBannerTotal &&
              VegBannerTotal.map((banner, index) => (
                <View style={styles.swippercontainer} key={index}>
                  <Image
                    source={{uri: banner.DeskImg}}
                    style={styles.imgswipper}
                  />
                </View>
              ))}
          </Swiper>
        </View>
      </View> */}
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {VegBannerTotal &&
          VegBannerTotal.map((banner, index) => (
            <View style={styles.maincont} key={index}>
              <Pressable onPress={() => handleBanner(banner)}>
                <View style={styles.MainContainer}>
                  <View style={styles.container}>
                    <Image
                      source={{ uri: banner.DeskImg }}
                      style={styles.MainContainerImage}
                    />
                  </View>
                </View>
              </Pressable>
            </View>
          ))}
      </ScrollView>
    </>
  );
};

export default HomeBanner;

const styles = StyleSheet.create({
  swippercontent: {
    marginTop: responsiveHeight(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
  insidecontent: {
    width: '95%',
    alignItems: 'center',
    // height: responsiveHeight(25),
    justifyContent: 'center',
    borderRadius: 20,
  },

  swippercontainer: {
    height: responsiveHeight(17),
    width: responsiveWidth(90),
    borderRadius: 6,
  },
  imgswipper: {
    borderRadius: 6,
    width: responsiveWidth(94),
    height: responsiveHeight(17),
    resizeMode: 'cover',
  },

  // 2 nd slider
  maincont: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: responsiveHeight(.5)
  },
  MainContainer: {
    width: responsiveWidth(100),
    height: responsiveHeight(20),
    borderRadius: 12,
  },
  container: {
    height: responsiveHeight(20),
    width: responsiveWidth(90),
  },
  MainContainerImage: {
    borderRadius: 6,
    width: responsiveWidth(98),
    height: responsiveHeight(20),
    resizeMode: 'cover',
  },
});
