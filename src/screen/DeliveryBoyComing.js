import { Image, ImageBackground, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import
Icon from 'react-native-vector-icons/MaterialIcons';
import
Icon1 from 'react-native-vector-icons/Feather';
import
Icon2 from 'react-native-vector-icons/AntDesign';

const DeliveryBoyComing = () => {
    return (
        <View>
            <StatusBar backgroundColor="transparent" translucent barStyle={"light-content"}></StatusBar>
            <View style={styles.forlocationheight}>
                <ImageBackground source={require('../assets/images/mapandlocation.jpg')} style={styles.imagess}>
                    <View style={styles.subconatiner}>
                        <View style={styles.forarrow}>
                            <Icon name="arrow-back-ios" style={styles.forarrowinside} />
                        </View>
                        <View style={styles.downcontent}>
                            <View style={styles.totalmar}>
                                <View>
                                    <Text style={styles.currentstates}>Delivery boy is Coming</Text>
                                </View>
                                <View>
                                    <Text style={styles.toreach}>Estimated arriving at 9:30AM - 10.10AM</Text>
                                </View>
                            </View>
                            <View style={styles.roundcontent}>

                                <View style={styles.subround}>
                                    <View style={styles.forsomefor}>
                                        <View>
                                            <Icon2 name="checkcircle" style={styles.iconssteps} />
                                        </View>
                                        <View>
                                            <Text style={styles.stepsName}>Accepted</Text>
                                        </View>
                                    </View>
                                    <View style={styles.forsomefor}>
                                        <View style={styles.underlinefor}></View>
                                    </View>
                                    <View style={styles.forsomefor}>
                                        <View>
                                            <Icon2 name="checkcircle" style={styles.iconssteps} />
                                        </View>
                                        <View><Text style={styles.stepsName}>PickUp</Text></View>
                                    </View>
                                    <View style={styles.forsomefor}>
                                        <View style={styles.underlinefor}></View>
                                    </View>
                                    <View style={styles.forsomefor}>
                                        <View>
                                            <Icon1 name="circle" style={styles.iconssteps} />
                                        </View>
                                        <View><Text style={styles.stepsName}>Delivered</Text></View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.fordown}>
                                <View>
                                    <Image source={require('../assets/images/usericon.jpeg')} style={styles.forcirecleimage} />
                                </View>
                                <View style={styles.conatinerrr}>
                                    <Text style={styles.content}>Tanzir Fahad.....</Text>
                                    <Text style={styles.superShop}>Delivery Boy</Text>
                                </View>
                                <View style={styles.circlemeddage}>
                                    <Icon name="message" style={styles.icon1} />
                                </View>
                                <View style={styles.circleforcall}>
                                    <Icon1 name="phone-call" style={styles.icons2} />
                                </View>
                            </View>
                        </View>
                    </View>
                </ImageBackground>
            </View>

        </View>
    )
}

export default DeliveryBoyComing

const styles = StyleSheet.create({
    forlocationheight: {
        height: "100%",
        width: "100%",

    },
    subbutton: {
        height: "100%",
        width: "100%",
        backgroundColor: "#fff"
    },
    imagess: {
        height: "100%",
        width: "100%"
    },
    subconatiner: {
        height: "100%",
        width: "100%"
    },
    forarrow: {
        height: responsiveHeight(4),
        width: responsiveHeight(4),
        borderRadius: responsiveHeight(2),
        backgroundColor: "#009933",
        margin: responsiveHeight(2.5),
        marginTop: responsiveHeight(6),
        alignItems: "center",
        justifyContent: "center"
    },
    downcontent: {
        height: responsiveHeight(40),
        width: "100%",
        // marginTop: responsiveHeight(49),
        backgroundColor: "#ffff",
        position: "absolute",
        bottom: 0,
        // borderRadius:40,
        borderTopEndRadius: 40,
        borderTopStartRadius: 40,
        elevation: 19,
    },
    forarrowinside: {
        color: "#ffff",
        alignItems: "center",
        justifyContent: "center",
        fontSize: responsiveFontSize(2.2)
    },
    totalmar: {
        margin: responsiveHeight(3),
    },
    currentstates: {
        color: "#000",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2.3),
    },
    toreach: {
        color: "#000",
        fontWeight: "300",
        paddingTop: responsiveHeight(0.5),
        fontSize: responsiveFontSize(1.9),
    },
    roundcontent: {
        height: responsiveHeight(12),
        width: "100%",
        backgroundColor: "red"
    },
    fordown: {
        height: "40%",
        width: "100%",
        borderTopWidth: 1,
        alignItems: "center",
        flexDirection: "row",
        borderColor: "#cccccc",
        justifyContent: "space-evenly",
    },

    forcirecleimage: {
        height: responsiveHeight(10),
        width: responsiveHeight(10),
        borderRadius: responsiveHeight(5)
    },
    content: {
        color: "#000",
        fontSize: responsiveFontSize(2.1),
        fontWeight: "500"
    },
    superShop: {
        fontSize: responsiveFontSize(1.8),
        color: "#000"
    }, circlemeddage: {
        height: responsiveHeight(6),
        width: responsiveHeight(6),
        borderRadius: responsiveHeight(3),
        backgroundColor: "#A6D5B5",
        alignItems: "center",
        justifyContent: "center"
    },
    circleforcall: {
        height: responsiveHeight(6),
        width: responsiveHeight(6),
        borderRadius: responsiveHeight(3),
        backgroundColor: "#A6D5B5",
        alignItems: "center",
        justifyContent: "center"
    },
    icon1: {
        fontSize: responsiveFontSize(2.3),
        color: "#009933",
    },
    icons2: {
        fontSize: responsiveFontSize(2.3),
        color: "#009933",
    },
    roundcontent: {
        height: responsiveHeight(12),
        width: "100%",
        alignItems: "center"

    },
    subround: {
        height: "100%",
        width: "90%",
        flexDirection: "row",
        justifyContent: "space-between"

    },
    forsomefor: {
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    underlinefor: {
        height: responsiveHeight(0.4),
        width: responsiveWidth(20),
        color: "#009933",
        marginTop: responsiveHeight(-4),
        backgroundColor: "#009933"
    },
    iconssteps: {
        color: "#009933",
        fontSize: responsiveFontSize(2.5)
    },
    stepsName: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
})