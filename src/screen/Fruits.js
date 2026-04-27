import { Image, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'

import
Icon from 'react-native-vector-icons/MaterialIcons';
import
Icon1 from 'react-native-vector-icons/Ionicons';
import
Icon2 from 'react-native-vector-icons/FontAwesome6';
import
Icon3 from 'react-native-vector-icons/FontAwesome';
import
Icon4 from 'react-native-vector-icons/AntDesign';
import
Icon5 from 'react-native-vector-icons/Entypo';

const Fruits = () => {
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
                            <Text style={styles.forcontent}>Fruits</Text>
                        </View>
                    </View>
                    <View style={styles.fornotfication}>
                        <Icon1 name="notifications" style={styles.fornoti} />
                    </View>
                </View>


            </View>

            <View style={styles.forscrollview} >
                <ScrollView>
                    <View style={styles.insidescroll}>
                        <View style={styles.subflex}>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/orange.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Orange</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>₹35</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/banana.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Banana</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                        <View style={styles.subflex}>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/kiwi.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Kiwi</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/avakado.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Avacado</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                        <View style={styles.subflex}>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/leman.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Lemon</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/strabery.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Strawberry</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                        <View style={styles.subflex}>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/orange.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Orange</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/banana.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Banana</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                        <View style={styles.subflex}>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/kiwi.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Kiwi</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/avakado.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Avacado</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                        <View style={styles.subflex}>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/leman.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Lemon</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.imagecontainer}>
                                <View style={styles.imgess}>
                                    <View style={styles.subcontainer}>
                                        <View style={styles.img1}>
                                            <View style={styles.imageeee}>
                                                <Image source={require('../assets/images/strabery.png')} style={styles.imgsty} />
                                            </View>
                                            <View style={styles.flextoend}>
                                                <View style={styles.conatiner}>
                                                    <Icon4 name="hearto" style={styles.iconlove} />
                                                </View></View>
                                        </View>
                                    </View>
                                    <View style={styles.img2}>
                                        <View>
                                            <Text style={styles.colorcontent}>Strawberry</Text>
                                        </View>

                                        <View style={styles.starcolor}>
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="star" style={styles.starsscolor} />
                                            <Icon4 name="staro" style={styles.starborder} />
                                        </View>
                                        <View>
                                            <Text style={styles.containertext}><Text style={styles.textprice}>$2.99</Text>/KG</Text>
                                        </View>
                                        <View style={styles.forabove}>
                                            <View style={styles.sideplus}>
                                                <Icon5 name="plus" style={styles.plusss} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={{ marginTop: responsiveHeight(5) }}>

                        </View>
                    </View>
                </ScrollView>
            </View>
        </View>
    )
}

export default Fruits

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
    locationcontent: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 25,
    },
    loc: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
    },
    forcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "bold",
        letterSpacing: 1,
    },
    forscrollview: {
        height: responsiveHeight(90),
        width: "100%",
    },
    insidescroll: {
        // height: responsiveHeight(80),
        height: '100%',
        width: "100%",
    },
    imagecontainer: {
        height: responsiveHeight(28),
        width: responsiveWidth(40),
        backgroundColor: "#ffff",
        elevation: 5,
        borderRadius: 10,
    },
    imgess: {
        height: "100%",
        width: "100%",
        borderRadius: 10,
    },
    subcontainer: {
        height: "60%",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    img1: {
        height: "90%",
        width: "90%",
        borderRadius: 15,
        backgroundColor: "#AED1B9"
    },
    imageeee: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    imgsty: {
        width: responsiveWidth(25),
        height: responsiveHeight(9),
        objectFit:"cover",
        alignItems: "center",
        justifyContent: "center"
    },
    iconlove: {
        color: "#009933",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2.6)
    },
    conatiner: {
        height: responsiveHeight(6),
        width: responsiveHeight(6),
        borderWidth: 1,
        borderColor: "#BADEC5",
        borderRadius: responsiveHeight(3),
        backgroundColor: "#BADEC5",
        alignItems: "center",
        justifyContent: "center"

    },
    flextoend: {
        position: "absolute",
        marginLeft: responsiveWidth(25.5),
        marginTop: responsiveHeight(0.5),
        alignItems: "flex-end",
        justifyContent: "flex-end"
    },
    img2: {
        height: "40%",
        width: "100%",
        gap: 6,
        padding: responsiveHeight(1.2)
    },
    colorcontent: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "bold"
    },
    starcolor: {
        alignItems: "center",
        flexDirection: "row",
        gap: 3,
    },
    starsscolor: {
        color: "#e6c300",
        borderColor: "#e6c300"
    },
    starborder: {
        borderColor: "#e6c300",
        color: "#000",
    },
    containertext: {
        fontSize: responsiveFontSize(1.2),
        color: "#000"
    },
    subflex: {
        marginTop: responsiveHeight(1),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-evenly"
    },
    textprice: {
        fontWeight: "bold",
        color: "#009933"
    },
    sideplus: {
        height: responsiveHeight(5),
        width: responsiveHeight(4.5),
        borderWidth: 1,
        marginTop: responsiveHeight(-3.5),
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#009933",
        borderColor: "#009933",
        borderBottomRightRadius: 15,
    },
    plusss: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.2)
    },
    forabove: {
        marginLeft: responsiveWidth(29),
        marginTop:responsiveHeight(0.5)
    }

})