import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { BORDERRADIUS, COLORS, FONTSIZE, SPACING } from '../theme/theme';
import OrderHistoryCardItem from './OrderHistoryCardItem';
import { useNavigation } from '@react-navigation/native';
const OrderHistoryCard = ({ CartListTotal, CartList, Date }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.OrderHistoryCardContainer}>
      <View style={styles.OrderHistoryCardHeader}>
        <View style={styles.OrderHistoryCardHeaderContainer}>
          <Text style={styles.OrderHistoryCardHeaderTitle}>Order Time</Text>
          <Text style={styles.OrderHistoryCardHeaderDate}>{Date}</Text>
        </View>
        <View style={styles.OrderHistoryCardHeaderContainer}>
          <Text style={styles.OrderHistoryCardHeaderTitle}>Total Amont</Text>
          <Text
            style={[
              styles.OrderHistoryCardHeaderDate,
              { color: COLORS.primaryOrangeHex },
            ]}
          >
            ${CartListTotal}
          </Text>
        </View>
      </View>
      <View style={styles.OrderHistoryCardList}>
        {CartList.map((item, index) => {
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                navigation.navigate('Details', {
                  idCart: item.id,
                  typeCart: item.type,
                  indexCart: item.index,
                });
              }}
            >
              <OrderHistoryCardItem item={item} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default OrderHistoryCard;

const styles = StyleSheet.create({
  OrderHistoryCardContainer: {
    backgroundColor: COLORS.primaryBlackHex,
    // padding: SPACING.space_20,
    borderRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
  },
  OrderHistoryCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.space_16,
  },
  OrderHistoryCardHeaderContainer: {},
  OrderHistoryCardHeaderTitle: {
    fontWeight: 'bold',
    fontSize: FONTSIZE.size_16,
    color: COLORS.primaryWhiteHex,
  },
  OrderHistoryCardHeaderDate: {
    fontSize: FONTSIZE.size_12,
    color: COLORS.primaryWhiteHex,
    textAlign: 'right',
  },
  OrderHistoryCardList: {
    gap: SPACING.space_12,
  },
});
