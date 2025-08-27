import {
  Dimensions,
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState, useRef } from 'react';
import { useMyStore } from '../store/MyStore';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme';
import Header from '../components/Header';
import { Search, X } from 'lucide-react-native';
import CoffeeCard from '../components/CoffeeCard';
import { useNavigation } from '@react-navigation/native';

const getCategoriesFromData = data => {
  const names = data.map(item => item.name);
  const unique = [...new Set(names)];
  return ['All', ...unique];
};

const getCoffeeList = (data, category) => {
  if (category === 'All') {
    return data;
  } else {
    return data.filter(item => item.name === category);
  }
};

const HomeScreen = () => {
  const { CoffeeList, BeansList } = useMyStore();
  const addToCart = useMyStore(state => state.addToCart);
  const calculateCartPrice = useMyStore(state => state.calculateCartPrice);

  const categories = getCategoriesFromData(CoffeeList);
  const [searchText, setSearchText] = useState('');
  const [categoryIndex, setCategoryIndex] = useState({
    index: 0,
    category: categories[0],
  });

  const [sortedCoffees, setSortedCoffees] = useState(
    getCoffeeList(CoffeeList, categories[0]),
  );

  const tabBarHeight = useBottomTabBarHeight();
  const ListRef = useRef(null);

  const handleSearch = text => {
    setSearchText(text);
    if (text.length > 0) {
      ListRef?.current?.scrollToOffset({ offset: 0, animated: true });
      setCategoryIndex({ index: 0, category: categories[0] });
      const filtered = CoffeeList.filter(item =>
        item.name.toLowerCase().includes(text.toLowerCase()),
      );
      setSortedCoffees(filtered);
    } else {
      const filtered = getCoffeeList(CoffeeList, categoryIndex.category);
      setSortedCoffees(filtered);
    }
  };

  const handleCategorySelect = index => {
    ListRef?.current?.scrollToOffset({ offset: 0, animated: true });
    const newCategory = categories[index];
    setCategoryIndex({ index, category: newCategory });
    setSearchText('');
    const filtered = getCoffeeList(CoffeeList, newCategory);
    setSortedCoffees(filtered);
  };
  console.log(sortedCoffees);
  const coffeeCardAddToCart = ({
    id,
    index,
    name,
    price,
    roasted,
    imagelink_square,
    special_ingredient,
    type,
    prices,
  }) => {
    addToCart({
      id,
      index,
      name,
      price,
      roasted,
      imagelink_square,
      special_ingredient,
      type,
      prices :[{...prices[0], quantity: 1}],
    });
    calculateCartPrice();
  };

  return (
    <View style={[styles.ScreenContainer, { paddingBottom: tabBarHeight }]}>
      <StatusBar backgroundColor={COLORS.primaryBlackHex} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ScrollViewContainer}
      >
        <Header />
        <Text style={styles.HeaderText}>Find The Best{'\n'}Coffee For You</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TouchableOpacity style={styles.SearchArea}>
            <Search
              size={SPACING.space_24}
              color={
                searchText.length > 0
                  ? COLORS.primaryOrangeHex
                  : COLORS.primaryLightGreyHex
              }
            />
          </TouchableOpacity>
          <TextInput
            style={{ color: COLORS.primaryWhiteHex, flex: 1 }}
            value={searchText}
            onChangeText={handleSearch}
            placeholder="Find your coffee..."
            placeholderTextColor={COLORS.primaryLightGreyHex}
          />
          {searchText.length > 0 && (
            <TouchableOpacity
              style={styles.CloseButton}
              onPress={() => handleSearch('')}
            >
              <X size={SPACING.space_24} color={COLORS.primaryWhiteHex} />
            </TouchableOpacity>
          )}
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.ScrollViewStyle}
        >
          {categories.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleCategorySelect(index)}
              style={styles.CategoryContainer}
            >
              <Text
                style={[
                  styles.CategoryText,
                  {
                    color:
                      categoryIndex.index === index
                        ? COLORS.primaryOrangeHex
                        : COLORS.primaryWhiteHex,
                  },
                ]}
              >
                {item}
              </Text>
              {categoryIndex.index === index && (
                <View style={styles.Categorydot} />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Coffees flatList */}
        <Text style={styles.TitleText}>Coffee Drinks</Text>
        <FlatList
          ref={ListRef}
          horizontal
          ListEmptyComponent={() => (
            <View style={styles.ListEmptyComponent}>
              <Text style={styles.TitleText}>No Coffee Avaialble</Text>
            </View>
          )}
          showsHorizontalScrollIndicator={false}
          data={sortedCoffees}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.FlatListContainer}
          renderItem={({ item }) => (
            <CoffeeCard item={item} addToCartHandler={coffeeCardAddToCart} />
          )}
        />

        <Text style={styles.TitleText}>Coffee Beans</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={BeansList}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.FlatListContainer}
          renderItem={({ item }) => (
            <CoffeeCard item={item} addToCartHandler={coffeeCardAddToCart} />
          )}
        />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryBlackHex,
  },
  HeaderText: {
    color: COLORS.primaryWhiteHex,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_28,
    paddingLeft: SPACING.space_30,
  },
  ListEmptyComponent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Dimensions.get('window').width - SPACING.space_32 * 2.4,
    textAlign: 'center',
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_4,
    marginTop: SPACING.space_30,
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    backgroundColor: COLORS.secondaryDarkGreyHex,
    borderRadius: SPACING.space_12,
    height: SPACING.space_48,
    alignSelf: 'center',
  },
  SearchArea: {
    paddingRight: SPACING.space_16,
  },
  CloseButton: {
    position: 'absolute',
    right: SPACING.space_16,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  ScrollViewStyle: {
    marginVertical: SPACING.space_20,
    width: '90%',
    alignSelf: 'center',
    paddingVertical: SPACING.space_16,
  },
  CategoryText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
  },
  CategoryContainer: {
    marginHorizontal: SPACING.space_8,
    height: SPACING.space_32,
    paddingHorizontal: SPACING.space_16,
    borderRadius: SPACING.space_12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Categorydot: {
    width: SPACING.space_10,
    height: SPACING.space_10,
    borderRadius: 5,
    backgroundColor: COLORS.primaryOrangeHex,
    position: 'absolute',
    bottom: -10,
  },
  FlatListContainer: {
    gap: SPACING.space_20,
    paddingHorizontal: SPACING.space_30,
    paddingVertical: SPACING.space_20,
  },
  TitleText: {
    color: COLORS.secondaryLightGreyHex,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: 22,
    paddingLeft: SPACING.space_30,
    marginTop: SPACING.space_20,
  },
});
