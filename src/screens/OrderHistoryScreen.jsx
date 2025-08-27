import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { useMyStore } from '../store/MyStore';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { COLORS, SPACING } from '../theme/theme';
import Header from '../components/Header';
import EmptyCartAnimation from '../components/EmptyCartAnimation';
import OrderHistoryCard from '../components/OrderHistoryCard';
import PopUpAnimation from '../components/PopUpAnimation';
const OrderHistoryScreen = ({ navigation }) => {
  const tabBarHeight = useBottomTabBarHeight();
  const OrderHistory = useMyStore(state => state.OrderHistory);

  const [showAnimation, setShowAnimation] = useState(false);
  const handleDownLoadPress = () => {
    setShowAnimation(true);
    clearHistory();
    setTimeout(() => {
      setShowAnimation(false);
      navigation.navigate('TapNavigator', { screen: 'Home' });
    }, 2500);
  };
  const clearHistory = useMyStore(state => state.clearHistory);
  // console.log(OrderHistory);
  return (
    <View style={[styles.ScreenContainer, { paddingBottom: tabBarHeight }]}>
      {showAnimation && (
        <PopUpAnimation
          style={{ width: 300, height: 300 }}
          source={require('../lottie/successful.json')}
        />
      )}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ScrollView}
      >
        <View style={[styles.ScrollViewInnerContainer]}>
          <View style={styles.itemContainer}>
            <Header title="Order History" />
            {OrderHistory.length == 0 ? (
              <EmptyCartAnimation title={'History List  is Empty'} />
            ) : (
              <>
                <View style={styles.listItemsContainer}>
                  {OrderHistory.map((item, index) => {
                    return (
                      <TouchableOpacity key={index}>
                        <OrderHistoryCard
                          Date={item.orderDate}
                          CartList={item.cartList}
                          CartListTotal={item.cartListTotal}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </>
            )}
          </View>
          {OrderHistory.length > 0 ? (
            <TouchableOpacity
              style={styles.downloadButton}
              onPress={handleDownLoadPress}
            >
              <Text style={styles.downloadButtonText}>Download</Text>
            </TouchableOpacity>
          ) : (
            <></>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default OrderHistoryScreen;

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
  itemContainer: {
    gap: SPACING.space_20,
  },
  listItemsContainer: {
    paddingHorizontal: SPACING.space_20,
    gap: SPACING.space_20,
  },
  downloadButton: {
    // alignSelf: 'center',
    // flex: 1,

    alignItems: 'center',
    justifyContent: 'center',
    margin: SPACING.space_16,
    height: SPACING.space_24 * 2,
    backgroundColor: COLORS.primaryOrangeHex,
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_8,
    borderRadius: SPACING.space_12,
  },
  downloadButtonText: {
    color: COLORS.primaryWhiteHex,
    fontSize: SPACING.space_16,
    fontFamily: 'Poppins-Medium',
  },
});
