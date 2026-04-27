import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import CheckBox from '@react-native-community/checkbox';
import axios from "axios";
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/MaterialIcons';
import Icon3 from 'react-native-vector-icons/Entypo';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  newOrder,
  setpaymentUpdateOrder,
  updateOrder,
} from "../redux/order/OrderSlice";
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../redux/cart/CartSlice';

const PaymentScreen = () => {
  const {
    name,
    currentAddress,
    clientid,
    email,
    // loginData,
    walletUse,
    paymentType,
    address,
  } = useSelector((state) => state.Athentication);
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
  const { origin, isAuth, loginData } = useSelector(store => store.Athentication);

  const dispatch = useDispatch()
  const navigation = useNavigation();

  console.log(isAuth, 'isAuth');

  const [isChecked, setIsChecked] = useState(false);
  const [btnLoading, setbtnLoading] = useState(false);
  const [isChecked1, setIsChecked1] = useState(false);
  const [cartamountDetails, setCartamountDetails] = useState('');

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
  const cashOnDeliveryHandleSubmit = async (e) => {

    if (!btnLoading) {
      setbtnLoading(true);
      const addressString = `${currentAddress.HNo +
        "," +
        currentAddress.StreetDet +
        "," +
        currentAddress.AName +
        "," +
        currentAddress.LandMark +
        "," +
        currentAddress.City +
        "," +
        currentAddress.State +
        "," +
        currentAddress.Type +
        "," +
        currentAddress.Pincode
        }`;

      let grandasTotal = 0;
      if (!walletUse) {
        grandasTotal = cartamountDetails.netPayable;
      } else {
        grandasTotal = updateNetPayable;
      }

      let CartItemForNow = CartItems.map((item) => ({
        ...item,
        Brand: item.Brand || "Brand",
      }));

      const expectedDate = new Date();
      expectedDate.setDate(expectedDate.getDate() + 1);
      if (currentAddress !== "" && cartamountDetails.totalAmount > 0) {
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
          PaymentStatus: "COD",
          PaymentMode: "COD",
          ExpectedDelDate: new Date().toISOString(),
          ProductCount: CartItemForNow.length,
          Saving:
            cartamountDetails.cartTotalMrp +
            CouponDiscountAmount -
            cartamountDetails.cartTotalPrice,
          Cashback: "0",
          CurrentStatus: "Not Paid",
          TxnId: "NA",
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
              walletUpdateAfterOrder(loginData.WalletBalance - usedWalletAmount)
            );

            const walletForm = {
              ClientId: loginData._id,
              previousAmount: loginData.WalletBalance,
              availableAmount: loginData.WalletBalance - usedWalletAmount,
              transactionAmount: usedWalletAmount * -1,
              orderId: orderId._id,
              Type: "Wallet debit on New Order",
              ClientName: loginData.Name,
              Mobile: loginData.Mobile,
            };

            dispatch(walletTransitionPost(walletForm));

            const sendOptthowwp = async () => {
              // const name = name;
              const mobile = loginData.Mobile;
              let data = JSON.stringify({
                countryCode: "+91",
                phoneNumber: mobile,
                callbackData: "some text here",
                type: "Template",
                template: {
                  name: "order_placed_prepaid",
                  languageCode: "en",
                  bodyValues: [name],
                },
              });

              let config = {
                method: "post",
                maxBodyLength: Infinity,
                url: "https://api.interakt.ai/v1/public/message/",
                headers: {
                  Authorization:
                    "Basic djlWdldPY1habHlBbEtoZkFFUl8zVWdQTDAycmJqWl9BWHd4dDF4eHVjMDo=",
                  "Content-Type": "application/json",
                },
                data: data,
              };

              axios
                .request(config)
                .then((response) => {
                  // console.log(JSON.stringify(response.data));
                })
                .catch((error) => {
                  console.log(error);
                });
            };
            sendOptthowwp();

            toast.success("ORDER PLACED SUCCESSFULL", {
              position: "top-center",
              autoClose: 500,
            });
            navigate("/order-success");
          } else {
            toast.error("ORDER FAILURE", {
              position: "top-center",
              autoClose: 2000,
            });
            setbtnLoading(false);
          }
        }
      } else if (cartamountDetails.totalAmount === 0) {
        toast.error("Please Check The Cart Products", {
          position: "top-center",
          autoClose: 2000,
        });
      } else {
        toast.error("Please Add Address", {
          position: "top-center",
          autoClose: 2000,
        });
      }
    }
  };

  const payTmPayHandleSubmit = async (e) => {
    toast.error("Please Select COD", {
      position: "top-center",
      autoClose: 2000,
    });
    // if (!btnLoading) {
    //   setbtnLoading(true);
    //   const addressString = `${
    //     currentAddress.HNo +
    //     "," +
    //     currentAddress.StreetDet +
    //     "," +
    //     currentAddress.AName +
    //     "," +
    //     currentAddress.LandMark +
    //     "," +
    //     currentAddress.City +
    //     "," +
    //     currentAddress.State +
    //     "," +
    //     currentAddress.Type +
    //     "," +
    //     currentAddress.Pincode
    //   }`;
    //   let grandasTotal = 0;
    //   if (!walletUse) {
    //     grandasTotal = cartamountDetails.netPayable;
    //   } else {
    //     grandasTotal = updateNetPayable;
    //   }
    //   var date = new Date();
    //   date.setDate(date.getDate() + 1);
    //   if (currentAddress !== "") {
    //     const orderData = {
    //       ClientId: clientid,
    //       ClientName: name,
    //       TotalAmount: Number(cartamountDetails.totalAmount),
    //       Email: email,
    //       DeliveryCharge: cartamountDetails.logisticsAmount,
    //       wallet: usedWalletAmount,
    //       GrandTotal:
    //         Number(cartamountDetails.totalAmount) - Number(usedWalletAmount),
    //       Address: addressString,
    //       AreaName: currentAddress.StreetDet,
    //       Mobile: loginData.Mobile,
    //       PaymentStatus: "COD",
    //       PaymentMode: "COD",
    //       TxnId: "NA",
    //       CurrentStatus: "Not Paid",
    //       ExpectedDelDate: date,
    //       ProductCount: CartItems.length,
    //       Saving:
    //         cartamountDetails.cartTotalMrp +
    //         CouponDiscountAmount -
    //         cartamountDetails.cartTotalPrice,
    //       Cashback: "0",
    //       couponDetails: {
    //         // coupon: cartCoupon.CouponName,
    //         // couponCode: cartCoupon.Title,
    //         // couponDis: CouponDiscountAmount,
    //         // CouponTitle: cartCoupon.Title,
    //         // CouponDescription: cartCoupon.Description,
    //       },
    //       OrderProducts: CartItems,
    //     };
    //     const order = await dispatch(newOrder(orderData));
    //     if (!order) {
    //     } else {
    //       if (order.payload.success) {
    //         dispatch(paymentTypeChange("CashOnDelivery"));
    //         const orderId = order.payload.order;
    //         const orderCurrent = order.payload.order;
    //         const tranId = order.payload.respo;
    //         dispatch(setpaymentUpdateOrder(order.payload));
    //         const userUpdateForm = {
    //           claintid: loginData._id,
    //           WalletBalance: loginData.WalletBalance - usedWalletAmount,
    //         };
    //         const client = await dispatch(clientUpdate(userUpdateForm));
    //         dispatch(
    //           walletUpdateAfterOrder(loginData.WalletBalance - usedWalletAmount)
    //         );
    //         const walletForm = {
    //           ClientId: loginData._id,
    //           previousAmount: loginData.WalletBalance,
    //           availableAmount: loginData.WalletBalance - usedWalletAmount,
    //           transactionAmount: usedWalletAmount * -1,
    //           orderId: orderId._id,
    //           Type: "Wallet debit on New Order",
    //           ClientName: loginData.Name,
    //           Mobile: loginData.Mobile,
    //         };
    //         dispatch(walletTransitionPost(walletForm));
    //         var config = {
    //           root: "",
    //           style: {
    //             bodyBackgroundColor: "#fafafb",
    //             bodyColor: "",
    //             themeBackgroundColor: "#0FB8C9",
    //             themeColor: "#ffffff",
    //             headerBackgroundColor: "#284055",
    //             headerColor: "#ffffff",
    //             errorColor: "",
    //             successColor: "",
    //             card: {
    //               padding: "",
    //               backgroundColor: "",
    //             },
    //           },
    //           data: {
    //             orderId: orderCurrent._id,
    //             token: tranId.body.txnToken,
    //             tokenType: "TXN_TOKEN",
    //             amount: orderCurrent.GrandTotal /* update amount */,
    //           },
    //           payMode: {
    //             labels: {},
    //             filter: {
    //               exclude: [],
    //             },
    //             order: ["CC", "DC", "NB", "UPI", "PPBL", "PPI", "BALANCE"],
    //           },
    //           website: "WEBSTAGING",
    //           flow: "DEFAULT",
    //           merchant: {
    //             mid: "SHANTI03800179145316",
    //             redirect: false,
    //           },
    //           handler: {
    //             transactionStatus: function transactionStatus(paymentStatus) {
    //               setPaymentStatus(paymentStatus);
    //               window.Paytm.CheckoutJS.close();
    //               if (paymentStatus.STATUS === "TXN_SUCCESS") {
    //                 const orderPaymentForm = {
    //                   orderid: orderCurrent._id,
    //                   PaymentStatus: paymentStatus.STATUS,
    //                   CurrentStatus: "Paid",
    //                   TxnId: paymentStatus.TXNID,
    //                   PaymentMode: "PayTM",
    //                   GrandTotal: 0,
    //                 };
    //                 dispatch(updateOrder(orderPaymentForm));
    //                 navigate("/payment-success");
    //               } else if (paymentStatus.STATUS === "TXN_FAILURE") {
    //                 const orderPaymentForm = {
    //                   orderid: orderCurrent._id,
    //                   PaymentStatus: "",
    //                   CurrentStatus: "Failed",
    //                   TxnId: "NA",
    //                 };
    //                 dispatch(updateOrder(orderPaymentForm));
    //                 toast.error("PAYMENT FAILED", {
    //                   position: "top-center",
    //                   autoClose: 500,
    //                 });
    //                 navigate("/payment-failed");
    //               } else if (paymentStatus.STATUS === "PENDING") {
    //                 const orderPaymentForm = {
    //                   orderid: orderCurrent._id,
    //                   PaymentStatus: paymentStatus.STATUS,
    //                   CurrentStatus: "Pending",
    //                   TxnId: paymentStatus.TXNID,
    //                   PaymentMode: "PayTM",
    //                 };
    //                 dispatch(updateOrder(orderPaymentForm));
    //                 navigate("/payment-pending");
    //               }
    //             },
    //             notifyMerchant: function notifyMerchant(eventName, data) {
    //               // const orderPaymentForm = {
    //               //   orderid: orderCurrent._id,
    //               //   PaymentStatus: "Failed",
    //               //   CurrentStatus: "Failed",
    //               //   TxnId: "NA",
    //               // };
    //               // dispatch(updateOrder(orderPaymentForm));
    //               navigate("/payment-failed");
    //             },
    //           },
    //         };
    //         if (window.Paytm && window.Paytm.CheckoutJS) {
    //           window.Paytm.CheckoutJS.init(config)
    //             .then(function onSuccess() {
    //               window.Paytm.CheckoutJS.invoke();
    //             })
    //             .catch(function onError(error) {
    //               console.log("error => ", error);
    //             });
    //         }
    //         const sendOptthowwp = async () => {
    //           // const name = name;
    //           const mobile = loginData.Mobile;
    //           let data = JSON.stringify({
    //             countryCode: "+91",
    //             phoneNumber: mobile,
    //             callbackData: "some text here",
    //             type: "Template",
    //             template: {
    //               name: "order_placed_prepaid",
    //               languageCode: "en",
    //               bodyValues: [name],
    //             },
    //           });
    //           let config = {
    //             method: "post",
    //             maxBodyLength: Infinity,
    //             url: "https://api.interakt.ai/v1/public/message/",
    //             headers: {
    //               Authorization:
    //                 "Basic djlWdldPY1habHlBbEtoZkFFUl8zVWdQTDAycmJqWl9BWHd4dDF4eHVjMDo=",
    //               "Content-Type": "application/json",
    //             },
    //             data: data,
    //           };
    //           axios
    //             .request(config)
    //             .then((response) => {
    //               // console.log(JSON.stringify(response.data));
    //             })
    //             .catch((error) => {
    //               console.log(error);
    //             });
    //         };
    //         sendOptthowwp();
    //       } else {
    //         toast.error("ORDER NOT PLACED SUCCESSFULL", {
    //           position: "top-center",
    //           autoClose: 2000,
    //         });
    //         setbtnLoading(false);
    //       }
    //     }
    //   } else {
    //     toast.error("Please Add Address", {
    //       position: "top-center",
    //       autoClose: 2000,
    //     });
    //   }
    // }
  };

  const handlePlaceOrder = () => {
    if (isChecked === true) {
      paymentType === "CashOnDelivery"
        ? cashOnDeliveryHandleSubmit()
        : payTmPayHandleSubmit()
      dispatch(clearCart())
      navigation.navigate('orderSuccess');

    }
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
  return (
    <View>
      <View style={styles.MainPaymentpage}>
        {/* navbar */}
        <View style={styles.NavPaymentpage}>
          <Pressable onPress={() => navigation.goBack()}>
            <View>
              <Icon2 name="arrow-back-ios-new" style={styles.leftArrowIcon} />
            </View>
          </Pressable>
          <View style={styles.payment_methods}>
            <View>
              <Text style={styles.pageHeading}>Payment Options</Text>
            </View>
            <View style={styles.toflexto_pay}>
              <View>
                <Text style={styles.topayy}>To Pay :</Text>
              </View>
              <View>
                <Text style={styles.total_price}>
                  ₹
                  {Number(cartamountDetails.totalAmount) -
                    Number(usedWalletAmount)}
                </Text>
              </View>
            </View>
          </View>
        </View>
        {/* body */}
        <View style={styles.SubPaymentpage}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.PaymentpageContainer}>
              {/* <View style={styles.paymentpart1}>
                <View style={styles.circle}>
                  <Icon1
                    name="checkbox-marked-circle"
                    style={styles.CircleIcon}
                  />
                </View>
                <View style={styles.betweenline}></View>
                <View style={styles.circle}>
                  <Icon1
                    name="checkbox-blank-circle-outline"
                    style={styles.CircleIcon}
                  />
                </View>
              </View> */}
              <View style={styles.paymentpart2}>
                <View style={styles.selectpaymethodContainer}>
                  <Text style={styles.methodd}>Select payment method</Text>
                  <View style={styles.cashondeliveryContainer}>
                    <View style={styles.cashOnDelivery}>
                      <View style={styles.costContainer}>
                        <Text style={styles.costt}>
                          ₹
                          {Number(cartamountDetails.totalAmount) -
                            Number(usedWalletAmount)}
                        </Text>
                      </View>
                      <Text style={styles.cashtext}>Cash On Delivery</Text>
                      <Icon1 name="cash-multiple" style={styles.CashIcon} />
                      <View></View>
                    </View>
                    <View style={styles.Options}>
                      <View style={styles.checkboxx}>
                        <CheckBox
                          value={isChecked}
                          onValueChange={setIsChecked}
                          tintColors={{ true: '#009933', false: 'grey' }}
                        // Customize colors
                        />
                      </View>
                      <View style={styles.Option1}></View>
                    </View>
                    {/*  */}
                  </View>
                  <View style={styles.payOnlineMethods}>
                    <View style={styles.OnlinePart1}>
                      <View style={styles.firstpart}>
                        <View style={styles.saveCash}>
                          <Text style={styles.actualprice}>₹195</Text>
                          <Text style={styles.afterdiscountprice}>₹177</Text>
                          <Text style={styles.savingprice}>save ₹18</Text>
                        </View>
                        <View style={styles.onlinepayy}>
                          <Text style={styles.payOnlinee}>Pay Online</Text>
                          <Icon2 name="payment" style={styles.leftArrowIcon} />
                        </View>
                      </View>
                      <View style={styles.secondpart}>
                        {/*  */}
                        <View style={styles.Options}>
                          <View style={styles.checkboxx}>
                            <CheckBox
                              value={isChecked1}
                              // onValueChange={setIsChecked1}
                              onValueChange={newValue =>
                                setIsChecked1(newValue)
                              }
                              tintColors={{ true: '#009933', false: 'grey' }}
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                    <View style={styles.extraDiscount}>
                      <View style={styles.halfpart}>
                        <Icon1
                          name="brightness-percent"
                          style={styles.percentIcon}
                        />
                        <Text style={styles.smalltext}>
                          Extra discount with bank offers
                        </Text>
                      </View>
                      <Text style={styles.offerText}>View Offers</Text>
                    </View>
                    <View style={styles.PhonepeContainer}>
                      <View style={styles.pay1}>
                        <Text style={styles.onlineOption}>PhonePe</Text>
                        <Icon3
                          name="chevron-down"
                          style={styles.downArrowIcon}
                        />
                      </View>
                      <View style={styles.pay1}>
                        <Text style={styles.onlineOption}>
                          Pay by any UPI App
                        </Text>
                        <Icon3
                          name="chevron-down"
                          style={styles.downArrowIcon}
                        />
                      </View>
                      <View style={styles.pay1}>
                        <Text style={styles.onlineOption}>Wallet</Text>
                        <Icon3
                          name="chevron-down"
                          style={styles.downArrowIcon}
                        />
                      </View>
                      <View style={styles.pay1}>
                        <Text style={styles.onlineOption}>Pay Later</Text>
                        <Icon3
                          name="chevron-down"
                          style={styles.downArrowIcon}
                        />
                      </View>
                      <View style={styles.pay1}>
                        <Text style={styles.onlineOption}>
                          Debit/Credit Cards
                        </Text>
                        <Icon3
                          name="chevron-down"
                          style={styles.downArrowIcon}
                        />
                      </View>
                      <View style={styles.pay2}>
                        <Text style={styles.onlineOption}>Net Banking</Text>
                        <Icon3
                          name="chevron-down"
                          style={styles.downArrowIcon}
                        />
                      </View>
                    </View>
                  </View>
                  {/*  */}
                </View>
              </View>
              <View style={styles.paymentpart3}>
                <View style={styles.detailss}>
                  <Text style={styles.Pricedetails}>Price Details(1 Item)</Text>
                  <Icon3 name="chevron-down" style={styles.downArrowIcon} />
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
        {/* footer */}
        <View style={styles.paymentfooterContainer}>
          <View style={styles.foot1}>
            <Text style={styles.totalpricee}>
              ₹
              {Number(cartamountDetails.totalAmount) - Number(usedWalletAmount)}
            </Text>
            <Text style={styles.viewText}>VIEW PRICE DETAILS</Text>
          </View>
          <View style={styles.foot2}>
            <Pressable onPress={() => handlePlaceOrder()}>
              <View style={styles.btnnContainer}>
                <Text style={styles.orderbtn}>Place Order</Text>
              </View>
            </Pressable>
          </View>
        </View>
      </View>
      {/* <Text>PaymentPage</Text> */}
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  MainPaymentpage: {
    height: '100%',
    width: '100%',
    backgroundColor: '#e6e6e6',
  },
  NavPaymentpage: {
    // borderWidth:2,
    height: responsiveHeight(9),
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: responsiveWidth(3),
    gap: 15,

    borderBottomWidth: 1,
    borderColor: '#cccccc',
    backgroundColor: '#fff',
    elevation: 5,
  },
  leftArrowIcon: {
    fontSize: responsiveFontSize(2.3),
    color: '#000',
  },
  pageHeading: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '500',
    color: '#000',
  },
  toflexto_pay: {
    flexDirection: 'row',
  },
  payment_methods: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  topayy: {
    color: '#000',
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
  },
  total_price: {
    color: '#009933',
    fontSize: responsiveFontSize(1.8),
    fontWeight: '600',
  },
  SubPaymentpage: {
    // borderWidth: 2,
    // borderColor: 'red',
    width: '100%',
    height: '91%',
  },
  PaymentpageContainer: {
    // borderWidth: 2,
    borderColor: 'green',
    width: '100%',
    height: responsiveHeight(115),
    flexDirection: 'column',
    gap: 10,
    // borderRadius:10,
  },
  betweenline: {
    borderWidth: 1,
    width: responsiveWidth(35),
    height: responsiveHeight(0.2),
    color: '#009933',
    borderColor: '#009933',
  },
  paymentpart1: {
    // borderWidth:2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: responsiveHeight(3),
    backgroundColor: '#fff',
  },
  CircleIcon: {
    fontSize: responsiveFontSize(2.2),
    color: '#009933',
  },
  circle: {
    alignItems: 'center',
  },
  paymentpart2: {
    // borderWidth:1,
    height: responsiveHeight(88),
    backgroundColor: '#fff',
    padding: responsiveHeight(2),
  },
  selectpaymethodContainer: {
    // borderWidth:2,
    width: '100%',
    height: '100%',
    flexDirection: 'column',
    gap: 15,
  },
  methodd: {
    fontWeight: '600',
    color: '#000',
  },
  cashondeliveryContainer: {
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: responsiveHeight(8.5),
    alignItems: 'center',
    borderRadius: 5,
  },
  cashOnDelivery: {
    flexDirection: 'row',
    gap: 10,
    height: responsiveHeight(7),
    alignItems: 'center',
    // borderWidth:1,
  },
  costContainer: {
    // borderWidth:1,
    height: '100%',
    width: responsiveWidth(15),
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderColor: '#009933',
    // color:'#009933'
  },
  costt: {
    fontWeight: 'bold',
    color: '#000',
  },
  CashIcon: {
    fontSize: responsiveFontSize(2.5),
    color: '#009933',
  },
  cashtext: {
    fontWeight: '600',
    color: '#000',
  },
  payMethodsss: {
    borderWidth: 1,
  },
  payOnlineMethods: {
    borderWidth: 1,
    // height:'80%',
    borderRadius: 10,
    borderColor: '#009933',
    flexDirection: 'column',
    gap: 20,
    // textAlign:'center'
  },
  OnlinePart1: {
    // borderWidth:2,
    height: '13%',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(1.2),
  },
  saveCash: {
    flexDirection: 'column',
    // borderWidth:1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderColor: '#d6d6c2',
    width: responsiveWidth(17),
    // padding:responsiveWidth(1)
  },
  onlinepayy: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderWidth:2,
    width: '60%',
    justifyContent: 'space-between',
  },
  firstpart: {
    flexDirection: 'row',
    width: '60%',
    //    borderWidth:2,
    justifyContent: 'space-between',
  },
  payOnlinee: {
    // borderWidth:2,
    fontWeight: '600',
    color: '#000',
    fontSize: responsiveFontSize(2),
  },
  actualprice: {
    fontSize: responsiveFontSize(1.4),
    color: '#000',
    textDecorationLine: 'line-through',
  },
  afterdiscountprice: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: '600',
    color: '#009933',
  },
  savingprice: {
    borderWidth: 1,
    fontSize: responsiveFontSize(1.2),
    padding: responsiveWidth(0.7),
    alignItems: 'center',
    borderRadius: 2,
    backgroundColor: '#b3ffcc',
    borderColor: '#99ffbb',
    color: '#009933',
    fontWeight: '500',
  },
  PhonepeContainer: {
    flexDirection: 'column',
  },
  pay1: {
    // borderWidth:1,
    padding: responsiveHeight(2.2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: '#e0e0d1',
  },
  pay2: {
    // borderWidth:1,
    padding: responsiveHeight(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    // borderBottomWidth:1,
  },

  downArrowIcon: {
    fontSize: responsiveFontSize(3),
    fontWeight: '700',
  },
  onlineOption: {
    fontSize: responsiveFontSize(2),
    fontWeight: '500',
    color: '#000',
  },
  extraDiscount: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: responsiveWidth(1.8),
    backgroundColor: '#f0f5f5',
  },
  smalltext: {
    fontSize: responsiveFontSize(1.6),
    fontWeight: '600',
    color: '#000',
  },
  halfpart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  offerText: {
    fontSize: responsiveFontSize(1.8),
    color: '#009933',
    alignItems: 'center',
  },
  percentIcon: {
    color: '#009933',
  },
  paymentpart3: {
    // borderWidth:2,
    height: responsiveHeight(8),
    backgroundColor: '#fff',
    // flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'center',
    // justifyContent:'space-between'
  },
  detailss: {
    // borderWidth:2,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    padding: responsiveWidth(2),
  },
  Pricedetails: {
    fontWeight: '600',
    padding: responsiveWidth(3),
  },
  //    footer

  paymentfooterContainer: {
    height: responsiveHeight(10),
    bottom: 70,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: responsiveWidth(2),
    alignItems: 'center',
    borderTopWidth: 1,
    elevation: 4,
    borderColor: '#d6d6c2',
  },
  foot1: {
    // borderWidth: 2,
    flexDirection: 'column',
    gap: 5,
    // alignItems:'center'
  },
  totalpricee: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#000',
  },
  viewText: {
    fontSize: responsiveFontSize(1.5),
    fontWeight: '600',
    color: '#009933',
  },
  foot2: {
    // borderWidth: 2,
    alignItems: 'center',
  },
  btnnContainer: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'red',
    justifyContent: 'center',
    width: responsiveWidth(45),
    height: responsiveHeight(6),
    borderRadius: 7,
    backgroundColor: '#009933',
    borderColor: '#009933',
  },
  orderbtn: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#fff',
  },
});
