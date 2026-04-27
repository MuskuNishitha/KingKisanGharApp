import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const FillNotifications = () => {
    const navigation = useNavigation()
    return (
        <View>
            <View style={styles.MainOfNotification}>
                <View style={styles.navPartOfNotify}>
                    <View style={styles.NavPart}>
                        <Pressable onPress={() => navigation.goBack()}>
                            <View >
                                <Icon name="arrowleft" style={styles.arrowIcon} />
                            </View>
                        </Pressable>
                        <View>
                            <Text style={styles.textT}>Notifications(3)</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.subContainerofNotify}>
                    <View style={styles.Cardd}>
                        <View style={styles.prodnameanddays}>
                            <Text style={styles.prodnameheading}>Early Acess to The Big Billion Days!!</Text>
                            <View style={styles.dayswithcircle}>
                                <Icon1 name="circle" style={styles.circleIcon} />
                                <Text style={styles.days}>4 days ago</Text>
                            </View>
                        </View>
                        <View style={styles.ImageeandDetailss}>
                            <View style={styles.ImageSide}>
                                <Image source={require('../../../assets/images/notificationimg1.jpeg')} style={styles.img} />
                            </View>
                            <View style={styles.DetailsSide}>
                                <View style={styles.DetailsinSideContainer}>
                                    <Text style={styles.detailsTextt}>Bought by 10k Custmers in the Last 7 days</Text>
                                    <Text style={styles.detailsTextt}>Save Extra ₹2000* on ALL Products!...</Text>
                                </View>
                            </View>
                        </View>

                    </View>
                    {/*  */}
                    <View style={styles.Cardd}>
                        <View style={styles.prodnameanddays}>
                            <Text style={styles.prodnameheading}>Couldn't checkout??</Text>
                            <View style={styles.dayswithcircle}>
                                <Icon1 name="circle" style={styles.circleIcon} />
                                <Text style={styles.days}>4 days ago</Text>
                            </View>
                        </View>
                        <View style={styles.ImageeandDetailss}>
                            <View style={styles.ImageSide}>
                                <Image source={require('../../../assets/images/notificationimage2.jpeg')} style={styles.img} />
                            </View>
                            <View style={styles.DetailsSide}>
                                <View style={styles.DetailsinSideContainer}>
                                    <Text style={styles.detailsTextt}>Fresh and Original Dates 1Kg Combo Pack..is waiting to be your. Hurry, complate your order now!</Text>
                                </View>
                            </View>
                        </View>

                    </View>
                    <View style={styles.Cardd}>
                        <View style={styles.prodnameanddays}>
                            <Text style={styles.prodnameheading}>You Are At Risk!</Text>
                            <View style={styles.dayswithcircle}>
                                <Icon1 name="circle" style={styles.circleIcon} />
                                <Text style={styles.days}>5 days ago</Text>
                            </View>
                        </View>
                        <View style={styles.ImageeandDetailss}>
                            <View style={styles.ImageSide}>
                                <Image source={require('../../../assets/images/notificationimg3.jpeg')} style={styles.img} />
                            </View>
                            <View style={styles.DetailsSide}>
                                <View style={styles.DetailsinSideContainer}>
                                    <Text style={styles.detailsTextt}>Shop & Retain your Early Access Benfit. Check Plus Status <Icon name="right" style={styles.Icon} /></Text>
                                </View>
                            </View>
                        </View>

                    </View>
                </View>
            </View>
        </View>
    )
}

export default FillNotifications

const styles = StyleSheet.create({
    MainOfNotification: {
        height: '100%',
        width: '100%',
        backgroundColor: '#f0f5f5'
    },
    navPartOfNotify: {
        // borderWidth:2,
        // height:res
        height: responsiveHeight(8),
        width: '100%',
        backgroundColor: '#fff',
        padding: responsiveWidth(4),
        // alignItems:'center'

    },
    textT: {
        color: '#000',
        fontSize: responsiveFontSize(2.5),
        fontWeight: '600'
    },
    arrowIcon: {
        color: '#000',
        fontSize: responsiveFontSize(3)
    },
    NavPart: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    subContainerofNotify: {
        // borderWidth:2,
        height: responsiveHeight(90),
        padding: responsiveWidth(3),
        flexDirection: 'column',
        gap: 10,

    },
    Cardd: {
        // borderWidth:1,
        height: responsiveHeight(23),
        backgroundColor: "#fff",
        borderRadius: 5,
        padding: responsiveWidth(4),
        flexDirection: 'column',
        gap: 5,
        elevation: 5,
        // backgroundColor:'#fff'
    },
    prodnameanddays: {
        // borderWidth:2,
    },
    prodnameheading: {
        color: '#000',
        fontSize: responsiveFontSize(2.3),
        fontWeight: '600'
    },
    days: {
        color: '#8c8c8c',
        fontWeight: '500'
    },
    circleIcon: {
        color: '#e60000',
        fontSize: responsiveFontSize(1.2)
    },
    dayswithcircle: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,

    },
    ImageeandDetailss: {
        // borderWidth:2,
        height: responsiveHeight(14),
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    ImageSide: {
        width: responsiveWidth(23),
        // borderWidth:2,
        height: responsiveHeight(13),
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center'
    },
    DetailsSide: {
        width: responsiveWidth(58),
        // borderWidth:2,
        alignItems: 'center',
        justifyContent: 'center'
        // flexDirection:'column',
        // gap:5,
    },
    DetailsinSideContainer: {
        // borderWidth:2,
        flexDirection: 'column',
        gap: 3,
        height: responsiveHeight(11.5)
    },
    detailsTextt: {
        color: '#000',
        fontSize: responsiveFontSize(1.9),
        fontWeight: '400'
    },
    img: {
        width: responsiveWidth(20),
        height: responsiveHeight(11.5),
        borderRadius: 5,
    }
})