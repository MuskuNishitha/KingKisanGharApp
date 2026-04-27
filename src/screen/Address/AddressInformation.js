// export default AddressInformation

import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  PermissionsAndroid,
} from 'react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import Search11 from 'react-native-vector-icons/Feather';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import GetLocation from 'react-native-get-location';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Baseurl, Google_MAPS_APIKEY } from '../../../config/BaseUrl';
import {
  currAdress,
  updateAddress,
} from '../../redux/authentication/AuthenticationSlice';

const AddressInformation = ({ route }) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { clientid, loginData } = useSelector(state => state.Athentication);

  const [locationData, setLocationData] = useState(null);
  const [currentLocationLoading, setCurrentLocationLoading] = useState(true);
  const [currentLongitude, setCurrentLongitude] = useState(null);
  const [currentLatitude, setCurrentLatitude] = useState(null);
  const [sublocality, setsublocality] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const [City, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [state, setstate] = useState('');
  const [country, setcountry] = useState('');
  const [Locality, setLocality] = useState('');
  const [sublocalityNew, setsublocalityNew] = useState('');
  const [landmark, setlandmark] = useState('');
  const [landmarkall, setlandmarkAll] = useState('');
  const [addressType, setAddressType] = useState('Home');
  const [address, setAddress] = useState(null);

  const [btnLoading, setbtnLoading] = useState(false);

  useEffect(() => {
    const requestLocationPermission = async () => {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app requires access to your location.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          GetLocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 360000,
            maximumAge: 360000,
          })
            .then(async location => {
              const apiKey = Google_MAPS_APIKEY;
              let setLong = '';
              if (currentLongitude === null) {
                setLong = location.longitude;
                setCurrentLongitude(location.longitude);
              } else {
                setLong = currentLongitude;
              }
              let setLat = '';
              if (currentLatitude === null) {
                setLat = location.latitude;
                setCurrentLatitude(location.latitude);
              } else {
                setLat = currentLatitude;
              }

              const data = await axios.get(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${setLat},${setLong}&key=${apiKey}`,
              );
              // console.log(data.data.results[0].address_components, "googleapis");
              const responceAddress = data.data.results[0].formatted_address;
              const subloc =
                data.data.results[0].address_components[1].long_name;

              const { address_components } = data.data.results[0];

              const pinCode = address_components.find(component =>
                component.types.includes('postal_code'),
              );
              const city = address_components.find(component =>
                component.types.includes('locality'),
              );
              const state = address_components.find(component =>
                component.types.includes('administrative_area_level_1'),
              );
              const country = address_components.find(component =>
                component.types.includes('country'),
              );
              const Locality = address_components.find(component =>
                component.types.includes('sublocality'),
              );
              const sublocality = address_components.find(component =>
                component.types.includes('sublocality_level_1'),
              );
              const landmark = address_components.find(component =>
                component.types.includes('landmark'),
              );
              setAddress({
                pinCode: pinCode ? pinCode.long_name : '',
                city: city ? city.long_name : '',
                state: state ? state.long_name : '',
                country: country ? country.long_name : '',
                Locality: Locality ? Locality.long_name : '',
                sublocality: sublocality ? sublocality.long_name : '',
                landmark: landmark ? landmark.long_name : '',
              });

              setLocationData(responceAddress);
              setsublocality(subloc);
              setCurrentLocationLoading(false);
            })
            .catch(error => {
              const { code, message } = error;
              // console.warn(code, message);
            });
        } else {
          console.log('Location permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    };

    // Call the function to request location permission
    if (currentLocationLoading === true) {
      requestLocationPermission();
    }
  }, [currentLongitude, currentLatitude, currentLocationLoading]);
  useEffect(() => {
    if (route.params !== '') {
      const { formData } = route.params;
      if (formData) {
        setLocationData(formData.address);
        setCurrentLatitude(formData.lat);
        setCurrentLongitude(formData.lng);
      }
    }
  }, [route.params]);

  const onMarkerDragEnd = e => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setCurrentLongitude(longitude);
    setCurrentLatitude(latitude);
  };

  const setdataPress = () => {
    const alldata = `${address?.landmark},${address?.Locality},${address?.sublocality}`;
    setPincode(address?.pinCode);
    setCity(address?.city);
    setstate(address?.state);
    setcountry(address?.country);
    setLocality(address?.Locality);
    setsublocalityNew(address?.sublocality);
    setlandmark(address?.landmark);
    setlandmarkAll(alldata);
  };
  const AddAddressPress = async e => {
    if (!btnLoading) {
      setbtnLoading(true);
      try {
        const formData = {
          ClientId: clientid,
          Number: loginData.Mobile,
          Pincode: address.pinCode,
          State: address.state,
          City: address.city,
          HNo: '1',
          StreetDet: address.sublocality,
          LandMark: address.landmark,
          AreaDet: address.sublocality,
          Address: address.pinCode,
          Type: addressType,
          Mobile: loginData.Mobile,
          Tag: '',
          prime: false,
          AName: address.Locality,
        };
        const config = {
          Headers: { 'Content-Type': 'application/json' },
        };
        // console.log(formData.Address, "formdata");
        // console.log(formData, "formDatacontent");

        try {
          const addAddress = await axios.put(
            `${Baseurl}/api/v1/client/address`,
            formData,
            config,
          );
          // console.log(addAddress.data.client.Addresses, 'addAddress.data');
          if (addAddress.data.success) {
            const currentAddress = addAddress.data.client.Addresses;
            dispatch(currAdress(currentAddress[0]));
            dispatch(updateAddress(addAddress.data.client.Addresses));
            navigation.navigate('selectedAddress');
            // navigation.goBack();
          }
        } catch (error) { }
      } catch (error) { }
    }

    setbtnLoading(false);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  return (
    <View style={styles.containerr_total}>
      <View style={styles.maincontainer}>
        <Search11
          name="arrow-left"
          onPress={() => navigation.navigate('AddressInformation')}
          size={25}
          color="#000"
        />
        <Text style={styles.locationtext}>Location Information </Text>
      </View>
      <View>
        <Pressable onPress={() => navigation.navigate('LocationSearch')}>
          <View style={styles.InputStyleContainer1}>
            <Search11 name="search" size={16} style={styles.SearchDesign} />
            <Text style={styles.InputStyle1}>Search a new address</Text>
          </View>
        </Pressable>
      </View>
      <View style={styles.imagecontainer}>
        <View style={styles.mapContainer}>
          {locationData && (
            <MapView
              style={styles.map}
              provider={PROVIDER_GOOGLE}
              showsUserLocation
              showsMyLocationButton
              initialRegion={{
                latitude: currentLatitude,
                longitude: currentLongitude,
                latitudeDelta: 0.005,
                longitudeDelta: 0.005,
              }}
              onRegionChange={result => {
                setCurrentLongitude(result.longitude);
                setCurrentLatitude(result.latitude);
                setCurrentLocationLoading(true);
              }}>
              <Marker
                coordinate={{
                  latitude: currentLatitude,
                  longitude: currentLongitude,
                }}
                draggable
                onDragEnd={e => onMarkerDragEnd(e)}
                title={sublocality}
                description="You are here"
                showsInfoWindow={true}>
                {/* <Image
                            source={require('../../assets/Images/mapmarker.png')}
                          style={{width: 50, height: 50}}
                        /> */}
              </Marker>
            </MapView>
          )}
        </View>
      </View>
      <View style={styles.maincontainer1}>
        <Text style={{ fontWeight: '600', color: '#000' }}>Address</Text>
        <View style={{ width: '100%', display: 'flex', flexWrap: 'wrap' }}>
          {locationData && currentLocationLoading === false && (
            <>
              <Text style={styles.text1}>{locationData}</Text>
            </>
          )}
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: responsiveHeight(2),
          }}>
          {locationData && currentLocationLoading === false ? (
            <>
              {btnLoading === true ? (
                <>
                  <View style={styles.confirmcontainerdeact}>
                    <Text style={styles.confirmtext}>ADDING...</Text>
                  </View>
                </>
              ) : (
                <>
                  <Pressable onPress={() => AddAddressPress()}>
                    <View style={styles.confirmcontainer}>
                      <Text style={styles.confirmtext}>CONFIRM</Text>
                    </View>
                  </Pressable>
                </>
              )}
            </>
          ) : (
            <>
              <View style={styles.confirmcontainerdeact}>
                <Text style={styles.confirmtext}>CONFIRM</Text>
              </View>
            </>
          )}
        </View>
      </View>
    </View>
  );
};

export default AddressInformation;

const styles = StyleSheet.create({
  InputStyleContainer1: {
    height: 46,
    margin: responsiveHeight(1.6),
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 0.5,
    borderRadius: 10,
    borderColor: '#eddfe4',
    backgroundColor: '#fff',
    marginBottom: 5,
    elevation: 1.5,
  },
  InputStyle1: {
    color: '#808080',
    fontSize: 16,
  },
  SearchDesign: {
    color: '#0da487',
    paddingLeft: 15,
    paddingRight: 5,
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
  },
  containerr_total: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
  },
  maincontainer: {
    flexDirection: 'row',
    // marginTop: responsiveHeight(4),
    padding: responsiveHeight(2),
    backgroundColor: '#fff',
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    elevation: 5,
    alignItems: 'center',
  },
  locationtext: {
    fontSize: responsiveFontSize(2.2),
    color: '#000',
    paddingLeft: responsiveWidth(10),
    fontWeight: '600',
  },
  confirmcontainer: {
    height: responsiveHeight(6),
    width: responsiveWidth(90),
    backgroundColor: '#009933',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmcontainerdeact: {
    height: responsiveHeight(6),
    width: responsiveWidth(90),
    backgroundColor: '#d0fbf3',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmtext: {
    color: '#fff',
    fontSize: responsiveFontSize(2),
    fontWeight: '700',
  },
  maincontainer1: {
    backgroundColor: '#fff',
    marginTop: responsiveHeight(-8),
    padding: responsiveHeight(3),
    height: responsiveHeight(25),
  },
  text: {
    color: '#000',
    fontSize: responsiveFontSize(2.3),
    paddingTop: responsiveHeight(1.5),
    fontWeight: '700',
  },
  text1: {
    color: '#000',
    fontSize: responsiveFontSize(1.7),
    paddingTop: responsiveHeight(1),
    width: '100%',
  },
  imagecontainer: {
    height: responsiveHeight(72),
    width: responsiveWidth(100),
    alignItems: 'center',
  },
  image: {
    // height: responsiveHeight(10),
    // width: responsiveWidth(100),
    height: '80%',
    width: '100%',
  },
  mapContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
