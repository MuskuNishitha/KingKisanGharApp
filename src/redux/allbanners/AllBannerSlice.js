import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  VegBannerTotal: [],
  isBannerAvailable: false,
  VegSupCatBanner: [],
  nonVegSupCatBanner: [],
  supermartSupCatBanner: [],
  VegSubcatBannerTotal: [],
  displayVegSubcatBannerTotal: [],
  NonvegSubcatBannerTotal: [],
  SupermartSubcatBannerTotal: [],
  isBannerLoading: true,
  isSubCatSmallBannersAvailable: false,
  isSubCatSmallBannersLoading: true,
};

export const getSuperCatBanners = createAsyncThunk(
  'HomeBanner/getSuperCatBanners',
  async thunkAPI => {
    try {
      const url = `${Baseurl}/api/v1/slider/all`;
      const resp = await axios.get(url);
      return resp.data.sliders;
    } catch (error) {
      return thunkAPI.rejectWithValue('404 Not Found');
    }
  },
);

export const getSubCatSmallBanners = createAsyncThunk(
  'HomeBanner/getSubCatSmallBanners',
  async thunkAPI => {
    try {
      const url = `${Baseurl}/api/v1/subcatbanner/all`;
      const resp = await axios.get(url);
      return resp.data.subcategorybanners;
    } catch (error) {
      return thunkAPI.rejectWithValue('404 Not Found');
    }
  },
);

const HomeBannerSlice = createSlice({
  name: 'HomeBanner',
  initialState,
  reducers: {
    VegBannerset(state, action) {},
    VegSubcatBannerset(state, action) {},
  },
  extraReducers: builder => {
    builder
      .addCase(getSuperCatBanners.pending, state => {
        state.isBannerLoading = true;
      })
      .addCase(getSuperCatBanners.fulfilled, (state, action) => {
        if (action.payload) {
          state.VegBannerTotal = action.payload.slice().reverse();
          state.VegSupCatBanner = state.VegBannerTotal.filter(
            ban => ban.superCategory === 'Vegetables & fruits',
          );
          state.nonVegSupCatBanner = state.VegBannerTotal.filter(
            ban => ban.superCategory === 'Non-veg',
          );
          state.supermartSupCatBanner = state.VegBannerTotal.filter(
            ban => ban.superCategory === 'Supermart',
          );

          AsyncStorage.setItem(
            'VegBannerTotal',
            JSON.stringify(state.VegBannerTotal),
          );

          state.isBannerAvailable = true;
        }
        state.isBannerLoading = false;
      })
      .addCase(getSuperCatBanners.rejected, state => {
        state.isBannerLoading = false;
      })
      .addCase(getSubCatSmallBanners.pending, state => {
        state.isSubCatSmallBannersLoading = true;
      })
      .addCase(getSubCatSmallBanners.fulfilled, (state, action) => {
        if (action.payload) {
          state.VegSubcatBannerTotal = action.payload;
          state.displayVegSubcatBannerTotal = state.VegSubcatBannerTotal.filter(
            ban => ban.superCategory === 'Vegetables & fruits',
          );
          state.NonvegSubcatBannerTotal = state.VegSubcatBannerTotal.filter(
            ban => ban.superCategory === 'Non-veg',
          );
          state.SupermartSubcatBannerTotal = state.VegSubcatBannerTotal.filter(
            ban => ban.superCategory === 'Supermart',
          );

          AsyncStorage.setItem(
            'VegSubcatBannerTotal',
            JSON.stringify(state.VegSubcatBannerTotal),
          );

          state.isSubCatSmallBannersAvailable = true;
        }
        state.isSubCatSmallBannersLoading = false;
      })
      .addCase(getSubCatSmallBanners.rejected, state => {
        state.isSubCatSmallBannersLoading = false;
      });
  },
});

export const {VegBannerset, VegSubcatBannerset} = HomeBannerSlice.actions;
export default HomeBannerSlice.reducer;
