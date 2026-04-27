import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'

const BannerImage = () => {
    return (
        <View>
            <View>
                <View style={styles.conatinerrr}>
                    <Image source={require('../../../assets/images/bannerr.png')} style={styles.bannerimage} />
                </View>
            </View>
        </View>
    )
}

export default BannerImage

const styles = StyleSheet.create({
    conatinerrr: {
        height: responsiveHeight(26),
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
    },
    bannerimage: {
        height: responsiveHeight(25),
        width: responsiveWidth(97),
        resizeMode: "center",
        borderRadius: 25,
    }
})