import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

const HomeCategories = () => {
  const { categoryTotal} = useSelector(state => state.Category);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  return (
    <>
      <View style={styles.forcategory}>
        <View>
          <Text style={styles.categories}>Categories</Text>
        </View>
        <View style={styles.sidescoroll}>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={styles.subcategories}>
              {categoryTotal.map((category, index) => (
                <Pressable
                  onPress={() => navigation.navigate('categoryPage', category)}
                  key={index}>
                  <View style={styles.forconatiner}>
                    <View style={styles.subconten}>
                      <Image
                        //   source={require('../../../assets/images/vegetables.jpeg')}
                        source={{uri: category.desktopImage}}
                        style={styles.imgcat}
                      />
                    </View>
                    <View style={styles.viewcat}>
                      <Text style={styles.vegeies}>{category.name}</Text>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </>
  );
};

export default HomeCategories;

const styles = StyleSheet.create({
  forcategory: {
    // marginTop: responsiveHeight(-1),
  },
  categories: {
    fontSize: responsiveFontSize(2.1),
    color: '#000',
    paddingHorizontal: responsiveHeight(2),
    paddingVertical: responsiveHeight(1.2),
    fontWeight: '600',
  },

  sidescoroll: {
    width: '100%',
    height: responsiveHeight(16),
  },
  subcategories: {
    marginLeft: responsiveWidth(2),
    flexDirection: 'row',
    gap: 10,
  },
  forconatiner: {
    height: responsiveHeight(15),
    width: responsiveWidth(23),
    backgroundColor: '#ffff',
    elevation: 5,
    alignItems: 'center',
    borderTopRightRadius: 50,
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  subconten: {
    height: responsiveHeight(9),
    width: responsiveHeight(9),
    borderRadius: responsiveHeight(5),
    borderWidth: 1,
    borderColor: '#ccffeb',
    backgroundColor: '#eff9f8',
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
    fontSize: responsiveFontSize(1.6),
    fontFamily: 'Roboto-Medium',
  },
});
