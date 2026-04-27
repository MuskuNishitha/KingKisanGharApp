import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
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
import Icon4 from 'react-native-vector-icons/AntDesign';
import Icon5 from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { addtoCart, decrementCart } from '../redux/cart/CartSlice';
import RelatedProducts1 from './Product/RelatedProducts1';
import RBSheet from 'react-native-raw-bottom-sheet';

const ProductDetails = ({ route }) => {
  const { ProductTotal, CartItems, Cartloading, ProductLoading } = useSelector(
    state => state.Cart,
  );
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const refRBSheet = useRef();

  const [state, setState] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const [productifo, setProductinfo] = useState([]);
  const [subCatproduct, setSubProduct] = useState([]);
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [curritemIndex, setcurritemIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentProduct, setCurrentProduct] = useState('');

  const optionsProductset = (product, itemIndex) => {
    setCurrentProduct(product);
    setcurritemIndex(itemIndex);
    refRBSheet.current.open();
  };
  useEffect(() => {
    const currenProduct = ProductTotal.filter(
      prod => prod._id === route.params._id,
    );

    let singleproduct = currenProduct.map(product => ({
      ...product,
      PackSizes: product.PackSizes.map(pack => ({ ...pack })),
    }));

    CartItems.forEach(cartitem => {
      let itemIndex = singleproduct.findIndex(
        product => product._id === cartitem.ProductId,
      );
      if (itemIndex >= 0) {
        let packIndex = singleproduct[itemIndex].PackSizes.findIndex(
          pack => pack._id === cartitem.packsizeId,
        );
        if (packIndex >= 0) {
          singleproduct[itemIndex].PackSizes[packIndex].CartQuantity =
            cartitem.Qty;
        }
      }
    });

    if (singleproduct.Multi === true) {
      setCurrentProduct(singleproduct);
      setcurritemIndex(0);
    }
    setProduct(singleproduct);
  }, [route.params, CartItems]);

  const addtocartPress = async (e, hotPro, itemIndex, packIndex) => {
    try {
      let products = product;
      products[itemIndex].PackSizes[packIndex].CartQuantity =
        products[itemIndex].PackSizes[packIndex].CartQuantity + 1;
      setProduct([...products]);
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

  const decrementtocartPress = async (e, hotPro, itemIndex, packIndex) => {
    try {
      let products = product;
      products[itemIndex].PackSizes[packIndex].CartQuantity =
        products[itemIndex].PackSizes[packIndex].CartQuantity - 1;
      setProtest(!protest);
      setProduct(products);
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

  return (
    <View style={{ backgroundColor: '#ffff', height: '100%' }}>
      <StatusBar barStyle="light-content" backgroundColor="#AED1B9" />
      <View style={styles.product_Detai}>
        {product &&
          product.map((prodInfo, itemIndex) => (
            <View style={styles.subcontainer} key={itemIndex}>
              <View style={styles.fortopcontent}>
                <View style={styles.subcontainerr}>
                  <Pressable onPress={() => navigation.goBack()}>
                    <View style={styles.forroundarrow}>
                      <Icon
                        name="keyboard-arrow-left"
                        style={styles.forarrow}
                      />
                    </View>
                  </Pressable>
                  <View style={styles.locationcontent}>
                    <View>
                      <Text style={styles.forcontent}>
                        {prodInfo.ItemName.length > 20
                          ? `${prodInfo.ItemName.slice(0, 25)}`
                          : prodInfo.ItemName}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <ScrollView>
                <View style={styles.imgcontainerrr}>
                  {prodInfo.PackSizes.map((pack, imgPackIndex) =>
                    pack.Pri === true ? (
                      <View style={styles.image} key={imgPackIndex}>
                        <Image
                          source={{
                            uri: pack.ImgUrlDesk,
                          }}
                          alt="Product_Image"
                          style={styles.imgcont}
                        />
                      </View>
                    ) : (
                      <>
                        <View key={pack._id}></View>
                      </>
                    ),
                  )}
                </View>
                <View style={styles.fordescription}>
                  <View>
                    <Text style={styles.productname}>{prodInfo.ItemName}</Text>
                  </View>
                  {prodInfo.PackSizes.map((pack, packIndex) =>
                    pack.Pri === true ? (
                      <View key={packIndex}>
                        <View style={styles.forgrams}>
                          <Text style={styles.forgramsss}>{pack.PackSize}</Text>
                        </View>
                        <View style={styles.toflex}>
                          <View>
                            <View style={styles.containertext}>
                              <Text style={styles.textprice}>
                                ₹{pack.SellingPrice}
                              </Text>
                              {pack.SellingPrice === pack.Mrp ? (
                                <></>
                              ) : (
                                <Text style={styles.dectedprice}>
                                  ₹{pack.Mrp}
                                </Text>
                              )}
                            </View>
                          </View>
                          <View style={styles.forabove}>
                            {pack.OutOfStack === true ? (
                              <View style={styles.sideplusout}>
                                <View>
                                  <Text style={styles.countincrement1}>
                                    Out of Stock
                                  </Text>
                                </View>
                              </View>
                            ) : (
                              <>
                                {prodInfo.Multi === true ? (
                                  <>
                                    <Pressable
                                      onPress={() =>
                                        optionsProductset(prodInfo, itemIndex)
                                      }>
                                      <View style={styles.sideplus}>
                                        <Text style={styles.addbtn}> Add</Text>
                                        {/* <Icon5
                                          name="plus"
                                          style={styles.plusss}
                                        /> */}
                                      </View>
                                    </Pressable>
                                  </>
                                ) : (
                                  <>
                                    {product[itemIndex].PackSizes[packIndex]
                                      .CartQuantity > 0 ? (
                                      <>
                                        <View style={styles.sideplusincree}>
                                          <Pressable
                                            onPress={e =>
                                              decrementtocartPress(
                                                e,
                                                prodInfo,
                                                itemIndex,
                                                packIndex,
                                              )
                                            }>
                                            <Icon4
                                              name="minus"
                                              style={styles.minusss}
                                            />
                                          </Pressable>
                                          <View>
                                            <Text style={styles.countincrement}>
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
                                                    style={styles.plusssssss}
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
                                                    prodInfo,
                                                    itemIndex,
                                                    packIndex,
                                                  )
                                                }>
                                                <Icon4
                                                  name="plus"
                                                  style={styles.plusssssss}
                                                />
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
                                            prodInfo,
                                            itemIndex,
                                            packIndex,
                                          )
                                        }>
                                        <View style={styles.sideplus}>
                                          <Text style={styles.addbtn}>Add</Text>
                                        </View>
                                      </Pressable>
                                    )}
                                  </>
                                )}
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
                                <Text style={styles.suretext}>
                                  {' '}
                                  {currentProduct.ItemName}
                                </Text>
                              </View>
                              {currentProduct &&
                                currentProduct.PackSizes.map(
                                  (packsize, packIndex) => (
                                    <View
                                      style={styles.rbsmaincontainer}
                                      key={packIndex}>
                                      <View
                                        style={{
                                          flexDirection: 'row',
                                          alignItems: 'center',
                                        }}>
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
                                      <View
                                        style={{
                                          flexDirection: 'row',
                                          alignItems: 'center',
                                        }}>
                                        <Text style={styles.rbamount}>
                                          ₹{packsize.SellingPrice}
                                        </Text>
                                        <Text style={styles.rbamount1}>
                                          ₹{packsize.Mrp}
                                        </Text>
                                      </View>
                                      {packsize.OutOfStack === true ? (
                                        <>
                                          <View style={styles.rbaddcontainer}>
                                            <Text style={styles.rbabbtext}>
                                              Sold Out
                                            </Text>
                                          </View>
                                        </>
                                      ) : (
                                        <>
                                          <View>
                                            {packsize.CartQuantity > 0 ? (
                                              <View
                                                style={styles.rbaddcontainer}>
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
                                                    <Icon4
                                                      name="plus"
                                                      style={styles.plusssssss}
                                                    />
                                                  </Pressable>
                                                </View>
                                              </View>
                                            ) : (
                                              <Pressable
                                                style={styles.rbaddcontainer}
                                                onPress={e =>
                                                  addtocartPress(
                                                    e,
                                                    currentProduct,
                                                    curritemIndex,
                                                    packIndex,
                                                  )
                                                }>
                                                <Text style={styles.rbabbtext}>
                                                  Add
                                                </Text>
                                              </Pressable>
                                            )}
                                          </View>
                                        </>
                                      )}
                                    </View>
                                  ),
                                )}
                            </View>
                          </RBSheet>
                        </View>
                      </View>
                    ) : (
                      <></>
                    ),
                  )}
                </View>
                {/* <View style={styles.autodescro}>
                  <View>
                    <Text style={styles.produdetails}>Product Details</Text>
                  </View>

                  {state ? (
                    <View>
                      <Text style={styles.contentvisible}>
                        Oranges are a popular citrus fruit known for their juicy
                        and tangy flavor. They are rich in vitamin C,
                        antioxidants, and dietary fiber. Oranges can boost
                        immunity, promote heart health, and improve skin. The
                        fruit is often eaten fresh, juiced, or used in cooking
                        and desserts. Popular varieties include navel, Valencia,
                        and blood oranges.
                        <Text
                          style={styles.readmore}
                          onPress={() => setState(false)}>
                          Read More..
                        </Text>
                      </Text>
                    </View>
                  ) : (
                    <View>
                      <Text style={styles.contentvisible}>
                        Oranges are a popular citrus fruit known for their juicy
                        and tangy flavor. They are Oranges are a popular citrus
                        fruit known for their juicy and tangy flavor. They are
                        Oranges are a popular citrus fruit known for their juicy
                        and tangy flavor. They are Oranges are a popular citrus
                        fruit known for their juicy and tangy flavor. They are
                        rich in vitamin C, antioxidants, and dietary fiber.
                        Oranges can boost immunity, promote heart health, and
                        improve skin. The fruit is often eaten fresh, juiced, or
                        used in cooking and desserts. Popular varieties include
                        navel, Valencia, and blood oranges.
                        <Text
                          style={styles.readmore}
                          onPress={() => setState(true)}>
                          Read Less..
                        </Text>
                      </Text>
                    </View>
                  )}
                </View> */}
                <RelatedProducts1 SubCatId={prodInfo.SubCatId} />
              </ScrollView>
            </View>
          ))}
      </View>
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  product_Detai: {
    height: responsiveHeight(100),
    width: '100%',
  },
  subcontainer: {
    height: '100%',
  },
  conatinerrr: {
    height: '100%',
    width: '100%',
    position: 'static',
    bottom: 0,
  },
  indisde: {
    height: responsiveHeight(9),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  subcont: {
    height: '100%',
    width: '40%',
    justifyContent: 'center',
    gap: 10,
    paddingLeft: responsiveWidth(2),
  },
  fortotalpr: {
    color: '#000',
    fontSize: responsiveFontSize(2),
  },
  forpruice: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#009933',
  },
  addtocart: {
    height: responsiveHeight(6),
    width: '58%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    borderWidth: 1,
    backgroundColor: '#009933',
    borderColor: '#009933',
  },
  addcart: {
    color: '#ffff',
    fontSize: responsiveFontSize(2.1),
    fontWeight: 'bold',
  },
  fortopcontent: {
    width: '100%',
    height: responsiveHeight(6),
    backgroundColor: '#AED1B9',
    elevation: 2,
  },
  subcontainerr: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(1),
    gap: 20,
    // justifyContent:'space-evenly',
  },
  forroundarrow: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveHeight(4.5),
    borderWidth: 1,
    borderColor: '#4dffa6',
    backgroundColor: '#fff',
  },
  forarrow: {
    color: '#009933',
    fontSize: responsiveFontSize(2.9),
  },
  fornotfication: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveHeight(4.5),
    borderWidth: 1,
    borderColor: '#4dffa6',
    backgroundColor: '#ffff',
  },
  fornoti: {
    color: '#009933',
    fontSize: responsiveFontSize(2.5),
  },
  locationcontent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  loc: {
    color: '#fff',
    fontSize: responsiveFontSize(2.3),
  },
  forcontent: {
    color: '#009933',
    fontSize: responsiveFontSize(2.4),
    fontWeight: 'bold',
    textTransform: 'capitalize',
    textAlign: 'center',
    letterSpacing: 1,
  },
  imgcontainerrr: {
    height: responsiveHeight(38),
    width: responsiveWidth(99),
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: responsiveHeight(38),
    width: responsiveWidth(95),
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgcont: {
    height: responsiveHeight(38),
    width: responsiveWidth(90),
    // resizeMode: "contain",
    // backgroundColor: 'transparent'
  },
  fordescription: {
    height: responsiveHeight(18),
    gap: 5,
    paddingTop: responsiveHeight(2),
    paddingLeft: responsiveWidth(3.5),
  },
  productname: {
    fontSize: responsiveFontSize(2.4),
    color: '#000',
    textTransform: 'capitalize',
    fontWeight: 'bold',
  },
  starflex: {
    flexDirection: 'row',
    gap: 5,
  },
  starsscolor: {
    color: '#F29938',
    fontSize: responsiveFontSize(2),
    borderColor: '#F29938',
  },
  starborder: {
    borderColor: '#F29938',
    fontSize: responsiveFontSize(2),
    color: '#000',
  },
  containertext: {
    // fontSize: responsiveFontSize(2),
    // color: '#000',
    flexDirection: 'row',
    alignItems: 'center',
  },
  textprice: {
    fontWeight: 'bold',
    color: '#000',
    fontSize: responsiveFontSize(2),
  },
  dectedprice: {
    color: '#cccccc',
    fontWeight: '300',
    textDecorationLine: 'line-through',
    fontSize: responsiveFontSize(1.8),
    // marginLeft: responsiveWidth(2),
    paddingLeft: responsiveWidth(2),
  },
  toflex: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  countinddec: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: "red",
    backgroundColor: '#009933',
    marginRight: responsiveWidth(2),
    borderTopRightRadius: 20,
    borderBottomStartRadius: 20,
    width: responsiveWidth(28),
    justifyContent: 'space-evenly',
    height: responsiveHeight(5.2),
  },
  plusiconn: {
    color: '#ffff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
  },
  textColor: {
    color: '#ffff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.5),
  },
  minussicon: {
    color: '#ffff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.8),
  },
  textadd: {
    color: '#ffff',
    fontWeight: '600',
    fontSize: responsiveFontSize(2.1),
  },
  quantity: {
    color: '#000',
    fontSize: responsiveFontSize(2),
  },
  pluscontainer: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    borderWidth: 2,
    alignItems: 'center',
    backgroundColor: '#009933',
    borderColor: '#009933',
    justifyContent: 'center',
    borderRadius: responsiveHeight(2),
  },
  plusicom: {
    color: '#ffff',
    fontSize: responsiveFontSize(1.8),
  },
  minuscontainer: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    borderWidth: 2,
    alignItems: 'center',
    backgroundColor: '#d9d9d9',
    borderColor: '#d9d9d9',
    justifyContent: 'center',
    borderRadius: responsiveHeight(2),
  },
  minusicon: {
    color: '#000',
    fontSize: responsiveFontSize(1.9),
  },
  autodescro: {
    // paddingTop: responsiveHeight(2),
    height: 'auto',
    width: '100%',
    paddingLeft: responsiveWidth(3.5),
  },
  forgrams: {
    width: responsiveWidth(20),
  },
  forgramsss: {
    color: '#000',
    fontSize: responsiveFontSize(1.9),
  },
  produdetails: {
    color: '#000',
    fontSize: responsiveFontSize(2.3),
    fontWeight: 'bold',
  },
  contentvisible: {
    paddingTop: responsiveHeight(2),
    fontSize: responsiveFontSize(1.8),
    color: '#000',
  },
  readmore: {
    color: '#009933',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.8),
  },
  relatedpre: {
    height: 'auto',
    width: '100%',
    margin: responsiveHeight(1.2),
    marginTop: responsiveHeight(2),
  },
  subproducts: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2.3),
  },
  scrollrelated: {
    marginTop: responsiveHeight(1.5),
    height: '100%',
    width: '100%',
  },
  scrollrelatedpro: {
    height: '100%',
    width: '100%',
    flexDirection: 'row',
    gap: 15,
  },
  // for productapp
  imagecontainer: {
    height: responsiveHeight(28),
    width: responsiveWidth(40),
    backgroundColor: '#ffff',
    elevation: 5,
    borderRadius: 10,
  },
  imgess: {
    height: '100%',
    width: '100%',
    borderRadius: 10,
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
    gap: 6,
    padding: responsiveHeight(1.2),
  },
  colorcontent: {
    color: '#000',
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
  },
  starcolor: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
  },

  forabove: {
    marginRight: responsiveWidth(3),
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
  countincrement: {
    color: '#ffff',
    fontSize: responsiveFontSize(1.8),
  },
  countincrement1: {
    color: '#ffff',
    fontSize: responsiveFontSize(1.5),
    fontWeight: "bold"
  },
  plusss: {
    color: '#ffff',
    fontSize: responsiveFontSize(2.2),
  },
  addbtn: {
    color: '#ffff',
    fontSize: responsiveFontSize(2),
    fontWeight: '600',
  },
  sideplus: {
    height: responsiveHeight(5),
    width: responsiveWidth(25),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#009933',
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  sideplusout: {
    height: responsiveHeight(5),
    width: responsiveWidth(25),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#009933',
    fontSize: responsiveFontSize(1.8),
    color: "#fff",
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  sideplusincree: {
    height: responsiveHeight(5),
    width: responsiveWidth(25),
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: "space-evenly",
    backgroundColor: '#009933',
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  minusss: {
    color: "#fff",
    fontWeight: "bold",
    fontStyle: "Roboto-Bold",
    fontSize: responsiveFontSize(2.3)
  },
  plusssssss: {
    color: "#fff",
    fontWeight: "bold",
    fontStyle: "Roboto-Bold",
    fontSize: responsiveFontSize(1.9)
  }
});
