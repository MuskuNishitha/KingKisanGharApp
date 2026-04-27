import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Entypo';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import SearchIcon from 'react-native-vector-icons/AntDesign';
import SubCategoryListSearch from './SubCategoryListSearch';
import CategoryListSearch from './CategoryListSearch';
const SearchScreen = () => {
  const {isAuth, currentAddress, loginData, appVersion} = useSelector(
    state => state.Athentication,
  );
  const {ProductTotal, CartItems} = useSelector(store => store.Cart);
  const {categoryTotal} = useSelector(store => store.Category);
  const {subCategoryTotal} = useSelector(store => store.SubCategory);

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const ref = useRef();
  const [search, setSearch] = useState('');
  const [catSerchUrl, setCatSerchUrl] = useState('');
  const [subCatSerchUrl, setSubCatSerchUrl] = useState('');
  const [serchProductUrl, setSerchProductUrl] = useState('');
  const [searchbyKeywords, setSearchbyKeywords] = useState('');

  const [subCatSerchList, setSubCatSerchList] = useState([]);
  const [serchProductList, setSerchProductList] = useState([]);

  const [catSerchList, setCatSerchList] = useState([]);
  const [brandprodSerchList, setBrandProdSerchList] = useState([]);
  const searchChange = e => {
    const result = e.nativeEvent.text;
    setSearch(result);
    setCatSerchUrl('');
    setSubCatSerchUrl('');
    setSerchProductUrl('');
    setSearchbyKeywords('');
    if (result.length > 0) {
      const filtersubcatbyserch = subCategoryTotal
        .filter(subcat => subcat.name.toLowerCase().match(result.toLowerCase()))
        .slice(0, 3);
      const filterCatbyserch = categoryTotal
        .filter(cat => cat.name.toLowerCase().match(result.toLowerCase()))
        .slice(0, 3);
      let filterProductbyserch = ProductTotal.filter(pro =>
        pro.ItemName.toLowerCase().match(result.toLowerCase()),
      );
      filterProductbyserch = filterProductbyserch.filter(
        data => data.OutOfStack === false && data.PackSizes.length !== 0,
      );
      setSubCatSerchList(filtersubcatbyserch);
      setCatSerchList(filterCatbyserch);
      setSerchProductList(filterProductbyserch);
    }
  };
  const searchProductChange = event => {
    const keywords = event.nativeEvent.text;
    setSearchbyKeywords(keywords);
    setSubCatSerchList([]);
    setCatSerchList([]);
    setSerchProductList([]);
  };
  return (
    <View style={styles.searchContent}>
      <View style={styles.subcontentsearch}>
        <View style={styles.searchcontent}>
          <Pressable onPress={() => navigation.goBack()}>
            <View>
              <Icon name="chevron-small-left" style={styles.arrowicon} />
            </View>
          </Pressable>
          <View>
            <TextInput
              style={styles.input}
              // placeholderTextColor={"#b0b0b0"}
              placeholder="Search for brand or items"
              placeholderTextColor="#808080"
              ref={ref}
              value={search}
              onChange={e => searchChange(e)}
              returnKeyType="search"
              autoFocus={true}
              keyboardType="default"
              autoCapitalize="sentences"
              onSubmitEditing={e => searchProductChange(e)}
            />
          </View>
        </View>
        <View style={styles.secondPage}>
          {/* {subCatSerchList &&
                        subCatSerchList.map((subcat, index) => (
                            <Pressable
                                key={index}
                                onPress={() => {
                                    setCatSerchUrl('');
                                    setSerch(subcat.name);
                                    setSubCatSerchUrl(subcat);
                                    setSerchProductUrl('');
                                    setSubCatSerchList([]);
                                    setSerchProductList([]);
                                    setCatSerchList([]);
                                }}>
                                <View style={styles.secondPageFlex} key={index}>
                                    <View style={styles.secondPageImgCont}>
                                        <Image
                                            source={{ uri: subcat.mobileImage }}
                                            style={styles.secondPageImgContImage}
                                        />
                                    </View>
                                    <Text
                                        style={styles.secondPageText}
                                        onPress={() => {
                                            setCatSerchUrl('');
                                            setSerch(subcat.name);
                                            setSubCatSerchUrl(subcat);
                                            setSerchProductUrl('');
                                            setSubCatSerchList([]);
                                            setSerchProductList([]);
                                            setCatSerchList([]);
                                        }}>
                                        {subcat.name}
                                    </Text>
                                </View>
                            </Pressable>
                        ))} */}
          {/* {catSerchList &&
                        catSerchList.map((cat, index) => (
                            <Pressable
                                onPress={() => {
                                    setCatSerchUrl(cat);
                                    setSerch(cat.name);
                                    setSubCatSerchUrl('');
                                    setSerchProductUrl('');
                                    setSubCatSerchList([]);
                                    setSerchProductList([]);
                                    setCatSerchList([]);
                                }}>
                                <View style={styles.secondPageFlex} key={index}>
                                    <View style={styles.secondPageImgCont}>
                                        <Image
                                            source={{ uri: cat.mobileImage }}
                                            style={styles.secondPageImgContImage}
                                        />
                                    </View>
                                    <Text
                                        style={styles.secondPageText}
                                        onPress={() => {
                                            setCatSerchUrl(cat);
                                            setSerch(cat.name);
                                            setSubCatSerchUrl('');
                                            setSerchProductUrl('');
                                            setSubCatSerchList([]);
                                            setSerchProductList([]);
                                            setCatSerchList([]);
                                        }}>
                                        {cat.name}
                                    </Text>
                                </View>
                            </Pressable>
                        ))} */}

          {/* <View style={styles.secondPageFlex}>
                        {catSerchList.length > 0 ? (
                            <>
                                <View style={styles.secondPageImgCont}>
                                    <SearchIcon
                                        name="search1"
                                        style={styles.searchIconStyle}
                                    />
                                </View>
                                <Text style={styles.secondPageText}>
                                    Search all results for {search}
                                </Text>
                            </>
                        ) : (
                            <></>
                        )}
                    </View> */}
        </View>
      </View>
      <View style={styles.secondPage}>
        {subCatSerchList &&
          subCatSerchList.map((subcat, index) => (
            <Pressable
              key={index}
              onPress={() => {
                setCatSerchUrl('');
                setSearch(subcat.name);
                setSubCatSerchUrl(subcat);
                setSerchProductUrl('');
                setSubCatSerchList([]);
                setSerchProductList([]);
                setCatSerchList([]);
              }}>
              <View style={styles.secondPageFlex} key={index}>
                <View style={styles.secondPageImgCont}>
                  <Image
                    source={{uri: subcat.mobileImage}}
                    style={styles.secondPageImgContImage}
                  />
                </View>
                <Text
                  style={styles.secondPageText}
                  onPress={() => {
                    setCatSerchUrl('');
                    setSearch(subcat.name);
                    setSubCatSerchUrl(subcat);
                    setSerchProductUrl('');
                    setSubCatSerchList([]);
                    setSerchProductList([]);
                    setCatSerchList([]);
                  }}>
                  {subcat.name}
                </Text>
              </View>
            </Pressable>
          ))}
        {catSerchList &&
          catSerchList.map((cat, index) => (
            <Pressable
              onPress={() => {
                setCatSerchUrl(cat);
                setSearch(cat.name);
                setSubCatSerchUrl('');
                setSerchProductUrl('');
                setSubCatSerchList([]);
                setSerchProductList([]);
                setCatSerchList([]);
              }}>
              <View style={styles.secondPageFlex} key={index}>
                <View style={styles.secondPageImgCont}>
                  <Image
                    source={{uri: cat.mobileImage}}
                    style={styles.secondPageImgContImage}
                  />
                </View>
                <Text
                  style={styles.secondPageText}
                  onPress={() => {
                    setCatSerchUrl(cat);
                    setSearch(cat.name);
                    setSubCatSerchUrl('');
                    setSerchProductUrl('');
                    setSubCatSerchList([]);
                    setSerchProductList([]);
                    setCatSerchList([]);
                  }}>
                  {cat.name}
                </Text>
              </View>
            </Pressable>
          ))}
        {serchProductList &&
          serchProductList.slice(0, 3).map((product, index) => (
            <Pressable
              onPress={() => {
                navigation.navigate('productDetails', product);
              }}>
              <View style={styles.secondPageFlex} key={index}>
                <View style={styles.secondPageImgCont}>
                  <Image
                    source={{uri: product.PackSizes[0].ImgUrlMbl}}
                    style={styles.secondPageImgContImage}
                  />
                </View>
                <Text style={styles.secondPageText}>{product.ItemName}</Text>
              </View>
            </Pressable>
          ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {subCatSerchUrl !== '' ? (
          <>
            <SubCategoryListSearch subcategory={subCatSerchUrl} />
          </>
        ) : (
          <></>
        )}

        {catSerchUrl !== '' ? (
          <>
            <CategoryListSearch category={catSerchUrl} />
          </>
        ) : (
          <></>
        )}
        {/* {searchbyKeywords !== '' ? (
          <>
            <ProductSearchResult productkey={searchbyKeywords} />
          </>
        ) : (
          <></>
        )} */}
      </ScrollView>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  searchContent: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: '#fff',
  },
  subcontentsearch: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    alignItems: 'center',
    // backgroundColor: "red",
    justifyContent: 'center',
  },
  searchcontent: {
    height: responsiveHeight(6.5),
    marginTop: responsiveHeight(1),
    width: responsiveWidth(95),
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#b0b0b0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: responsiveWidth(2),
  },
  arrowicon: {
    color: '#b0b0b0',
    fontSize: responsiveFontSize(3),
  },
  input: {
    fontFamily: 'Roboto-Bold',
    color: '#b0b0b0',
    fontSize: responsiveFontSize(1.9),
  },

  // secondpage
  secondPage: {
    marginTop: 10,
  },
  secondPageFlex: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1),
  },
  secondPageImgCont: {
    width: 45,
    height: 45,
    borderWidth: 1,
    borderColor: '#E6E4E4',
    borderRadius: 10,
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  secondPageImgContImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  secondPageText: {
    color: 'gray',
    fontSize: 14,
    fontFamily: 'Kanit-Light',
  },

  searchIconStyle: {
    fontSize: 20,
    color: 'gray',
  },
  bottomspace: {
    marginBottom: 30,
  },
});
