import {
  Image,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import { Minus, Plus } from 'lucide-react-native';
import { useMyStore } from '../store/MyStore';

const CartItem = ({
  item,
  decremantCartItemQuantity,
  incrementCartItemQuantity,
}) => {
  return (
    <View style={styles.cartItemContainer}>
      {item.prices.length > 1 ? (
        <LinearGradient
          colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
          style={styles.linearGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.ImageTitleContainer}>
            <Image
              source={item.imagelink_square}
              style={styles.imageMultiple}
            />
            <View style={styles.cartItemInfo}>
              <View>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemSubTitle}>
                  {item.special_ingredient}
                </Text>
              </View>
              <View style={styles.roastedContainer}>
                <Text style={styles.roastedTitle}>{item.roasted}</Text>
              </View>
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

                <Text style={styles.currencyText}>
                  {price.currency}
                  <Text style={styles.PriceText}>{price.price}</Text>
                </Text>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() =>
                      decremantCartItemQuantity(item.id, price.size)
                    }
                  >
                    <Minus
                      size={FONTSIZE.size_16}
                      color={COLORS.primaryWhiteHex}
                    />
                  </TouchableOpacity>
                  <View style={styles.quantityBox}>
                    <Text style={styles.quantityText}>{price.quantity}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() =>
                      incrementCartItemQuantity(item.id, price.size)
                    }
                  >
                    <Plus
                      size={FONTSIZE.size_16}
                      color={COLORS.primaryWhiteHex}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </LinearGradient>
      ) : (
        <LinearGradient
          colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
          style={[styles.linearGradient, styles.singleGradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.ImageTitleContainer}>
            <Image source={item.imagelink_square} style={styles.imageSingle} />
            <View style={styles.cartItemInfoSingle}>
              <View>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemSubTitle}>
                  {item.special_ingredient}
                </Text>
              </View>
              {/* <View style={styles.roastedContainer}>
                <Text style={styles.roastedTitle}>{item.roasted}</Text>
              </View> */}
              <View style={styles.cartItemSizeValueContainerSingle}>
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
                    {item.prices[0].size}
                  </Text>
                </View>
                <Text style={styles.currencyText}>
                  {item.prices[0].currency}
                  <Text style={styles.PriceText}>{item.prices[0].price}</Text>
                </Text>
              </View>
              <View style={styles.quantityContainer}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() =>
                    decremantCartItemQuantity(item.id, item.prices[0].size)
                  }
                >
                  <Minus
                    size={FONTSIZE.size_16}
                    color={COLORS.primaryWhiteHex}
                  />
                </TouchableOpacity>
                <View style={styles.quantityBox}>
                  <Text style={styles.quantityText}>
                    {item.prices[0].quantity}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() =>
                    incrementCartItemQuantity(item.id, item.prices[0].size)
                  }
                >
                  <Plus
                    size={FONTSIZE.size_16}
                    color={COLORS.primaryWhiteHex}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </LinearGradient>
      )}
    </View>
  );
};

export default CartItem;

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sizeBox: {
    width: SPACING.space_32 * 2,
    height: SPACING.space_32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDERRADIUS.radius_10,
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
    borderColor: COLORS.primaryOrangeHex,
    backgroundColor: COLORS.primaryDarkGreyHex,
  },
  quantityText: {
    color: COLORS.primaryWhiteHex,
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
