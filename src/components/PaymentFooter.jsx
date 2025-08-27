import {
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme';

const PaymentFooter = ({ price, cuurrency, buttonTitle, buttonHandler }) => {
  return (
    <View style={styles.container}>
      <View style={styles.priceContainer}>
        <Text style={styles.PriceTitle}>Price</Text>
        <Text style={styles.price}>
          <Text style={styles.currency}>{cuurrency} </Text>
          {price}
        </Text>
      </View>
      <TouchableOpacity style={styles.buttonContainer} onPress={buttonHandler}>
        <Text style={styles.buttonTitle}>{buttonTitle}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PaymentFooter;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.space_20,
    padding: SPACING.space_20,
  },
  priceContainer: {
    alignItems: 'center',
    // width: 100,
  },
  PriceTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_medium,
  },
  price: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_24,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  currency: {
    color: COLORS.primaryOrangeHex,
    fontSize: FONTSIZE.size_24,
    fontFamily: FONTFAMILY.poppins_regular,
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: SPACING.space_24 * 2,
    borderRadius: SPACING.space_16,
    backgroundColor: COLORS.primaryOrangeHex,
  },
  buttonTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_18,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
});
