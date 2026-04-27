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
import React, { useEffect, useRef, useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon1 from 'react-native-vector-icons/Octicons';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import {
  currAdress,
  noaddressUpdate,
  updateAddress,
} from '../../redux/authentication/AuthenticationSlice';
import { Baseurl } from '../../../config/BaseUrl';
import axios from 'axios';
const SelectedAddress = () => {
  const { clientid, mobile } = useSelector(state => state.Athentication);
  const { address, currentAddress } = useSelector(state => state.Athentication);
  console.log(address, "address");
  console.log(currentAddress, "currentAddress");
  console.log(address.length, "addresslength");

  const { CartItems } = useSelector(store => store.Cart);
  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const navigation = useNavigation();
  const dispatch = useDispatch();


  const [checked, setChecked] = useState(0);
  const [addresss, setAddresss] = useState([]);
  const [singleAddressId, setSingleAddressId] = '';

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

  const handleNavigation = (address) => {
    if (CartItems.length > 0) {
      dispatch(currAdress(address))
      navigation.navigate('mainCart', address);
    } else {
      dispatch(currAdress(address))
    }

  }
  const HandleDelete = async (e, addressId) => {
    try {
      const formData = {
        ClientId: clientid,
        addressId: addressId,
      };
      const config = {
        Headers: { 'Content-Type': 'application/json' },
      };
      const url = `${Baseurl}/api/v1/client/deleteclientsingleaddress`;
      const deleteAddress = await axios.put(url, formData, config);
      if (deleteAddress.data.success) {
        const lastaddress = deleteAddress.data.client;
        const currentAddress = lastaddress.Addresses;
        dispatch(updateAddress(currentAddress));
        if (currentAddress.length === 0) {
          dispatch(noaddressUpdate());
        }
        setModalVisible(true);
      } else {
      }
    } catch (error) { }
  };

  return (
    <View>
      <StatusBar backgroundColor={'#009933'} barStyle={'light-content'} />
      <View style={styles.savedAddress}>
        <View style={styles.naviga}>
          <Pressable onPress={() => navigation.goBack()}>
            <View>
              <Icon name="arrowleft" style={styles.arrrow} />
            </View>
          </Pressable>
          <View>
            <Text style={styles.addressss}>Select Address</Text>
          </View>
        </View>
        <View>
          <Text style={styles.savedAddresss}>Saved Address</Text>
        </View>
        <View style={styles.scrollcontent}>
          <ScrollView>
            <View style={styles.containertotal}>
              {address.map((address, index) => (
                <View style={styles.centeraddresss} key={index}>
                  <View
                    style={{
                      alignItems: 'center',
                      gap: 10,
                      marginTop: responsiveHeight(2),
                    }}>
                    <View style={styles.savedAddressssss}>
                      <View style={styles.flexadreess}>
                        <View style={styles.contnnn}>
                          <View>
                            <Text style={styles.largeboldname}>
                              {address.AName}
                            </Text>
                          </View>
                        </View>
                        <View style={styles.btntoeditdelete}>
                          <Pressable
                            onPress={e => HandleDelete(e, address._id)}>
                            <View style={styles.deletebutton}>
                              <Icon2 name="delete" style={styles.icondelte} />
                            </View>
                          </Pressable>

                          <Pressable
                            onPress={() =>
                              navigation.navigate('updateAddress', address)
                            }>
                            <View style={styles.editaddress}>
                              <Icon1 name="pencil" style={styles.iconsedit} />
                            </View>
                          </Pressable>
                        </View>
                      </View>
                      <View style={styles.addresscontent}>
                        {/* <Text style={styles.addresscolor}>{address.Type} </Text> */}
                        <Text style={styles.addresscolor}>
                          {address.AreaDet},{address.LandMark},
                        </Text>
                        <Text style={styles.addresscolor}>
                          {address.City},{address.State} - {address.Pincode},
                        </Text>
                        <Text style={styles.addresscolor}>
                          +91-{address.Number}
                        </Text>
                        {currentAddress._id === address._id ? (
                          <></>
                        ) : (
                          <>
                            <View style={styles.DeliverHer}>
                              <Pressable
                                onPress={() => {
                                  handleNavigation(address)
                                }}>
                                <Text style={styles.DeliverText}>
                                  Deliver Here
                                </Text>
                              </Pressable>
                            </View>
                          </>
                        )}
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.modelcontent}>
              <Modal
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
                animationType="none">
                <TouchableWithoutFeedback
                  onPress={() => setModalVisible(false)}>
                  <View style={styles.modalContainer}>
                    <Animated.View
                      style={[styles.modalView, { opacity: fadeAnim }]}>
                      <Text style={styles.orderstyle}>Address Is Deleted</Text>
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
          </ScrollView>
        </View>
        <Pressable onPress={() => navigation.navigate('LocationSearch')}>
          <View style={styles.downcontent}>
            <View style={styles.conatineradd}>
              <Icon name="plus" style={styles.coloricon} />
              <Text style={styles.addcontent}>Add New Address</Text>
            </View>
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export default SelectedAddress;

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
    backgroundColor: 'red',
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
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  savedAddress: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: '#ffff',
  },
  naviga: {
    height: responsiveHeight(6.5),
    width: responsiveWidth(100),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#009933',
    paddingLeft: responsiveWidth(2.5),
  },
  arrrow: {
    fontSize: responsiveFontSize(3),
    color: '#ffff',
  },
  addressss: {
    fontSize: responsiveFontSize(2.3),
    paddingLeft: responsiveWidth(2.5),
    color: '#ffff',
    fontWeight: '600',
  },
  scrollcontent: {
    height: responsiveHeight(60),
    width: responsiveWidth(100),
    flex: 1,
  },
  largeboldname: {
    color: '#000',
    fontSize: responsiveFontSize(2.4),
  },
  contnnn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  flexadreess: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: responsiveWidth(1.5),
  },
  savedAddressssss: {
    height: responsiveHeight(22),
    width: responsiveWidth(85),
    borderWidth: 1,
    borderRadius: 13,
    borderColor: '#009933',
  },
  savedAddresssssssecond: {
    height: responsiveHeight(25),
    width: responsiveWidth(85),
    borderWidth: 1,
    borderRadius: 13,
    borderColor: '#009933',
  },
  centeraddresss: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  homebtn: {
    height: responsiveHeight(4.2),
    marginLeft: responsiveWidth(2),
    width: responsiveWidth(20),
    alignItems: 'center',
    borderRadius: 10,
    justifyContent: 'center',
    backgroundColor: '#009933',
  },
  savedAddresss: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2.5),
    padding: responsiveHeight(2),
  },
  downcontent: {
    height: responsiveHeight(10),
    width: responsiveWidth(100),
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeaddreess: {
    color: '#ffff',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.9),
  },
  addresscolor: {
    color: '#000',
    fontSize: responsiveFontSize(1.9),
  },
  addresscontent: {
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 1,
    marginLeft: responsiveWidth(3),
  },
  centerdeliver: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentdeliver: {
    color: '#ffff',
    fontSize: responsiveFontSize(1.9),
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  deleveryhere: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(75),
    height: responsiveHeight(5.5),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderColor: '#009933',
    borderWidth: 1,
    backgroundColor: '#009933',
  },
  btntoeditdelete: {
    flexDirection: 'row',
    gap: 10,
  },
  deletebutton: {
    width: responsiveHeight(5),
    height: responsiveHeight(5),
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ff8080',
    justifyContent: 'center',
    borderRadius: responsiveHeight(2.5),
  },
  editaddress: {
    width: responsiveHeight(5),
    height: responsiveHeight(5),
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#009933',
    justifyContent: 'center',
    borderRadius: responsiveHeight(2.5),
  },
  iconsedit: {
    fontSize: responsiveFontSize(1.9),
    color: '#009933',
  },
  icondelte: {
    color: '#ff8080',
    fontSize: responsiveFontSize(2.1),
  },
  conatineradd: {
    width: responsiveWidth(90),
    height: responsiveHeight(6),
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#009933',
    justifyContent: 'center',
  },
  coloricon: {
    fontSize: responsiveFontSize(1.6),
    color: '#009933',
    fontWeight: '500',
  },
  addcontent: {
    fontSize: responsiveFontSize(1.9),
    color: '#009933',
    fontWeight: '500',
  },
  DeliverHer: {
    borderWidth: 1,
    margin: responsiveHeight(1),
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    backgroundColor: '#009933',
    borderColor: '#009933',
  },
  DeliverText: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: '#fff',
  },
});
