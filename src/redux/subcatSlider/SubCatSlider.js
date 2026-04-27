import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  suCatSliderTotal: [],
  isSuCatSliderAvailable: false,
  VegSupCatSlider: [],
  nonVegSupCatSlider: [],
  supermartSupCatSlider: [],

  isSliderLoading: true,
};

export const getSubCatBanners = createAsyncThunk(
  'SubCategorySlider/getSubCatBanners',
  async thunkAPI => {
    try {
      const url = `${Baseurl}/api/v1/subcatbslider/all`;
      const resp = await axios.get(url);
      return resp.data.subcategorySliders;
    } catch (error) {
      return thunkAPI.rejectWithValue('404 Not Found');
    }
  },
);

const subCatSliderAllSlice = createSlice({
  name: 'SubCategorySlider',
  initialState,
  reducers: {
    getSubCatSliderset(state, action) {},
  },
  extraReducers: builder => {
    builder
      .addCase(getSubCatBanners.pending, state => {
        state.isSliderLoading = true;
      })
      .addCase(getSubCatBanners.fulfilled, (state, action) => {
        if (action.payload) {
          state.suCatSliderTotal = action.payload;
          state.VegSupCatSlider = state.suCatSliderTotal.filter(
            ban => ban.superCategory === 'Vegetables & fruits',
          );
          state.nonVegSupCatSlider = state.suCatSliderTotal.filter(
            ban => ban.superCategory === 'Non-veg',
          );
          state.supermartSupCatSlider = state.suCatSliderTotal.filter(
            ban => ban.superCategory === 'Supermart',
          );

          AsyncStorage.setItem(
            'suCatSliderTotal',
            JSON.stringify(state.suCatSliderTotal),
          );

          state.isSliderLoading = false;
          state.isSuCatSliderAvailable = true;
        }
      })
      .addCase(getSubCatBanners.rejected, state => {
        state.isSliderLoading = false;
      });
  },
});

export const {getSubCatSliderset} = subCatSliderAllSlice.actions;
export default subCatSliderAllSlice.reducer;
