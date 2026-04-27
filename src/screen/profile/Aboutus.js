import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Icon1 from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/FontAwesome';
import {
    responsiveFontSize,
    responsiveHeight,
    responsiveScreenFontSize,
    responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';

const Aboutus = () => {
    const navigation = useNavigation()
    return (
        <View>
            <View style={styles.MainTermsandConditions}>
                <View style={styles.subTermsandConditions}>
                    <View style={styles.HeadingPartt}>
                        <Pressable onPress={() => navigation.goBack()}>
                            <View>
                                <Icon1 name="arrowleft" style={styles.ArrowIcon} />
                            </View>
                        </Pressable>
                        <Text style={styles.headingText}>About Us</Text>
                    </View>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.EntireContentContainerr}>
                            <View style={styles.imageContainer}>
                                <Image source={require('../../../assets/images/aboutus.jpg')} style={styles.img_about} />
                            </View>
                            <View style={styles.aboveconatiner}>
                                <View style={styles.container}>
                                    <View>
                                        <Text style={styles.aboutus}>About Us</Text>
                                    </View>
                                    <View>
                                        <Text style={styles.aboutkkgapp}>What is kingkisanghar.com</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.subcontent}>
                                <View style={styles.containerside}>
                                    <Text style={styles.kincontent}>Kingkisanghar.com is an initiative by two Engineer brothers pass out from National Institute of Technology ( NIT ) and GIET and having vast experience of service industry. The aim of kingkisanghar.com is to provide world class service to the people of Hyderabad for their Food & Grocery needs at their door step.</Text>
                                </View>
                            </View>
                            <View style={styles.subcontent}>
                                <View style={styles.containerside}>
                                    <Text style={styles.kincontent}>kingkisanghar.com is Hyderabad online food and grocery store. With over 5,000 products and over 500 brands in our catalogue you will find everything you are looking for. Right from fresh Fruits and Vegetables, Rice and Dals, Spices and Seasonings to Packaged products, Beverages, Beauty & hygiene, Party, Stationary and Pooja needs, Personal care products, Meats & Fish – we have it all. Choose from a wide range of options in every category, exclusively handpicked to help you find the best quality available at the lowest prices. Select a time slot for delivery and your order will be delivered right to your doorstep. we are a purely internet based company and do not have any brick and mortar stores. You can pay online using your debit / credit card, Internet banking, Payment wallet (Paytm, google pay, Phone pay etc) while ordering or by cash on delivery or by credit/ debit card, payment wallet at the time of delivery. We guarantee on time delivery, and the best quality!</Text>
                                </View>
                            </View>

                            <View style={styles.freedelivery}>
                                <View>
                                    <Text style={styles.topcontent}>GST registration number of kingkisanghar.com.</Text>
                                </View>
                                <View style={styles.subcontainmer}>
                                    <View style={styles.subtext}>
                                        <Icon2 name="circle" style={styles.circleicon} />
                                        <Text style={styles.textcolorsub}>Free Delivery For Order Over ₹500</Text>
                                    </View>
                                    <View style={styles.subtext}>
                                        <Icon2 name="circle" style={styles.circleicon} />
                                        <Text style={styles.textcolorsub}>Every Fresh Products</Text>
                                    </View>
                                    <View style={styles.subtext}>
                                        <Icon2 name="circle" style={styles.circleicon} />
                                        <Text style={styles.textcolorsub}>Daily Mega Discounts</Text>
                                    </View>
                                    <View style={styles.subtext}>
                                        <Icon2 name="circle" style={styles.circleicon} />
                                        <Text style={styles.textcolorsub}>Best Price On The Market</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={{ marginTop: responsiveHeight(2) }}>

                            </View>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </View>

    )
}

export default Aboutus

const styles = StyleSheet.create({

    MainTermsandConditions: {
        height: '100%',
        width: '100%',
        backgroundColor: '#ffff',
    },
    subTermsandConditions: {
        height: '100%',
        width: '100%',
        flexDirection: 'column',
    },
    EntireContentContainerr: {
        width: '100%',
        // height: responsiveHeight(100),
        flexDirection: 'column',
        gap: 10,
    },
    HeadingPartt: {
        alignItems: 'center',
        height: responsiveHeight(8),
        padding: responsiveWidth(2.5),
        flexDirection: 'row',
        gap: 60,
        width: '100%',
        backgroundColor: "#fff",
        elevation: 6,
    },
    ArrowIcon: {
        fontSize: responsiveFontSize(2.9),
        color: '#000',
    },
    headingText: {
        width: '50%',
        textAlign: 'center',
        fontSize: responsiveFontSize(2.2),
        fontWeight: 'bold',
        color: '#000',
    },
    subcontent: {
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center"
    },
    containerside: {
        width: responsiveWidth(95),
        alignItems: "center",
        justifyContent: "center"
    },
    kincontent: {
        color: "#000",
        fontSize: responsiveFontSize(1.7),
        fontWeight: "400"
    },
    aboutkkgapp: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.8)
    },

    aboveconatiner: {
        width: responsiveWidth(100),
        justifyContent: "center",
        height: responsiveHeight(10),
        paddingLeft: responsiveWidth(2),
    },
    container: {
        width: responsiveWidth(95),
        gap: 10,
    },
    aboutus: {
        color: "#000",
        fontWeight: "500",
        fontSize: responsiveFontSize(1.8)
    },
    imageContainer: {
        height: responsiveHeight(40),
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center"
    },
    img_about: {
        height: responsiveHeight(40),
        width: responsiveWidth(95),
        borderTopRightRadius: 30,
        borderBottomLeftRadius: 30,
    },
    freedelivery: {
        paddingLeft: responsiveWidth(2)
    },
    topcontent: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "600"
    },
    subcontainmer: {
        paddingTop: responsiveHeight(1),
        paddingLeft: responsiveWidth(2),
        gap: 5,
    },
    subtext: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    circleicon: {
        color: "#009933"
    },
    textcolorsub: {
        color: "#000",
        fontSize: responsiveFontSize(1.7)
    }

})