import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from 'react-native';
import React from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

const AllCategories = () => {
  const { categoryTotal } = useSelector(store => store.Category);
  const navigation = useNavigation();
  return (
    <View>
      <View style={styles.MainofCategories}>
        <View style={styles.NavBarofCat}>
          <View style={styles.textAndIconn}>
            <Text style={styles.catHeadingg}>All Categories</Text>
            {/* <Icon name="search" style={styles.searchIconnn} /> */}
          </View>
        </View>
        <View style={styles.top_containerrr}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.subContainerofCat}>
              <View style={styles.ImgsRow1}>
                {categoryTotal
                  .filter(indCat =>
                    [
                      '66cdc48f8c198c3f7c3c3246',
                      '66cdc48e8c198c3f7c3c3243',
                      '66cdc48d8c198c3f7c3c3204',
                    ].includes(indCat._id),
                  )
                  .map((indCat, index) => (
                    <Pressable
                      onPress={() =>
                        navigation.navigate('categoryPage', indCat)
                      }
                      key={index}>
                      <View key={index} style={styles.Containerrr}>
                        <View style={styles.imaggCont}></View>
                        <Image
                          source={{ uri: indCat.mobileImage }}
                          style={{
                            height: responsiveHeight(8.5),
                            width: responsiveWidth(27),
                            position: 'absolute',
                            top: responsiveHeight(1.2),
                            borderRadius: 8,
                          }}
                          resizeMode="stretch"
                        />
                        <View style={styles.nameofItemmm}>
                          <Text style={styles.texttt}>{indCat.name}</Text>
                        </View>
                      </View>
                    </Pressable>
                  ))}
                {categoryTotal
                  .filter(indCat =>
                    [
                      '66cdc48f8c198c3f7c3c324c',
                      '66cdc48f8c198c3f7c3c3249',
                    ].includes(indCat._id),
                  )
                  .map((indCat, index) => (
                    <Pressable
                      onPress={() =>
                        navigation.navigate('categoryPage', indCat)
                      }
                      key={index}>
                      <View
                        key={index}
                        style={{
                          width: responsiveWidth(23),
                          alignItems: 'center',
                          // height:responsiveHeight(8)
                        }}>
                        <View style={styles.imagggg}></View>
                        <Image
                          source={{ uri: indCat.mobileImage }}
                          style={{
                            height: responsiveHeight(7),
                            width: responsiveWidth(12),
                            position: 'absolute',
                            top: responsiveHeight(1.5),
                            borderRadius: 8,
                          }}
                        />
                        <View>
                          <Text
                            style={{
                              color: '#000',
                              textAlign: 'center',
                              fontWeight: '500',
                            }}>
                            {indCat.name}
                          </Text>
                        </View>
                      </View>
                    </Pressable>
                  ))}
              </View>
              {/* 3rd row */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}>
                {categoryTotal.length > 0 &&
                  categoryTotal
                    .filter(
                      indCat =>
                        indCat._id !== '66cdc48f8c198c3f7c3c3246' &&
                        indCat._id !== '66cdc48e8c198c3f7c3c3243' &&
                        indCat._id !== '66cdc48d8c198c3f7c3c3204',
                    )
                    .map((indCat, index) => (
                      <Pressable
                        onPress={() =>
                          navigation.navigate('categoryPage', indCat)
                        }
                        key={index}>
                        <View
                          key={index}
                          style={{
                            width: responsiveWidth(25),
                            alignItems: 'center',
                            marginVertical: responsiveHeight(1),
                          }}>
                          <View style={styles.imagggg}></View>
                          <Image
                            source={{ uri: indCat.mobileImage }}
                            style={{
                              height: responsiveHeight(7),
                              width: responsiveWidth(12),
                              position: 'absolute',
                              top: responsiveHeight(1.5),
                              borderRadius: 8,
                            }}
                          />
                          <View>
                            <Text
                              style={{
                                color: '#000',
                                textAlign: 'center',
                                fontWeight: '500',
                              }}>
                              {indCat.name}
                            </Text>
                          </View>
                        </View>
                      </Pressable>
                    ))}
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default AllCategories;

const styles = StyleSheet.create({
  MainofCategories: {
    height: '100%',
    width: '100%',
    backgroundColor: "#fff"
  },
  NavBarofCat: {
    height: responsiveHeight(7),
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    elevation: 5,
    backgroundColor: '#fff',
    borderColor: '#ccccb3',
  },
  textAndIconn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  searchIconnn: {
    marginLeft: responsiveWidth(10),
    fontSize: responsiveFontSize(2.2),
  },
  catHeadingg: {
    fontSize: responsiveFontSize(2.3),
    fontWeight: '500',
    color: '#000',
  },
  top_containerrr: {
    flex: 1,
    height: responsiveHeight(90),
    width: responsiveWidth(100),
  },
  subContainerofCat: {
    height: responsiveHeight(100),
    width: '100%',
    backgroundColor: '#fff',
    flexDirection: 'column',
    gap: 10,
  },
  ImgsRow1: {
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 1,
    marginTop: responsiveHeight(1),
  },
  imaggCont: {
    borderWidth: 1,
    height: responsiveHeight(11),
    width: responsiveWidth(38),
    borderRadius: 10,
    backgroundColor: '#e0ebeb',
    alignItems: "center",
    justifyContent: "center",
    borderColor: '#e0ebeb',
    marginHorizontal: responsiveWidth(1),
  },
  imaggCont1: {
    borderWidth: 1,
    height: responsiveHeight(10),
    width: responsiveWidth(20),
    borderRadius: 10,
    backgroundColor: '#e0ebeb',
    borderColor: '#e0ebeb',
  },
  nameofItemmm: {
    // borderWidth:2,
    width: responsiveWidth(25),
    alignItems: 'center',
  },
  texttt: {
    textAlign: 'center',
    fontWeight: '500',
    color: '#000',
  },
  Containerrr: {
    alignItems: 'center',
    flexDirection: 'column',
    gap: 5,
    marginHorizontal: responsiveWidth(2),
    width: responsiveWidth(40),
  },
  Containerrr2: {
    // borderWidth:1,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  ImgsRoww: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: responsiveHeight(1),
  },
  imagggg: {
    borderWidth: 2,
    width: responsiveWidth(20),
    height: responsiveHeight(10),
    borderRadius: 10,
    backgroundColor: '#e0ebeb',
    borderColor: '#e0ebeb',
    position: 'relative',
  },
});
