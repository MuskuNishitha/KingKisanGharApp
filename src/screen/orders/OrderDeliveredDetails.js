import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon1 from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/MaterialIcons';
import Icon3 from 'react-native-vector-icons/FontAwesome6';
import Icon4 from 'react-native-vector-icons/Foundation';
import { useNavigation } from '@react-navigation/native';
const OrderDeliveredDetails = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.headerss}>
      <View style={styles.navcontent}>
        <Pressable onPress={() => navigation.goBack()}>
          <View>
            <Icon2 name="arrow-back-ios" style={styles.arrowback} />
          </View>
        </Pressable>
        <View style={styles.conatinerHelp}>
          <View>
            <Icon1 name="message1" style={styles.icons} />
          </View>
          <View>
            <Text style={styles.helptext}>Help</Text>
          </View>
        </View>
      </View>
      <View style={styles.scrollcontent}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.insidescroll}>
            <View style={styles.timedelivered}>
              <View style={styles.flexdelivered}>
                <View style={styles.subdeliv}>
                  <View style={styles.deliveredbox}>
                    <Icon3 name="check" style={styles.checkicon} />
                  </View>
                  <View>
                    <Text style={styles.orderdel}>
                      Order Delivered
                    </Text>
                  </View>
                </View>
                <View style={styles.arrived}>
                  <View>
                    <Text style={styles.arrivedcon}>Arrived In</Text>
                  </View>
                  <View style={styles.timedel}>
                    <Text style={styles.textcolor}>8 MINS</Text>
                  </View>
                </View>
              </View>

            </View>
            <View style={styles.orderedorders}>
              <View style={styles.suborder}>
                <View>
                  <Text style={styles.numberof}>2 items in Order</Text>
                </View>
                <View style={styles.allordered_products}>
                  <View style={styles.orderedNumber}>
                    <View style={styles.subproduct}>
                      <View style={styles.imgcont}>
                        <Image source={require('../../../assets/images/krack.jpeg')} style={styles.imgproducts} />
                      </View>
                      <View style={styles.prodetails}>
                        <View>
                          <Text style={styles.productname}>Parle Krajack Sweet & Saity Crackers</Text>
                        </View>
                        <View style={styles.packnumber}>
                          <Text style={styles.packcquan}>400g</Text>
                          <Text style={styles.packcquan}>1 unit</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.price}>
                      <View>
                        <Text style={styles.sellingprice}>₹250</Text>
                      </View>
                      <View>
                        <Text style={styles.mrpprice}>₹350</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.orderedNumber}>
                    <View style={styles.subproduct}>
                      <View style={styles.imgcont}>
                        <Image source={require('../../../assets/images/krack.jpeg')} style={styles.imgproducts} />
                      </View>
                      <View style={styles.prodetails}>
                        <View>
                          <Text style={styles.productname}>Parle Krajack Sweet & Saity Crackers</Text>
                        </View>
                        <View style={styles.packnumber}>
                          <Text style={styles.packcquan}>400g</Text>
                          <Text style={styles.packcquan}>1 unit</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.price}>
                      <View>
                        <Text style={styles.sellingprice}>₹250</Text>
                      </View>
                      <View>
                        <Text style={styles.mrpprice}>₹350</Text>
                      </View>
                    </View>
                  </View>
                </View>

              </View>
            </View>
            <View style={styles.billing_summary}>
              <View style={styles.inside_billing}>
                <View style={styles.billingtext}>
                  <View>
                    <Icon4 name="book" style={styles.billingicon} />
                  </View>
                  <View>
                    <Text style={styles.billing}>Billing Summary</Text>
                  </View>
                </View>
                <View>
                  <View style={styles.toflex}>
                    <View style={styles.underling}>
                      <Text style={styles.itemcolor}>Item Total & GST</Text>
                    </View>
                    <View style={styles.pricesflex}>
                      <View>
                        <Text style={styles.mrptotal}>₹185.79</Text>
                      </View>
                      <View>
                        <Text style={styles.sellingpricetotal}>₹165.79</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.toflex}>
                    <View style={styles.underling}>
                      <Text style={styles.itemcolor}>Handling Charge</Text>
                    </View>
                    <View style={styles.pricesflex}>
                      <View>
                        <Text style={styles.mrptotal}>₹15</Text>
                      </View>
                      <View>
                        <Text style={styles.sellingpricetotal}>₹5.49</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.toflex}>
                    <View>
                      <Text style={styles.itemcolor}>Delivery Free:Free with Pass</Text>
                    </View>
                    <View style={styles.pricesflex}>
                      <View>
                        <Text style={styles.mrptotal}>₹25</Text>
                      </View>
                      <View>
                        <Text style={styles.sellingpricetotal}>₹0</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.toflex}>
                    <View>
                      <Text style={styles.itemcolor}>KingKisanGhar Pass Membership</Text>
                    </View>
                    <View style={styles.pricesflex}>
                      <View>
                        <Text style={styles.mrptotal}>₹299</Text>
                      </View>
                      <View>
                        <Text style={styles.sellingpricetotal}>₹1</Text>
                      </View>
                    </View>
                  </View>

                </View>
                <View style={styles.flexbill}>
                  <View style={styles.totalbill}>
                    <View>
                      <Text style={styles.total}>Total Bill</Text>
                    </View>
                    <View>
                      <Text style={styles.incl}>incl all taxes and charges</Text>
                    </View>
                  </View>
                  <View style={styles.subbill}>
                    <View style={styles.pricess}>
                      <View>
                        <Text style={styles.mtpprcice}>₹ 542.41</Text>
                      </View>
                      <View>
                        <Text style={styles.seltotal}>₹ 171.27</Text>
                      </View>
                    </View>
                    <View style={styles.savedam}>
                      <Text style={styles.texsaves}>Saved ₹ 350.51</Text>
                    </View>
                  </View>
                </View>
                {/* <View style={styles.subflexednd}>
                  <View style={styles.downloard}>
                    <Text style={styles.downtext}>Download  Invoice</Text>
                  </View>
                </View> */}
              </View>
            </View>
            <View style={styles.order_details}>
              <View>
                <Text style={styles.ordercontent}>Order Details</Text>
              </View>
              <View style={styles.orderdels}>
                <View>
                  <Text style={styles.orderdetails}>Order ID</Text>
                </View>
                <View><Text style={styles.ordernumber}>#77777726622727</Text></View>
              </View>
              <View style={styles.orderdels}>
                <View>
                  <Text style={styles.orderdetails}>Delivered at</Text>
                </View>
                <View><Text style={styles.ordernumber}>
                  kamareddy, Brahmanpally ,1-11/1,Tadwai ,
                  Hyderabad, Telanagana, Hyderabad, Telanagana,
                  Hyderabad, Telanagana
                </Text></View>
              </View>
              <View style={styles.orderdels}>
                <View>
                  <Text style={styles.orderdetails}>Order Placed</Text>
                </View>
                <View><Text style={styles.ordernumber}>22 Jul 2024 , 8:50PM</Text></View>
              </View>
              <View style={styles.orderdels}>
                <View>
                  <Text style={styles.orderdetails}>Order Arrived at</Text>
                </View>
                <View><Text style={styles.ordernumber}>22 Jul 2024 , 8:58PM</Text></View>
              </View>
            </View>
          </View>

        </ScrollView>
      </View>
      <View style={styles.subcontent}>
        <View style={styles.rate_order}>
          <Text style={styles.rateordertext}>Rate Order</Text>
        </View>
        <View style={styles.order_again}>
          <Text style={styles.orderagain_text}>Order Again</Text>
        </View>
      </View>

    </View>
  )
}

export default OrderDeliveredDetails

const styles = StyleSheet.create({
  headerss: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: "#ffff"
  },
  navcontent: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: responsiveHeight(1),
    elevation: 5,
  },
  arrowback: {
    fontSize: responsiveFontSize(2.5),
    color: "#000",
    fontFamily: "Roboto-Bold",
    fontWeight: "bold"
  },
  icons: {
    color: "#000",
    fontSize: responsiveFontSize(2)
  },
  helptext: {
    color: "#000",
    fontSize: responsiveFontSize(1.8)
  },
  conatinerHelp: {
    width: responsiveWidth(18),
    height: responsiveHeight(5),
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    justifyContent: "center",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e6e6e6"
  },
  scrollcontent: {
    height: responsiveHeight(84),
    width: responsiveWidth(100),
  },
  insidescroll: {
    height: "100%",
    width: "100%",
  },
  orderedorders: {
    borderWidth: 1,
    width: responsiveWidth(100),
    borderColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center"


  },
  suborder: {
    marginTop: responsiveHeight(0.6),
    justifyContent: "center",
    width: responsiveWidth(96),
  },
  numberof: {
    color: "#000",
    paddingLeft: responsiveWidth(3),
    fontSize: responsiveFontSize(2),
    fontWeight: "bold"
  },
  orderedNumber: {
    marginTop: responsiveHeight(1.5),
    height: responsiveHeight(8),
    width: responsiveWidth(96),
    backgroundColor: "#ffff",
    borderWidth: 1,
    display: "flex",
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "space-around",
    padding: responsiveWidth(0.8),
    borderColor: "#e6e6e6",
    borderRadius: 5,
    elevation: 1,
  },


  price: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },
  sellingprice: {
    color: "#009933",
    fontSize: responsiveFontSize(1.5),
    fontWeight: "bold"
  },
  mrpprice: {
    color: "#d9d9d9",
    fontSize: responsiveFontSize(1.6),
    fontWeight: "600",
    textDecorationLine: "line-through"
  },
  subproduct: {
    flexDirection: "row",
    gap: 10,
  },
  imgcont: {
    height: responsiveHeight(6.5),
    width: responsiveWidth(15),
    borderWidth: 1,
    borderColor: "#e6ffee",
    backgroundColor: "#ccffdd",
    alignItems: "center",
    justifyContent: "center"

  },
  productname: {
    color: "#000",
    fontSize: responsiveFontSize(1.6),
    fontWeight: "500"
  },
  prodetails: {
    display: "flex",
    justifyContent: "center"
  },
  packcquan: {
    color: "#000",
    fontSize: responsiveFontSize(1.5)
  },
  packnumber: {
    flexDirection: "row",
    gap: 10,
  },
  imgproducts: {
    height: responsiveHeight(5),
    width: responsiveWidth(14),
  },
  timedelivered: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    justifyContent: "center",
    borderBottomWidth: 1,
    borderColor: "#e6e6e6"
  },
  flexdelivered: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: responsiveWidth(2)
  },
  arrived: {
    alignItems: "center",
    gap: 3,
  },
  subdeliv: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  arrivedcon: {
    color: "#000",
    fontSize: responsiveFontSize(1.5)
  },
  timedel: {
    height: responsiveHeight(3.8),
    width: responsiveWidth(18),
    backgroundColor: "#b3ffcc",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center"
  },
  textcolor: {
    color: "#009933",
    fontWeight: "600"
  },
  deliveredbox: {
    height: responsiveHeight(4),
    width: responsiveWidth(9),
    backgroundColor: "#009933",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,

  },
  checkicon: {
    color: "#ffff",
    fontSize: responsiveHeight(1.8),
    fontWeight: "bold"
  },
  orderdel: {
    color: "#000",
    fontWeight: "600",
    fontSize: responsiveFontSize(2)
  },
  
  billing_summary: {
    marginTop: responsiveHeight(1),
    height: responsiveHeight(35),
    width: responsiveWidth(100),
    backgroundColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center"
  },
  inside_billing: {
    height: responsiveHeight(33),
    width: responsiveWidth(100),
    padding: responsiveWidth(2),
    backgroundColor: "#ffff"
  },
  billingtext: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: responsiveHeight(0.6)
  },
  billingicon: {
    color: "#000",
    fontSize: responsiveFontSize(2.5)
  },
  billing: {
    color: "#000",
    fontSize: responsiveFontSize(2.2),
    fontWeight: "500"
  },
  underling: {
    // backgroundColor: "red",
    borderBottomWidth: 1,
    borderStyle: "dotted"
  },
  itemcolor: {
    color: "#000",
    fontWeight: "400",
    fontSize: responsiveFontSize(1.5)
  },
  mrptotal: {
    color: "#cccccc",
    textDecorationLine: "line-through",
    fontSize: responsiveFontSize(1.3),
    fontWeight: "bold"
  },
  pricesflex: {
    flexDirection: "row",
    gap: 5,
  },
  sellingpricetotal: {
    color: "#000",
    fontWeight: "bold",
    fontSize: responsiveFontSize(1.4)
  },
  toflex: {
    marginTop: responsiveHeight(1.1),
    flexDirection: "row",
    padding: responsiveWidth(0.5),
    justifyContent: "space-between"
  },
  totalbill: {
    justifyContent: "center",
  },
  pricess: {
    flexDirection: "row",
    gap: 5,
  },
  flexbill: {
    marginTop: responsiveHeight(1.3),
    borderTopWidth: 1,
    borderStyle: "dotted",
    borderColor: "#e6e6e6",
    height: responsiveHeight(7),
    flexDirection: "row",
    justifyContent: "space-between"
  },
  subbill: {
    alignItems: "flex-end",
    justifyContent: "flex-end"
  },
  total: {
    color: "#000",
    fontWeight: "bold",
    fontSize: responsiveFontSize(1.9)
  },
  incl: {
    color: "#bfbfbf",
    fontWeight: "300",
    fontSize: responsiveFontSize(1.5),
    paddingTop: responsiveHeight(0.5),
  },
  mtpprcice: {
    color: "#bfbfbf",
    textDecorationLine: "line-through",
    fontWeight: "600",
    fontSize: responsiveFontSize(1.5)
  },
  seltotal: {
    color: "#000",
    fontWeight: "bold",
    fontSize: responsiveFontSize(1.7)
  },
  savedam: {
    width: responsiveWidth(20),
    height: responsiveHeight(3),
    backgroundColor: "#b3ffcc",
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveHeight(0.5),
    borderRadius: 5,
  },
  texsaves: {
    color: "#009933",
    fontWeight: "400",
    fontSize: responsiveFontSize(1.2)
  },

  downloard: {
    width: responsiveWidth(25),
    height: responsiveHeight(4),
    backgroundColor: "#ffccff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",

  },
  downtext: {
    color: "#ff33cc",
    fontWeight: "600",
    fontSize: responsiveFontSize(1.2)
  },
  order_details: {
    height: responsiveHeight(33),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    padding: responsiveWidth(2)
  },
  ordercontent: {
    color: "#000",
    fontSize: responsiveFontSize(2.1),
    fontWeight: "bold"
  },
  orderdetails: {
    color: "#cccccc",
    fontSize: responsiveFontSize(1.6),
    fontWeight: "500"
  },
  ordernumber: {
    color: "#000",
    fontSize: responsiveFontSize(1.5),
    fontWeight: "400"
  },
  orderdels: {
    marginTop: responsiveHeight(1),
    marginLeft: responsiveWidth(1),
    justifyContent: "center",
    gap: 3,
  },
  subcontent: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around"
  },
  rate_order: {
    width: responsiveWidth(43),
    height: responsiveHeight(6.6),
    backgroundColor: "#ffff",
    borderWidth: 1,
    borderColor: "#009933",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  rateordertext: {
    color: "#009933",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  order_again: {
    width: responsiveWidth(43),
    height: responsiveHeight(6.6),
    backgroundColor: "#009933",
    borderWidth: 1,
    borderColor: "#009933",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  orderagain_text: {
    color: "#ffff",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "bold",
    letterSpacing: 0.5,
  }

})