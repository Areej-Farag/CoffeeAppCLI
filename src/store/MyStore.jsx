import { create } from 'zustand';
import { produce } from 'immer';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CoffeeData from '../data/CoffeeData';
import BeansData from '../data/BeansData';

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export const useMyStore = create(
  persist(
    (set, get) => ({
      CoffeeList: deepClone(CoffeeData),
      BeansList: deepClone(BeansData),
      Favorites: [],
      Cart: [],
      OrderHistory: [],
      CartPrice: 0,

      // ---------------------
      // CART ACTIONS
      // ---------------------

      addToCart: item => {
        const cleanItem = deepClone(item);
        set(
          produce(state => {
            let found = false;

            for (let i = 0; i < state.Cart.length; i++) {
              if (state.Cart[i].id === cleanItem.id) {
                found = true;
                let sizeFound = false;

                for (let j = 0; j < state.Cart[i].prices.length; j++) {
                  if (
                    state.Cart[i].prices[j].size === cleanItem.prices[0].size
                  ) {
                    sizeFound = true;
                    state.Cart[i].prices[j].quantity++;
                    break;
                  }
                }

                if (!sizeFound) {
                  state.Cart[i].prices.push(deepClone(cleanItem.prices[0]));
                }

                // Keep prices sorted (largest size first)
                state.Cart[i].prices.sort((a, b) => {
                  if (a.size > b.size) return -1;
                  if (a.size < b.size) return 1;
                  return 0;
                });
                break;
              }
            }

            if (!found) {
              state.Cart.push(cleanItem);
            }
          }),
        );
        get().calculateCartPrice();
      },

      calculateCartPrice: () => {
        set(
          produce(state => {
            let totalPrice = 0;

            for (let i = 0; i < state.Cart.length; i++) {
              let tempPrice = 0;
              for (let j = 0; j < state.Cart[i].prices?.length; j++) {
                tempPrice +=
                  state.Cart[i].prices[j].price *
                  state.Cart[i].prices[j].quantity;
              }
              state.Cart[i].tempPrice = tempPrice.toFixed(2);
              totalPrice += tempPrice;
            }

            state.CartPrice = totalPrice.toFixed(2);
          }),
        );
      },

      clearCart: () => {
        set(
          produce(state => {
            state.Cart = [];
            state.CartPrice = 0;
          }),
        );
      },

      incrementCartItemQuantity: (id, size) => {
        set(
          produce(state => {
            for (let i = 0; i < state.Cart.length; i++) {
              if (state.Cart[i].id === id) {
                for (let j = 0; j < state.Cart[i].prices.length; j++) {
                  if (state.Cart[i].prices[j].size === size) {
                    state.Cart[i].prices[j].quantity++;
                    break;
                  }
                }
                break;
              }
            }
          }),
        );
        get().calculateCartPrice();
      },

      decrementCartItemQuantity: (id, size) => {
        set(
          produce(state => {
            for (let i = 0; i < state.Cart.length; i++) {
              if (state.Cart[i].id === id) {
                for (let j = 0; j < state.Cart[i].prices.length; j++) {
                  if (state.Cart[i].prices[j].size === size) {
                    if (state.Cart[i].prices.length > 1) {
                      if (state.Cart[i].prices[j].quantity > 1) {
                        state.Cart[i].prices[j].quantity--;
                      } else {
                        state.Cart[i].prices.splice(j, 1);
                      }
                    } else {
                      if (state.Cart[i].prices[j].quantity > 1) {
                        state.Cart[i].prices[j].quantity--;
                      } else {
                        state.Cart.splice(i, 1);
                      }
                    }
                    break;
                  }
                }
                break;
              }
            }
          }),
        );
        get().calculateCartPrice();
      },

      addToHistoryFromCart: () => {
        const clearCart = get().clearCart;

        set(
          produce(state => {
            let temp = state.Cart.reduce((acc, cur) => {
              return acc + parseFloat(cur.tempPrice);
            }, 0);

            let currentCartListTotal = temp.toFixed(2);
            const newOrder = {
              orderDate:
                new Date().toDateString() +
                ' ' +
                new Date().toLocaleTimeString(),
              cartList: deepClone(state.Cart),
              cartListTotal: currentCartListTotal,
            };

            if (state.OrderHistory.length > 0) {
              state.OrderHistory.unshift(newOrder);
            } else {
              state.OrderHistory.push(newOrder);
            }
          }),
        );

        clearCart();
      },

      // ---------------------
      // FAVORITES ACTIONS
      // ---------------------

      addToFavorites: (type, id) => {
        set(
          produce(state => {
            let list = type === 'Coffee' ? state.CoffeeList : state.BeansList;
            for (let i = 0; i < list.length; i++) {
              if (list[i].id === id && !list[i].favourite) {
                list[i].favourite = true;
                state.Favorites.unshift(deepClone(list[i]));
                break;
              }
            }
          }),
        );
      },

      deleteFromFavorites: (type, id) => {
        set(
          produce(state => {
            let list = type === 'Coffee' ? state.CoffeeList : state.BeansList;
            for (let i = 0; i < list.length; i++) {
              if (list[i].id === id) {
                list[i].favourite = false;
                const indexInFav = state.Favorites.findIndex(f => f.id === id);
                if (indexInFav !== -1) {
                  state.Favorites.splice(indexInFav, 1);
                }
                break;
              }
            }
          }),
        );
      },
      clearHistory: () => {
        set(
          produce(state => {
            state.OrderHistory = [];
          }),
        );
      },
    }),

    {
      name: 'coffee-app',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
