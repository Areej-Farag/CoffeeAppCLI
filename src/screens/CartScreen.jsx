import {
  FlatList,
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
import PaymentFooter from '../components/PaymentFooter';
import CartItem from '../components/CartItem';
import { useNavigation } from '@react-navigation/native';
import { IdCard } from 'lucide-react-native';
const CartScreen = () => {
  const Cart = useMyStore(state => state.Cart);
  const navigation = useNavigation();
  const CartPrice = useMyStore(state => state.CartPrice);
  const incrementCartItemQuantity = useMyStore(
    state => state.incrementCartItemQuantity,
  );
  const decremantCartItemQuantity = useMyStore(
    state => state.decrementCartItemQuantity,
  );
  const calculateCartPrice = useMyStore(state => state.calculateCartPrice);
  const handleIncrementQuantity = (id, size) => {
    incrementCartItemQuantity(id, size);
    calculateCartPrice();
  };
  const handleDecrementQuantity = (id, size) => {
    decremantCartItemQuantity(id, size);
    calculateCartPrice();
  };
  const clearCart = useMyStore(state => state.clearCart);
  console.log(Cart);
  const tabBarHeight = useBottomTabBarHeight();
  return (
    <View style={[styles.container, { paddingBottom: tabBarHeight }]}>
      <StatusBar backgroundColor={COLORS.primaryBlackHex} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ScrollView}
      >
        <View style={[styles.ScrollViewInnerContainer]}>
          <View style={{ flex: 1 }}>
            <Header title="Cart" />
            {/* <TouchableOpacity
              style={styles.clearCartButton}
              onPress={() => {
                clearCart();
              }}
            >
              <Text>Clear Cart</Text>
            </TouchableOpacity> */}
            {Cart.length == 0 ? (
              <EmptyCartAnimation title={'Cart is Empty'} />
            ) : (
              <>
                <View style={styles.listItemsContainer}>
                  {Cart.map((item, index) => {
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
                        <CartItem
                          item={item}
                          incrementCartItemQuantity={handleIncrementQuantity}
                          decremantCartItemQuantity={handleDecrementQuantity}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </>
            )}
          </View>
          {Cart.length != 0 ? (
            <PaymentFooter
              price={CartPrice}
              cuurrency="$"
              buttonTitle="Pay"
              buttonHandler={() => {
                navigation.navigate('Payment');
              }}
            />
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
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
