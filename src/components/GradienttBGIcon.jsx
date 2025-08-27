import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, SPACING } from '../theme/theme';
const GradienttBGIcon = ({ icon }) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
        style={styles.linearGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {icon}
      </LinearGradient>
    </View>
  );
};

export default GradienttBGIcon;

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: COLORS.secondaryDarkGreyHex,
    borderRadius:SPACING.space_12,
    backgroundColor:COLORS.secondaryDarkGreyHex,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    width:SPACING.space_36,
    height:SPACING.space_36
  },
  linearGradient: {
    height:SPACING.space_36,
    width:SPACING.space_36,
    alignItems: 'center',
    justifyContent: 'center',

  },
});
