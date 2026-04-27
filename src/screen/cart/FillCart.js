import {
  StatusBar,
  StyleSheet,
  Image,
  Text,
  View,
  Pressable,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
  Animated,
  Button,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/MaterialIcons';
import Icon3 from 'react-native-vector-icons/Octicons';
import Icon4 from 'react-native-vector-icons/FontAwesome';
import Icon5 from 'react-native-vector-icons/Entypo';
import Icon6 from 'react-native-vector-icons/Ionicons';

import { useDispatch, useSelector } from 'react-redux';
import { Baseurl } from '../../../config/BaseUrl';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  addtoCart,
  decrementCart,
  getCartTotal,
} from '../../redux/cart/CartSlice';
import { useRef } from 'react';
import {
  clientUpdate,
  walletTransitionPost,
  walletUpdateAfterOrder,
} from '../../redux/authentication/AuthenticationSlice';
import { newOrder } from '../../redux/order/OrderSlice';
import { useEffect } from 'react';
const FillCart = () => {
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
  const {
    name,
    currentAddress,
    clientid,
    email,
    loginData,
    walletUse,
    paymentType,
    isAuth,
    address,
  } = useSelector(state => state.Athentication);

  console.log(address, 'address');
  console.log(currentAddress, 'currentAddress');

  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [show, setShow] = useState(false);
  const [cartamountDetails, setCartamountDetails] = useState('');
  const [btnLoading, setbtnLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const refRBSheet = useRef();
  const refRBSheet1 = useRef();

  useEffect(() => {
    dispatch(getCartTotal());
  }, [CartItems]);
  useEffect(() => {
    if (modalVisible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [modalVisible]);

  const handledecreasequtcart = cartItem => {
    dispatch(decrementCart(cartItem));
    dispatch(getCartTotal());
  };

  const handleincreasequtcart = cartItem => {
    dispatch(addtoCart(cartItem));
    dispatch(getCartTotal());
  };

  useEffect(() => {
    let cartTotalAmountN = 0;
    let totalAmount = 0;
    let netPayableN = 0;
    let cartTotalMrpN = 0;
    let cartTotalPriceN = 0;
    let logisticsAmountN = 40;
    const totalitem = CartItems;

    for (let i = 0; i < totalitem.length; i++) {
      cartTotalAmountN =
        Number(cartTotalAmountN) + Number(CartItems[i].TotalAmount);
      cartTotalMrpN = Number(cartTotalMrpN) + Number(CartItems[i].TotalMrp);
      cartTotalPriceN =
        Number(cartTotalPriceN) + Number(CartItems[i].TotalPrice);
    }

    if (cartTotalAmountN >= 500) {
      logisticsAmountN = 0;
    } else {
      logisticsAmountN = 40;
    }
    totalAmount =
      Number(cartTotalAmountN) +
      Number(logisticsAmountN) -
      Number(CouponDiscountAmount);
    netPayableN = Number(totalAmount) - Number(usedWalletAmount);

    const cartAmountsForm = {
      cartTotalAmount: Number(cartTotalAmountN),
      netPayable: Number(netPayableN),
      cartTotalMrp: Number(cartTotalMrpN),
      cartTotalPrice: Number(cartTotalPriceN),
      logisticsAmount: Number(logisticsAmountN),
      totalAmount: Number(totalAmount),
    };
    setCartamountDetails(cartAmountsForm);
  }, [CartItems]);

  const cashOnDeliveryHandleSubmit = async e => {
    if (!btnLoading) {
      setbtnLoading(true);
      const addressString = `${currentAddress.HNo +
        ',' +
        currentAddress.StreetDet +
        ',' +
        currentAddress.AName +
        ',' +
        currentAddress.LandMark +
        ',' +
        currentAddress.City +
        ',' +
        currentAddress.State +
        ',' +
        currentAddress.Type +
        ',' +
        currentAddress.Pincode
        }`;

      let grandasTotal = 0;
      if (!walletUse) {
        grandasTotal = cartamountDetails.netPayable;
      } else {
        grandasTotal = updateNetPayable;
      }

      let CartItemForNow = CartItems.map(item => ({
        ...item,
        Brand: item.Brand || 'Brand',
      }));

      var date = new Date();
      date.setDate(date.getDate() + 1);
      if (currentAddress !== '' && cartamountDetails.totalAmount > 0) {
        const orderData = {
          ClientId: clientid,
          ClientName: name,
          TotalAmount: Number(cartamountDetails.totalAmount),
          Email: email,
          DeliveryCharge: logisticsAmount,
          wallet: usedWalletAmount,
          GrandTotal:
            Number(cartamountDetails.totalAmount) - Number(usedWalletAmount),
          Address: addressString,
          AreaName: currentAddress.StreetDet,
          Mobile: loginData.Mobile,
          PaymentStatus: 'COD',
          PaymentMode: 'COD',
          ExpectedDelDate: date,
          ProductCount: CartItemForNow.length,
          Saving:
            cartamountDetails.cartTotalMrp +
            CouponDiscountAmount -
            cartamountDetails.cartTotalPrice,
          Cashback: '0',
          CurrentStatus: 'Not Paid',
          TxnId: 'NA',
          couponDetails: {
            // coupon: cartCoupon.CouponName,
            // couponCode: cartCoupon.Title,
            // couponDis: CouponDiscountAmount,
            // CouponTitle: cartCoupon.Title,
            // CouponDescription: cartCoupon.Description,
          },
          OrderProducts: CartItemForNow,
        };
        const order = await dispatch(newOrder(orderData));
        if (!order) {
        } else {
          if (order.payload.success) {
            dispatch(clearCart());
            const orderId = order.payload.order;
            const userUpdateForm = {
              claintid: loginData._id,
              WalletBalance: loginData.WalletBalance - usedWalletAmount,
            };

            const client = await dispatch(clientUpdate(userUpdateForm));

            dispatch(
              walletUpdateAfterOrder(
                loginData.WalletBalance - usedWalletAmount,
              ),
            );

            const walletForm = {
              ClientId: loginData._id,
              previousAmount: loginData.WalletBalance,
              availableAmount: loginData.WalletBalance - usedWalletAmount,
              transactionAmount: usedWalletAmount * -1,
              orderId: orderId._id,
              Type: 'Wallet debit on New Order',
              ClientName: loginData.Name,
              Mobile: loginData.Mobile,
            };

            dispatch(walletTransitionPost(walletForm));

            const sendOptthowwp = async () => {
              // const name = name;
              const mobile = loginData.Mobile;
              let data = JSON.stringify({
                countryCode: '+91',
                phoneNumber: mobile,
                callbackData: 'some text here',
                type: 'Template',
                template: {
                  name: 'order_placed_prepaid',
                  languageCode: 'en',
                  bodyValues: [name],
                },
              });

              let config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: 'https://api.interakt.ai/v1/public/message/',
                headers: {
                  Authorization:
                    'Basic djlWdldPY1habHlBbEtoZkFFUl8zVWdQTDAycmJqWl9BWHd4dDF4eHVjMDo=',
                  'Content-Type': 'application/json',
                },
                data: data,
              };

              axios
                .request(config)
                .then(response => {
                  // console.log(JSON.stringify(response.data));
                })
                .catch(error => {
                  console.log(error);
                });
            };
            sendOptthowwp();

            toast.success('ORDER PLACED SUCCESSFULL', {
              position: 'top-center',
              autoClose: 500,
            });
            navigate('/order-success');
          } else {
            toast.error('ORDER NOT PLACED SUCCESSFULL', {
              position: 'top-center',
              autoClose: 2000,
            });
            setbtnLoading(false);
          }
        }
      } else if (cartamountDetails.totalAmount === 0) {
        toast.error('Please Check The Cart Products', {
          position: 'top-center',
          autoClose: 2000,
        });
      } else {
        toast.error('Please Add Address', {
          position: 'top-center',
          autoClose: 2000,
        });
      }
    }
  };

  const PayNaviGation = () => {
    if (isAuth) {
      navigation.navigate('paymentScreen');
    } else {
      navigation.navigate('loginScreen');
    }
  };

  return (
    <View style={{ backgroundColor: '#fff', height: responsiveHeight(100) }}>
      <StatusBar barStyle="light-content" backgroundColor={'#009933'} />

      <View style={styles.forcontainer}>
        <View style={styles.conatinerr}>
          <View style={styles.mainconatiner}>
            <Pressable onPress={() => navigation.goBack()}>
              <View style={styles.toparrow}>
                <Icon name="arrowleft" style={styles.arrow} />
              </View>
            </Pressable>
            <View>
              <Text style={styles.cartnumber}>Cart {CartItems.length}</Text>
            </View>
          </View>
          <Pressable onPress={() => navigation.navigate('homeScreen')}>
            <View style={styles.addmorebtn}>
              <Text style={styles.textbtn}>Add More</Text>
            </View>
          </Pressable>
        </View>
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <View style={styles.freedelivery}>
            {loginData.VipStatus ? (
              <>
                <Text style={styles.forblod}>FREE DELIVERY</Text>
              </>
            ) : (
              <>
                {cartTotalPrice >= 299 ? (
                  <>
                    <Text
                      style={{
                        color: '#000',
                        fontSize: responsiveFontSize(1.6),
                      }}>
                      You have unlocked FREE DELIVERY on this order !
                    </Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.normaltedxt}>
                      Add items Worth
                      <Text style={styles.forblod}>
                        {' '}
                        ₹ {299 - cartTotalPrice}{' '}
                      </Text>
                      to unlock
                    </Text>
                  </>
                )}
              </>
            )}
          </View>
        </View>
        <View style={styles.forscrolliadded}>
          <ScrollView showsVerticalScrollIndicator={true}>
            <View style={styles.scrolldown}>
              <View style={styles.bgcolor}>
                <View style={styles.applycouponinside}>
                  <View>
                    <Icon1
                      name="brightness-percent"
                      style={styles.percentage}
                    />
                  </View>
                  <View style={styles.contentmove}>
                    <Text style={styles.apply}>Apply Coupon</Text>
                    <Text style={styles.savemore}>
                      Save more with Coupon availabe for you
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.cartitems}>
                {CartItems &&
                  CartItems.map((cart, index) => (
                    <View style={styles.subcart} key={index}>
                      <View style={styles.forsideone}>
                        <View style={styles.imgcontainer}>
                          <Image
                            source={{ uri: cart.ImgUrl }}
                            style={styles.imagee}
                          />
                        </View>
                        <View style={styles.tomove}>
                          <View>
                            <Text style={styles.productname}>
                              {cart.ItemName.length > 13
                                ? cart.ItemName.substring(0, 12) + '...'
                                : cart.ItemName}
                            </Text>
                          </View>
                          <View>
                            <Text style={styles.quantotyss}>
                              {cart.PackSize}
                            </Text>
                          </View>
                        </View>
                      </View>
                      <View>
                        <View style={styles.setcontainer}>
                          <View style={styles.incrementcard}>
                            <Pressable
                              onPress={() => handledecreasequtcart(cart)}>
                              <View>
                                <Icon name="minus" style={styles.cardsymbol} />
                              </View>
                            </Pressable>
                            <View>
                              <Text style={styles.cardsymbol}>{cart.Qty}</Text>
                            </View>
                            <Pressable
                              onPress={() => handleincreasequtcart(cart)}>
                              <View>
                                <Icon name="plus" style={styles.cardsymbol} />
                              </View>
                            </Pressable>
                          </View>
                          <View style={{ marginRight: responsiveWidth(2) }}>
                            <Text style={styles.disountprice}>
                              ₹{cart.Price}
                            </Text>
                            <Text style={styles.acctualmoney}>₹{cart.Mrp}</Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  ))}
              </View>
              <Pressable onPress={() => refRBSheet.current.open()}>
                <View style={styles.topay}>
                  <View style={styles.subto_pay}>
                    <View style={styles.subpay}>
                      <View>
                        <Icon3 name="note" style={styles.payicon} />
                      </View>
                      <View style={styles.topayy}>
                        <Text style={styles.boldcontenttt}>To Pay</Text>
                        <Text style={styles.included}>
                          Incl .all taxes and charges
                        </Text>
                      </View>
                    </View>
                    <View style={styles.subinner}>
                      <View>
                        <Text style={styles.boldmoney}>
                          ₹
                          {Number(cartamountDetails.totalAmount) -
                            Number(usedWalletAmount)}
                        </Text>
                        <Text style={styles.savedmoney}>
                          SAVING ₹{cartTotalMrp - cartTotalPrice}
                        </Text>
                      </View>
                      <View>
                        <Icon2
                          name="keyboard-arrow-right"
                          style={styles.saveicons}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              </Pressable>

              <View style={styles.cancelation}>
                <View>
                  <Text style={styles.policybold}>Cancellation Policy</Text>
                </View>
                <View style={styles.tosubflex}>
                  <View style={styles.toflexxontent}>
                    <View>
                      <Icon1 name="alarm" style={styles.goldcontent} />
                    </View>
                    <View>
                      <Text style={styles.textcontent}>
                        Order cannot be cancelled and are non-refundable once
                        packed for delivery
                      </Text>
                    </View>
                  </View>
                  <View style={styles.toflexxontent1}>
                    <View>
                      <Icon4 name="rupee" style={styles.goldcontent} />
                    </View>
                    <View>
                      <Text style={styles.textcontent1}>
                        In case of unexpected delays or isssues,a refund will be
                        provided.
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
        {isAuth ? (
          <>
            {currentAddress !== '' ? (
              <>
                <View style={styles.downcontentmain}>
                  <View
                    style={{
                      display: 'flex',
                      width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      paddingHorizontal: responsiveWidth(3),
                      paddingVertical: responsiveHeight(1),
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        gap: 10,
                      }}>
                      <View>
                        <Text style={styles.deliver}>Others:</Text>
                      </View>
                      <View>
                        {currentAddress ? (
                          <Text style={styles.deliver1}>
                            {currentAddress.StreetDet},{currentAddress.LandMark}
                            ,{currentAddress.City + '\n'}
                            {currentAddress.State}
                            {currentAddress.Mobile}
                          </Text>
                        ) : (
                          <>
                            <Text style={styles.deliver1}>
                              {currentAddress.StreetDet},
                              {currentAddress.LandMark},
                              {currentAddress.City + '\n'}
                              {currentAddress.State}
                              {currentAddress.Mobile}
                            </Text>
                          </>
                        )}
                      </View>
                    </View>
                    <Pressable
                      onPress={() => navigation.navigate('selectedAddress')}>
                      <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Icon5 name="location-pin" style={styles.arrow1} />
                        <Text style={styles.toaddnewAddress}>Change</Text>
                      </View>
                    </Pressable>
                  </View>
                  <View style={styles.downcontent}>
                    <View style={styles.subcntents}>
                      <Text style={styles.contentto}>To Pay</Text>
                      <Text style={styles.bold}>
                        ₹
                        {Number(cartamountDetails.totalAmount) -
                          Number(usedWalletAmount)}
                      </Text>
                    </View>

                    {200 <= netPayable ? (
                      <>
                        <Pressable onPress={() => PayNaviGation()}>
                          <View style={styles.paymentbtnnormal}>
                            <Text style={styles.paymentcontent}>
                              MAKE PAYMENT
                            </Text>
                          </View>
                        </Pressable>
                      </>
                    ) : (
                      <>
                        <Pressable onPress={() => setModalVisible(true)}>
                          <View style={styles.paymentbtn}>
                            <Text style={styles.paymentcontent}>
                              MAKE PAYMENT
                            </Text>
                          </View>
                        </Pressable>
                      </>
                    )}
                  </View>
                </View>
              </>
            ) : (
              <>
                <Pressable
                  onPress={() => navigation.navigate('LocationSearch')}>
                  <View style={styles.addproceedcon}>
                    <View style={styles.addproceedcon1}>
                      <Text style={styles.addproceedtext}>
                        Proceed to Checkout
                      </Text>
                    </View>
                  </View>
                </Pressable>
              </>
            )}
          </>
        ) : (
          <>
            <Pressable onPress={() => navigation.navigate('loginScreen')}>
              <View style={styles.addproceedcon}>
                <View style={styles.addproceedcon1}>
                  <Text style={styles.addproceedtext}>Proceed to Checkout</Text>
                </View>
              </View>
            </Pressable>
          </>
        )}
      </View>
      <RBSheet
        ref={refRBSheet}
        height={320}
        openDuration={350}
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
        <View style={{ height: '100%', padding: responsiveHeight(2) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon2 name="edit-note" style={styles.billicon} />
            <Text
              style={{
                color: '#000',
                paddingLeft: responsiveWidth(1.4),
                fontFamily: 'Roboto-Bold',
                fontSize: responsiveFontSize(2.2),
              }}>
              Bill Summary
            </Text>
          </View>
          <View style={styles.mainitamcontainer}>
            <View style={styles.itamcontainer}>
              <View style={styles.gstcontainer}>
                <Text style={styles.itemtext}>Total MRP</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {/* <Text style={styles.linethtext}>₹ 420</Text> */}
                <Text style={styles.totaltext}>
                  {' '}
                  ₹{Number(cartamountDetails.cartTotalMrp)}
                </Text>
              </View>
            </View>
            <View style={styles.handllingcontainer}>
              <Text style={styles.itemtext}>Sub-Total</Text>
              <Text style={styles.totaltext}>
                {' '}
                ₹{cartamountDetails.cartTotalAmount}
              </Text>
            </View>
            <View style={styles.handllingcontainer}>
              <Text style={styles.itemtext}>Coupon/Code</Text>
              <Text style={styles.totaltext}>
                {' '}
                - ₹{Number(cartCouponDiscount)}
              </Text>
            </View>
            <View style={styles.handllingcontainer}>
              <Text style={styles.itemtext}>Wallet Used</Text>
              <Text style={styles.totaltext}>
                {' '}
                - ₹{Number(usedWalletAmount)}
              </Text>
            </View>
            <View style={styles.handllingcontainer}>
              <Text style={styles.itemtext}>Delivery Fee</Text>
              {cartTotalPrice >= 299 ? (
                <>
                  <Text style={styles.totaltext}>₹0</Text>
                </>
              ) : (
                <>
                  <Text style={styles.totaltext}>
                    ₹{cartamountDetails.logisticsAmount}
                  </Text>
                </>
              )}
            </View>
          </View>
          <View style={{ padding: responsiveHeight(0.7) }}>
            <View style={styles.topaycontainer}>
              <Text style={styles.topaytext}>To Pay</Text>
              <Text style={styles.topatamount}>
                ₹
                {Number(cartamountDetails.totalAmount) -
                  Number(usedWalletAmount)}{' '}
              </Text>
            </View>
            <View style={styles.topaycontainer}>
              <Text style={styles.incltext}>Incl.all taxes and charges</Text>
              <View style={styles.savingcontainer}>
                <Text style={styles.savingtext}>
                  SAVING ₹{cartTotalMrp - cartTotalPrice}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </RBSheet>
      <RBSheet
        ref={refRBSheet1}
        height={440}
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
          <View
            style={{
              marginLeft: responsiveHeight(2),
              borderBottomWidth: 0.5,
              borderColor: '#ccc',
              paddingBottom: responsiveHeight(1.4),
            }}>
            <View style={styles.addresscontainer}>
              <Icon name="arrowleft" style={styles.arrowleft} />

              <Text style={styles.selecttext}>Select an Address</Text>
            </View>
          </View>
          <Pressable>
            <View
              style={{
                marginLeft: responsiveHeight(2),
                borderBottomWidth: 0.5,
                borderColor: '#ccc',
                paddingBottom: responsiveHeight(1.4),
              }}>
              <View style={styles.addarecontainer}>
                <Icon6 name="add-circle-outline" style={styles.outlineicon} />
                <Text style={styles.addadretext}>Add Address</Text>
              </View>
            </View>
          </Pressable>
          <View
            style={{
              marginLeft: responsiveHeight(2),
              borderBottomWidth: 0.5,
              borderColor: '#ccc',
              paddingBottom: responsiveHeight(1.4),
              marginTop: responsiveHeight(1.4),
            }}>
            <View style={styles.saveaddadrecontainer}>
              <Text style={styles.saveaddadretext}>SAVED ADDRESSES</Text>
            </View>
          </View>
          <View
            style={{
              marginLeft: responsiveHeight(2),
              marginTop: responsiveHeight(1.4),
            }}>
            <Text style={styles.nearbytext}>Nearby address(s)</Text>
          </View>
          <View style={styles.worksharpcontainer}>
            <Icon6 name="location-sharp" style={styles.locsharpicon} />

            <View>
              <Text style={styles.workaddtext}>
                203,Ameerpet, Sr nager, Hyderabad ,Telangana
              </Text>
            </View>
          </View>
        </View>
      </RBSheet>
      <View style={styles.modelcontent}>
        <Modal
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
          animationType="none">
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={styles.modalContainer}>
              <Animated.View style={[styles.modalView, { opacity: fadeAnim }]}>
                <Text style={styles.orderstyle}>
                  Add products worth more than 200
                </Text>
                {/* <Button title="Close"
                  style={{ backgroundColor: "red" }}
                  onPress={() => setModalVisible(false)} /> */}
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}>
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </View>
  );
};

export default FillCart;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    width: '80%',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  orderstyle: {
    marginBottom: 20,
    fontSize: 16,
    color: '#000',
    fontWeight: '600',
    fontFamily: 'Roboto-Medium',
  },
  closeButton: {
    backgroundColor: '#CEFBE4',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  closeButtonText: {
    color: '#009933',
    fontSize: 16,
    fontWeight: 'bold',
  },
  forscrolliadded: {
    height: responsiveHeight(73),
  },
  forcontainer: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
  },
  conatinerr: {
    height: responsiveHeight(7),
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    padding: responsiveWidth(2.5),
    justifyContent: 'space-between',
  },
  arrow: {
    fontSize: responsiveFontSize(3),
    color: '#000',
    fontWeight: '600',
    paddingLeft: responsiveWidth(2),
  },
  billicon: {
    fontSize: responsiveFontSize(3),
    color: '#000',
    fontWeight: '600',
    paddingLeft: responsiveWidth(2),
  },
  mainconatiner: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  cartnumber: {
    fontSize: responsiveFontSize(2.3),
    color: '#000',
    fontFamily: 'Roboto-Bold',
    paddingLeft: responsiveWidth(4),
  },

  // modalView: {
  //   height: responsiveHeight(10),
  //   width: responsiveWidth(100),
  //   backgroundColor: "#ffff",
  //   elevation: 5,
  //   alignItems: "center",
  //   gap: 10,
  //   justifyContent: "center"

  //   // backgroundColor: "red"
  // },
  // orderstyle: {
  //   color: "#000",
  //   fontSize: responsiveFontSize(1.8),
  //   fontWeight: "500"
  // },
  addmorebtn: {
    height: responsiveHeight(4.5),
    width: responsiveWidth(20),
    borderWidth: 1,
    borderColor: '#009933',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#009933',
    borderRadius: 6,
  },
  textbtn: {
    color: '#ffff',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.5),
  },
  freedelivery: {
    height: responsiveHeight(5.2),
    // width: responsiveWidth(95),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: '#ffff',
    backgroundColor: '#CEFBE4',
    elevation: 2,
    borderRadius: 5,
  },
  forblod: {
    // color: '#ffff',
    // color: "#000",
    color: '#009933',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.6),
  },
  normaltedxt: {
    // color: '#ffff',
    // color: "#000",
    color: '#009933',
    fontSize: responsiveFontSize(1.6),
  },
  bgcolor: {
    height: responsiveHeight(10),
    // width: responsiveWidth(100),
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applycouponinside: {
    backgroundColor: '#ffff',
    elevation: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffff',
    paddingLeft: responsiveWidth(3),
    width: responsiveWidth(94),
    height: responsiveHeight(8),
    flexDirection: 'row',
    alignItems: 'center',
  },
  savemore: {
    color: '#009933',
    fontSize: responsiveFontSize(1.6),
  },
  apply: {
    color: '#000',
    fontWeight: '600',
    fontSize: responsiveFontSize(2),
  },
  percentage: {
    fontSize: responsiveFontSize(2.3),
    color: '#009933',
  },
  contentmove: {
    paddingLeft: responsiveWidth(5),
  },
  cartitems: {
    // height: responsiveHeight(11),
    elevation: 2,
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    justifyContent: 'center',
    width: responsiveWidth(100),
    // backgroundColor: "red"
  },
  setcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // gap: 20,
    width: responsiveWidth(34),
  },
  subcart: {
    width: responsiveWidth(94),
    height: responsiveHeight(10),
    elevation: 1,
    backgroundColor: '#ffff',
    padding: responsiveWidth(0.8),
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  forsideone: {
    flexDirection: 'row',
  },
  tomove: {
    paddingLeft: responsiveWidth(2),
  },
  imgcontainer: {
    width: responsiveWidth(15),
    height: responsiveHeight(6),
    backgroundColor: '#009933',
    borderRadius: 10,
  },
  imagee: {
    width: responsiveWidth(15),
    height: responsiveHeight(6),
    objectFit: 'contain',
    borderRadius: 10,
    backgroundColor: '#009933',
  },
  productname: {
    color: '#000',
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
  },
  quantotyss: {
    fontSize: responsiveFontSize(1.6),
    color: '#cccccc',
  },
  incrementcard: {
    width: responsiveWidth(20),
    height: responsiveHeight(4.5),
    backgroundColor: '#009933',
    borderRadius: 5,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  cardsymbol: {
    color: '#ffff',
    fontWeight: '600',
    fontSize: responsiveFontSize(2.1),
  },
  disountprice: {
    color: '#000',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.8),
  },
  acctualmoney: {
    color: '#ccc',
    textDecorationLine: 'line-through',
    fontSize: responsiveFontSize(1.9),
  },
  topay: {
    height: responsiveHeight(12),
    width: responsiveWidth(100),
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subto_pay: {
    height: responsiveHeight(10),
    width: responsiveWidth(97),
    backgroundColor: '#ffff',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    padding: responsiveWidth(2),
    justifyContent: 'space-between',
  },
  payicon: {
    color: '#000',
    fontSize: responsiveFontSize(2),
  },
  subpay: {
    paddingLeft: responsiveWidth(2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  topayy: {
    paddingLeft: responsiveWidth(2),
  },
  boldcontenttt: {
    fontSize: responsiveFontSize(2.1),
    color: '#000',
    fontWeight: '600',
  },
  included: {
    fontSize: responsiveFontSize(1.3),
    color: '#808080',
  },
  subinner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  boldmoney: {
    fontSize: responsiveFontSize(1.9),
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'right',
  },
  savedmoney: {
    color: '#009933',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(1.4),
  },
  saveicons: {
    color: '#009933',
    fontSize: responsiveFontSize(1.9),
  },
  cancelation: {
    width: responsiveWidth(100),
    height: responsiveHeight(22),
    backgroundColor: '#ffff',
  },
  policybold: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: 'bold',
    color: '#000',
    padding: responsiveWidth(3),
  },
  goldcontent: {
    color: '#F29938',
    fontSize: responsiveFontSize(3),
  },
  textcontent: {
    color: '#000',
    width: responsiveWidth(90),
    paddingLeft: responsiveWidth(2),
    fontSize: responsiveFontSize(1.8),
    fontFamily: 'Roboto-Medium',
  },
  textcontent1: {
    color: '#000',
    width: responsiveWidth(90),
    paddingLeft: responsiveWidth(3.2),
    fontSize: responsiveFontSize(1.8),
    fontFamily: 'Roboto-Medium',
  },
  tosubflex: {
    height: responsiveHeight(13),
    justifyContent: 'center',
    paddingLeft: responsiveWidth(4),
  },
  toflexxontent: {
    flexDirection: 'row',
    gap: 3,
    paddingTop: responsiveHeight(2),
  },
  toflexxontent1: {
    flexDirection: 'row',
    gap: 3,
    paddingTop: responsiveHeight(2),
    paddingLeft: responsiveWidth(2),
  },
  addressspage: {
    height: responsiveHeight(17),
    width: responsiveWidth(100),
    padding: responsiveHeight(1.5),
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
    backgroundColor: '#ffff',
  },
  tomoveeee: {
    paddingLeft: responsiveWidth(4),
  },
  deliver: {
    color: '#000',
    fontWeight: '700',
    fontSize: responsiveFontSize(2),
  },
  contentaddress: {
    color: '#000',
    textAlign: 'center',
    fontWeight: '400',
    fontSize: responsiveFontSize(1.8),
  },
  deliver1: {
    color: '#333333',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.8),
  },
  addrescontent: {
    color: '#000',
    fontWeight: '200',
    fontSize: responsiveFontSize(1.3),
  },
  toaddnewAddress: {
    fontSize: responsiveFontSize(1.5),
    color: '#ff0066',
    fontWeight: 'bold',
  },
  downcontentmain: {
    height: responsiveHeight(12),
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#fff',
    elevation: 4,
  },
  downcontent: {
    height: responsiveHeight(8.5),
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    elevation: 4,
  },
  addresscontent: {
    color: '#ff9999',
    fontSize: responsiveFontSize(1.9),
  },
  bold: {
    color: '#000',
    fontSize: responsiveFontSize(2),
    fontFamily: 'Roboto-Medium',
  },
  contentto: {
    color: '#000',
    fontWeight: '300',
    fontSize: responsiveFontSize(1.8),
    fontFamily: 'Roboto-Bold',
  },
  paymentbtn1: {
    width: responsiveWidth(68),
    height: responsiveHeight(6),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#009933',
    opacity: 0.7,
  },
  paymentbtn: {
    width: responsiveWidth(68),
    height: responsiveHeight(6),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#009933',
  },
  paymentbtnnormal: {
    width: responsiveWidth(68),
    height: responsiveHeight(6),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#009933',
  },
  paymentcontent: {
    color: '#ffff',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.8),
  },
  toflexdownss: {
    paddingTop: responsiveHeight(2),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  containersub: {
    height: responsiveHeight(7.2),
    width: responsiveWidth(14),
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homecontent: {
    fontSize: responsiveFontSize(3),
    color: '#d9d9d9',
  },
  checkedicons: {
    color: '#009933',
    marginLeft: responsiveWidth(10),
    marginTop: responsiveHeight(-2.2),
    fontSize: responsiveHeight(2),
  },
  arrow1: {
    fontSize: responsiveFontSize(2),
    color: '#ff0066',
    fontWeight: '600',
  },
  addproceedcon: {
    height: responsiveHeight(8.5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    elevation: 6,
  },
  addproceedcon1: {
    width: responsiveWidth(90),
    height: responsiveHeight(6),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#009933',
  },
  addproceedtext: {
    color: '#fff',
    fontFamily: 'Roboto-Bold',
  },
  mainitamcontainer: {
    borderBottomWidth: 0.5,
    borderStyle: 'solid',
    borderColor: '#ccc',
    paddingBottom: responsiveHeight(2),
  },
  itamcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: responsiveHeight(2),
  },
  gstcontainer: {
    // borderBottomWidth: 0.5,
    // borderStyle: 'dashed',
    // borderColor: '#555',
    // paddingBottom: responsiveHeight(1),
  },
  itemtext: {
    color: '#000',
    fontSize: responsiveFontSize(1.6),
    fontFamily: 'Roboto-Medium',
    borderBottomWidth: 0.5,
    borderStyle: 'dashed',
    borderColor: '#555',
    paddingBottom: responsiveHeight(1),
  },
  linethtext: {
    color: '#ccc',
    fontSize: responsiveFontSize(1.6),
    fontFamily: 'Roboto-Medium',
    textDecorationLine: 'line-through',
    paddingRight: responsiveWidth(2),
  },
  totaltext: {
    color: '#000',
    fontSize: responsiveFontSize(1.9),
    fontFamily: 'Roboto-Medium',
  },
  handllingcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topaycontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: responsiveHeight(0.2),
  },
  topaytext: {
    color: '#000',
    fontFamily: 'Roboto-Bold',
    fontSize: responsiveFontSize(2),
  },
  topatamount: {
    color: '#000',
    fontFamily: 'Roboto-Bold',
    fontSize: responsiveFontSize(2.2),
  },
  incltext: {
    color: '#000',
    fontFamily: 'Roboto-Bold',
    fontSize: responsiveFontSize(1.6),
  },
  savingcontainer: {
    height: responsiveHeight(2),
    width: responsiveWidth(20),
    backgroundColor: '#e6ffe6',
  },
  savingtext: {
    color: '#008000',
    fontFamily: 'Roboto-Bold',
    fontSize: responsiveFontSize(1.4),
  },
  addresscontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: responsiveWidth(50),
  },
  arrowleft: {
    color: '#000',
    fontSize: responsiveFontSize(2.5),
  },
  selecttext: {
    color: '#000',
    fontFamily: 'Roboto-Bold',
    fontSize: responsiveFontSize(2),
  },
  addarecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: responsiveWidth(30),
    marginTop: responsiveHeight(2),
  },
  outlineicon: {
    fontSize: responsiveFontSize(2.3),
    color: '#ff0066',
    fontFamily: 'Roboto-Bold',
  },
  addadretext: {
    fontSize: responsiveFontSize(1.8),
    color: '#ff0066',
    fontFamily: 'Roboto-Bold',
  },
  saveaddadretext: {
    fontSize: responsiveFontSize(1.8),
    color: '#000',
    fontFamily: 'Roboto-Medium',
  },
  nearbytext: {
    fontSize: responsiveFontSize(1.5),
    color: '#009933',
    fontFamily: 'Roboto-Bold',
  },
  worksharpcontainer: {
    marginTop: responsiveHeight(2),
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: responsiveWidth(2.5),
  },
  locsharpicon: {
    fontSize: responsiveFontSize(2.6),
    color: '#009933',
  },
  workaddtext: {
    fontSize: responsiveFontSize(1.7),
    fontFamily: 'Roboto-Medium',
    width: responsiveWidth(80),
    color: '#000',
  },
});
