import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Icon1 from 'react-native-vector-icons/AntDesign';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';

const PrivacyPolicy = () => {
  const navigation = useNavigation()
  return (
    <View>
      <View style={styles.mainPrivacyPolicy}>
        <View style={styles.subPrivacyPolicyContainer}>
          <View style={styles.headingPart}>
            <Pressable onPress={() => navigation.goBack()}>
              <View>
                <Icon1 name="arrowleft" style={styles.ArrowIcon} />
              </View>
            </Pressable>
            <Text style={styles.headingText}>Privacy Plolicy</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.EntireContentContainer}>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>
                  Privacy Policy for kingkisanghar.com
                </Text>
                <Text style={styles.subText}>
                  At kingkisanghar, accessible from www.kingkisanghar.com, one
                  of our main priorities is the privacy of our visitors. This
                  Privacy Policy document contains types of information that is
                  collected and recorded by kingkisanghar and how we use it.
                </Text>
                <Text style={styles.subText}>
                  If you have additional questions or require more information
                  about our Privacy Policy, do not hesitate to contact us.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>Consent</Text>
                <Text style={styles.subText}>
                  By using our website, you hereby consent to our Privacy Policy
                  and agree to its terms.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>Information We Collect</Text>
                <Text style={styles.subText}>
                  The personal information that you are asked to provide, and
                  the reasons why you are asked to provide it, will be made
                  clear to you at the point we ask you to provide your personal
                  information.
                </Text>
                <Text style={styles.subText}>
                  If you contact us directly, we may receive additional
                  information about you such as your name, email address, phone
                  number, and the contents of the message and/or attachments you
                  may send us, and any other information you may choose to
                  provide
                </Text>
                <Text style={styles.subText}>
                  When you register for an Account, we may ask for your contact
                  information, including items such as name, company name,
                  address, email address, and telephone number.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>How We Use Your Information</Text>
                <Text style={styles.subText}>
                  We use the information we collect in various ways, including
                  to:
                </Text>
                <Text style={styles.subText}>
                  <Text style={styles.boldtext}>1.</Text> Provide, operate, and
                  maintain our website,
                </Text>
                <Text style={styles.subText}>
                  <Text style={styles.boldtext}>2.</Text> Improve, personalize,
                  and expand our website
                </Text>
                <Text style={styles.subText}>
                  <Text style={styles.boldtext}>3.</Text> Understand and analyze
                  how you use our website
                </Text>
                <Text style={styles.subText}>
                  <Text style={styles.boldtext}>4.</Text> Develop new products,
                  services, features, and functionality
                </Text>
                <Text style={styles.subText}>
                  <Text style={styles.boldtext}>5.</Text> Communicate with you,
                  either directly or through one of our partners, including for
                  customer service, to provide you with updates and other
                  information relating to the website, and for marketing and
                  promotional purposes
                </Text>
                <Text style={styles.subText}>
                  <Text style={styles.boldtext}>6.</Text> Send you emails
                </Text>
                <Text style={styles.subText}>
                  <Text style={styles.boldtext}>7.</Text> Find and prevent fraud
                </Text>
                {/* <Text style={styles.subText}></Text> */}
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>Log Files</Text>
                <Text style={styles.subText}>
                  kingkisanghar follows a standard procedure of using log files.
                  These files log visitors when they visit websites. All hosting
                  companies do this and a part of hosting services' analytics.
                  The information collected by log files include internet
                  protocol (IP) addresses, browser type, Internet Service
                  Provider (ISP), date and time stamp, referring/exit pages, and
                  possibly the number of clicks. These are not linked to any
                  information that is personally identifiable. The purpose of
                  the information is for analyzing trends, administering the
                  site, tracking users' movement on the website, and gathering
                  demographic information. Our Privacy Policy was created with
                  the help of the Privacy Policy Generator and the Online
                  Privacy Policy Generator.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>
                  Google DoubleClick DART Cookie
                </Text>
                <Text style={styles.subText}>
                  Google is one of a third-party vendor on our site. It also
                  uses cookies, known as DART cookies, to serve ads to our site
                  visitors based upon their visit to www.website.com and other
                  sites on the internet. However, visitors may choose to decline
                  the use of DART cookies by visiting the Google ad and content
                  network Privacy Policy at the following URL –
                  <Text style={styles.linkk}>
                    {' '}
                    https://policies.google.com/technologies/ads
                  </Text>
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>Our Advertising Partners</Text>
                <Text style={styles.subText}>
                  You may consult this list to find the Privacy Policy for each
                  of the advertising partners of kingkisanghar.
                </Text>
                <Text style={styles.subText}>
                  Third-party ad servers or ad networks uses technologies like
                  cookies, JavaScript, or Web Beacons that are used in their
                  respective advertisements and links that appear on
                  kingkisanghar, which are sent directly to users' browser. They
                  automatically receive your IP address when this occurs. These
                  technologies are used to measure the effectiveness of their
                  advertising campaigns and/or to personalize the advertising
                  content that you see on websites that you visit.
                </Text>
                <Text style={styles.subText}>
                  Note that kingkisanghar has no access to or control over these
                  cookies that are used by third-party advertisers.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>
                  Third Party Privacy Policies
                </Text>
                <Text style={styles.subText}>
                  kingkisanghar's Privacy Policy does not apply to other
                  advertisers or websites. Thus, we are advising you to consult
                  the respective Privacy Policies of these third-party ad
                  servers for more detailed information. It may include their
                  practices and instructions about how to opt-out of certain
                  options.
                </Text>
                <Text style={styles.subText}>
                  You can choose to disable cookies through your individual
                  browser options. To know more detailed information about
                  cookie management with specific web browsers, it can be found
                  at the browsers' respective websites .
                </Text>
                {/* <Text style={styles.subText}></Text> */}
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>
                  Privacy Rights (Do Not Sell My Personal Information)
                </Text>
                <Text style={styles.subText}>
                  Among other rights, consumers have the right to:
                </Text>
                <Text style={styles.subText}>
                  Request that a business that collects a consumer's personal
                  data disclose the categories and specific pieces of personal
                  data that a business has collected about consumers.
                </Text>
                <Text style={styles.subText}>
                  Request that a business delete any personal data about the
                  consumer that a business has collected.
                </Text>
                <Text style={styles.subText}>
                  Request that a business that sells a consumer's personal data,
                  not sell the consumer's personal data.
                </Text>
                <Text style={styles.subText}>
                  If you make a request, we have one month to respond to you. If
                  you would like to exercise any of these rights, please contact
                  us.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>GDPR Data Protection Rights</Text>
                <Text style={styles.subText}>
                  We would like to make sure you are fully aware of all of your
                  data protection rights. Every user is entitled to the
                  following:
                </Text>
                <Text style={styles.subText}>
                  The right to access – You have the right to request copies of
                  your personal data. We may charge you a small fee for this
                  service.
                </Text>
                <Text style={styles.subText}>
                  The right to rectification – You have the right to request
                  that we correct any information you believe is inaccurate. You
                  also have the right to request that we complete the
                  information you believe is incomplete.
                </Text>
                <Text style={styles.subText}>
                  The right to erasure – You have the right to request that we
                  erase your personal data, under certain conditions.
                </Text>
                <Text style={styles.subText}>
                  The right to restrict processing – You have the right to
                  request that we restrict the processing of your personal data,
                  under certain conditions.
                </Text>
                <Text style={styles.subText}>
                  The right to object to processing – You have the right to
                  object to our processing of your personal data, under certain
                  conditions.
                </Text>
                <Text style={styles.subText}>
                  The right to data portability – You have the right to request
                  that we transfer the data that we have collected to another
                  organization, or directly to you, under certain conditions.
                </Text>
                <Text style={styles.subText}>
                  If you make a request, we have one month to respond to you. If
                  you would like to exercise any of these rights, please contact
                  us.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>Children's Information</Text>
                <Text style={styles.subText}>
                  Another part of our priority is adding protection for children
                  while using the internet. We encourage parents and guardians
                  to observe, participate in, and/or monitor and guide their
                  online activity.
                </Text>
                <Text style={styles.subText}>
                  kingkisanghar does not knowingly collect any Personal
                  Identifiable Information from children under the age of 13. If
                  you think that your child provided this kind of information on
                  our website, we strongly encourage you to contact us
                  immediately and we will do our best efforts to promptly remove
                  such information from our records.
                </Text>
              </View>
              <View style={styles.contentpart}>
                <Text style={styles.headingg}>Declaration</Text>
                <Text style={styles.subText}>
                  The User hereby consents, expresses and agrees that he has
                  read and fully understands the Privacy Policy of ((Website))
                  The User hereby agrees to receive sms and email notifications
                  on his/her registered mobile number. The user further consents
                  that the terms and contents of such Privacy Policy are
                  acceptable to him.
                </Text>
                {/* <Text></Text> */}
              </View>
            </View>
          </ScrollView>
        </View>
        {/* </View> */}
      </View>
    </View>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  mainPrivacyPolicy: {
    height: '100%',
    width: '100%',
    backgroundColor: '#ffff',
  },
  subPrivacyPolicyContainer: {
    // borderWidth: 2,
    // borderColor: 'red',
    height: '100%',
    width: '100%',
    flexDirection: 'column',
  },
  EntireContentContainer: {
    width: '100%',
    height: '180%',
    // backgroundColor: 'red',
    flexDirection: 'column',
    gap: 10,
    padding: responsiveWidth(2.5),
  },
  headingPart: {
    alignItems: 'center',
    padding: responsiveWidth(2.5),
    borderColor: '#d6d6c2',
    flexDirection: 'row',
    gap: 50,
    width: '100%',
    height: responsiveHeight(8),
    elevation:1,
  },
  ArrowIcon: {
    // borderWidth:2,
    fontSize: responsiveFontSize(2.9),
    color: '#000',
  },
  headingText: {
    // borderWidth:2,
    width: '50%',
    textAlign: 'center',
    padding: responsiveWidth(2),
    fontSize: responsiveFontSize(2.2),
    fontWeight: 'bold',
    color: '#000',
  },
  contentpart: {
    // borderWidth: 2,
    width: '100%',
    padding: responsiveWidth(2),
    flexDirection: 'column',
    gap: 5,
  },
  headingg: {
    // fontWeight: '500',
    fontWeight:"500",
    fontSize: responsiveFontSize(2.1),
    color: '#000',
  },
  subText: {
    fontSize: responsiveScreenFontSize(1.7),
    fontWeight: '300',
    color: "#000"
  },
  boldtext: {
    fontWeight: '500',
    color: '#009933',
  },
  linkk: {
    color: 'green',
  },
});
