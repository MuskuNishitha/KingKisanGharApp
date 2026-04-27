import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Baseurl } from '../../../config/BaseUrl';

const initialState = {
  FeatureInWeekTotal: [],
  VegFeatureInWeekSlider: [],
  nonVegFeatureInWeekSlider: [],
  supermartFeatureInWeekSlider: [],
  isFeatureInWeekLoading: false,
};

export const getFeatureInWeekBanners = createAsyncThunk(
  'FeatureInWeek/getFeatureInWeekBanners',
  async thunkAPI => {
    try {
      const url = `${Baseurl}/api/v1/featuredinweek/all`;
      const resp = await axios.get(url);
      return resp.data.featuredInWeek;
    } catch (error) {
      return thunkAPI.rejectWithValue('404 Not Found');
    }
  },
);

const featureInWeekAllSlice = createSlice({
  name: 'FeatureInWeek',
  initialState,
  reducers: {
    getFeatureInWeekset(state, action) {},
  },
  extraReducers: builder => {
    builder
      .addCase(getFeatureInWeekBanners.pending, state => {
        state.isFeatureInWeekLoading = true;
      })
      .addCase(getFeatureInWeekBanners.fulfilled, (state, action) => {
        state.FeatureInWeekTotal = action.payload;
        state.isFeatureInWeekLoading = false;
        AsyncStorage.setItem(
          'FeatureInWeekTotal',
          JSON.stringify(state.FeatureInWeekTotal),
        );
      })
      .addCase(getFeatureInWeekBanners.rejected, state => {
        state.isFeatureInWeekLoading = false;
      });
  },
});

export const {getFeatureInWeekset} = featureInWeekAllSlice.actions;
export default featureInWeekAllSlice.reducer;
