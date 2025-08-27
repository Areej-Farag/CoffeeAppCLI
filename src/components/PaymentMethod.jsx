import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { BORDERRADIUS, COLORS, FONTSIZE, SPACING } from '../theme/theme';
import { Wallet } from 'lucide-react-native';

const PaymentMethod = ({PaymentMethodItem, method }) => {
  return (
    <LinearGradient
      colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.LinearGradientContainer,
        {
          borderColor:
            method === PaymentMethodItem.name
              ? COLORS.primaryOrangeHex
              : COLORS.primaryGreyHex,
        },
      ]}
    >
      {PaymentMethodItem.isIcon ? (
        <>
          <View style={styles.Iconcontainer}>
            <View style={styles.ImageIconcontainer}>
              <Wallet size={SPACING.space_30S} color={COLORS.primaryWhiteHex} />
              <Text style={styles.text}>{PaymentMethodItem.name}</Text>
            </View>
            <Text style={styles.paymentPrice}> $100.00</Text>
          </View>
        </>
      ) : (
        <View style={styles.ImageIconcontainer}>
          <Image source={PaymentMethodItem.icon} style={styles.image} />
          <Text style={styles.text}>{PaymentMethodItem.name}</Text>
        </View>
      )}
    </LinearGradient>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({
  LinearGradientContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_12,
    borderWidth: 3,
    borderColor: COLORS.primaryGreyHex,
  },
  image: {
    borderRadius: BORDERRADIUS.radius_15,
    width: SPACING.space_30,
    height: SPACING.space_30,
  },
  ImageIconcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: SPACING.space_20,
  },
  text: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_18,
    fontFamily: 'Poppins-Medium',
  },
  Iconcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.space_20,
  },
  paymentPrice: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_14,
    fontFamily: 'Poppins-Medium',
  },
});
