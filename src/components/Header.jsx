import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme';
import ProfilePic from './ProfilePic';
import GradienttBGIcon from './GradienttBGIcon';
import { Home } from 'lucide-react-native';
const Header = ({ title }) => {
  return (
    <View style={styles.headerContainer}>
      <GradienttBGIcon
        icon={<Home size={SPACING.space_24} color={COLORS.primaryWhiteHex} />}
      />

      <View style={styles.TitleContainer}>
        <Text style={styles.HeaderText}>{title}</Text>
      </View>

      <ProfilePic />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_30,
    justifyContent: 'space-between',
    height: 60,
    // backgroundColor: 'red',
  },
  AvatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'blue',
    color: COLORS.primaryWhiteHex,
  },
  TitleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  HeaderText: {
    color: COLORS.primaryWhiteHex,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_20,
  },
});
