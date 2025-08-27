import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import LinearGradient from 'react-native-linear-gradient';

const OrderHistoryCardItem = ({ item }) => {
  const itemPrice = item.prices.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0,
  );
  return (
    <LinearGradient
      style={styles.linearGradient}
      colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.ImageHeaderContainer}>
        <Image source={item.imagelink_square} style={styles.image} />
        <View style={styles.cartItemInfo}>
          <Text style={styles.itemTitle}>{item.name}</Text>
          <Text style={styles.itemSubTitle}>{item.special_ingredient}</Text>
        </View>
        <View style={styles.TotalPrice}>
          <Text style={styles.TotalPriceText}>Total Price</Text>
          <Text style={styles.currencyText}>
            $ <Text style={styles.PriceText}>{itemPrice.toFixed(2)}</Text>
          </Text>
        </View>
      </View>
      {item.prices.map((price, index) => (
        <View key={index} style={styles.cartItemSizeContainer}>
          <View style={styles.cartItemSizeValueContainer}>
            <View style={styles.sizeBox}>
              <Text
                style={[
                  styles.sizeText,
                  {
                    fontSize:
                      item.type === 'Coffee'
                        ? FONTSIZE.size_16
                        : FONTSIZE.size_12,
                  },
                ]}
              >
                {price.size}
              </Text>
            </View>
            <View style={styles.priceBox}>
              <Text
                style={[
                  styles.sizeText,
                  {
                    fontSize:
                      item.type === 'Coffee'
                        ? FONTSIZE.size_16
                        : FONTSIZE.size_12,
                  },
                ]}
              >
                <Text style={styles.currencyText}>
                  {price.currency}
                  <Text style={styles.PriceText}>{price.price}</Text>
                </Text>
              </Text>
            </View>
          </View>

          <View style={styles.quantityBox}>
            <Text style={styles.quantityText}>
              x
              <Text
                style={[styles.quantityText, { color: COLORS.primaryWhiteHex }]}
              >
                {price.quantity}
              </Text>
            </Text>
          </View>
          <View style={styles.quantityContainer}>
            <View style={styles.quantityBox}>
              <Text style={styles.quantityText}>
                ${price.price * price.quantity}
              </Text>
            </View>
          </View>
        </View>
      ))}
    </LinearGradient>
  );
};

export default OrderHistoryCardItem;

const styles = StyleSheet.create({
  cartItemContainer: {},
  imageMultiple: {
    width: 130,
    height: 130,
    borderRadius: BORDERRADIUS.radius_25,
  },
  linearGradient: {
    flex: 1,
    gap: SPACING.space_12,
    padding: SPACING.space_12,
    borderRadius: BORDERRADIUS.radius_25,
  },
  ImageHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.space_12,
  },
  image: {
    borderRadius: BORDERRADIUS.radius_15,
    width: 60,
    height: 60,
  },
  ImageTitleContainer: {
    flexDirection: 'row',
    flex: 1,
    gap: SPACING.space_12,
  },
  cartItemInfo: {
    flex: 1,
    paddingVertical: SPACING.space_4,
    justifyContent: 'space-between',
  },
  itemTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  TotalPriceText: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  TotalPrice: {
    alignItems: 'center',
    gap: SPACING.space_8,
  },
  itemSubTitle: {
    color: COLORS.secondaryLightGreyHex,
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_regular,
  },
  roastedContainer: {
    height: 50,
    width: 50 * 2 + SPACING.space_20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDERRADIUS.radius_15,
    backgroundColor: COLORS.primaryDarkGreyHex,
  },
  roastedTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  cartItemSizeContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.space_8,
  },
  cartItemSizeValueContainer: {
    flex: 1,
    width: SPACING.space_38 * 4,
    flexDirection: 'row',
    alignItems: 'center',
    height: SPACING.space_32,
    borderRadius: BORDERRADIUS.radius_15,
  },
  priceBox: {
    width: SPACING.space_38 * 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_16,
    flexDirection: 'row',
    gap: SPACING.space_8,
    borderColor: COLORS.primaryLightGreyHex,
    borderWidth: 1,
    borderTopRightRadius: BORDERRADIUS.radius_15,
    borderBottomRightRadius: BORDERRADIUS.radius_15,
    backgroundColor: COLORS.primaryDarkGreyHex,
    paddingVertical: SPACING.space_4,
  },
  sizeBox: {
    paddingVertical: SPACING.space_4,
    width: SPACING.space_38 * 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_16,
    flexDirection: 'row',
    gap: SPACING.space_8,
    borderTopLeftRadius: BORDERRADIUS.radius_15,
    borderBottomLeftRadius: BORDERRADIUS.radius_15,
    borderWidth: 1,
    borderColor: COLORS.primaryLightGreyHex,
    backgroundColor: COLORS.primaryDarkGreyHex,
  },
  sizeText: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  PriceText: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  currencyText: {
    color: COLORS.primaryOrangeHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_8,
    marginLeft: SPACING.space_12,
  },
  quantityBox: {
    width: SPACING.space_32 * 2,
    height: SPACING.space_32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDERRADIUS.radius_15,
    borderWidth: 1,
    backgroundColor: COLORS.primaryDarkGreyHex,
  },
  quantityText: {
    color: COLORS.primaryOrangeHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  quantityButton: {
    padding: SPACING.space_8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDERRADIUS.radius_15,
    backgroundColor: COLORS.primaryOrangeHex,
  },
  quantityButtonText: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_20,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  singleGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_12,
    padding: SPACING.space_12,
    borderRadius: BORDERRADIUS.radius_25,
  },
  imageSingle: {
    width: 150,
    height: 150,
    borderRadius: BORDERRADIUS.radius_20,
  },
  cartItemInfoSingle: {
    flex: 1,
    justifyContent: 'space-around',
    alignSelf: 'stretch',
  },
  cartItemSizeValueContainerSingle: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
});
