
import { Image, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import
Icon from 'react-native-vector-icons/MaterialIcons';
import
Icon1 from 'react-native-vector-icons/Ionicons';
import
Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import
Icon3 from 'react-native-vector-icons/AntDesign'
import
Icon4 from 'react-native-vector-icons/Entypo'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

const CheckoutScreen = () => {
    return (
        <View style={{ backgroundColor: "#ffff", height: "100%" }}>
            <StatusBar
                barStyle="light-content"
                backgroundColor="#009933"
            />
            <View style={styles.fortopcontent}>
                <View style={styles.subcontainerr}>
                    <View style={styles.forroundarrow}>
                        <Icon name="keyboard-arrow-left" style={styles.forarrow} />
                    </View>
                    <View style={styles.locationcontent}>
                        <View>
                            <Text style={styles.forcontent}>Checkout</Text>
                        </View>
                    </View>
                    <View style={styles.fornotfication}>
                        <Icon1 name="notifications" style={styles.fornoti} />
                    </View>
                </View>


            </View>
            <View style={styles.forabovecart}>
                <View style={styles.addresspage}>
                    <View style={styles.toflex}>
                        <View>
                            <Text style={styles.foraddresss}>Address</Text>
                        </View>
                        <View>
                            <Text style={styles.addneww}>Add New</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.topcenteraddress}>
                    <View style={styles.addressub}>
                        <View style={styles.subside}>
                            <View>
                                <Icon3 name="checkcircle" style={styles.forcirclegreen} />
                            </View>
                            <View style={styles.subaddressscon}>
                                <Text style={styles.namefor}>
                                    Home
                                </Text>
                                <Text style={styles.subaddress}>
                                    House 10.Road 5, Block J Barindhara ,Dhaka ,1212
                                </Text>
                            </View>
                        </View>
                        <View>
                            <Icon2 name="pencil-outline" style={styles.foredit} />
                        </View>

                    </View>

                    <View style={styles.addressub}>
                        <View style={styles.subside}>
                            <View>
                                <Icon4 name="circle" style={styles.forcirclegreennormalcircle} />
                            </View>
                            <View style={styles.subaddressscon}>
                                <Text style={styles.namefor}>
                                    Office
                                </Text>
                                <Text style={styles.subaddress}>
                                    Apartment B3,House 25 , Road  10, Banani Dhaka
                                </Text>
                            </View>
                        </View>
                        <View>
                            <Icon2 name="pencil-outline" style={styles.foredit} />
                        </View>

                    </View>


                </View>
                <View style={styles.forpayment}>
                    <View style={styles.addresspage}>
                        <View style={styles.toflex}>
                            <View>
                                <Text style={styles.foraddresss}>Payment</Text>
                            </View>
                            <View>
                                <Text style={styles.addneww}>Add New</Text>
                            </View>
                        </View>
                    </View>


                    <View style={styles.cardabove}>
                        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                            <View style={styles.belowcard}>
                                <View style={styles.forcardsty}>
                                    <View style={styles.topimage}>
                                        <View>
                                            <Image source={require('../assets/images/masktercard.png')} style={styles.forcard}></Image>
                                        </View>
                                    </View>
                                    <View style={styles.totalimage}>
                                        <View>
                                            <Text style={styles.cardnamee}>Maskter card</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.cardnumber}>**** **** 2323</Text>
                                        </View>
                                        <View>
                                            <Icon3 name="checkcircle" style={styles.forcirclegreen} />
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.forcardsty}>
                                    <View style={styles.topimage}>
                                        <View>
                                            <Image source={require('../assets/images/visacard.jpeg')} style={styles.forcard}></Image>
                                        </View>
                                    </View>
                                    <View style={styles.totalimage}>
                                        <View>
                                            <Text style={styles.cardnamee}>Visa Card</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.cardnumber}>**** **** 2323</Text>
                                        </View>
                                        <View>
                                            <Icon4 name="circle" style={styles.forcirclegreennormalcircle} />
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.forcardsty}>
                                    <View style={styles.topimage}>
                                        <View>
                                            <Image source={require('../assets/images/masktercard.png')} style={styles.forcard}></Image>
                                        </View>
                                    </View>
                                    <View style={styles.totalimage}>
                                        <View>
                                            <Text style={styles.cardnamee}>Masktercard</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.cardnumber}>**** **** 2323</Text>
                                        </View>
                                        <View>
                                            <Icon3 name="checkcircle" style={styles.forcirclegreen} />
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </View>
            <View style={styles.forbelowcart}>
                <View style={styles.conatinerrr}>
                    <View style={styles.indisde}>
                        <View style={styles.subcont}>
                            <View>
                                <Text style={styles.fortotalpr}>Total Price</Text>
                            </View>
                            <View>
                                <Text style={styles.forpruice}>$2.99</Text>
                            </View>
                        </View>
                        <View style={styles.addtocart}>
                            <Text style={styles.addcart}>Payment</Text>
                        </View>
                    </View>
                </View>
            </View>



        </View>
    )
}

export default CheckoutScreen

const styles = StyleSheet.create({
    fortopcontent: {
        width: "100%",
        height: responsiveHeight(10),
        backgroundColor: "#009933"
    },
    subcontainerr: {
        height: responsiveHeight(12),
        flexDirection: "row",
        alignItems: "center",
        padding: responsiveWidth(4),
        justifyContent: "space-between"
    },
    forroundarrow: {
        height: responsiveHeight(4),
        width: responsiveHeight(4),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: responsiveHeight(4.5),
        borderWidth: 1,
        borderColor: "#4dffa6",
        backgroundColor: '#80ff80'

    },
    forarrow: {
        color: "#fff",
        fontSize: responsiveFontSize(2.9),
    },
    fornotfication: {
        height: responsiveHeight(4),
        width: responsiveHeight(4),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: responsiveHeight(4.5),
        borderWidth: 1,
        borderColor: "#4dffa6",
        backgroundColor: '#80ff80'
    },
    fornoti: {
        color: "#fff",
        fontSize: responsiveFontSize(2.9),
    },
    forcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "bold",
        letterSpacing: 1,
    },
    forabovecart: {
        width: "100%",
        height: responsiveHeight(80),
    },
    toflex: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(3),

    },
    foraddresss: {
        fontSize: responsiveFontSize(2),
        fontWeight: "bold",
        color: "#000",
    },
    addneww: {
        fontSize: responsiveFontSize(1.6),
        fontWeight: "bold",
        color: "#009933",
    },
    topcenteraddress: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    addressub: {
        width: "93%",
        height: responsiveHeight(11),
        // borderWidth: 1,
        borderColor: "#cccccc",
        backgroundColor: "#ffffff",
        borderRadius: 10,
        elevation: 5,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    subside: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
    },
    forcirclegreen: {
        color: "#009933",
        fontSize: responsiveFontSize(2)
    },
    forcirclegreennormalcircle: {
        color: "#000",
        fontSize: responsiveFontSize(2)
    },
    subaddressscon: {
        paddingLeft: responsiveWidth(1),

    },
    namefor: {
        color: "#000",
        paddingLeft: responsiveWidth(1.4),
        fontSize: responsiveFontSize(2),
        fontWeight: "600"
    },
    subaddress: {
        color: "#000",
        width: "90%",
        paddingLeft: responsiveWidth(1.4),
        fontSize: responsiveFontSize(1.7)
    },
    foredit: {
        color: "#000",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "600"
    },
    forbelowcart: {
        height: "100%",
        width: "100%",
        elevation: 5,
    },
    conatinerrr: {
        height: "100%",
        width: "100%",
        position: "static",
        bottom: 0,

    },
    indisde: {
        height: responsiveHeight(9),
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row"
    },
    subcont: {
        height: "100%",
        width: "40%",
        justifyContent: "center",
        gap: 10,
        paddingLeft: responsiveWidth(2),
    },
    fortotalpr: {
        color: "#000",
        fontSize: responsiveFontSize(2)
    },
    forpruice: {
        fontSize: responsiveFontSize(2),
        fontWeight: "bold",
        color: "#009933"
    },
    addtocart: {
        height: responsiveHeight(6),
        width: "58%",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 30,
        borderWidth: 1,
        backgroundColor: "#009933",
        borderColor: "#009933"
    },
    addcart: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.1),
        fontWeight: "bold"
    },
    forpayment: {
        marginTop: responsiveHeight(2),
    },
    cardabove: {
        width: "100%",
        height: responsiveHeight(28),
    },
    belowcard: {
        height: "100%",
        width: "100%",
        marginLeft:responsiveWidth(0.8),
        gap: 9,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    }, forcardsty: {
        height: responsiveHeight(25),
        width: responsiveWidth(40),
        backgroundColor: "#ffff",
        elevation: 5,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    topimage: {
        marginTop: responsiveHeight(1.2),
        height: responsiveHeight(11),
        backgroundColor: "#A6D5B5",
        width: "95%",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    cardnamee: {
        fontSize: responsiveFontSize(1.9),
        color: "#000",
        fontWeight: "bold"
    },
    cardnumber: {
        fontSize: responsiveFontSize(1.9),
        color: "#000",
    },
    totalimage: {
        height: responsiveHeight(14),
        borderTopWidth: 1,
        width: "100%",
        alignItems: "center",
        gap: 5,
        justifyContent: "center",
        borderColor: "#e6e6e6",
        marginTop: responsiveHeight(0.5)
    },
    forcard: {
        height: responsiveHeight(8),
        width: responsiveWidth(20),
        borderRadius: 10,
    }

})

