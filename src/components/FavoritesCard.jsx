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
import ImageBG from './ImageBG';
import { useMyStore } from '../store/MyStore';

const FavoritesCard = ({ item, toggleFavorite }) => {
  const favorite = useMyStore(state =>
    item ? state.Favorites.some(fav => fav.id === item.id) : false,
  );
  return (
    <View style={styles.container}>
      <ImageBG
        imagePortrait={item.imagelink_portrait}
        type={item.type}
        id={item.id}
        avaragerating={item.average_rating}
        roasted={item.roasted}
        favorite={favorite}
        ingredients={item.ingredients}
        name={item.name}
        ratingCount={item.ratings_count}
        specialingredient={item.special_ingredient}
        toggleFavorite={toggleFavorite}
      />
      <LinearGradient
        colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
        style={styles.linearGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.descriptionContainer}>
          <Text style={styles.itemTitle}>Description</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

export default FavoritesCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: BORDERRADIUS.radius_15,
    overflow: 'hidden',
  },
  linearGradient: {
    flex: 1,
    gap: SPACING.space_10,
    padding: SPACING.space_20,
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
  itemDescription: {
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
