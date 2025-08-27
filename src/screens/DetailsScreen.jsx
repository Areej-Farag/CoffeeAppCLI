import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import ImageBG from '../components/ImageBG';
import { useMyStore } from '../store/MyStore';
import PaymentFooter from '../components/PaymentFooter';
import { useNavigation } from '@react-navigation/native';
const DetailsScreen = ({ route }) => {
  const navigation = useNavigation();
  const { item, idCart, indexCart, typeCart } = route.params;

  const [foundItem, setFoundItem] = useState(item || null);
  const [fullDescription, setFullDescription] = useState(false);
  const [price, setPrice] = useState(null);

  const CoffeeList = useMyStore(state => state.CoffeeList);
  const BeanList = useMyStore(state => state.BeansList);

  useEffect(() => {
    if (!item && idCart !== undefined && indexCart !== undefined && typeCart) {
      const data =
        typeCart === 'Coffee'
          ? CoffeeList.find(
              coffee => coffee.id === idCart && coffee.index === indexCart,
            )
          : BeanList.find(
              bean => bean.id === idCart && bean.index === indexCart,
            );
      if (data) {
        setFoundItem(data);
        setPrice(data.prices[0]);
      }
    } else if (item) {
      setPrice(item.prices[0]);
    }
  }, [item, idCart, indexCart, typeCart, CoffeeList, BeanList]);

  const backHandler = () => navigation.goBack();

  const favorite = useMyStore(state =>
    foundItem ? state.Favorites.some(fav => fav.id === foundItem.id) : false,
  );
  const addToFavorites = useMyStore(state => state.addToFavorites);
  const addToCart = useMyStore(state => state.addToCart);
  const calculateCartPrice = useMyStore(state => state.calculateCartPrice);
  const deleteFromFavorites = useMyStore(state => state.deleteFromFavorites);

  const toggleFavorite = (type, id, favorite) => {
    favorite ? deleteFromFavorites(type, id) : addToFavorites(type, id);
  };

  const addToCartHandler = product => {
    addToCart({
      ...product,
      prices: [{ ...product.price, quantity: 1 }],
    });
    calculateCartPrice();
    navigation.navigate('TapNavigator', { screen: 'Cart' });
  };

  // لو البيانات لسه ما اتحملت
  if (!foundItem || !price) {
    return (
      <View style={styles.screenContainer}>
        <Text style={{ color: 'white', textAlign: 'center', marginTop: 50 }}>
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screenContainer}>
      <StatusBar backgroundColor={COLORS.primaryBlackHex} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        <ImageBG
          enableBackHandler={true}
          imagePortrait={foundItem.imagelink_portrait}
          type={foundItem.type}
          id={foundItem.id}
          avaragerating={foundItem.average_rating}
          roasted={foundItem.roasted}
          favorite={favorite}
          ingredients={foundItem.ingredients}
          name={foundItem.name}
          ratingCount={foundItem.ratings_count}
          specialingredient={foundItem.special_ingredient}
          toggleFavorite={toggleFavorite}
          backHandler={backHandler}
        />

        <View style={styles.FooterInfoArea}>
          <Text style={styles.FooterInfoTitle}>Description</Text>
          {fullDescription ? (
            <TouchableWithoutFeedback onPress={() => setFullDescription(false)}>
              <Text style={styles.FooterInfoText}>{foundItem.description}</Text>
            </TouchableWithoutFeedback>
          ) : (
            <TouchableWithoutFeedback onPress={() => setFullDescription(true)}>
              <Text style={styles.FooterInfoText} numberOfLines={3}>
                {foundItem.description}
              </Text>
            </TouchableWithoutFeedback>
          )}

          <Text style={styles.FooterInfoTitle}>Size</Text>
          <View style={styles.sizesContainer}>
            {foundItem.prices.map(p => (
              <TouchableOpacity
                onPress={() => setPrice(p)}
                key={p.size}
                style={[
                  styles.sizeBox,
                  {
                    borderColor:
                      p.size === price.size
                        ? COLORS.primaryOrangeHex
                        : COLORS.primaryBlackHex,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.sizeText,
                    {
                      fontSize:
                        foundItem.type === 'Bean'
                          ? FONTSIZE.size_14
                          : FONTSIZE.size_16,
                      color:
                        p.size === price.size
                          ? COLORS.primaryOrangeHex
                          : COLORS.primaryWhiteHex,
                    },
                  ]}
                >
                  {p.size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <PaymentFooter
          price={price.price}
          cuurrency={price.currency}
          buttonTitle={'Add to Cart'}
          buttonHandler={() =>
            addToCartHandler({
              id: foundItem.id,
              index: foundItem.index,
              name: foundItem.name,
              roasted: foundItem.roasted,
              imagelink_square: foundItem.imagelink_square,
              special_ingredient: foundItem.special_ingredient,
              type: foundItem.type,
              price,
            })
          }
        />
      </ScrollView>
      <Text>{foundItem.name}</Text>
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryBlackHex,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  FooterInfoText: {
    letterSpacing: 0.5,
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_14,
    paddingVertical: SPACING.space_15,
    fontFamily: FONTFAMILY.poppins_regular,
  },
  FooterInfoTitle: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_bold,
    marginBottom: SPACING.space_8,
  },
  FooterInfoArea: {
    padding: SPACING.space_20,
    backgroundColor: COLORS.primaryBlackRGBA,
    borderTopLeftRadius: BORDERRADIUS.radius_20 * 2,
    borderTopRightRadius: BORDERRADIUS.radius_20 * 2,
  },
  sizesContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    justifyContent: 'space-between',
    flex: 1,
  },
  sizeBox: {
    // width: 50,
    flex: 1,
    height: SPACING.space_24 * 2,
    borderRadius: BORDERRADIUS.radius_10,
    borderWidth: 2,
    backgroundColor: COLORS.primaryDarkGreyHex,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
