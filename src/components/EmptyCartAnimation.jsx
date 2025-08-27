import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LottieView from 'lottie-react-native';
import { COLORS, FONTFAMILY, FONTSIZE } from '../theme/theme';

const EmptyCartAnimation = ({ title }) => {
  return (
    <View style={styles.emptyCartContainer}>
      <LottieView
        style={styles.lottie}
        source={require('../lottie/coffeecup.json')}
        autoPlay
        loop
      />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default EmptyCartAnimation;

const styles = StyleSheet.create({
  emptyCartContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottie: {
    width: 200,
    height: 200,
  },
  title: {
    color: COLORS.primaryOrangeHex,
    fontSize: FONTSIZE.size_24,
    fontFamily: FONTFAMILY.poppins_medium,
  },
});
