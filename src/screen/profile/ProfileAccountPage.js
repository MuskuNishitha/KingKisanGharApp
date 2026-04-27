import React, { useRef } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  Button,
  View,
  Image,
  Pressable,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import EditIcon from 'react-native-vector-icons/MaterialIcons';
import ArrowRight from 'react-native-vector-icons/FontAwesome';
import Coupon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/AntDesign';
import Wallet from 'react-native-vector-icons/Ionicons';
import Right from 'react-native-vector-icons/Entypo';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ReferAndEarn from './ReferAndEarn';
import { authActions } from '../../redux/authentication/AuthenticationSlice';
import RBSheet from 'react-native-raw-bottom-sheet';
import Icon1 from 'react-native-vector-icons/Ionicons'

const ProfileAccountPage = () => {
  const { isAuth, loginData } = useSelector(state => state.Athentication);

  console.log(loginData, 'loginData');

  const refRBSheet = useRef();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  return (
    <View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.MainContainer}>
          <View style={styles.AccountSecMain}>
            <Pressable onPress={() => navigation.goBack()}>
              <View>
                <Icon name="arrowleft" style={styles.arrowleft} />
              </View>
            </Pressable>
            <View style={styles.AccountSecTop}>
              <View style={styles.ExtraSec}>
                <View style={styles.Usericon}>
                  <Image
                    source={require('../../../assets/images/useraccount.png')}
                    style={styles.UsericonImg}
                  />
                </View>
                <View style={styles.Userprofile}>
                  <Text style={styles.UserprofileText}>{loginData?.Name}</Text>
                  <Text style={styles.UserprofileText1}>
                    {loginData?.Email}
                  </Text>
                  <Text style={styles.UserprofileText2}>
                    +91- {loginData?.Mobile}
                  </Text>
                </View>
              </View>
              {/* <View style={styles.EditIcon}>
                <EditIcon
                  name="mode-edit"
                  size={20}
                  style={styles.EditIconUser}
                />
              </View> */}
            </View>
            <View style={styles.AccountSecMiddle}>
              <Pressable
                onPress={() => navigation.navigate('mainOrder')}
                style={styles.SecMiddle}>
                <View style={styles.SecMiddleImgSec}>
                  <Image
                    source={require('../../../assets/images/medicine.png')}
                    style={styles.SecMiddleImg}
                  />
                </View>
                <Text style={styles.SecMiddleText}>My Orders</Text>
              </Pressable>
              <Pressable
                onPress={() => navigation.navigate('selectedAddress')}
                style={styles.SecMiddle}>
                <View style={styles.SecMiddleImgSec}>
                  <Image
                    source={require('../../../assets/images/history.png')}
                    style={styles.SecMiddleImg}
                  />
                </View>
                <Text style={styles.SecMiddleText}>Address</Text>
              </Pressable>

              <View style={styles.SecMiddle}>
                <View style={styles.SecMiddleImgSec}>
                  <Image
                    source={require('../../../assets/images/wallet.png')}
                    style={styles.SecMiddleImg}
                  />
                </View>
                <Text style={styles.SecMiddleText}>Wallet</Text>
              </View>
            </View>
          </View>
          {/* top section end */}
          <View style={styles.ContainerBelow}>
            <View style={styles.AccountPage}>
              <Pressable onPress={() => navigation.navigate('mainOrder')}>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <Right name="shopping-bag" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>Your Orders</Text>
                  </View>
                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
                <View style={styles.Linedash}></View>
              </Pressable>
              <Pressable onPress={() => navigation.navigate('selectedAddress')}>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <Icon1 name="home" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>Address Books</Text>
                  </View>
                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
                <View style={styles.Linedash}></View>
              </Pressable>
              <View>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <Coupon name="label-percent" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>Your Coupons</Text>
                  </View>
                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
                <View style={styles.Linedash}></View>
              </View>

              <Pressable onPress={() => navigation.navigate('aboutus')}>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <Right name="info-with-circle" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>About</Text>
                  </View>
                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
                <View style={styles.Linedash}></View>
              </Pressable>
              <Pressable
                onPress={() => navigation.navigate('termsandConditions')}>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <Wallet name="wallet-outline" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>
                      Terms and Conditions
                    </Text>
                  </View>
                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
                <View style={styles.Linedash}></View>
              </Pressable>

              <Pressable onPress={() => navigation.navigate('privacyPolicy')}>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <EditIcon name="privacy-tip" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>Privacy and Policy</Text>
                  </View>
                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
                <View style={styles.Linedash}></View>
              </Pressable>

              <Pressable onPress={() => navigation.navigate('returnsPage')}>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <EditIcon name="keyboard-return" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>Returns</Text>
                  </View>
                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
                <View style={styles.Linedash}></View>
              </Pressable>

              <Pressable onPress={() => refRBSheet.current.open()}>
                <View style={styles.PageNav}>
                  <View style={styles.NavWalletSec}>
                    <Right name="log-out" style={styles.NavWallet} />
                    <Text style={styles.NavWalletText}>Logout</Text>
                  </View>

                  <Right name="chevron-right" style={styles.NavWalletRight} />
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      <RBSheet
        ref={refRBSheet}
        height={150}
        openDuration={350}
        draggable={true}
        customStyles={{
          wrapper: {
            backgroundColor: 'transparent',
          },
          container: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            borderWidth: 1,
            borderColor: '#b3b3b3',
            elevation: 5,
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
        }}
        // customModalProps={{
        //     animationType: 'slide',
        //     statusBarTranslucent: true,
        // }}
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View style={styles.logoutpop}>
          <View style={styles.logoutcontent}>
            <View style={styles.content}>
              <Text style={styles.logtext}>Log Out</Text>
            </View>
          </View>
          <View style={styles.centdelcnl}>
            <View style={styles.delcanl}>
              <Pressable
                onPress={() => {
                  dispatch(authActions.signout());
                  refRBSheet.current.close();
                  navigation.navigate('homeScreen');
                }}>
                <View style={styles.delbtn}>
                  <Text style={styles.lout}>Logout</Text>
                </View>
              </Pressable>
              <Pressable onPress={() => refRBSheet.current.close()}>
                <View style={styles.canlbtn}>
                  <Text style={styles.canneltext}>Cannel</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </RBSheet>
    </View>
  );
};

export default ProfileAccountPage;
const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: Platform.OS == 'ios' ? '#fff' : '#fff',
    // backgroundColor: "red",
  },
  AccountSecMain: {
    marginTop: responsiveHeight(2),
    marginBottom: responsiveHeight(3),
    paddingHorizontal: 10,
  },
  arrowleft: {
    color: '#000',
    fontSize: responsiveFontSize(2.6),
  },
  AccountSecTop: {
    marginTop: responsiveHeight(2),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ExtraSec: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Usericon: {
    padding: 10,
    borderRadius: 50,
    backgroundColor: Platform.OS == 'ios' ? '#d0fbf3' : '#d0fbf3',
  },
  UsericonImg: {
    height: 25,
    width: 25,
    tintColor: '#009933',
  },
  Userprofile: {
    marginLeft: responsiveWidth(4),
  },
  UserprofileText: {
    fontSize: Platform.OS === 'ios' ? 18 : 18,
    fontWeight: 'bold',
    color: Platform.OS == 'ios' ? '#000' : '#000',
  },
  UserprofileText1: {
    fontSize: Platform.OS === 'ios' ? 12 : 12,
    fontWeight: '500',
    color: Platform.OS == 'ios' ? '#595959' : '#595959',
    paddingTop: 2,
  },
  UserprofileText2: {
    fontSize: Platform.OS === 'ios' ? 12 : 12,
    paddingTop: 2,
    fontWeight: '500',
    color: Platform.OS == 'ios' ? '#595959' : '#595959',
  },
  EditIcon: {
    padding: 8,
    borderRadius: 50,
    backgroundColor: Platform.OS == 'ios' ? '#d0fbf3' : '#d0fbf3',
  },
  EditIconUser: {
    color: '#009933',
    fontWeight: 'bold',
  },

  AccountSecMiddle: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: responsiveHeight(3),
  },
  SecMiddle: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '25%',
  },
  SecMiddleImgSec: {
    paddingTop: responsiveHeight(1.2),
  },
  SecMiddleImg: {
    height: 35,
    width: 35,
  },
  SecMiddleText: {
    paddingTop: responsiveHeight(1.2),
    fontSize: Platform.OS === 'ios' ? 10 : 10,
    fontWeight: '400',
    color: Platform.OS == 'ios' ? '#000' : '#000',
  },

  AccountSecBottom: {
    paddingTop: responsiveHeight(1.2),
    marginTop: responsiveHeight(2),
  },
  BottomSec: {
    borderWidth: 1.3,
    borderStyle: 'dashed',
    borderColor: '#009933',
    paddingVertical: 10,
    borderRadius: 8,
  },
  BottomSecText: {
    fontSize: Platform.OS === 'ios' ? 10 : 10,
    fontWeight: '400',
    color: Platform.OS == 'ios' ? '#009933' : '#009933',
    paddingLeft: responsiveWidth(4),
  },
  BottomBelowSec: {
    display: 'flex',
    marginTop: responsiveHeight(1),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
    backgroundColor: Platform.OS == 'ios' ? '#009933' : '#009933',
    borderRadius: 10,
  },
  BottomStar: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  BottomBenifits: {
    paddingHorizontal: 5,
  },
  BottomStarImg: {
    height: 30,
    width: 30,
  },
  BenifitsText: {
    fontSize: Platform.OS === 'ios' ? 12 : 12,
    fontWeight: '400',
    color: Platform.OS == 'ios' ? '#fff' : '#fff',
    paddingLeft: responsiveWidth(2),
  },
  BenifitsArrowRight: {
    padding: 10,
    borderRadius: 50,
    marginRight: 10,
    backgroundColor: Platform.OS == 'ios' ? '#fff' : '#fff',
  },
  ArrowRightIcon: {
    color: '#009933',
    fontWeight: 'bold',
    fontSize: 15,
  },
  //============================Below Cointer========================================
  ContainerBelow: {
    backgroundColor: Platform.OS == 'ios' ? '#fff' : '#f2f2f2',
  },
  AccountPage: {
    marginHorizontal: 15,
    marginVertical: 7,
    backgroundColor: Platform.OS == 'ios' ? '#fff' : '#fff',
    borderRadius: 8,
  },
  PageNav: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    position: 'relative',
    paddingBottom: 10,
  },
  NavWalletSec: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // borderWidth:1
  },
  NavWallet: {
    padding: 5,
    borderRadius: 50,
    backgroundColor: '#d0fbf3',
    color: '#009933',
    fontWeight: 'bold',
    fontSize: 16,
  },
  NavWalletText: {
    fontSize: Platform.OS === 'ios' ? 14 : 14,
    fontWeight: '500',
    color: Platform.OS == 'ios' ? '#666666' : '#666666',
    paddingLeft: responsiveWidth(2),
  },
  NavWalletRight: {
    color: Platform.OS == 'ios' ? '#8c8c8c' : '#8c8c8c',
    fontWeight: '400',
    fontSize: Platform.OS === 'ios' ? 14 : 14,
  },

  Linedash: {
    borderBottomWidth: 1,
    borderBottomColor: Platform.OS == 'ios' ? '#e6e6e6' : '#e6e6e6',
    width: '85%',
    position: 'absolute',
    bottom: 4,
    right: 6,
  },
  logoutpop: {
    height: responsiveHeight(15),
    width: responsiveWidth(100),
  },
  logoutcontent: {
    height: responsiveHeight(4.5),
    alignItems: 'center',
  },
  content: {
    width: responsiveWidth(90),
    height: responsiveHeight(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  logtext: {
    color: '#000',
    fontWeight: '600',
    fontSize: responsiveFontSize(2),
  },
  centdelcnl: {
    width: responsiveWidth(100),
    height: responsiveHeight(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  delcanl: {
    width: responsiveWidth(90),
    height: responsiveHeight(10),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  delbtn: {
    width: responsiveWidth(35),
    height: responsiveHeight(6),
    backgroundColor: '#ff4d4d',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#ff4d4d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  canlbtn: {
    width: responsiveWidth(35),
    height: responsiveHeight(6),
    backgroundColor: '#6699ff',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#6699ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lout: {
    color: '#fff',
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
  },
  canneltext: {
    color: '#fff',
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
  },
});
