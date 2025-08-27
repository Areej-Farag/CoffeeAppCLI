import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS } from '../theme/theme';
import LottieView from 'lottie-react-native';

const PopUpAnimation = ({ style, source }) => {
  return (
    <View style={styles.LottiPopUpAnimation}>
      <LottieView style={style} source={source} autoPlay loop={false} />
    </View>
  );
};

export default PopUpAnimation;

const styles = StyleSheet.create({
  LottiPopUpAnimation: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
    backgroundColor: COLORS.secondaryBlackRGBA,
  },
});
