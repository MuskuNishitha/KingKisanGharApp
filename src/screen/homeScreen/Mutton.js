import {
    Image,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
    responsiveFontSize,
    responsiveHeight,
    responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon1 from 'react-native-vector-icons/Ionicons';
import Icon2 from 'react-native-vector-icons/FontAwesome6';
import Icon5 from 'react-native-vector-icons/Entypo';
import Icon3 from 'react-native-vector-icons/FontAwesome';
import Icon4 from 'react-native-vector-icons/AntDesign';
import RBSheet from 'react-native-raw-bottom-sheet';

import { useDispatch, useSelector } from 'react-redux';
import { Baseurl } from '../../../config/BaseUrl';
import axios from 'axios';
import { addtoCart, decrementCart } from '../../redux/cart/CartSlice';
import { useNavigation } from '@react-navigation/native';
import AnimatedLoader from '../AnimatedLoader';

const Mutton = () => {
    return (
        <View>
            <View>
                <View style={styles.popularfor}>
                    {hotProductLoading === false ? (
                        <>
                            <View style={styles.popularsub}>
                                <View>
                                    <Text style={styles.popular}>{category.name} </Text>
                                </View>
                                <View style={styles.conatinertoflex}>
                                    <ScrollView
                                        horizontal={true}
                                        showsHorizontalScrollIndicator={false}>
                                        <View style={styles.scrollrelatedpro}>
                                            {hotProducts &&
                                                hotProducts.slice(0, 12).map((product, index) => (
                                                    <Pressable
                                                        onPress={() =>
                                                            navigation.navigate('productDetails', product)
                                                        }
                                                        key={index}>
                                                        <View style={styles.imagecontainer}>
                                                            {product.PackSizes.map((pack, packIndex) =>
                                                                pack.Pri === true ? (
                                                                    <View key={packIndex}>
                                                                        <View
                                                                            style={styles.percentagecontainer}
                                                                        >
                                                                            <Text style={styles.dicountpercentage}>
                                                                                {pack.Discount}% off
                                                                            </Text>
                                                                        </View>
                                                                        <View style={styles.imgess}>
                                                                            <View style={styles.subcontainerssssssss}>
                                                                                <View style={styles.img1}>
                                                                                    <View style={styles.imageeee}>
                                                                                        <Image
                                                                                            source={{ uri: pack.ImgUrlDesk }}
                                                                                            style={styles.imgsty}
                                                                                        />
                                                                                    </View>
                                                                                </View>
                                                                            </View>
                                                                            <View style={styles.img2}>
                                                                                <View>
                                                                                    <View>
                                                                                        <Text style={styles.colorcontent}>
                                                                                            {product.ItemName.length > 10
                                                                                                ? product.ItemName.substring(
                                                                                                    0,
                                                                                                    10,
                                                                                                ) + '...'
                                                                                                : product.ItemName}
                                                                                            {/* {product.ItemName} */}
                                                                                        </Text>
                                                                                    </View>
                                                                                </View>
                                                                                <View style={styles.normalbold}>
                                                                                    <Text style={styles.textprice}>
                                                                                        ₹{pack.SellingPrice}
                                                                                    </Text>
                                                                                    <Text>
                                                                                        {pack.Mrp === pack.SellingPrice ? (
                                                                                            <> </>
                                                                                        ) : (
                                                                                            <Text
                                                                                                style={styles.containerchange}>
                                                                                                ₹{pack.Mrp}
                                                                                            </Text>
                                                                                        )}
                                                                                    </Text>
                                                                                </View>
                                                                                {product.Multi === true ? (
                                                                                    <>
                                                                                        <View
                                                                                            style={{
                                                                                                flexDirection: 'row',
                                                                                                alignItems: 'center',
                                                                                            }}>
                                                                                            <Text style={styles.gramss}>
                                                                                                {pack.PackSize}
                                                                                            </Text>
                                                                                            <Icon5
                                                                                                name="chevron-small-down"
                                                                                                style={styles.arrowdown}
                                                                                            />
                                                                                        </View>
                                                                                    </>
                                                                                ) : (
                                                                                    <>
                                                                                        <View>
                                                                                            <Text style={styles.gramss}>
                                                                                                {pack.PackSize}
                                                                                            </Text>
                                                                                        </View>
                                                                                    </>
                                                                                )}

                                                                                <View style={styles.forabove}>
                                                                                    {pack.OutOfStack === true ? (
                                                                                        <View style={styles.sideplus1}>
                                                                                            <View>
                                                                                                <Text
                                                                                                    style={styles.countincrement1}>
                                                                                                    Out of Stock
                                                                                                </Text>
                                                                                            </View>
                                                                                        </View>
                                                                                    ) : (
                                                                                        <>
                                                                                            {product.Multi === true ? (
                                                                                                <>
                                                                                                    <Pressable
                                                                                                        onPress={() =>
                                                                                                            optionsProductset(
                                                                                                                product,
                                                                                                                index,
                                                                                                            )
                                                                                                        }>
                                                                                                        <View style={styles.sideplus}>
                                                                                                            <Icon5
                                                                                                                name="plus"
                                                                                                                style={styles.plusss}
                                                                                                            />
                                                                                                        </View>
                                                                                                    </Pressable>
                                                                                                </>
                                                                                            ) : (
                                                                                                <>
                                                                                                    {hotProducts[index].PackSizes[
                                                                                                        packIndex
                                                                                                    ].CartQuantity > 0 ? (
                                                                                                        <>
                                                                                                            <View
                                                                                                                style={styles.sideplus1}>
                                                                                                                <Pressable
                                                                                                                    onPress={e =>
                                                                                                                        decrementtocartPress(
                                                                                                                            e,
                                                                                                                            product,
                                                                                                                            index,
                                                                                                                            packIndex,
                                                                                                                        )
                                                                                                                    }>
                                                                                                                    <View>
                                                                                                                        <Icon4
                                                                                                                            name="minus"
                                                                                                                            style={
                                                                                                                                styles.minusss
                                                                                                                            }
                                                                                                                        />
                                                                                                                    </View>
                                                                                                                </Pressable>
                                                                                                                <View>
                                                                                                                    <Text
                                                                                                                        style={
                                                                                                                            styles.countincrement
                                                                                                                        }>
                                                                                                                        {pack.CartQuantity}
                                                                                                                    </Text>
                                                                                                                </View>
                                                                                                                {pack.maximumQuantity <=
                                                                                                                    pack.CartQuantity ? (
                                                                                                                    <>
                                                                                                                        <Pressable>
                                                                                                                            <View>
                                                                                                                                <Icon4
                                                                                                                                    name="plus"
                                                                                                                                    style={
                                                                                                                                        styles.plusssssss
                                                                                                                                    }
                                                                                                                                />
                                                                                                                            </View>
                                                                                                                        </Pressable>
                                                                                                                    </>
                                                                                                                ) : (
                                                                                                                    <>
                                                                                                                        <Pressable
                                                                                                                            onPress={e =>
                                                                                                                                addtocartPress(
                                                                                                                                    e,
                                                                                                                                    product,
                                                                                                                                    index,
                                                                                                                                    packIndex,
                                                                                                                                )
                                                                                                                            }>
                                                                                                                            <View>
                                                                                                                                <Icon4
                                                                                                                                    name="plus"
                                                                                                                                    style={
                                                                                                                                        styles.plusssssss
                                                                                                                                    }
                                                                                                                                />
                                                                                                                            </View>
                                                                                                                        </Pressable>
                                                                                                                    </>
                                                                                                                )}
                                                                                                            </View>
                                                                                                        </>
                                                                                                    ) : (
                                                                                                        <Pressable
                                                                                                            onPress={e =>
                                                                                                                addtocartPress(
                                                                                                                    e,
                                                                                                                    product,
                                                                                                                    index,
                                                                                                                    packIndex,
                                                                                                                )
                                                                                                            }>
                                                                                                            <View
                                                                                                                style={styles.sideplus}>
                                                                                                                <Icon5
                                                                                                                    name="plus"
                                                                                                                    style={styles.plusss}
                                                                                                                />
                                                                                                            </View>
                                                                                                        </Pressable>
                                                                                                    )}
                                                                                                </>
                                                                                            )}
                                                                                        </>
                                                                                    )}
                                                                                </View>
                                                                            </View>
                                                                        </View>
                                                                    </View>
                                                                ) : (
                                                                    <Text></Text>
                                                                ),
                                                            )}
                                                        </View>
                                                    </Pressable>
                                                ))}
                                        </View>
                                    </ScrollView>
                                </View>
                            </View>
                        </>
                    ) : (
                        <>
                            <AnimatedLoader />
                        </>
                    )}
                </View>
                <RBSheet
                    ref={refRBSheet}
                    height={200}
                    openDuration={350}
                    // closeOnDragDown={true}
                    draggable={true}
                    customStyles={{
                        wrapper: {
                            backgroundColor: 'rgba(0,0,0,.6)',
                        },
                        draggableIcon: {
                            backgroundColor: '#EFEEF3',
                        },
                        container: {
                            borderTopLeftRadius: 16,
                            borderTopRightRadius: 16,
                        },
                    }}
                    customAvoidingViewProps={{
                        enabled: false,
                    }}>
                    <View style={{ height: '100%' }}>
                        <View style={{ marginLeft: responsiveHeight(2) }}>
                            <Text style={styles.suretext}> {currentProduct.ItemName}</Text>
                        </View>
                        {currentProduct &&
                            currentProduct.PackSizes.map((packsize, packIndex) => (
                                <View style={styles.rbsmaincontainer} key={packIndex}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={styles.rbimgcon}>
                                            <Image
                                                source={{ uri: packsize.ImgUrlMbl }}
                                                style={styles.rbimg}
                                            />
                                        </View>
                                        <View>
                                            <Text
                                                style={{
                                                    color: '#555',
                                                    fontSize: responsiveFontSize(1.6),
                                                    paddingLeft: responsiveWidth(2),
                                                }}>
                                                {packsize.PackSize}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <Text style={styles.rbamount}>₹{packsize.SellingPrice}</Text>
                                        <Text style={styles.rbamount1}>₹{packsize.Mrp}</Text>
                                    </View>
                                    {packsize.OutOfStack === true ? (
                                        <>
                                            <View style={styles.rbaddcontainer}>
                                                <Text style={styles.rbabbtext}>Sold Out</Text>
                                            </View>
                                        </>
                                    ) : (
                                        <>
                                            <View>
                                                {packsize.CartQuantity > 0 ? (
                                                    <View style={styles.rbaddcontainer}>
                                                        <View style={styles.sideplus2}>
                                                            <Pressable
                                                                onPress={e =>
                                                                    decrementtocartPress(
                                                                        e,
                                                                        currentProduct,
                                                                        curritemIndex,
                                                                        packIndex,
                                                                    )
                                                                }>
                                                                <View>
                                                                    <Icon4 name="minus" style={styles.minusss} />
                                                                </View>
                                                            </Pressable>
                                                            <View>
                                                                <Text style={styles.countincrement}>
                                                                    {packsize.CartQuantity}
                                                                </Text>
                                                            </View>
                                                            <Pressable
                                                                onPress={e =>
                                                                    addtocartPress(
                                                                        e,
                                                                        currentProduct,
                                                                        curritemIndex,
                                                                        packIndex,
                                                                    )
                                                                }>
                                                                <View>
                                                                    <Icon4 name="plus" style={styles.plusssssss} />
                                                                </View>
                                                            </Pressable>
                                                        </View>
                                                    </View>
                                                ) : (
                                                    <Pressable
                                                        onPress={e =>
                                                            addtocartPress(
                                                                e,
                                                                currentProduct,
                                                                curritemIndex,
                                                                packIndex,
                                                            )
                                                        }>
                                                        <View style={styles.rbaddcontainer}>
                                                            <Text style={styles.rbabbtext}>Add</Text>
                                                        </View>
                                                    </Pressable>
                                                )}
                                            </View>
                                        </>
                                    )}
                                </View>
                            ))}
                    </View>
                </RBSheet>
            </View>
        </View>
    )
}

export default Mutton
const styles = StyleSheet.create({
    fortopcontent: {
        width: '100%',
        height: responsiveHeight(27),
        backgroundColor: '#009933',
    },
    subcontainerr: {
        height: responsiveHeight(12),
        flexDirection: 'row',
        alignItems: 'center',
        padding: responsiveWidth(4),
        justifyContent: 'space-between',
    },
    forroundarrow: {
        height: responsiveHeight(4),
        width: responsiveHeight(4),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: responsiveHeight(4.5),
        borderWidth: 1,
        borderColor: '#4dffa6',
        backgroundColor: '#80ff80',
    },
    forarrow: {
        color: '#fff',
        fontSize: responsiveFontSize(2.9),
    },
    sideplus1: {
        height: responsiveHeight(3.8),
        width: responsiveHeight(8.6),
        marginTop: responsiveHeight(-3.9),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        backgroundColor: '#009933',
        borderBottomRightRadius: 10,
        borderTopLeftRadius: 5,
    },

    countincrement1: {
        color: '#ffff',
        fontSize: responsiveFontSize(1.4),
    },
    fornotfication: {
        height: responsiveHeight(4),
        width: responsiveHeight(4),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: responsiveHeight(4.5),
        borderWidth: 1,
        borderColor: '#4dffa6',
        backgroundColor: '#80ff80',
    },
    fornoti: {
        color: '#fff',
        fontSize: responsiveFontSize(2.9),
    },
    locationcontent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 25,
    },
    loc: {
        color: '#fff',
        fontSize: responsiveFontSize(2.3),
    },
    forcontent: {
        color: '#fff',
        fontSize: responsiveFontSize(2),
    },
    content: {
        // marginTop: responsiveHeight(0.5),
        height: responsiveHeight(4),
        width: '100%',
        paddingLeft: responsiveWidth(5),
        marginTop: responsiveHeight(-2),
        alignItems: 'center',
        justifyContent: 'center',
    },
    locationcontentdowb: {
        color: '#fff',
        fontWeight: '800',
        letterSpacing: 1,
        fontSize: responsiveFontSize(2.1),
    },
    searchcontent: {
        height: responsiveHeight(13),
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    subtextcon: {
        width: '95%',
        height: responsiveHeight(7),
        backgroundColor: '#ffff',
        elevation: 7,
        borderRadius: 30,
        alignItems: 'center',
        flexDirection: 'row',
    },
    inputserarcch: {
        width: '80%',
        height: '100%',
        borderRightWidth: 1,
        paddingLeft: responsiveWidth(3),
        justifyContent: 'center',
        borderColor: '#009933',
        borderTopLeftRadius: 30,
        borderBottomLeftRadius: 30,
    },
    inputsearchh: {
        color: '#000',
        fontSize: responsiveFontSize(1.7),
    },
    iconssearch: {
        color: '#009933',
        fontSize: responsiveFontSize(2.3),
    },
    searchcircle: {
        height: '100%',
        width: '20%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    subcircle: {
        width: responsiveHeight(5),
        height: responsiveHeight(5),
        borderRadius: responsiveHeight(3),
        borderWidth: 1,
        borderColor: '#009933',
        alignItems: 'center',
        justifyContent: 'center',
    },
    swippercontent: {
        marginTop: responsiveHeight(1),
        height: responsiveHeight(25),
        // backgroundColor: "red",
        alignItems: 'center',
        justifyContent: 'center',
    },
    insidecontent: {
        width: '95%',
        alignItems: 'center',
        height: responsiveHeight(25),
        justifyContent: 'center',
        borderRadius: 20,
    },
    imgswipper: {
        height: '100%',
        width: '100%',
        borderRadius: 20,
    },
    swippercontainer: {
        height: '100%',
        width: '100%',
        borderRadius: 20,
    },
    scrollbarheight: {
        height: responsiveHeight(65),
        width: '100%',
    },
    containersub: {
        height: '100%',
        width: '100%',
    },
    forcategory: {
        height: responsiveHeight(30),
        width: '100%',
    },
    categories: {
        fontSize: responsiveFontSize(2.1),
        color: '#000',
        padding: responsiveHeight(2.2),
        fontWeight: '600',
    },

    sidescoroll: {
        width: '100%',
        height: responsiveHeight(20),
    },
    subcategories: {
        marginLeft: responsiveWidth(2),
        flexDirection: 'row',
        gap: 15,
    },
    forconatiner: {
        height: responsiveHeight(18),
        width: responsiveWidth(23),
        backgroundColor: '#ffff',
        elevation: 5,
        borderWidth: 1,
        alignItems: 'center',
        borderColor: '#cccccc',
        borderTopRightRadius: 50,
        borderTopLeftRadius: 50,
    },
    subconten: {
        height: responsiveHeight(9),
        width: responsiveHeight(9),
        borderRadius: responsiveHeight(5),
        borderWidth: 1,
        borderColor: '#ccffeb',
        backgroundColor: '#ccffeb',
        marginTop: responsiveHeight(1),
        alignItems: 'center',
        justifyContent: 'center',
    },
    imgcat: {
        height: responsiveHeight(6.5),
        width: responsiveHeight(6.5),
        borderRadius: responsiveHeight(4),
    },
    viewcat: {
        height: responsiveHeight(7),
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sideplus2: {
        height: responsiveHeight(4.5),
        width: responsiveHeight(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        backgroundColor: '#009933',
        borderRadius: 5,
    },
    vegeies: {
        width: '100%',
        color: '#000',
        textAlign: 'center',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        fontSize: responsiveFontSize(1.9),
    },
    popularsub: {
        height: responsiveHeight(34),
        width: '100%',
    },
    popular: {
        fontSize: responsiveFontSize(2.1),
        color: '#000',
        padding: responsiveHeight(1.3),
        fontWeight: '600',
    },
    conatinertoflex: {
        height: responsiveHeight(28),
        width: '100%',
    },
    downcontent: {
        height: '100%',
        width: '100%',
    },
    scrollrelatedpro: {
        height: '100%',
        paddingLeft: responsiveWidth(3),
        width: '100%',
        flexDirection: 'row',
        gap: 10,
    },
    // for productapp
    imagecontainer: {
        // height: responsiveHeight(30),
        height: responsiveHeight(27),
        width: responsiveWidth(36),
        backgroundColor: '#ffff',
        elevation: 5,
        borderRadius: 10,
    },
    imgess: {
        height: '100%',
        width: '100%',
        borderRadius: 10,
    },
    percentagecontainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
        width: responsiveWidth(20),
        height: responsiveHeight(3.5),
        borderTopLeftRadius: 10,
        borderBottomRightRadius: 20,
        backgroundColor: '#009933',
        zIndex: 9999,
    },
    dicountpercentage: {
        color: '#ffff',
        fontWeight: 'bold',
        fontSize: responsiveFontSize(1.6),
    },
    subcontainerssssssss: {
        height: '60%',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    img1: {
        height: '90%',
        width: '90%',
        borderRadius: 15,
        backgroundColor: '#AED1B9',
    },
    imageeee: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    imgsty: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    flextoend: {
        position: 'absolute',
        marginLeft: responsiveWidth(25.5),
        marginTop: responsiveHeight(0.5),
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
    },
    conatiner: {
        height: responsiveHeight(6),
        width: responsiveHeight(6),
        borderWidth: 1,
        borderColor: '#BADEC5',
        borderRadius: responsiveHeight(3),
        backgroundColor: '#BADEC5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconlove: {
        color: '#009933',
        fontWeight: 'bold',
        fontSize: responsiveFontSize(2.6),
    },
    img2: {
        height: '40%',
        width: '100%',
        gap: 5.5,
        padding: responsiveHeight(1.2),
    },
    colorcontent: {
        color: '#000',
        fontSize: responsiveFontSize(1.8),
        fontWeight: 'bold',
    },
    containerchange: {
        color: '#8c8c8c',
        fontSize: responsiveFontSize(1.7),
        fontWeight: '300',
        textDecorationLine: 'line-through',
    },
    starcolor: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 3,
    },
    containertext: {
        fontSize: responsiveFontSize(1.8),
        color: '#000',
    },
    textprice: {
        fontSize: responsiveFontSize(1.8),
        color: '#000',
        fontWeight: 'bold',
    },
    normalbold: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    discountprice: {
        fontSize: responsiveFontSize(1.9),
        color: '#cccccc',
    },
    forabove: {
        display: 'flex',
        width: responsiveWidth(33.6),
        alignItems: 'flex-end',
    },
    plusss: {
        color: '#ffff',
        fontSize: responsiveFontSize(2.2),
    },
    countincrement: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: responsiveFontSize(1.7),
        fontStyle: 'Roboto-Bold',
    },
    plusssssss: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: responsiveFontSize(1.6),
        fontStyle: 'Roboto-Bold',
    },
    minusss: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: responsiveFontSize(1.8),
        fontStyle: 'Roboto-Bold',
    },
    sideplus: {
        height: responsiveHeight(4.5),
        width: responsiveHeight(4.5),
        borderWidth: 1,
        marginTop: responsiveHeight(-4.5),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#009933',
        borderColor: '#009933',
        borderBottomRightRadius: 10,
        borderTopLeftRadius: 5,
    },
    homecontainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    coloricon: {
        color: '#000',
        fontWeight: '300',
        fontSize: responsiveFontSize(2.5),
    },
    colorfcontentt: {
        color: '#000',
        fontWeight: '300',
        fontSize: responsiveFontSize(1.5),
    },
    toflexdown: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: responsiveWidth(4),
        paddingLeft: responsiveWidth(4),
        // elevation:5,
    },
    gramss: {
        color: '#000',
        fontSize: responsiveFontSize(1.6),
    },
    arrowdown: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: responsiveFontSize(2),
    },
    suretext: {
        color: '#000',
    },
    rbsmaincontainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: responsiveHeight(2),
    },
    rbimgcon: {
        height: responsiveHeight(6),
        width: responsiveWidth(15),
    },
    rbimg: {
        height: responsiveHeight(6),
        width: responsiveWidth(15),
    },
    rbamount: {
        color: '#000',
        fontFamily: 'Roboto-Bold',
    },
    rbamount1: {
        color: '#ccc',
        fontFamily: 'Roboto-Bold',
        textDecorationLine: 'line-through',
        paddingLeft: responsiveWidth(2),
    },
    rbaddcontainer: {
        height: responsiveHeight(4.5),
        width: responsiveWidth(20),
        borderWidth: 1,
        borderColor: '#009933',
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rbabbtext: {
        color: '#009933',
        fontFamily: 'Roboto-Bold',
    },
});
