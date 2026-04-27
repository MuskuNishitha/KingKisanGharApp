import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  CartItems: [],
  ProductTotal: [],
  //filetr product start
  TrendingProduct: [],
  trendLoading: false,
  OrganicProduct: [],
  organicLoading: false,
  OrganicFruitsProduct: [],
  organicFruitsLoading: false,
  HotProduct: [],
  hotProductLoading: false,
  OfferProduct: [],
  offerProductLoading: false,
  RecommendProduct: [],
  recommendProductLoading: false,

  //filetr product end
  isProductAvailable: false,
  groceryProduct: [],
  groceryHotProduct: [],
  cartTotalQuantity: 0,
  cartTotalAmount: 0,
  netPayable: 0,
  updateNetPayable: 0,
  cartTotalMrp: 0,
  cartTotalPrice: 0,
  cartPackQuantity: 0,
  cartHandling: 0,
  cartCouponDiscount: 0,
  CouponDiscountAmount: 0,
  cartCouponCode: '',
  cartCoupon: '',
  logisticsAmount: 40,
  usedWalletAmount: 0,
  productUpdated: false,
  Cartloading: true,
  //search
  subcatSearchProducts: [],
  searchSlugUrl: '',
  catSearchProducts: [],
  catsearchSlugUrl: '',
  SearchProducts: [],
  prosearchSlugUrl: '',
  vegCatProduct: [],
  freshfruitCatProduct: [],
  cleaningessentialCatProduct: [],
  pharamCatProduct: [],
  dryfruitCatProduct: [],
  chikenCatProduct: [],
  muttonCatProduct: [],
  fishCatProduct: [],
  isProductLoading: true,
};

export const getProduct = createAsyncThunk(
  'Product/getProduct',
  async thunkAPI => {
    try {
      const url = `${Baseurl}/api/v1/grocery/all`;
      const resp = await axios.get(url);
      return resp.data.grocery;
    } catch (error) {
      return thunkAPI.rejectWithValue('404 Not Found');
    }
  },
);

const CartSlice = createSlice({
  name: 'Cart',
  initialState,
  reducers: {
    InitialmovetoCart(state, action) {
      state.CartItems = action.payload;
    },
    updateCart(state, action) {
      state.CartItems = action.payload;
    },

    addtoCart(state, action) {
      let itemIndex = -1;
      itemIndex = state.CartItems.findIndex(
        item => item.packsizeId === action.payload.packsizeId,
      );
      if (itemIndex >= 0) {
        state.cartTotalQuantity++;
        let quant = state.CartItems[itemIndex].Qty + 1;

        state.CartItems[itemIndex].Qty = state.CartItems[itemIndex].Qty + 1;
        state.CartItems[itemIndex].TotalMrp =
          Number(state.CartItems[itemIndex].Mrp) * Number(quant);
        state.CartItems[itemIndex].TotalPrice =
          Number(state.CartItems[itemIndex].Price) * Number(quant);
        state.CartItems[itemIndex].TotalAmount =
          Number(state.CartItems[itemIndex].Price) * Number(quant);
        state.cartTotalAmount =
          Number(state.cartTotalAmount) + Number(action.payload.Price);

        state.cartTotalPrice =
          Number(state.cartTotalPrice) + Number(action.payload.Price);

        state.cartTotalMrp =
          Number(state.cartTotalMrp) + Number(action.payload.Mrp);

        if (state.cartTotalAmount >= 299 || state.VipStatus === true) {
          state.logisticsAmount = 0;
        } else {
          state.logisticsAmount = 40;
        }

        state.netPayable =
          Number(state.cartTotalAmount) + Number(state.logisticsAmount);
      } else {
        const tempProducts = action.payload;
        state.CartItems.push(tempProducts);

        state.cartTotalQuantity++;
        state.cartPackQuantity++;

        state.cartTotalAmount =
          Number(state.cartTotalAmount) + Number(action.payload.Price);

        if (state.cartTotalAmount >= 299 || state.VipStatus === true) {
          state.logisticsAmount = 0;
        } else {
          state.logisticsAmount = 40;
        }

        state.netPayable =
          Number(state.cartTotalAmount) + Number(state.logisticsAmount);
      }
      state.Cartloading = !state.Cartloading;
    },
    decrementCart(state, action) {
      let itemIndex = -1;
      itemIndex = state.CartItems.findIndex(
        item => item.packsizeId === action.payload.packsizeId,
      );

      if (itemIndex >= 0) {
        if (state.CartItems[itemIndex].Qty > 1) {
          let quant = state.CartItems[itemIndex].Qty - 1;
          state.CartItems[itemIndex].Qty = state.CartItems[itemIndex].Qty - 1;
          state.CartItems[itemIndex].TotalMrp =
            Number(state.CartItems[itemIndex].Mrp) * Number(quant);

          (state.CartItems[itemIndex].TotalPrice =
            Number(state.CartItems[itemIndex].Price) * Number(quant)),
            (state.CartItems[itemIndex].TotalAmount =
              Number(state.CartItems[itemIndex].Price) * Number(quant));
        } else if (state.CartItems[itemIndex].Qty === 1) {
          const nextCartItems = state.CartItems.filter(
            cartItem => cartItem.packsizeId !== action.payload.packsizeId,
          );
          state.cartPackQuantity--;
          state.CartItems = nextCartItems;
        }

        state.cartTotalAmount =
          Number(state.cartTotalAmount) - Number(action.payload.Price);

        if (state.cartTotalAmount >= 299 || state.VipStatus === true) {
          state.logisticsAmount = 0;
        } else {
          state.logisticsAmount = 40;
        }

        state.netPayable =
          Number(state.cartTotalAmount) + Number(state.logisticsAmount);
        state.Cartloading = !state.Cartloading;
      }
    },
    removefromCart(state, action) {
      const nextCartItems = state.CartItems.filter(
        cartItem => cartItem.packsizeId !== action.payload.packsizeId,
      );
      state.cartPackQuantity--;
      state.CartItems = nextCartItems;
      state.Cartloading = !state.Cartloading;
    },
    getCartTotal(state, action) {
      state.cartTotalAmount = 0;
      state.netPayable = 0;
      state.cartTotalMrp = 0;
      state.cartTotalPrice = 0;
      const totalitem = state.CartItems;
      for (let i = 0; i < totalitem.length; i++) {
        state.cartTotalAmount = Number(
          state.cartTotalAmount + state.CartItems[i].TotalAmount,
        );
        state.cartTotalMrp =
          Number(state.cartTotalMrp) + Number(state.CartItems[i].TotalMrp);
        state.cartTotalPrice =
          Number(state.cartTotalPrice) + Number(state.CartItems[i].TotalPrice);
      }
      state.savingamount =
        Number(state.cartTotalAmount) - Number(state.cartTotalPrice);
      if (state.cartTotalAmount >= 299 || state.VipStatus === true) {
        state.logisticsAmount = 0;
      } else {
        state.logisticsAmount = 40;
      }

      state.netPayable =
        Number(state.cartTotalAmount) + Number(state.logisticsAmount);
    },

    clearCart(state, action) {
      state.CartItems = [];
      state.cartTotalQuantity = 0;
      state.cartTotalAmount = 0;
      state.netPayable = state.cartTotalAmount;
      state.cartTotalMrp = 0;
      state.cartPackQuantity = 0;
      state.Cartloading = !state.Cartloading;
    },
    couponUpdate(state, action) {
      state.cartCoupon = action.payload;
    },
    setCouponDiscountAmount(state, action) {
      if (state.cartTotalAmount >= state.cartCoupon.MinAmount) {
        state.CouponDiscountAmount = action.payload;
      } else {
        state.CouponDiscountAmount = 0;
      }
    },
    setcartCouponDiscount(state, action) {
      state.cartCouponDiscount = action.payload;
    },

    //search
    setSubcatSearchProducts(state, action) {
      state.subcatSearchProducts = action.payload;
      state.catSearchProducts = [];
      state.SearchProducts = [];
    },
    setSearchSlugUrl(state, action) {
      state.searchSlugUrl = action.payload;
      state.catsearchSlugUrl = '';
      state.prosearchSlugUrl = '';
    },
    setCatSearchProducts(state, action) {
      state.catSearchProducts = action.payload;
      state.subcatSearchProducts = [];
      state.SearchProducts = [];
    },
    setCatsearchSlugUrl(state, action) {
      state.catsearchSlugUrl = action.payload;
      state.searchSlugUrl = '';
      state.prosearchSlugUrl = '';
    },
    setSearchProducts(state, action) {
      state.SearchProducts = action.payload;
    },
    setProsearchSlugUrl(state, action) {
      state.prosearchSlugUrl = action.payload;
      state.searchSlugUrl = '';
      state.catsearchSlugUrl = '';
    },

    setsearchEmplty(state, action) {
      state.searchSlugUrl = '';
      state.subcatSearchProducts = [];
      state.catsearchSlugUrl = '';
      state.catSearchProducts = [];
      state.prosearchSlugUrl = '';
      state.SearchProducts = [];
    },
    netpayableUpdate(state, action) {
      state.updateNetPayable = action.payload;
    },
    walletamountUpdate(state, action) {
      state.usedWalletAmount = action.payload;
    },
    setgetCart(state, action) {
      state.CartItems = action.payload;
    },

    // filter product
    setTrendingProduct(state, action) {
      state.TrendingProduct = action.payload;
      AsyncStorage.setItem('TrendingProduct', JSON.stringify(action.payload));
    },
    setTrendLoading(state, action) {
      state.trendLoading = action.payload;
    },
    setOrganicProduct(state, action) {
      state.OrganicProduct = action.payload;
    },
    setOrganicLoading(state, action) {
      state.organicLoading = action.payload;
    },
    setOrganicFruitsProduct(state, action) {
      state.OrganicFruitsProduct = action.payload;
    },
    setOrganicFruitsLoading(state, action) {
      state.organicFruitsLoading = action.payload;
    },
    setHotProduct(state, action) {
      state.HotProduct = action.payload;
    },
    setHotProductLoading(state, action) {
      state.hotProductLoading = action.payload;
    },
    setOfferProduct(state, action) {
      state.OfferProduct = action.payload;
    },
    setOfferProductLoading(state, action) {
      state.offerProductLoading = action.payload;
    },
    setRecommendProduct(state, action) {
      state.RecommendProduct = action.payload;
    },
    setRecommendProductLoading(state, action) {
      state.recommendProductLoading = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getProduct.pending, state => {
        state.isProductLoading = true;
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        if (action.payload) {
          const filteredProducts = action.payload.filter(
            product => product.PackSizes.length !== 0,
          );

          state.ProductTotal = filteredProducts;
          state.groceryProduct = filteredProducts.filter(
            product => product.superCategoryId === '66cdb9aa4740b2cc1bbdc006',
          );
          state.groceryHotProduct = filteredProducts.filter(
            product => product.HotProducts === true,
          );

          AsyncStorage.setItem(
            'ProductTotal',
            JSON.stringify(state.ProductTotal),
          );
          AsyncStorage.setItem(
            'groceryProduct',
            JSON.stringify(state.groceryProduct),
          );

          state.isProductLoading = false;
          state.isProductAvailable = true;
        }
      })
      .addCase(getProduct.rejected, state => {
        state.isProductLoading = false;
      });
  },
});

export const {
  updateCart,
  InitialmovetoCart,
  setTrendingProduct,
  setTrendLoading,
  setOrganicProduct,
  setOrganicLoading,
  setOrganicFruitsProduct,
  setOrganicFruitsLoading,
  setHotProduct,
  setHotProductLoading,
  setOfferProduct,
  setOfferProductLoading,
  setRecommendProduct,
  setRecommendProductLoading,
  //
  addtoCart,
  decrementCart,
  getCartTotal,
  clearCart,
  allProductUpdate,
  setSubcatSearchProducts,
  setSearchSlugUrl,
  setCatSearchProducts,
  setCatsearchSlugUrl,
  setSearchProducts,
  setProsearchSlugUrl,
  setsearchEmplty,
  couponUpdate,
  setCouponDiscountAmount,
  setcartCouponDiscount,
  removefromCart,
  netpayableUpdate,
  walletamountUpdate,
  primaeryChange,
  setgetCart,
} = CartSlice.actions;
export default CartSlice.reducer;
