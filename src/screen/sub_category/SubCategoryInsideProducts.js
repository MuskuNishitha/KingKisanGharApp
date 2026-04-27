import { Image, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'

import
Icon from 'react-native-vector-icons/MaterialIcons';
import LottieView from 'lottie-react-native';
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
import { Baseurl } from '../../../config/BaseUrl';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
const SubCategoryInsideProducts = ({ route }) => {
    const { CartItems, ProductTotal, ProductLoading } = useSelector(store => store.Cart);
    const optionsProductset = (product, itemIndex) => {
        setCurrentProduct(product);
        setcurritemIndex(itemIndex);
        refRBSheet.current.open();
    };
    const navigation = useNavigation()
    const [subcatId, setSubCatId] = useState("")
    const [productTotal, setProductTotal] = useState([])
    const [newproducts, setNewProducts] = useState([])

    useEffect(() => {
        const subCatParams = route.params._id
        if (subCatParams) {
            setSubCatId(subCatParams)
        }
    }, [route.params])

    useEffect(() => {
        if (ProductTotal) {
            setProductTotal(ProductTotal)
        }
        const newProducts = productTotal.filter((filtPro) =>
            filtPro.SubCatId === subcatId
        )
        setNewProducts(newProducts)

    }, [subcatId, productTotal])
    const decrementtocartPress = async (e, hotPro, itemIndex, packIndex) => {
        try {
            let products = hotProducts;
            products[itemIndex].PackSizes[packIndex].CartQuantity =
                products[itemIndex].PackSizes[packIndex].CartQuantity - 1;

            setHotProducts(products);
        } catch (error) { }

        const formData = {
            ItemName: hotPro.ItemName,
            Category: hotPro.Category,
            CatId: hotPro.CatId,
            SubCat: hotPro.SubCat,
            SubCatId: hotPro.SubCatId,
            Brand: hotPro.Brand,
            PackSize: hotPro.PackSizes[packIndex].PackSize,
            SellingPrice: hotPro.PackSizes[packIndex].SellingPrice,
            GstSellPrc: hotPro.PackSizes[packIndex].GstSellPrc,
            Mrp: hotPro.PackSizes[packIndex].Mrp,
            CostPrc: hotPro.PackSizes[packIndex].CostPrc,
            totalMrp: hotPro.PackSizes[packIndex].Mrp * 1,
            totalPrice: hotPro.PackSizes[packIndex].SellingPrice * 1,
            totalAmount: hotPro.PackSizes[packIndex].SellingPrice * 1,
            GstCost: hotPro.PackSizes[packIndex].GstCost,
            Discount:
                hotPro.PackSizes[packIndex].Mrp * 1 -
                hotPro.PackSizes[packIndex].SellingPrice * 1,
            CartQuantity: 1,
            ImgUrlMbl: hotPro.PackSizes[packIndex].ImgUrlDesk,
            packsizeId: hotPro.PackSizes[packIndex]._id,
            productId: hotPro._id,
            maximumQuantity: hotPro.maximumQuantity,
        };
        dispatch(decrementCart(formData));
    };
    const addtocartPress = async (e, hotPro, itemIndex, packIndex) => {
        try {
            let products = [...hotProducts];

            products[itemIndex].PackSizes[packIndex].CartQuantity =
                products[itemIndex].PackSizes[packIndex].CartQuantity + 1;

            setHotProducts([...products]);
            setProtest(!protest);
        } catch (error) { }

        const formData = {
            ProductId: hotPro._id,
            ProductName: hotPro.ItemName,
            CatName: hotPro.Category,
            CatId: hotPro.CatId,
            SubCat: hotPro.SubCat,
            SubCatId: hotPro.SubCatId,
            Brand: hotPro.Brand,
            ItemName: hotPro.ItemName,
            PackSize: hotPro.PackSizes[packIndex].PackSize,
            Description: hotPro.Description,
            ImgUrl: hotPro.PackSizes[packIndex].ImgUrlDesk,
            Price: hotPro.PackSizes[packIndex].SellingPrice,
            Qty: 1,
            TotalAmount: hotPro.PackSizes[packIndex].SellingPrice * 1,
            Mrp: hotPro.PackSizes[packIndex].Mrp,
            TotalPrice: hotPro.PackSizes[packIndex].SellingPrice * 1,
            TotalMrp: hotPro.PackSizes[packIndex].Mrp * 1,
            Discount:
                hotPro.PackSizes[packIndex].Mrp * 1 -
                hotPro.PackSizes[packIndex].SellingPrice * 1,
            Cashback: hotPro.Cashback,
            SellingPrice: hotPro.PackSizes[packIndex].SellingPrice,
            GstSellPrc: hotPro.PackSizes[packIndex].GstSellPrc,
            CostPrc: hotPro.PackSizes[packIndex].CostPrc,
            GstCost: hotPro.PackSizes[packIndex].GstCost,
            packsizeId: hotPro.PackSizes[packIndex]._id,
            maximumQuantity: hotPro.PackSizes[packIndex].maximumQuantity,
        };
        dispatch(addtoCart(formData));
    };

    useEffect(() => {
        try {
            const fetchData = async () => {
                const url = `${Baseurl}/api/v1/grocery/dealoftheday`;
                const fetchproducts = await axios.get(url);

                try {
                    if (fetchproducts.data.success === true) {
                        const prod = fetchproducts.data.grocery;
                        let fetchQntyproducts = prod.map(product => {
                            let cartPackquentity = [];
                            let packqnty = {};

                            for (let index = 0; index < product.PackSizes.length; index++) {
                                const element = product.PackSizes[index];
                                packqnty = {
                                    packId: element._id,
                                    CartQuantity: 0,
                                    Pri: element.Pri,
                                };
                                cartPackquentity = [...cartPackquentity, packqnty];
                                cartPackquentity = [...cartPackquentity];
                            }
                            product = { ...product, cartPackquentity };
                            return product;
                        });
                        let hotproducts = fetchQntyproducts;

                        CartItems.forEach(cartitem => {
                            let itemIndex = -1;
                            itemIndex = hotproducts.findIndex(
                                product => String(product._id) === String(cartitem.ProductId),
                            );
                            if (itemIndex >= 0) {
                                let packIndex = -1;

                                packIndex = hotproducts[itemIndex].cartPackquentity.findIndex(
                                    pack => String(pack.packId) === String(cartitem.packsizeId),
                                );

                                hotproducts[itemIndex].cartPackquentity[
                                    packIndex
                                ].CartQuantity = 1;
                                if (packIndex >= 0) {
                                    hotproducts[itemIndex].cartPackquentity[
                                        packIndex
                                    ].CartQuantity = 1;
                                }
                            }
                        });

                        setHotProducts(hotproducts);
                    }
                } catch (error) { }
            };

            fetchData();
        } catch (error) { }
    }, [ProductLoading]);
    return (
        <View style={{ backgroundColor: "#ffff", height: "100%" }}>
            <StatusBar
                barStyle="light-content"
                backgroundColor="#009933"
            />
            <View style={styles.fortopcontent}>
                <View style={styles.subcontainerr}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View style={styles.forroundarrow}>
                            <Icon name="keyboard-arrow-left" style={styles.forarrow} />
                        </View>
                    </Pressable>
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
                        <View style={styles.imagecontainer} key={index}>

                            {product.PackSizes.map((pack, packIndex) => (
                                <>
                                    <View style={styles.percentagecontainer} key={packIndex}>
                                        <Text style={styles.dicountpercentage}>
                                            {pack.Discount}% off
                                        </Text>
                                    </View>
                                    <View style={styles.imgess} >
                                        <View style={styles.subcontainerssssssss}>
                                            <View style={styles.img1}>
                                                <View style={styles.imageeee}>
                                                    <Image
                                                        source={{ uri: pack.ImgUrlDesk }}
                                                        // source={require('../../../assets/images/orange.png')}
                                                        style={styles.imgsty}
                                                    />
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.img2}>
                                            <View>
                                                <View>
                                                    <Text style={styles.colorcontent}>
                                                        {/* {product.ItemName} */}

                                                        {product.ItemName.length > 10 ? (<>

                                                            {
                                                                `${product.ItemName.slice(0, 10) + "..."}`
                                                            }
                                                        </>) : (<>{product.ItemName}</>)}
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
                                                        <Text style={styles.containerchange}>
                                                            ₹{pack.Mrp}
                                                        </Text>
                                                    )}
                                                </Text>
                                            </View>
                                            <View>
                                                <Text style={styles.gramss}>
                                                    {pack.PackSize}
                                                </Text>
                                            </View>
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
                                                                {newproducts[index].PackSizes[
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
                                                                                        style={styles.minusss}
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
                                                                        <View style={styles.sideplus}>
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
                                </>
                            ))}

                        </View>
                    </View>
                    <View style={{ marginTop: responsiveHeight(5) }}>
                    </View>
                </ScrollView >
            </View >
        </View >

    )
}

export default SubCategoryInsideProducts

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
        alignItems: "center",
        justifyContent: "center"
    },
    insidescroll: {
        height: '100%',
        marginTop: responsiveHeight(1),
        width: responsiveWidth(98),
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: 10,
        flexDirection: "row"
    },
    imagecontainer: {
        // height: responsiveHeight(30),
        height: responsiveHeight(26),
        width: responsiveWidth(31),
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
        height: responsiveHeight(3.1),
        borderTopLeftRadius: 10,
        borderBottomRightRadius: 20,
        backgroundColor: '#009933',
        zIndex: 9999,
    },
    dicountpercentage: {
        color: '#ffff',
        fontWeight: 'bold',
        fontSize: responsiveFontSize(1.4),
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
        fontSize: responsiveFontSize(1.7),
        fontWeight: 'bold',
    },
    containerchange: {
        color: '#8c8c8c',
        fontSize: responsiveFontSize(1.4),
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
        fontSize: responsiveFontSize(1.5),
        color: '#000',
        fontWeight: 'bold',
    },
    normalbold: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    discountprice: {
        fontSize: responsiveFontSize(1.7),
        color: '#cccccc',
        textDecorationLine: "line-through"
    },
    forabove: {
        display: 'flex',
        width: responsiveWidth(27.8),
        alignItems: 'flex-end',
    },
    plusss: {
        color: '#ffff',
        fontSize: responsiveFontSize(1.8),
    },
    sideplus: {
        height: responsiveHeight(3.5),
        width: responsiveHeight(3.5),
        borderWidth: 1,
        marginTop: responsiveHeight(-3.8),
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
    sideplus1: {
        height: responsiveHeight(3),
        width: responsiveHeight(8.6),
        marginTop: responsiveHeight(-3),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        backgroundColor: '#009933',
        borderBottomRightRadius: 10,
        borderTopLeftRadius: 5,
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
    countincrement1: {
        color: '#ffff',
        fontSize: responsiveFontSize(1.2),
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
        fontSize: responsiveFontSize(1.4),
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
})