import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  TodayFeatureTotal: [],
  VegTodayFeatureSlider: [],
  nonVegTodayFeatureSlider: [],
  supermartTodayFeatureSlider: [],

  isTodayFeaturerAvailable: false,
  isTodayFeaturerLoading: true,
};

export const getTodayFeaturerBanners = createAsyncThunk(
  'TodayFeature/getTodayFeaturerBanners',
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

const todayFeatureAllSlice = createSlice({
  name: 'TodayFeature',
  initialState,
  reducers: {
    getTodayFeatureset(state, action) {},
  },
  extraReducers: builder => {
    builder
      .addCase(getTodayFeaturerBanners.pending, state => {
        state.isTodayFeaturerLoading = true;
      })
      .addCase(getTodayFeaturerBanners.fulfilled, (state, action) => {
        if (action.payload) {
          state.TodayFeatureTotal = action.payload;
          state.VegTodayFeatureSlider = state.TodayFeatureTotal.filter(
            ban => ban.superCategory === 'Vegetables & fruits',
          );
          state.nonVegTodayFeatureSlider = state.TodayFeatureTotal.filter(
            ban => ban.superCategory === 'Non-veg',
          );
          state.supermartTodayFeatureSlider = state.TodayFeatureTotal.filter(
            ban => ban.superCategory === 'Supermart',
          );

          AsyncStorage.setItem(
            'TodayFeatureTotal',
            JSON.stringify(state.TodayFeatureTotal),
          );

          state.isTodayFeaturerAvailable = true;
        }
        state.isTodayFeaturerLoading = false;
      })
      .addCase(getTodayFeaturerBanners.rejected, state => {
        state.isTodayFeaturerLoading = false;
      });
  },
});

export const {getTodayFeatureset} = todayFeatureAllSlice.actions;
export default todayFeatureAllSlice.reducer;
