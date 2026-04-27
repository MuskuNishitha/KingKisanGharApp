import { Image, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'

const OrderSuccess = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.successs}>
            <ImageBackground source={require('../../../assets/images/forbackground.png')}>
                <View style={styles.tocenter}>
                    <View style={styles.subcontainerrrr}>
                        <View style={styles.videoorjson}>
                            <Image source={require('../../../assets/images/ordersuccess.webp')} style={styles.imagesuccess} />
                        </View>
                        <View>
                            <Text style={styles.OrderSuccess}>Order Succesfully</Text>
                        </View>
                        <View style={styles.tomakecenter}>
                            <Text style={styles.ordertracking}>Your Order #99898767 is Succesfully placed</Text>
                        </View>
                        <View style={{ marginTop: responsiveHeight(2) }}>
                            {/* <View style={styles.tomaketrackcenter}>
                                <View style={styles.btntrack}>
                                    <Text style={styles.textcontent}>Track My Order</Text>
                                </View>
                            </View> */}
                            <View style={styles.tomaketrackcenters}>
                                <Pressable onPress={() => navigation.navigate('homeScreen')}>
                                    <View style={styles.btntrackss}>
                                        <Text style={styles.textcontentss}>Go Back</Text>
                                    </View>
                                </Pressable>
                            </View>
                        </View>

                    </View>
                </View>
            </ImageBackground>
        </View>
    )
}

export default OrderSuccess

const styles = StyleSheet.create({
    successs: {
        width: "100%",
        height: "100%",
        backgroundColor: "#000"
    },
    subcontainerrrr: {
        height: responsiveHeight(60),
        width: "92%",
        backgroundColor: "#ffff",
        borderRadius: 30,
        elevation: 8,
    },
    videoorjson: {
        height: responsiveHeight(25),
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    imagesuccess: {
        height: "100%",
        width: responsiveWidth(50)
    },
    OrderSuccess: {
        fontSize: responsiveFontSize(3.0),
        color: "#000",
        fontWeight: "bold",
        textAlign: "center"
    },
    tocenter: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    tomakecenter: {
        paddingTop: responsiveHeight(2),
        alignItems: "center",
        justifyContent: "center"
    },
    ordertracking: {
        width: "80%",
        textAlign: "center",
        fontSize: responsiveFontSize(1.9),
        // fontWeight: "bold"
        color: "#000"
    },
    btntrack: {
        width: responsiveWidth(62),
        height: responsiveHeight(7),
        backgroundColor: "#009933",
        borderWidth: 1,
        borderColor: "#009933",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 30,
        elevation: 5,

    },
    btntrackss: {
        width: responsiveWidth(62),
        height: responsiveHeight(7),
        backgroundColor: "#ffff",
        borderWidth: 1,
        borderColor: "#009933",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 30,
        elevation: 5,
    },
    textcontent: {
        color: "#ffff",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2)
    },
    textcontentss: {
        color: "#009933",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2)
    },
    tomaketrackcenter: {
        marginTop: responsiveHeight(2),
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    tomaketrackcenters: {
        marginTop: responsiveHeight(2),
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    }
})