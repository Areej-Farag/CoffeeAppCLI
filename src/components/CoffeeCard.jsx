import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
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
import { Plus, Star } from 'lucide-react-native';
import GradienttBGIcon from './GradienttBGIcon';
import { useNavigation } from '@react-navigation/native';
const cardWidth = Dimensions.get('window').width * 0.32;

const CoffeeCard = ({ item, addToCartHandler }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.CardContainer}
      onPress={() => navigation.navigate('Details', { item: item })}
    >
      <LinearGradient
        colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
        style={styles.linearGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <ImageBackground
          source={item.imagelink_square}
          resizeMode="cover"
          style={styles.cardImageBG}
        >
          <View style={styles.ratingContainer}>
            <Star size={15} color={COLORS.primaryOrangeHex} />
            <Text style={styles.rating}>{item.average_rating}</Text>
          </View>
        </ImageBackground>
        <Text style={styles.cardTextTitle}>{item.name}</Text>
        <Text style={[styles.cardSubTitle]}>{item.special_ingredient}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardFooterText}>
            {item.prices[0].price}
            <Text style={styles.cardFooterCurrency}>
              {item.prices[0].currency}
            </Text>
          </Text>
          <TouchableOpacity
            style={styles.cardFooterIcon}
            onPress={() =>
              addToCartHandler({
                id: item.id,
                index: item.index,
                name: item.name,
                price: item.prices[0],
                roasted: item.roasted,
                imagelink_square: item.imagelink_square,
                special_ingredient: item.special_ingredient,
                type: item.type,
                prices: [{ ...item.prices[0] }],
              })
            }
          >
            <Plus size={SPACING.space_24} color={COLORS.primaryWhiteHex} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default CoffeeCard;

const styles = StyleSheet.create({
  CardContainer: {
    width: cardWidth,
    height: cardWidth * 1.85,
    borderRadius: 12,
    overflow: 'hidden',
    // margin: 8,
  },
  linearGradient: {
    flex: 1,
    width: cardWidth,
    height: '100%',
    borderRadius: BORDERRADIUS.radius_20,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  cardTextTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_medium,
  },
  cardImageBG: {
    width: cardWidth,
    height: cardWidth,
    borderRadius: BORDERRADIUS.radius_20,
    overflow: 'hidden',
    marginBottom: SPACING.space_4,
  },
  cardSubTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_light,
  },
  ratingContainer: {
    flexDirection: 'row',
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.primaryBlackRGBA,
    paddingHorizontal: SPACING.space_8,
    paddingVertical: SPACING.space_4,
    borderBottomLeftRadius: BORDERRADIUS.radius_8,
    borderTopRightRadius: BORDERRADIUS.radius_8,
  },
  rating: {
    color: COLORS.primaryWhiteHex,
    marginLeft: SPACING.space_4,
    fontSize: SPACING.space_12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.space_8,
  },
  cardFooterCurrency: {
    color: COLORS.primaryOrangeHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_light,
  },
  cardFooterText: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_medium,
  },
  cardFooterIcon: {
    width: SPACING.space_30,
    height: SPACING.space_30,
    backgroundColor: COLORS.primaryOrangeHex,
    borderRadius: SPACING.space_12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
