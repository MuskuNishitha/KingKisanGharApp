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
import { useDispatch, useSelector } from 'react-redux';
import { Baseurl } from '../../../config/BaseUrl';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import AnimatedLoader from '../AnimatedLoader';

const InstantfoodSubCategories = () => {
  const { instantfoodSubCat } = useSelector(store => store.SubCategory);

  const navigation = useNavigation();
  const [subCategory, setSubCategory] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    const categoryfetchData = async () => {
      const url = `${Baseurl}/api/v1/category/categorybyid/66cdc48d8c198c3f7c3c3213`;
      const category = await axios.get(url);

      try {
        if (category.data.success === true) {
          const cat = category.data.category;

          setCategory(cat);
        }
      } catch (error) { }
    };
    categoryfetchData();

    const fetchData = async () => {
      const url = `${Baseurl}/api/v1/subcategory/subcategoryid/66cdc48d8c198c3f7c3c3213`;
      const fetchSubcat = await axios.get(url);

      try {
        if (fetchSubcat.data.success === true) {
          const subcat = fetchSubcat.data.subcategory.filter(
            (data) => data.status === true
          );

          setSubCategory(subcat);
        }
      } catch (error) { }
    };
    fetchData();
  }, []);

  const handleSubCategory = subcat => {
    if (subcat) {
      const formData = {
        _id: subcat.categoryId,
        name: subcat.name,
      };
      navigation.navigate('categoryPage', formData);
    }
  };

  return (
    <View>
      <View style={styles.subcategoriess}>
        <View style={styles.popularfor}>
          {subCategory.length > 0 ? (
            <>
              <View style={styles.subcategoriess}>
                <View style={styles.popularfor}>
                  <View style={styles.popularsub}>
                    <View>
                      <Text style={styles.popular}>
                        {category.name} Sub-Categories
                      </Text>
                    </View>
                    <View style={styles.conatinertoflex}>
                      <ScrollView
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}>
                        <View style={styles.scrollrelatedpro}>
                          {subCategory &&
                            subCategory.map((subcat, index) => (
                              <Pressable
                                onPress={() => handleSubCategory(subcat)}
                                key={index}>
                                <View style={styles.subcategoriesCard}>
                                  <View style={styles.imgcont}>
                                    <Image
                                      source={{ uri: subcat.desktopImage }}
                                      style={styles.imagecontent}
                                    />
                                    {/* <Image source={require('../../../assets/images/images.jpg')} style={styles.imagecontent}></Image> */}
                                  </View>
                                  <View>
                                    <Text style={styles.contentcat}>
                                      {subcat.name.length > 10
                                        ? subcat.name.substring(0, 9) + '...'
                                        : subcat.name}
                                    </Text>
                                  </View>
                                </View>
                              </Pressable>
                            ))}
                        </View>
                      </ScrollView>
                    </View>
                  </View>
                </View>
              </View>
            </>
          ) : (
            <>
              <AnimatedLoader />
            </>
          )}
        </View>
      </View>
    </View>
  );
};

export default InstantfoodSubCategories;

const styles = StyleSheet.create({
  popularfor: {
    height: responsiveHeight(27),
    width: '100%',
  },
  popular: {
    fontSize: responsiveFontSize(2.1),
    color: '#000',
    padding: responsiveHeight(1.3),
    fontWeight: '600',
    textTransform: "capitalize"
  },
  conatinertoflex: {
    paddingLeft: responsiveWidth(2),
    height: responsiveHeight(21),
    width: responsiveWidth(100),
  },
  scrollrelatedpro: {
    height: responsiveHeight(21),
    // width: responsiveWidth(100),
    flexDirection: 'row',
    gap: 15,
  },
  subcategoriesCard: {
    backgroundColor: '#eff9f8',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    height: responsiveHeight(18),
    width: responsiveWidth(30),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
  },
  contentcat: {
    color: '#333',
    fontSize: responsiveFontSize(1.7),
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  imgcont: {
    height: responsiveHeight(12),
    width: responsiveWidth(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagecontent: {
    height: responsiveHeight(10),
    width: responsiveWidth(24),
    resizeMode: 'contain',
  },
});
