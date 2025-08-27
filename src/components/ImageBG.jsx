import {
  ImageBackground,
  ImageBackgroundBase,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import GradienttBGIcon from './GradienttBGIcon';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import {
  ArrowLeft,
  Bean,
  Coffee,
  Droplet,
  Heart,
  MapPin,
  Star,
} from 'lucide-react-native';
import { Image } from 'react-native-svg';

const ImageBG = ({
  enableBackHandler,
  imagePortrait,
  type,
  id,
  favorite,
  name,
  specialingredient,
  ingredients,
  avaragerating,
  ratingCount,
  roasted,
  backHandler,
  toggleFavorite,
}) => {
  return (
    <View>
      <ImageBackground
        source={imagePortrait}
        resizeMode="cover"
        style={styles.imageBG}
      >
        {enableBackHandler ? (
          <View style={styles.HeaderIcons}>
            <TouchableOpacity onPress={backHandler}>
              <GradienttBGIcon
                icon={
                  <ArrowLeft
                    size={SPACING.space_24}
                    color={COLORS.primaryWhiteHex}
                  />
                }
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                toggleFavorite(type, id, favorite);
              }}
            >
              <GradienttBGIcon
                icon={
                  <Heart
                    size={SPACING.space_24}
                    color={
                      favorite ? COLORS.primaryRedHex : COLORS.primaryWhiteHex
                    }
                  />
                }
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[styles.HeaderIcons, { justifyContent: 'flex-end' }]}>
            <TouchableOpacity
              onPress={() => toggleFavorite(type, id, favorite)}
            >
              <GradienttBGIcon
                icon={
                  <Heart
                    size={SPACING.space_24}
                    color={
                      favorite ? COLORS.primaryRedHex : COLORS.primaryWhiteHex
                    }
                  />
                }
              />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.imageInfoOuterContainer}>
          <View style={styles.imageInfoInnerContainer}>
            <View style={styles.InfoContainerRow}>
              <View>
                <Text style={styles.imageInfoTitle}>{name}</Text>
                <Text style={styles.imageInfoSubTitle}>
                  {specialingredient}
                </Text>
              </View>
              <View style={styles.itemProprtyContainer}>
                <View style={styles.ProperFirst}>
                  {type === 'Coffee' ? (
                    <>
                      <Coffee
                        size={SPACING.space_22}
                        color={COLORS.primaryOrangeHex}
                      />
                      <Text
                        style={[
                          styles.propertyTextFirst,
                          { marginTop: SPACING.space_4 },
                        ]}
                      >
                        {type}
                      </Text>
                    </>
                  ) : (
                    <>
                      <Bean
                        size={SPACING.space_22}
                        color={COLORS.primaryOrangeHex}
                      />
                      <Text
                        style={[
                          styles.propertyTextFirst,
                          { marginTop: SPACING.space_4 },
                        ]}
                      >
                        {type}
                      </Text>
                    </>
                  )}
                </View>
                <View style={styles.ProperFirst}>
                  {type === 'Coffee' ? (
                    <>
                      <Droplet
                        size={SPACING.space_22}
                        color={COLORS.primaryOrangeHex}
                      />
                      <Text
                        style={[
                          styles.propertyTextFirst,
                          { marginTop: SPACING.space_4 },
                        ]}
                      >
                        {ingredients}
                      </Text>
                    </>
                  ) : (
                    <>
                      <MapPin
                        size={SPACING.space_22}
                        color={COLORS.primaryOrangeHex}
                      />
                      <Text
                        style={[
                          styles.propertyTextFirst,
                          { marginTop: SPACING.space_4 },
                        ]}
                      >
                        {ingredients}
                      </Text>
                    </>
                  )}
                </View>
              </View>
            </View>
            <View style={styles.InfoContainerRow}>
              <View style={styles.ratingContainer}>
                <Star size={SPACING.space_20} color={COLORS.primaryOrangeHex} />
                <Text style={styles.ratingText}>{avaragerating}</Text>
                <Text style={styles.ratingCount}>({ratingCount})</Text>
              </View>
              <View style={styles.roastedContainer}>
                <Text style={styles.roastedText}>{roasted}</Text>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default ImageBG;

const styles = StyleSheet.create({
  imageBG: {
    width: '100%',
    aspectRatio: 20 / 25,
    justifyContent: 'space-between',
  },
  HeaderIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_18,
    justifyContent: 'space-between',
    paddingVertical: SPACING.space_12,
  },
  imageInfoOuterContainer: {
    paddingHorizontal: SPACING.space_30,
    paddingVertical: SPACING.space_20,
    backgroundColor: COLORS.primaryBlackRGBA,
    borderTopLeftRadius: BORDERRADIUS.radius_20 * 2,
    borderTopRightRadius: BORDERRADIUS.radius_20 * 2,
  },
  imageInfoInnerContainer: {
    justifyContent: 'space-between',
    gap: SPACING.space_8,
  },

  imageInfoTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_24,
    fontFamily: FONTFAMILY.poppins_semibold,
  },
  imageInfoSubTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_medium,
  },
  itemProprtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_20,
  },
  ProperFirst: {
    // flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    width: 50,
    borderRadius: BORDERRADIUS.radius_15,
    backgroundColor: COLORS.primaryBlackHex,
  },

  propertyTextFirst: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_10,
    fontFamily: FONTFAMILY.poppins_medium,
  },
  InfoContainerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_10,
  },
  ratingText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
  },
  ratingCount: {
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_12,
  },
  roastedContainer: {
    height: 50,
    width: 50 * 2 + SPACING.space_20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDERRADIUS.radius_15,
    backgroundColor: COLORS.primaryBlackHex,
  },
  roastedText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_12,
  },
});
