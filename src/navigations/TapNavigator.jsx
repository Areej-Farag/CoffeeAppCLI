import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FavouritesScreen from '../screens/FavouritesScreen';
import CartScreen from '../screens/CartScreen';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';
import HomeScreen from '../screens/HomeScreen';
import { House, ShoppingCart, History, Star } from 'lucide-react-native';
import { COLORS, FONTSIZE, SPACING } from '../theme/theme';
import { BlurView } from '@react-native-community/blur';
import { useMyStore } from '../store/MyStore';
const TapNavigator = () => {
  const cart = useMyStore(state => state.Cart);
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: styles.tabBar,
        animation: 'shift',
        tabBarBackground: () => {
          <BlurView overlayColor="" blurAmount={20} style={styles.BlurView} />;
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <House
              color={
                focused ? COLORS.primaryOrangeHex : COLORS.primaryLightGreyHex
              }
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <Star
              color={
                focused ? COLORS.primaryOrangeHex : COLORS.primaryLightGreyHex
              }
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <View style={{ position: 'relative' }}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cart.length}</Text>
              </View>
              <ShoppingCart
                color={
                  focused ? COLORS.primaryOrangeHex : COLORS.primaryLightGreyHex
                }
                size={size}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="OrderHistory"
        component={OrderHistoryScreen}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <History
              color={
                focused ? COLORS.primaryOrangeHex : COLORS.primaryLightGreyHex
              }
              size={size}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TapNavigator;

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    backgroundColor: COLORS.primaryBlackRGBA,
    elevation: 0,
    borderTopWidth: 0,
    position: 'absolute',
    bottom: 0,
    paddingTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  BlurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  badge: {
    position: 'absolute',
    top: -10,
    right: -10,
    width: SPACING.space_16,
    height: SPACING.space_16,
    borderRadius: SPACING.space_8,
    backgroundColor: COLORS.primaryOrangeHex,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  badgeText: {
    color: COLORS.primaryWhiteHex,
    fontSize: FONTSIZE.size_10,
    fontWeight: 'bold',
  },
});
