import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import PaymentFooter from '../components/PaymentFooter';
import { useMyStore } from '../store/MyStore';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import { ArrowLeft, CreditCard } from 'lucide-react-native';
import GradienttBGIcon from '../components/GradienttBGIcon';
import PaymentMethod from '../components/PaymentMethod';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import PopUpAnimation from '../components/PopUpAnimation';
const PaymentScreen = () => {
  const PaymentList = [
    { name: 'Wallet', icon: 'amazon', isIcon: true },
    {
      name: 'Google Pay',
      icon: require('../assets/app_images/gpay.png'),
      isIcon: false,
    },
    {
      name: 'Apple Pay',
      icon: require('../assets/app_images/applepay.png'),
      isIcon: false,
    },
    {
      name: 'Amazon Pay',
      icon: require('../assets/app_images/amazonpay.png'),
      isIcon: false,
    },
  ];
  const addToHistoryFromCart = useMyStore(state => state.addToHistoryFromCart);
  const calculateCartPrice = useMyStore(state => state.calculateCartPrice);
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const navigation = useNavigation();
  const CartPrice = useMyStore(state => state.CartPrice);
  const [showAnimation, setShowAnimation] = useState(false);
  const PaybuttonHandler = () => {
    setShowAnimation(true);
    addToHistoryFromCart();
    calculateCartPrice();
    setTimeout(() => {
      setShowAnimation(false);
      navigation.navigate('TapNavigator', { screen: 'OrderHistory' });
    }, 2500);
  };
  return (
    <View style={styles.ScreenContainer}>
      <StatusBar
        backgroundColor={COLORS.primaryBlackHex}
        barStyle="dark-content"
      />
      {showAnimation && (
        <PopUpAnimation
          style={{ width: 300, height: 300 }}
          source={require('../lottie/successful.json')}
        />
      )}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.ScrollViewContainer}
      >
        <View style={styles.HeaderContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={SPACING.space_24} color={COLORS.primaryWhiteHex} />
          </TouchableOpacity>
          <Text style={styles.HeaderTitle}>Payment</Text>
          <View style={styles.emptyView} />
        </View>
        <View style={styles.paymentMethodContainer}>
          <TouchableOpacity onPress={() => setPaymentMethod('Credit Card')}>
            <View
              style={[
                styles.CreditCardItem,
                {
                  borderColor:
                    paymentMethod === 'Credit Card'
                      ? COLORS.primaryOrangeHex
                      : COLORS.primaryGreyHex,
                },
              ]}
            >
              <Text style={styles.CreditCardText}>Credit Card</Text>

              <View style={styles.CreditCardBG}>
                <LinearGradient
                  colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.linearGradient}
                >
                  <View style={styles.CreditCardIconContainer}>
                    <CreditCard
                      size={SPACING.space_30}
                      color={COLORS.primaryOrangeHex}
                    />
                    <Text style={styles.CreditCardText}>VISA</Text>
                  </View>
                  <View style={styles.CreditCardNumberContainer}>
                    <Text style={styles.CreditCardNumber}>1234</Text>
                    <Text style={styles.CreditCardNumber}>1234</Text>
                    <Text style={styles.CreditCardNumber}>1234</Text>
                    <Text style={styles.CreditCardNumber}>1234</Text>
                  </View>
                  <View style={styles.CreditCardHolderContainer}>
                    <View style={styles.CreditCardHolderInfoContainer}>
                      <Text style={styles.CreditCardHolderTitle}>
                        Card Holder Name
                      </Text>
                      <Text style={styles.CreditCardHolderName}>John Doe</Text>
                    </View>
                    <View style={styles.CreditCardHolderInfoContainer}>
                      <Text style={styles.CreditCardHolderTitle}>
                        Expire Date
                      </Text>
                      <Text style={styles.CreditCardHolderName}>01/26</Text>
                    </View>
                  </View>
                </LinearGradient>
              </View>
            </View>
          </TouchableOpacity>
          {PaymentList.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setPaymentMethod(item.name)}
            >
              <PaymentMethod PaymentMethodItem={item} method={paymentMethod} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <PaymentFooter
        price={CartPrice}
        cuurrency="$"
        buttonTitle={`Pay with ${paymentMethod}`}
        buttonHandler={PaybuttonHandler}
      />
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryBlackHex,
  },
  ScrollViewContainer: {
    flexGrow: 1,
  },
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_20,
    justifyContent: 'space-between',
    paddingVertical: SPACING.space_12,
    height: 60,
    // backgroundColor:'red',
  },
  HeaderTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_20,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontWeight: '900',
  },
  emptyView: {
    width: SPACING.space_18 * 2,
  },

  paymentMethodTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_semibold,
    marginBottom: SPACING.space_8,
  },
  paymentMethodContainer: {
    paddingHorizontal: SPACING.space_20,
    paddingVertical: SPACING.space_20,
    gap: SPACING.space_8,
  },
  paymentMethodItemContainer: {
    marginBottom: SPACING.space_12,
  },
  CreditCardItem: {
    borderWidth: 3,
    borderRadius: BORDERRADIUS.radius_20,
    overflow: 'hidden',
  },
  linearGradient: {
    padding: SPACING.space_20,
    gap: SPACING.space_15,
  },
  CreditCardIconContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.space_12,
  },
  CreditCardText: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_18,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontWeight: '900',
    marginLeft: SPACING.space_8,
    padding: SPACING.space_8,
  },
  CreditCardIcon: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  CreditCardNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.space_8,
  },
  CreditCardNumber: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_18,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontWeight: '900',
    marginLeft: SPACING.space_4,
    letterSpacing: SPACING.space_4,
  },
  CreditCardHolderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.space_8,
    marginTop: SPACING.space_16,
  },
  CreditCardHolderTitle: {
    color: COLORS.secondaryLightGreyHex,
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_regular,
  },
  CreditCardHolderName: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_18,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontWeight: '900',
  },
  LottiPopUpAnimation: {
    flex: 1,
  },
});
