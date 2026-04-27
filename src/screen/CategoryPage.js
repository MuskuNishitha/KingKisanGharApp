import {
  Image,
  Pressable,
  ScrollView,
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
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/MaterialIcons';
import Icon4 from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import Icon5 from 'react-native-vector-icons/Entypo';
import { useDispatch, useSelector } from 'react-redux';
import { store } from '../redux/Store';
import { Baseurl } from '.././../config/BaseUrl';
import RBSheet from 'react-native-raw-bottom-sheet';
import axios from 'axios';
import { addtoCart, decrementCart } from '../redux/cart/CartSlice';
import LottieView from 'lottie-react-native';
const CategoryPage = ({ route }) => {
  const { subCategoryTotal } = useSelector(store => store.SubCategory);

  const {
    CartItems,
    cartTotalAmount,
    ProductTotal,
    cartCouponDiscount,
    logisticsAmount,
    netPayable,
    cartTotalMrp,
    CouponDiscountAmount,
    cartTotalPrice,
    updateNetPayable,
    usedWalletAmount,
  } = useSelector(store => store.Cart);

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const refRBSheet = useRef();

  const [singleCat, setSingleCat] = useState('');
  const [subCategory, setsubCategory] = useState([]);
  const [singleSubCatId, setSingleCatId] = useState('');
  const [protest, setProtest] = useState(false);
  const [subProductFilter, setSubProductFilter] = useState([]);
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [curritemIndex, setcurritemIndex] = useState(0);
  const [currentProduct, setCurrentProduct] = useState('');
  const [loading, setLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(true);
  // console.log(subProductFilter.length, 'subProductFilter');
  // console.log(loading, 'loading');

  useEffect(() => {
    if (route.params) {
      const category = route.params;
      setSingleCat(category);
    }
  }, [route.params]);

  useEffect(() => {
    if (subCategoryTotal) {
      const filtersubcat = subCategoryTotal.filter(
        subcat => subcat.categoryId === singleCat._id,
      );
      setsubCategory(filtersubcat);
      setSingleCatId(filtersubcat[0]);
    }
  }, [subCategoryTotal, singleCat]);

  const handleSubcategoryPress = subcatId => {
    setSingleCatId(subcatId);
    setActiveSubcategory(subcatId);
  };

  useEffect(() => {
    console.log(singleSubCatId, 'Id');
    try {
      const fetchData = async () => {
        console.log('1');
        const url = `${Baseurl}/api/v1/grocery/grocerybysubcatid/${singleSubCatId._id}`;
        console.log('2');
        try {
          console.log('3');
          const fetchproducts = await axios.get(url);
          console.log(fetchproducts.data.success, 'asc');
          if (fetchproducts.data.success === true) {
            const fetchFilterProducts = fetchproducts.data.grocery.filter(
              data => data.OutOfStack === false && data.PackSizes.length > 0,
            );
            let hotproducts = fetchFilterProducts.map(product => ({
              ...product,
              PackSizes: product.PackSizes.map(pack => ({ ...pack })),
            }));

            CartItems.forEach(cartitem => {
              let itemIndex = hotproducts.findIndex(
                product => String(product._id) === String(cartitem.ProductId),
              );
              if (itemIndex >= 0) {
                let packIndex = hotproducts[itemIndex].PackSizes.findIndex(
                  pack => String(pack._id) === String(cartitem.packsizeId),
                );
                if (packIndex >= 0) {
                  hotproducts[itemIndex].PackSizes[packIndex].CartQuantity =
                    cartitem.Qty;
                }
              }
            });
            setSubProductFilter(hotproducts);
            setLoading(false);
            setProductLoading(false);
          }
        } catch (error) { }
      };
      fetchData();
    } catch (error) { }
  }, [singleSubCatId, subCategory]);
  const optionsProductset = (product, itemIndex) => {
    setCurrentProduct(product);
    setcurritemIndex(itemIndex);
    refRBSheet.current.open();
  };

  const addtocartPress = async (e, hotPro, itemIndex, packIndex) => {
    try {
      let products = [...subProductFilter];
      products[itemIndex].PackSizes[packIndex].CartQuantity =
        products[itemIndex].PackSizes[packIndex].CartQuantity + 1;
      setSubProductFilter([...products]);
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
      Price: Number(hotPro.PackSizes[packIndex].SellingPrice),
      Qty: 1,
      TotalAmount: Number(hotPro.PackSizes[packIndex].SellingPrice) * 1,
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
      let products = subProductFilter;
      products[itemIndex].PackSizes[packIndex].CartQuantity =
        products[itemIndex].PackSizes[packIndex].CartQuantity - 1;
      setSubProductFilter(products);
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
    <View>
      <View style={styles.MainCategoryPage}>
        <View style={styles.NavCategoryPage}>
          <View style={styles.nav1}>
            <Pressable onPress={() => navigation.goBack()}>
              <Icon name="arrowleft" style={styles.arrowleftIcon} />
            </Pressable>
            <View style={styles.veggContainer}>
              <Image
                source={{ uri: singleCat.desktopImage }}
                style={styles.veggImg}
              />
            </View>
            <Text style={styles.navHeading}>{singleCat.name}</Text>
          </View>
          <Pressable
            style={styles.nav2}
            onPress={() => navigation.navigate('searchScreen')}>
            <Icon name="search1" style={styles.SerchVeggIcon} />
          </Pressable>
        </View>
        <View style={styles.SubCategoryPage}>
          <View style={styles.Catpart1}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.catpageItemsContainer}>
                {subCategory.length > 0 && (
                  <>
                    {subCategory.map((subcat, index) => (
                      <Pressable
                        onPress={() => handleSubcategoryPress(subcat)}
                        key={index}>
                        <View
                          style={[
                            styles.veg1,
                            activeSubcategory === subcat &&
                            styles.activeSubcategory,
                          ]}>
                          <View style={styles.VegImgContainer}>
                            <Image
                              source={{ uri: subcat.desktopImage }}
                              style={styles.VegImgg}
                            />
                          </View>
                          <Text style={styles.Subheads}>
                            {subcat.name.length > 10
                              ? `${subcat.name.slice(0, 10)}...`
                              : subcat.name}
                          </Text>
                        </View>
                      </Pressable>
                    ))}
                  </>
                )}
              </View>
            </ScrollView>
          </View>
          {loading ? (
            <>
              <View style={styles.Catpart2}>
                <View style={styles.loadingcontainer}>
                  <LottieView
                    style={styles.loadinglottie}
                    source={require('../../assets/animation/Animation -1.json')}
                    autoPlay
                    loop
                  />
                </View>
              </View>
            </>
          ) : (
            <>
              <View style={styles.Catpart2}>
                <ScrollView showsVerticalScrollIndicator={false}>
                  <View
                    style={{
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      gap: 6,
                      alignItems: 'flex-start',
                      // borderWidth: 1,
                    }}>
                    {subProductFilter.length > 0 ? (
                      <>
                        {subProductFilter.slice(0, 20).map((product, index) => (
                          <View style={styles.InsideCart} key={index}>
                            {product.PackSizes.map((pack, packIndex) =>
                              pack.Pri === true ? (
                                <>
                                  <Pressable
                                    onPress={() =>
                                      navigation.navigate(
                                        'productDetails',
                                        product,
                                      )
                                    }
                                    key={packIndex}>
                                    <View>
                                      <View style={styles.imagecontainer}>
                                        <View style={styles.imgess}>
                                          <View
                                            style={styles.subcontainerssssssss}>
                                            <View style={styles.img1}>
                                              <View
                                                style={
                                                  styles.percentagecontainer
                                                }>
                                                <Text
                                                  style={
                                                    styles.dicountpercentage
                                                  }>
                                                  {pack.Discount}% off
                                                </Text>
                                              </View>
                                              <View
                                                style={{
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                }}>
                                                <View style={styles.imageeee}>
                                                  <Image
                                                    source={{
                                                      uri: pack.ImgUrlDesk,
                                                    }}
                                                    style={styles.imgsty}
                                                  />
                                                </View>
                                              </View>
                                            </View>
                                          </View>
                                          <View style={styles.img2}>
                                            <View>
                                              <Text style={styles.colorcontent}>
                                                {product.ItemName.length > 10
                                                  ? `${product.ItemName.slice(
                                                    0,
                                                    10,
                                                  )}...`
                                                  : product.ItemName}
                                              </Text>
                                            </View>
                                            <View>
                                              <Text
                                                style={styles.containertext}>
                                                <Text style={styles.textprice}>
                                                  ₹{pack.SellingPrice}
                                                </Text>
                                                <Text style={styles.before}>
                                                  {' '}
                                                  ₹{pack.Mrp}
                                                </Text>
                                              </Text>
                                            </View>

                                            {product.Multi === true ? (
                                              <>
                                                <View style={styles.starcolor}>
                                                  <Text
                                                    style={styles.quantities}>
                                                    {pack.PackSize.length > 7
                                                      ? `${pack.PackSize.slice(
                                                        0,
                                                        7,
                                                      )}...`
                                                      : pack.PackSize}
                                                  </Text>
                                                  <Icon5
                                                    name="chevron-small-down"
                                                    style={styles.arrowdown}
                                                  />
                                                </View>
                                              </>
                                            ) : (
                                              <>
                                                <View style={styles.starcolor}>
                                                  <Text
                                                    style={styles.quantities}>
                                                    {pack.PackSize.length > 7
                                                      ? `${pack.PackSize.slice(
                                                        0,
                                                        7,
                                                      )}...`
                                                      : pack.PackSize}
                                                  </Text>
                                                </View>
                                              </>
                                            )}

                                            <View style={styles.forabove}>
                                              {pack.OutOfStack === true ? (
                                                <>
                                                  <View
                                                    style={styles.sideplus1}>
                                                    <View>
                                                      <Text
                                                        style={
                                                          styles.countincrement1
                                                        }>
                                                        Out of Stock
                                                      </Text>
                                                    </View>
                                                  </View>
                                                </>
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
                                                        <View
                                                          style={
                                                            styles.sideplus
                                                          }>
                                                          <Icon5
                                                            name="plus"
                                                            style={
                                                              styles.plusss
                                                            }
                                                          />
                                                        </View>
                                                      </Pressable>
                                                    </>
                                                  ) : (
                                                    <>
                                                      {subProductFilter[index]
                                                        .PackSizes[packIndex]
                                                        .CartQuantity > 0 ? (
                                                        <>
                                                          <View
                                                            style={
                                                              styles.sideplus1
                                                            }>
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
                                                                {
                                                                  pack.CartQuantity
                                                                }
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
                                                            <View
                                                              style={
                                                                styles.sideplus
                                                              }>
                                                              <Icon5
                                                                name="plus"
                                                                style={
                                                                  styles.plusss
                                                                }
                                                              />
                                                            </View>
                                                          </Pressable>
                                                        </>
                                                      )}
                                                    </>
                                                  )}
                                                </>
                                              )}
                                            </View>
                                          </View>
                                        </View>
                                      </View>
                                    </View>
                                  </Pressable>
                                </>
                              ) : (
                                <></>
                              ),
                            )}
                          </View>
                        ))}
                      </>
                    ) : (
                      <>
                        <View style={styles.lottiani}>
                          <Image source={require('../../assets/images/noproduct1.png')} />
                        </View>
                      </>
                    )}
                  </View>
                </ScrollView>
              </View>
            </>
          )}
        </View>

        <View style={styles.footerCatgoryPage}>
          {CartItems.length > 0 ? (
            <>
              <View style={styles.subFooterPart}>
                <View style={styles.footpart1}>
                  <Text style={styles.textt}>{CartItems.length} Item</Text>

                  <Text style={styles.textt}>|</Text>
                  <Text style={styles.textt}>₹ {netPayable}</Text>
                  <View style={styles.savingPrice}>
                    <Text style={styles.saved}>
                      ₹{cartTotalMrp - cartTotalPrice} saved
                    </Text>
                  </View>
                </View>
                <Pressable onPress={() => navigation.navigate('mainCart')}>
                  <View>
                    <Text style={styles.viewText}>View Cart</Text>
                  </View>
                </Pressable>
              </View>
            </>
          ) : (
            <>
              <View style={styles.BottomBoxEmpty}>
                <Text style={styles.ItemText}>
                  Add items in cart to get more discounts
                </Text>
              </View>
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
                    <Text style={styles.rbamount}>
                      ₹{packsize.SellingPrice}
                    </Text>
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
                                  <Icon4
                                    name="plus"
                                    style={styles.plusssssss}
                                  />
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
  );
};

export default CategoryPage;

const styles = StyleSheet.create({
  lottiani: {
    height: responsiveHeight(70),
    width: responsiveWidth(79),
    alignItems: 'center',
    justifyContent: 'center',
  },

  MainCategoryPage: {
    // borderWidth: 2,
    width: '100%',
    height: '100%',
    backgroundColor: '#fff',
    elevation: 5,
  },
  NavCategoryPage: {
    // borderWidth:2,
    height: responsiveHeight(8),
    borderBottomWidth: 1,
    borderColor: '#ebebe0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveWidth(2.5),
  },
  nav1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  veggContainer: {
    // borderWidth:1,
    width: responsiveWidth(16),
    height: responsiveHeight(6),
    alignItems: 'center',
    marginTop: responsiveHeight(1),
    // backgroundColor:'#c2f0c2'
  },
  veggImg: {
    // borderWidth:2,
    width: responsiveWidth(15),
    height: responsiveHeight(5),
    padding: responsiveWidth(2),
  },
  arrowleftIcon: {
    fontSize: responsiveFontSize(3),
    color: '#000',
  },
  navHeading: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: 'bold',
    color: '#000',
  },
  SerchVeggIcon: {
    fontSize: responsiveFontSize(2.5),
    color: '#000',
  },
  nav2: {
    borderWidth: 2,
    padding: responsiveWidth(1.5),
    borderRadius: 100,
    backgroundColor: '#f0f5f5',
    borderColor: '#f0f5f5',
  },
  SubCategoryPage: {
    // borderWidth:2,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
  },
  Catpart1: {
    // borderWidth: 1,
    height: responsiveHeight(100),
    // width: '22%',
    width: responsiveWidth(22),
    // borderColor: '#f0f5f5',
    // backgroundColor:'red',
    alignItems: 'center',
    // borderTopLeftRadius:1,
  },
  Catpart2: {
    borderWidth: 0.5,
    height: responsiveHeight(84),
    width: responsiveWidth(78),
    borderColor: '#ccc',
    paddingTop: responsiveHeight(0.8),
    paddingLeft: responsiveWidth(1),
    alignItems: 'center',
    justifyContent: 'center',
    // borderWidth:1,

  },
  InsideCart: {
    borderRadius: 8,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  catpageItemsContainer: {
    // borderWidth:2,
    width: responsiveHeight(11),
    height: responsiveHeight(150),
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'column',
    gap: 20,
    marginTop: responsiveHeight(1),
  },
  catpageItemsContainer1: {
    // borderWidth:2,
    width: responsiveHeight(15),
    height: responsiveHeight(150),
    borderRadius: 10,
    marginTop: responsiveHeight(1),
    gap: 10,
  },
  veg1: {
    // borderWidth:2,
    width: responsiveHeight(10),
    height: responsiveHeight(10),
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dicount: {
    alignItems: 'center',
    width: responsiveWidth(20),
    borderTopLeftRadius: 6,
    borderBottomRightRadius: 12,
    backgroundColor: '#009933',
    position: 'absolute',
    top: -5,
    left: -4,
  },
  percentagee: {
    color: '#fff',
    fontSize: responsiveFontSize(1.3),
    fontWeight: 'bold',
    padding: responsiveWidth(1),
  },
  VegImgg: {
    // borderWidth:2,
    width: responsiveWidth(15),
    height: responsiveHeight(7),
    borderRadius: 30,
  },
  VegImgContainer: {
    // borderWidth:2,
    width: responsiveWidth(15),
    height: responsiveHeight(7),
    backgroundColor: '#e6ffe6',
    borderRadius: 10,
  },
  Subheads: {
    fontSize: responsiveFontSize(1.4),
    fontWeight: '600',
    color: '#000',
  },
  cardsTotal: {},
  CardContainers: {
    height: responsiveHeight(26),
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    // width: '96%',
  },
  CardContainers1: {
    height: responsiveHeight(26),
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  Cardd: {
    borderWidth: 1,
    width: responsiveHeight(18),
    borderColor: '#f0f5f5',
    borderRadius: 8,
    height: responsiveHeight(26),
    backgroundColor: '#fff',
    elevation: 5,
  },
  VegImgContainer1: {
    // borderWidth:2,
    borderRadius: 8,
    height: responsiveHeight(14),
  },
  imgcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegimgg: {
    height: responsiveHeight(12),
    width: responsiveWidth(20),
  },
  itemNamee: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
    color: '#000',
    // borderWidth:2,
    // padding:responsiveWidth(1)
  },
  priceandDicount: {
    flexDirection: 'row',
    gap: 10,
    // borderWidth:2,
  },
  freshveg: {
    fontSize: responsiveFontSize(1.6),
    fontWeight: '400',
  },

  weightofItem: {
    // borderWidth:2,
    fontSize: responsiveFontSize(1.5),
    alignItems: 'center',
    fontWeight: '800',
    color: '#000',
  },
  weightandcount: {
    // borderWidth:2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countt: {
    flexDirection: 'row',
    borderWidth: 2,
    backgroundColor: '#009933',
    borderColor: '#009933',
    alignItems: 'center',
    width: responsiveWidth(15),
    borderRadius: 4,
    justifyContent: 'space-between',
    height: responsiveHeight(3),
  },
  countt1: {
    flexDirection: 'row',

    backgroundColor: '#009933',

    alignItems: 'center',
    width: responsiveWidth(15),
    borderRadius: 4,
    justifyContent: 'center',
    height: responsiveHeight(3),
  },
  counticonn: {
    color: '#fff',
    fontSize: responsiveFontSize(2),
  },
  countNumber: {
    color: '#fff',
    fontSize: responsiveFontSize(1.7),
    fontFamily: 'Roboto-Bold',
  },
  countNumber1: {
    color: '#fff',
    fontSize: responsiveFontSize(1.1),
  },
  costt: {
    fontSize: responsiveFontSize(1.6),
    fontWeight: '600',
    color: '#000',
    alignItems: 'center',
  },
  costt1: {
    fontSize: responsiveFontSize(1.6),
    alignItems: 'center',
    textDecorationLine: 'line-through',
    color: '#ccc',
  },
  // footer
  footerCatgoryPage: {
    bottom: 120,
    height: responsiveHeight(1.3),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#fff',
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
  subFooterPart: {
    marginTop: responsiveHeight(4),
    width: '96%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: responsiveHeight(5.5),
    backgroundColor: '#009933',
    padding: responsiveHeight(1),
    borderRadius: 6,
  },
  footpart1: {
    display: 'flex',
    flexDirection: 'row',
    // width: '60%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  savingPrice: {
    borderWidth: 1,
    width: responsiveWidth(20),
    alignItems: 'center',
    backgroundColor: '#006600',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(3),
    borderColor: '#006600',
    marginLeft: responsiveWidth(2),
  },
  saved: {
    color: '#fff',
    fontWeight: 'bold',
  },
  viewText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: responsiveFontSize(2),
  },
  textt: {
    color: '#fff',
    alignItems: 'center',
    fontWeight: '700',
  },
  activeSubcategory: {
    borderColor: '#ff6347', // Use a color that stands out, like Tomato
    backgroundColor: '#ffe4e1', // Lighten the background when active
    borderRadius: 20,
  },
  BottomBoxEmpty: {
    marginTop: responsiveHeight(4),
    width: '96%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(5.3),
    backgroundColor: '#009933',
    padding: responsiveHeight(1),
    borderRadius: 6,
    // marginBottom: responsiveHeight(1),
  },
  ItemText: {
    color: 'white',
    fontWeight: 'bold',
    textTransform: 'capitalize',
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
  sideplus2: {
    height: responsiveHeight(4.5),
    width: responsiveHeight(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    backgroundColor: '#009933',
    borderRadius: 5,
  },

  // =================================Nishitha Code
  imagecontainer: {
    height: responsiveHeight(28),
    width: responsiveWidth(10),
    elevation: 3,
    borderRadius: 10,
  },
  imagecontainer: {
    backgroundColor: '#fff',
    height: responsiveHeight(28),
    width: responsiveWidth(36.5),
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
    backgroundColor: '#fff',
  },
  discountpercentage: {
    width: responsiveWidth(20),
    height: responsiveHeight(4.5),
    backgroundColor: '#009933',
    borderTopEndRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomEndRadius: 30,
  },
  imageeee: {
    backgroundColor: '#fff',
    height: responsiveHeight(18),
    width: responsiveWidth(30),
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgsty: {
    height: responsiveHeight(10),
    width: responsiveWidth(30),
    alignItems: 'center',
    justifyContent: 'center',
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
  containertext: {
    fontSize: responsiveFontSize(1.6),
    color: '#000',
  },
  textprice: {
    color: '#000',
    fontWeight: '600',
  },

  starcolor: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
  },
  quantities: {
    color: '#000',
    fontSize: responsiveFontSize(1.5),
  },
  arrowdown: {
    color: '#000',
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
  },
  forabove: {
    alignItems: 'flex-end',
    marginTop: responsiveHeight(1),
    marginLeft: responsiveWidth(34),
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
  plusss: {
    color: '#ffff',
    fontSize: responsiveFontSize(2.2),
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
  minusss: {
    color: '#ffff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2.5),
  },
  countincrement: {
    color: '#ffff',
    fontSize: responsiveFontSize(2),
  },
  plusssssss: {
    color: '#ffff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.9),
  },
  discounttext: {
    color: '#ffff',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.9),
  },
  loadingcontainer: {
    height: responsiveHeight(30),
    width: responsiveWidth(30),
    // backgroundColor: "red",
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadinglottie: {
    height: responsiveHeight(30),
    width: responsiveWidth(30),
  },
});
