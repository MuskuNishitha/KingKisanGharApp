import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Icon1 from 'react-native-vector-icons/AntDesign';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';

const ReturnsPage = () => {
  const navigation = useNavigation()
  return (
    <View>
      <View style={styles.MainReturns}>
        <View style={styles.SubReturns}>
          <View style={styles.HeadingPart}>
            <Pressable onPress={() => navigation.goBack()}>
              <View>
                <Icon1 name="arrowleft" style={styles.ArrowIconn} />
              </View>
            </Pressable>
            <Text style={styles.HeadingText}>Return & Refund</Text>
          </View>
          <View style={styles.EntirecontentContainer}>
            <View style={styles.contentPart}>
              <Text style={styles.SubText}>
                <Text style={styles.boldTextt}>1. </Text > We have a "no questions asked return at delivery and refund
                policy" which entitles all our members to return the product at
                the time of delivery if due to some reason they are not
                satisfied with the products delivered. We will take the returned
                product back with us and issue a credit note for the value of
                the returned products which will be credited to your account on
                kingkisanghar. This can be used to pay for your subsequent
                shopping bills. If you have opted for cash on delivery, Pay only
                for the satisfied products.
              </Text>
              <Text style={styles.SubText}>
                <Text style={styles.boldTextt}>2. </Text> Acceptance of returns & refund post-delivery is subject to a
                satisfactory inspection by our customer service team. Please get
                in touch with us via self-service on the kingkisanghar app or
                contact our customer care numbers for any such requests.
              </Text>
              <Text style={styles.SubText}>
                <Text style={styles.boldTextt}>3. Note:</Text> As a Covid-19 safety and hygiene measure, we will not
                pick up any goods post-delivery. We request all our members to
                thoroughly check the products at the time of delivery.
              </Text>
            </View>
          </View>
        </View>
      </View>
      {/* <Text>Return & Refund</Text> */}
    </View>
  );
};

export default ReturnsPage;

const styles = StyleSheet.create({
  MainReturns: {
    // borderWidth: 2,
    height: '100%',
    width: '100%',
    backgroundColor: '#ffff',
  },
  SubReturns: {
    // borderWidth: 2,
    // borderColor: 'red',
    height: '100%',
    width: '100%',
    flexDirection: 'column',
  },
  HeadingPart: {
    width: '100%',
    height: responsiveHeight(8),
    alignItems: 'center',
    padding: responsiveWidth(2.8),
    // borderBottomWidth: 2,
    borderColor: '#d6d6c2',
    flexDirection: 'row',
    gap: 60,
    backgroundColor: "#ffff",
    elevation: 5,
  },
  ArrowIconn: {
    // borderWidth:2,
    fontSize: responsiveFontSize(2.9),
    color: '#000',
  },
  HeadingText: {
    // borderWidth:2,
    width: '50%',
    textAlign: 'center',
    padding: responsiveWidth(2),
    fontSize: responsiveFontSize(2.2),
    fontWeight: 'bold',
    color: '#000',
  },
  EntirecontentContainer: {
    width: '100%',
    flexDirection: 'column',
    gap: 10,
    padding: responsiveWidth(2.5),
    height: '100%',
  },
  contentPart: {
    // borderWidth: 2,
    width: '100%',
    padding: responsiveWidth(2),
    flexDirection: 'column',
    gap: 30,
  },
  SubText: {
    fontSize: responsiveScreenFontSize(1.6),
    fontWeight: '200',
    color: "#000"
  },
  boldTextt: {
    fontWeight: 'bold',
    color: '#009933',
    fontSize: responsiveFontSize(1.9)
  }
});
