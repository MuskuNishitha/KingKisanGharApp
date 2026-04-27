import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Pressable,
  PermissionsAndroid,
} from 'react-native';
import React, { useState, useLayoutEffect } from 'react';
import axios from 'axios'; // Importing axios
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Google_MAPS_APIKEY } from '../../../config/BaseUrl';
import GetLocation from 'react-native-get-location';

const LocationSearch = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { clientid, mobile } = useSelector(state => state.Athentication);
  const [currentLocation, setCurrentLocation] = useState('');
  const [currentSuggestions, setCurrentSuggestions] = useState([]);
  const [currentLocationLoading, setCurrentLocationLoading] = useState(true);
  const [currentLongitude, setCurrentLongitude] = useState(null);
  const [currentLatitude, setCurrentLatitude] = useState(null);
  const [currentAddress, setCurrentAddress] = useState(null);
  const [address, setAddress] = useState(null);
  const [locationData, setLocationData] = useState(null);

  const fetchSuggestions = async input => {
    if (!input) {
      currentSuggestions([]);
      return;
    }
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${input}&key=${Google_MAPS_APIKEY}&sessiontoken=1234567890`,
      );
      setCurrentSuggestions(response.data.predictions);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    } finally {
    }
  };

  const fetchPlaceDetails = async placeId => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${Google_MAPS_APIKEY}`,
      );
      return response.data.result.geometry.location;
    } catch (error) {
      console.error('Error fetching place details:', error);
      return null;
    }
  };

  const handlePlacePress = async placeId => {
    const location = await fetchPlaceDetails(placeId);
    if (location) {
      const selectedPlace = currentSuggestions.find(
        place => place.place_id === placeId,
      );
      const formData = {
        address: selectedPlace.description,
        lat: location.lat,
        lng: location.lng,
      };
      setCurrentLocation(selectedPlace.description);
      setCurrentSuggestions([]);
      navigation.navigate('AddressInformation', { formData: currentAddress });
    }
  };

  const requestLocationPermission = async () => {
    navigation.navigate('AddressInformation', { formData: '' });
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);
  return (
    <>
      <View style={styles.total_Selected}>
        <View>
          <View style={styles.maincontainer}>
            <Pressable onPress={() => navigation.goBack()}>
              <View style={styles.container}>
                <Icon
                  name="arrowleft"
                  color="#000"
                  style={{
                    fontSize: responsiveFontSize(3.5),
                    paddingLeft: responsiveWidth(0.5),
                  }}
                />
              </View>
            </Pressable>
          </View>
          <View>
            <View
              style={{
                marginVertical: responsiveHeight(2),
                marginHorizontal: responsiveWidth(5),
              }}>
              <Text
                style={{
                  fontSize: responsiveFontSize(2.6),
                  fontWeight: '600',
                  color: '#333',
                }}>
                Your Location
              </Text>
            </View>
            <View
              style={{
                display: 'flex',
                gap: 5,
                justifyContent: 'flex-start',
                alignItems: 'center',
                flexDirection: 'row',
                backgroundColor: '#f2f2f2',
                width: responsiveWidth(90),
                borderRadius: 10,
                paddingHorizontal: responsiveWidth(3),
                marginHorizontal: responsiveWidth(5),
                marginVertical: responsiveHeight(1),
              }}>
              <Icon
                name="search1"
                color="#555"
                style={{
                  fontSize: responsiveFontSize(2.5),
                  paddingLeft: responsiveWidth(0.5),
                }}
              />
              <TextInput
                placeholder="Search a new address"
                style={{ width: responsiveWidth(80), color: '#000' }}
                placeholderTextColor="#555"
                value={currentLocation}
                onChangeText={text => {
                  setCurrentLocation(text);
                  fetchSuggestions(text);
                }}
              />
            </View>
            {currentSuggestions.length > 0 ? (
              <FlatList
                data={currentSuggestions}
                keyExtractor={item => item.place_id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.suggestionItem}
                    onPress={() => handlePlacePress(item.place_id)}
                    activeOpacity={0.7}>
                    <Text style={styles.suggestionText}>
                      {item.description}
                    </Text>
                  </TouchableOpacity>
                )}
                style={styles.suggestionsContainer}
              />
            ) : (
              <TouchableOpacity onPress={() => requestLocationPermission()}>
                <View
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginHorizontal: responsiveWidth(5),
                    marginVertical: responsiveHeight(1),
                  }}>
                  <Icon
                    name="enviromento"
                    color="#ff3269"
                    style={{
                      fontSize: responsiveFontSize(2.5),
                      paddingLeft: responsiveWidth(0.5),
                      paddingRight: responsiveWidth(2.5),
                    }}
                  />
                  <View>
                    <Text
                      style={{
                        color: '#ff3269',
                        fontWeight: '700',
                        fontSize: responsiveFontSize(2.4),
                      }}>
                      Current location
                    </Text>
                    <Text style={{ color: '#ff99b4' }}>Using GPS</Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </>
  );
};

export default LocationSearch;

const styles = StyleSheet.create({
  total_Selected: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: '#fff',
  },
  maincontainer: {
    backgroundColor: '#fff',
    elevation: 5,
    padding: responsiveHeight(1.8),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  suggestionItem: {
    padding: responsiveHeight(1),
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  suggestionText: {
    fontSize: responsiveFontSize(2.2),
    color: '#333',
  },
  suggestionsContainer: {
    maxHeight: responsiveHeight(50),
    marginHorizontal: responsiveWidth(5),
  },
});
