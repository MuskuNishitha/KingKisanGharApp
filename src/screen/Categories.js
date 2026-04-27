import { ScrollView, StyleSheet, Image, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'

const Categories = () => {
    return (
        <View>
            <View style={styles.subcategoriess}>
                <View style={styles.popularfor}>
                    <View style={styles.popularsub}>
                        <View><Text style={styles.popular}>Popular</Text></View>
                        <View style={styles.conatinertoflex}>
                            <ScrollView horizontal={true} showsHorizontalScrollIndicator={true}>
                                <View style={styles.scrollrelatedpro}>
                                    <View style={styles.subcategoriesCard}>
                                        <View><Text style={styles.contentcat}>Dry fruits and</Text></View>
                                        <View style={styles.imgcont}>
                                            <Image source={require('../../assets/images/images.jpg')} style={styles.imagecontent}></Image>
                                        </View>
                                    </View>
                                    <View style={styles.subcategoriesCard}>
                                        <View><Text style={styles.contentcat}>Dry fruits and</Text></View>
                                        <View style={styles.imgcont}>
                                            <Image source={require('../../assets/images/images.jpg')} style={styles.imagecontent}></Image>
                                        </View>
                                    </View>
                                    <View style={styles.subcategoriesCard}>
                                        <View><Text style={styles.contentcat}>Dry fruits and</Text></View>
                                        <View style={styles.imgcont}>
                                            <Image source={require('../../assets/images/images.jpg')} style={styles.imagecontent}></Image>
                                        </View>
                                    </View>
                                    <View style={styles.subcategoriesCard}>
                                        <View><Text style={styles.contentcat}>Dry fruits and</Text></View>
                                        <View style={styles.imgcont}>
                                            <Image source={require('../../assets/images/images.jpg')} style={styles.imagecontent}></Image>
                                        </View>
                                    </View>
                                </View>
                            </ScrollView>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default Categories

const styles = StyleSheet.create({
    subcategoriess: {
        height: responsiveHeight(40),
        width: responsiveWidth(100),
    },
    popularfor: {
        height: responsiveHeight(38),
        width: "100%",
    },
    popular: {
        fontSize: responsiveFontSize(2.1),
        color: "#000",
        padding: responsiveHeight(1.3),
        fontWeight: "600"
    },
    conatinertoflex: {
        height: responsiveHeight(50),
        width: "100%",
    },
    scrollrelatedpro: {
        height: "100%",
        width: "100%",
        flexDirection: "row",
        gap: 15,
    },
    subcategoriesCard: {
        height: responsiveHeight(30),
        width: responsiveWidth(49),
        backgroundColor: "#b8f9ec",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        elevation: 5,
    },
    contentcat: {
        fontSize: responsiveFontSize(2.3),
        textAlign: "center",
        color: "#000",
        fontWeight: "600"
    },
    imgcont: {
        height: responsiveHeight(26),
        width: responsiveWidth(49),
        alignItems: "center",
        justifyContent: "center",
    },
    imagecontent: {
        height: responsiveHeight(20),
        width: responsiveWidth(40),
    }
})