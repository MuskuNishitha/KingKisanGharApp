import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/AntDesign';

const Notification2 = () => {
  return (
    <View>
        <View style={styles.MainOfNotification2}>
            <View style={styles.navPartOfNotify2}>
            <View style={styles.Navbarpart}>
                <Icon name="arrowleft"  style={styles.arrowIcon}/>
                <Text style={styles.textT}>Notifications</Text>
              </View>
            </View>
            <View style={styles.subContainerofNotify2}>
                <View style={styles.Content}>
                    <View style={styles.NoAlertImgPart}>
                        <Image source={require('../../assets/Images/pic2.png')} style={styles.alertImg}/>
                    </View>
                    <View style={styles.NoAlertMsgPart}>
                         <Text style={styles.alertmsgbold}>No alerts to show</Text>
                         <Text style={styles.alertmsglite}>You don'thave any existing alerts!</Text>
                    </View>
                </View>
            </View>
            
        </View>
      
    </View>
  )
}

export default Notification2

const styles = StyleSheet.create({
    MainOfNotification2:{
        borderWidth:2,
        height:'100%',
        width:'100%',
        backgroundColor:'#f0f5f5'
    },
    navPartOfNotify2:{
        // borderWidth:2,
        // height:res
        height:responsiveHeight(8),
        width:'100%',
        backgroundColor:'#fff',
        padding:responsiveWidth(4),
        // alignItems:'center'
      
    },
    textT:{
      color:'#000',
      fontSize:responsiveFontSize(2.5),
      fontWeight:'600'
    },
    arrowIcon:{
      color:'#000',
      fontSize:responsiveFontSize(3)
    },
    Navbarpart:{
      flexDirection:'row',
      alignItems:'center',
      gap:20,
    },
    subContainerofNotify2:{
        // borderWidth:2,
        height:responsiveHeight(91),
        padding:responsiveWidth(3),
        justifyContent:'center',
        alignItems:'center'     
      },
      Content:{
        // borderWidth:2,
        height:responsiveHeight(50),
        width:responsiveWidth(90),
        flexDirection:'column',
        gap:20,
        justifyContent:'center',
        alignItems:'center'
      },
      NoAlertImgPart:{
        // borderWidth:2,
        width:responsiveWidth(60),
        height:responsiveHeight(20),
         justifyContent:'center',
        alignItems:'center'
      },
      NoAlertMsgPart:{
        // borderWidth:2,
        width:responsiveWidth(60),
        height:responsiveHeight(10),
        alignItems:'center',
        flexDirection:'column',
        justifyContent:'space-evenly'
      },
      alertmsgbold:{
        fontSize:responsiveFontSize(2.5),
        color:'#000',
        fontWeight:'500'
      },
      alertmsglite:{
        color:'#8c8c8c',
        fontWeight:'400'
      },
      alertImg:{
        // borderWidth:2,
        width:responsiveWidth(35),
        height:responsiveHeight(17)
      }
})