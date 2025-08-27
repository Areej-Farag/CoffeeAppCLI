import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useMyStore } from '../store/MyStore';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { COLORS, SPACING } from '../theme/theme';
import Header from '../components/Header';
import EmptyCartAnimation from '../components/EmptyCartAnimation';
import { useNavigation } from '@react-navigation/native';
import FavoritesCard from '../components/FavoritesCard';
import PaymentFooter from '../components/PaymentFooter';
const FavouritesScreen = () => {
  const navigation = useNavigation();
  const tabBarHeight = useBottomTabBarHeight();
  const Favorites = useMyStore(state => state.Favorites);
  const addToFavorites = useMyStore(state => state.addToFavorites);
  const deleteFromFavorites = useMyStore(state => state.deleteFromFavorites);
  const toggleFavorite = (type, id, favorite) => {
    favorite ? deleteFromFavorites(type, id) : addToFavorites(type, id);
  };
  
  return (
    <View style={[styles.ScreenContainer, { paddingBottom: tabBarHeight }]}>
      <StatusBar backgroundColor={COLORS.primaryBlackHex} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ScrollView}
      >
        <View style={[styles.ScrollViewInnerContainer]}>
          <View style={{ flex: 1 }}>
            <Header title="Favorites" />
            {/* <TouchableOpacity
              style={styles.clearCartButton}
              onPress={() => {
                clearCart();
              }}
            >
              <Text>Clear Cart</Text>
            </TouchableOpacity> */}
            {Favorites.length === 0 ? (
              <EmptyCartAnimation title={'Favorites is Empty'} />
            ) : (
              <>
                <View style={styles.listItemsContainer}>
                  {Favorites.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        onPress={() => {
                          navigation.navigate('Details', {
                            idCart: item.id,
                            typeCart: item.type,
                            indexCart: item.index,
                          });
                        }}
                      >
                        <FavoritesCard item={item} toggleFavorite={toggleFavorite} />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default FavouritesScreen;

const styles = StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryBlackHex,
  },
  ScrollView: {
    flexGrow: 1,
  },
  ScrollViewInnerContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  clearCartButton: {
    alignSelf: 'flex-end',
    marginRight: SPACING.space_16,
    marginBottom: SPACING.space_16,
    backgroundColor: COLORS.primaryOrangeHex,
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_8,
    borderRadius: SPACING.space_12,
  },
  listItemsContainer: {
    paddingHorizontal: SPACING.space_20,
    gap: SPACING.space_20,
  },
});
