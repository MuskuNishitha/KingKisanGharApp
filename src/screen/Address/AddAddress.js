import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  Platform,
  TextInput,
  StatusBar,
} from 'react-native';
import { useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import BackPress from 'react-native-vector-icons/MaterialIcons';
import Search from 'react-native-vector-icons/Ionicons';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';
import { Baseurl } from '../../../config/BaseUrl';



const AddAddress = ({ route }) => {
  const { clientid, mobile } = useSelector(state => state.Athentication);

  const navigation = useNavigation();
  const dispatch = useDispatch()
  const [buttonLoading, setButtonLoading] = useState(false)
  const [buttonSend, setbuttonSend] = useState(false)
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [altMobileNumber, setAltMobileNumber] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [street, setStreet] = useState('');
  const [addressdata, setaddressdata] = useState('');
  const [landmark, setLandmark] = useState('abc');
  const [area, setArea] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  console.log(pincode, "Pincode ");

  const [Tag, setTag] = useState('');
  const [prime, setprime] = useState(false);
  const [Type, setType] = useState('Home');
  const [addressType, setAddressType] = useState('Home');
  const AddAddressPress = async (e) => {
    if (!buttonLoading) {
      setButtonLoading(true);
      try {
        const formData = {
          AName: fullName,
          Number: mobileNumber,
          Pincode: pincode,
          State: state,
          City: city,
          HNo: houseNumber,
          StreetDet: street,
          LandMark: landmark,
          AreaDet: area,
          Address: addressdata,
          Type: addressType,
          Mobile: altMobileNumber,
          Tag: Tag,
          prime: prime,
          AName: fullName,
          ClientId: clientid,
        }
        console.log(formData, "formdata");

        const config = {
          Headers: { 'Content-Type': 'application/json' },
        };
        try {
          const addAddress = await axios.put(`${Baseurl}/api/v1/client/address`, formData, config)
          if (addAddress.data.success) {
            navigation.navigate('selectedAddress');
            const currentAddress =
              addAddress.data.client.Addresses.slice().reverse();
            dispatch(currAdress(currentAddress[0]));
            dispatch(updateAddress(addAddress.data.client.Addresses));
          }
        } catch (error) {

        }
      } catch (error) {

      }
    }
    setButtonLoading(false)
  }

  useEffect(() => {
    if (route.params) {
      setFullName(route.params.AName)
      setMobileNumber(route.params.Number)
      setPincode(route.params.Pincode?.toString() || "");
      setState(route.params.State)
      setCity(route.params.City)
      setHouseNumber(route.params.HNo)
      setStreet(route.params.StreetDet)
      setArea(route.params.AreaDet)
      setAltMobileNumber(route.params.Mobile || "")
      setaddressdata(route.params.Address)

    }
  }, [route.params])

  return (
    <View style={styles.totalconatiner}>
      <StatusBar barStyle="light-content" backgroundColor="#009933" />
      <View style={styles.MainTopContainer}>
        <View style={styles.TopContainer}>
          <View style={styles.containerTop}>
            <View style={styles.header}>
              <View style={styles.headerSec}>
                <Pressable onPress={() => navigation.goBack()}>
                  <View>
                    <BackPress
                      name="keyboard-backspace"
                      size={25}
                      style={styles.Iconstyle}
                    />
                  </View>
                </Pressable>
                <View style={styles.footer}>
                  <Text style={styles.footerText}>Update Address</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <ScrollView
          stickyHeaderIndices={[1]}
          showsVerticalScrollIndicator={false}>
          {/* =============Components Start============ */}
          <View style={styles.MainContainer}>
            <View style={styles.Container}>
              <View style={styles.Location}>
                <Icon name="my-location" style={styles.LocationImg} />

                <Text style={styles.LocationText}>DETECT MY LOCATION</Text>
              </View>
              <View style={styles.Line}></View>

              <View style={styles.address}>
                <Text style={styles.addressText}>ADDRESS DETAILS</Text>
              </View>

              <View style={styles.HouseMain}>
                <View style={[styles.House, { width: '95%' }]}>
                  <Text style={styles.HouseText}>Full Name *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={fullName}
                    onChange={e => setFullName(e.nativeEvent.text)}
                  />
                </View>
              </View>
              <View style={styles.HouseMain}>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>Mobile Number *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={mobileNumber}
                    onChange={e => setMobileNumber(e.nativeEvent.text)}
                    require
                    maxLength={10}
                    minLength={10}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>
                    Alternative Mobile Number *
                  </Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={altMobileNumber}
                    maxLength={10}
                    keyboardType="numeric"
                    minLength={10}
                    onChange={e => setAltMobileNumber(e.nativeEvent.text)}
                  />
                </View>
              </View>
              <View style={styles.HouseMain}>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>House Number *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={houseNumber}
                    onChange={e => setHouseNumber(e.nativeEvent.text)}
                    require

                  />
                </View>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>Street *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={street}
                    onChange={e => setStreet(e.nativeEvent.text)}
                  />
                </View>
              </View>
              <View style={styles.HouseMain}>
                <View style={[styles.House, { width: '95%' }]}>
                  <Text style={styles.HouseText}>Address *</Text>
                  <TextInput


                    style={styles.Inputstyle}
                    value={addressdata}
                    onChange={e => setaddressdata(e.nativeEvent.text)}
                  />
                </View>
              </View>
              <View style={styles.HouseMain}>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>LandMark *</Text>
                  <TextInput

                    style={styles.Inputstyle}
                    value={landmark}
                    onChange={e => setLandmark(e.nativeEvent.text)}
                    require
                  />
                </View>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>Area *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={area}
                    onChange={e => setArea(e.nativeEvent.text)}
                  />
                </View>
              </View>
              <View style={styles.HouseMain}>
                <View style={[styles.House, { width: '95%' }]}>
                  <Text style={styles.HouseText}>State *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={state}
                    onChange={e => setState(e.nativeEvent.text)}
                  />
                </View>
              </View>
              <View style={styles.HouseMain}>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>Pin Code *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={pincode}
                    onChange={e => setPincode(e.nativeEvent.text)}
                    require
                    minLength={6}
                    placeholderTextColor="#000"
                    maxLength={6}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.House}>
                  <Text style={styles.HouseText}>City *</Text>
                  <TextInput
                    style={styles.Inputstyle}
                    value={city}
                    onChange={e => setCity(e.nativeEvent.text)}
                  />
                </View>
              </View>
              <View style={styles.downcontent}>
                <View style={styles.TagContainerFlexDesign}>
                  <View>
                    <Icon
                      name="house"
                      style={styles.TagContainerFlexDesignIcon}
                    />
                  </View>
                  <View>
                    <Text style={styles.TagContainerFlexDesignText}>
                      Home
                    </Text>
                  </View>
                </View>
                <View style={styles.TagContainerFlexDesign1}>
                  <View>
                    <Icon1
                      name="office-building"
                      style={styles.TagContainerFlexDesignIcon1}
                    />
                  </View>
                  <View>
                    <Text style={styles.TagContainerFlexDesignText1}>Work</Text>
                  </View>
                </View>
                <View style={styles.TagContainerFlexDesign1}>
                  <View>
                    <Icon
                      name="other-houses"
                      style={styles.TagContainerFlexDesignIcon1}
                    />
                  </View>
                  <View>
                    <Text style={styles.TagContainerFlexDesignText1}>
                      Other
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.bottomspace}></View>
        </ScrollView>

        {/* =============================below position absolute============================= */}

        {
          fullName !== '' &&
            mobileNumber !== '' &&
            altMobileNumber !== '' &&
            houseNumber !== '' &&
            street !== '' &&
            addressdata !== '' &&
            landmark !== '' &&
            area !== '' &&
            city !== '' &&
            state !== '' &&
            pincode !== '' ? (<>
              {
                buttonLoading === true ? (<>
                  <View style={styles.container1}>
                    <View style={styles.container1Nav}>
                      <Text style={styles.container1NavText}> ADDRESS UPDATING...</Text>
                    </View>

                  </View>
                </>)

                  : (<>
                    <View style={styles.container1}>
                      <Pressable
                        onPress={() => AddAddressPress()}
                        style={styles.container1Nav}>
                        <View>
                          <Text style={styles.container1NavText}>Update Address</Text>
                        </View>
                      </Pressable>
                    </View></>

                  )
              }
            </>) : (<>

              <View style={styles.container1}>
                <Pressable
                  style={styles.containerempty}>
                  <View>
                    <Text style={styles.container1NavText}>Update Address</Text>
                  </View>
                </Pressable>
              </View>
            </>)
        }



      </View>
    </View>
  );
};

export default AddAddress;

const styles = StyleSheet.create({
  MainTopContainer: {
    backgroundColor: Platform.OS == 'ios' ? '#f2f2f2' : '#f2f2f2',
    position: 'relative',
    flex: 1,
  },
  totalconatiner: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: '#ffff',
  },
  TopContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
  containerTop: {
    height: responsiveHeight(7),
    elevation: 2,
    backgroundColor: '#fff',
  },
  header: {
    height: responsiveHeight(7),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerSec: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    width: '50%',
    height: '100%',
    justifyContent: 'flex-start',
    alignSelf: 'center',
    alignItems: 'center',
  },
  Iconstyle: {
    color: '#000',
    alignItems: 'center',
    fontWeight: 'bold',
  },
  footer: {
    marginLeft: Platform.OS === 'ios' ? 15 : 15,
  },
  footerText: {
    fontSize: Platform.OS === 'ios' ? 18 : 18,
    fontWeight: '600',
    color: Platform.OS == 'ios' ? '#262626' : '#262626',
  },
  Components: {
    backgroundColor: Platform.OS == 'ios' ? '#f2f2f2' : '#f2f2f2',
  },

  //   ================= from kirana world start=======================
  MainContainer: {
    backgroundColor: '#f2f2f2',
  },
  Container: {
    height: responsiveHeight(80),
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: 'grey',
    marginHorizontal: 7,
    marginVertical: 15,
    borderRadius: 6,
    // borderWidth:1,
  },
  Location: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  },
  LocationImg: {
    fontSize: responsiveFontSize(2.4),
    color: '#009933',
  },
  LocationText: {
    color: '#009933',
    fontWeight: '500',
    fontSize: 12,
    paddingHorizontal: 7,
    paddingVertical: 15,
  },
  Line: {
    borderBottomWidth: 1.3,
    marginHorizontal: 10,
    borderColor: '#d9d9d9',
  },
  address: {
    marginHorizontal: 7,
  },
  addressText: {
    color: '#808080',
    fontWeight: '500',
    fontSize: 12,
    paddingHorizontal: 7,
    paddingVertical: 15,
  },

  HouseMain: {
    marginHorizontal: 7,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  House: {
    marginHorizontal: 10,
    width: '45%',
  },
  HouseText: {
    color: '#009933',
    fontFamily: 'KanitMedium',
    fontSize: 12,
    marginBottom: -10,
  },
  Inputstyle: {
    color: '#000',
    borderBottomWidth: 1.5,
    borderColor: '#d9d9d9',
    marginBottom: 10,
  },
  Inputstyle_error: {
    color: 'gray',
    borderBottomWidth: 1.5,
    borderColor: '#B8001F',
    marginBottom: 10,
  },

  //   ================= from kirana world end=======================

  bottomspace: {
    marginBottom: responsiveHeight(5),
  },
  downcontent: {
    flexDirection: "row"
  },
  TagContainerFlexDesign: {
    borderWidth: 1,
    borderColor: '#009933',
    display: 'flex',
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
  },
  TagContainerFlexDesignIcon: {
    marginRight: 8,
    fontSize: 15,
    color: '#009933',
  },
  TagContainerFlexDesignText: {
    fontSize: 15,
    fontFamily: 'Kanit-Medium',
    color: '#009933',
  },
  TagContainerFlexDesign1: {
    borderWidth: 1,
    borderColor: '#009933',
    display: 'flex',
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
    // backgroundColor: '#0da487',
  },
  TagContainerFlexDesignIcon1: {
    marginRight: 8,
    fontSize: 15,
    color: '#009933',
  },
  TagContainerFlexDesignText1: {
    fontSize: 15,
    fontFamily: 'Kanit-Medium',
    color: '#009933',
  },


  // ============absolute=======

  container1: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: Platform.OS == 'ios' ? responsiveHeight(7) : responsiveHeight(7),
    padding: Platform.OS === 'ios' ? 4 : 4,
    elevation: 1,
    width: responsiveWidth(100),
    backgroundColor: Platform.OS == 'ios' ? '#fff' : '#fff',
  },

  container1Nav: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    marginTop: 5,
    width: '100%',
    backgroundColor: Platform.OS == 'ios' ? '#009933' : '#009933',
    borderRadius: 6,
  },
  containerempty: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    marginTop: 5,
    width: '100%',
    backgroundColor: Platform.OS == 'ios' ? '#009933' : '#009933',
    borderRadius: 6,
    opacity: 0.7,
  },

  container1NavText: {
    fontSize: Platform.OS === 'ios' ? 14 : 14,
    fontWeight: '500',
    color: Platform.OS == 'ios' ? '#fff' : '#fff',
    textTransform: 'uppercase',
  },
});
