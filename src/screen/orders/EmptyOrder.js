import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
const EmptyOrder = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.totalempty}>
      <View style={styles.headerpart}>
        <Pressable onPress={() => navigation.goBack()}>
          <View style={styles.arrow}>
            <Icon name="arrowleft" style={styles.arrowcolor} />
          </View>
        </Pressable>
        <View>
          <Text style={styles.ordertext}>Your Orders</Text>
        </View>
      </View>
      <View style={styles.order_Empty}>
        <View style={styles.subcontainer}>
          <View style={styles.subplace}>
            <View style={styles.lottiani}>
              <Image source={require('../../../assets/images/emptyorderimg.jpeg')} style={styles.imgempty} />
            </View>
            <View style={styles.oopsyou}>
              <Text style={styles.emptyorders}>Oops, You haven't placed an Order yet</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}

export default EmptyOrder

const styles = StyleSheet.create({
  totalempty: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: "#fff"
  },
  headerpart: {
    width: responsiveWidth(100),
    height: responsiveHeight(7.5),
    backgroundColor: "#ffff",
    elevation: 6,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: responsiveWidth(3.5),
    gap: 13,
  },
  arrowcolor: {
    color: "#000",
    fontSize: responsiveFontSize(2.5)
  },
  ordertext: {
    color: "#000",
    fontWeight: "600",
    fontSize: responsiveFontSize(2)
  },
  order_Empty: {
    height: responsiveHeight(90),
    width: responsiveWidth(100),
    alignItems: "center",
    justifyContent: "center"
  },
  subcontainer: {
    height: responsiveHeight(60),
    width: responsiveWidth(90),
    alignItems: "center",
    justifyContent: "center"
  },
  lottiani: {
    height: responsiveHeight(45),
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  imgempty: {
    height: responsiveHeight(35),
    width: responsiveWidth(70)
  },
  subplace: {
    height: responsiveHeight(60),
    width: "100%",
  },
  oopsyou: {
    width: responsiveWidth(88),
    alignItems: "center",
    justifyContent: "center"
  },
  emptyorders: {
    color: "#000",
    fontSize: responsiveFontSize(2.3),
    fontWeight: "600",
    textAlign: "center"
  }

})