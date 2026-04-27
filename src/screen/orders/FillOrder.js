import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon1 from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import moment from 'moment-timezone';

const FillOrder = () => {
  const {clientOrder} = useSelector(store => store.Order);
  const navigation = useNavigation();

  console.log(clientOrder.length, 'clientOrder');

  return (
    <View style={styles.headertop}>
      <View style={styles.headercode}>
        <View style={styles.topheaderss}>
          <Pressable onPress={() => navigation.goBack()}>
            <View>
              <Icon name="arrow-back-ios-new" style={styles.iconcolor} />
            </View>
          </Pressable>
          <View>
            <Text style={styles.ordertext}>Orders</Text>
          </View>
        </View>
      </View>
      <View style={styles.orderscroll}>
        <ScrollView showsVerticalScrollIndicator={true}>
          <View style={styles.ordercontent}>
            <View style={{marginTop: responsiveHeight(1.3)}}>
              {clientOrder.map((item, index) => (
                <View style={styles.cartcontainer1} key={index}>
                  <View style={styles.containerr1}>
                    <View style={styles.imagesconatiner}>
                      <ScrollView
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}>
                        <View style={styles.subconatinerrr}>
                          <View style={styles.imgcon}>
                            {item.OrderProducts.map((indPro, proIndex) => (
                              <View style={styles.imagebox} key={proIndex}>
                                <Image
                                  source={{uri: indPro.ImgUrl}}
                                  style={styles.imgcontne}
                                />
                              </View>
                            ))}
                          </View>
                        </View>
                      </ScrollView>
                    </View>
                    <View style={styles.subcontent1}>
                      <View style={styles.maincontaner}>
                        <View style={styles.orderdel}>
                          <View>
                            <Text style={styles.orderstate}>
                              Name : {item.ClientName}
                            </Text>
                            <Text style={styles.orderstate}>
                              Mobile : {item.Mobile}
                            </Text>
                          </View>
                        </View>
                        <View>
                          <Text style={styles.time_and_Date}>
                            Order Placed :{' '}
                            {moment(item.createdAt)
                              .tz('Asia/Kolkata')
                              .format('DD/MM/YYYY, HH:mm:ss')}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.price_content}>
                        <View>
                          <Text style={styles.orderprcie}>
                            ₹{item.GrandTotal}
                          </Text>
                        </View>
                        <View>
                          <Icon
                            name="keyboard-arrow-right"
                            style={styles.arrow}
                          />
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
            <View style={{marginTop: responsiveHeight(8)}}></View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default FillOrder;

const styles = StyleSheet.create({
  headertop: {
    width: responsiveWidth(100),
    height: responsiveHeight(100),
    backgroundColor: '#e6e6e6',
  },
  headercode: {
    height: responsiveHeight(7.8),
    width: responsiveWidth(100),
    backgroundColor: '#ffff',
    elevation: 5,
  },
  iconcolor: {
    color: '#000',
    fontSize: responsiveFontSize(2.5),
    fontWeight: 'bold',
  },
  ordertext: {
    color: '#000',
    fontSize: responsiveFontSize(2.4),
    fontWeight: '600',
  },
  topheaderss: {
    height: '100%',
    width: responsiveWidth(55),
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: responsiveWidth(2),
    justifyContent: 'space-between',
  },
  orderscroll: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    // backgroundColor: "red"
  },
  ordercontent: {
    height: '100%',
    width: '100%',
  },
  cartcontainer: {
    // width: responsiveWidth(100),
    height: responsiveHeight(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartcontainer1: {
    width: responsiveWidth(100),
    height: responsiveHeight(22.9),
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerr: {
    width: responsiveWidth(95),
    height: responsiveHeight(23),
    backgroundColor: '#fff',

    elevation: 2,
    borderRadius: 10,
  },
  containerr1: {
    width: responsiveWidth(95),
    height: responsiveHeight(21),
    backgroundColor: '#fff',
    elevation: 2,
    borderRadius: 10,
  },
  imagesconatiner: {
    height: responsiveHeight(9),
    width: '100%',
  },
  subcontent: {
    width: '100%',
    height: responsiveHeight(9.5),
    borderBottomWidth: 1,
    borderColor: '#e6e6e6',
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 25,
  },
  subcontent1: {
    width: '100%',
    borderTopWidth: 1,
    borderColor: '#e6e6e6',
    height: responsiveHeight(9),
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 25,
  },
  maincontaner: {
    justifyContent: 'center',
    gap: 5,
  },
  orderdel: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  orderstate: {
    fontSize: responsiveFontSize(2),
    fontWeight: '500',
    color: '#000',
  },
  click: {
    color: '#009933',
    fontSize: responsiveFontSize(1.8),
  },
  clickbrand: {
    color: '#bfbfbf',
    fontSize: responsiveFontSize(1.8),
  },
  price_content: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  time_and_Date: {
    fontSize: responsiveFontSize(1.7),
    color: '#000',
  },
  orderprcie: {
    color: '#000',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.9),
  },
  arrow: {
    fontSize: responsiveFontSize(2.8),
    fontWeight: 'bold',
    color: '#000',
    fontFamily: 'Roboto-Bold',
  },
  subconatinerrr: {
    height: '100%',
    width: '100%',
  },
  imgcon: {
    height: '100%',
    width: '100%',
    flexDirection: 'row',
    paddingTop: responsiveHeight(0.8),
    paddingLeft: responsiveWidth(2),
    gap: 5,
  },
  subcontainer: {
    flexDirection: 'row',
    paddingTop: responsiveHeight(0.8),
    paddingLeft: responsiveWidth(2),
    gap: 5,
  },
  imagebox: {
    height: responsiveHeight(7),
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(17),
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e6e6e6',
  },
  imgcontne: {
    height: responsiveHeight(6),
    width: responsiveWidth(16),
  },
  rateorder: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(5),
  },
  ratetext: {
    color: '#000',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.8),
    letterSpacing: 0.1,
  },
});
