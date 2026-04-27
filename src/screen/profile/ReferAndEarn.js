
import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import {
    responsiveHeight,
    responsiveWidth,
} from "react-native-responsive-dimensions";

const ReferAndEarn = () => {
    return (
        <View>
            <View>
                <View style={styles.mainContainer}>
                    <View style={styles.Container}>

                        <View style={styles.TextContainer}>
                            <Text style={styles.TextHead}>Refer & Earn</Text>
                            <Text style={styles.Text}>
                                Invite family and friends to earn cashbacks.
                            </Text>
                        </View>
                        <View style={styles.ImgContainer}>
                            <Image
                                source={require("../../../assets/images/chat1.png")}
                                style={styles.Image}
                            />
                        </View>
                    </View>

                    <View style={styles.belowContainer}>
                        <View style={styles.SliderButton}>
                            <Text
                                style={{
                                    fontWeight: "500",
                                    fontSize: Platform.OS == "ios" ? 14 : 14,
                                    color: Platform.OS == "ios" ? "#fff" : "#fff",
                                }}
                            >
                                Invite friends
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default ReferAndEarn

const styles = StyleSheet.create({
    mainContainer: {
        marginVertical: 10,
        elevation: 0.5,
    },
    Container: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 15,
        marginHorizontal: 10,


    },
    ImgContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    Image: {
        height: Platform.OS == "ios" ? responsiveHeight(10) : responsiveHeight(10),
        width: Platform.OS == "ios" ? responsiveWidth(22) : responsiveWidth(20),
    },
    TextContainer: {


    },
    TextHead: {
        color: "#000",
        fontSize: 16,
        textAlign: "left",
        paddingVertical: Platform.OS == "ios" ? 5 : 5,
        fontWeight: "500",
    },
    Text: {
        color: "#000",
        fontSize: 13,
        textAlign: "left",
        paddingVertical: Platform.OS == "ios" ? 5 : 5,
        fontWeight: "400",
    },
    belowContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 12,
        marginVertical: 10,
    },
    SliderButton: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        padding: Platform.OS == "ios" ? 10 : 10,
        backgroundColor: Platform.OS == "ios" ? "#009933" : "#009933",
        shadowColor: Platform.OS == "ios" ? "grey" : "grey",
        shadowOpacity: Platform.OS == "ios" ? 0.3 : 4,
        shadowRadius: Platform.OS == "ios" ? 2 : 4,
        shadowOffset:
            Platform.OS == "ios" ? { width: 1, height: 1 } : { width: 1, height: 1 },
        borderRadius: 5,
    },
});