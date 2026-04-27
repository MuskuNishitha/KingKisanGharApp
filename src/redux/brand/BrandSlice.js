import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  brandTotal: [],
  offersBrand: [],
  isBrandLoading: true,
  brandLoading: true,
};

export const getBrand = createAsyncThunk('Brand/getBrand', async thunkAPI => {
  try {
    const url = `${Baseurl}/api/v1/brand/all`;
    const resp = await axios.get(url);
    return resp.data.brands;
  } catch (error) {
    return thunkAPI.rejectWithValue('404 Not Found');
  }
});

const BrandSlice = createSlice({
  name: 'Brand',
  initialState,
  extraReducers: builder => {
    builder
      .addCase(getBrand.pending, state => {
        state.isBrandLoading = true;
        state.brandLoading = true;
      })
      .addCase(getBrand.fulfilled, (state, action) => {
        if (action.payload) {
          state.brandTotal = action.payload;
          state.offersBrand = state.brandTotal.filter(
            brand => brand.offers === true,
          );

          AsyncStorage.setItem('brandTotal', JSON.stringify(state.brandTotal));
          state.isBrandLoading = false;
          state.brandLoading = false;
        }
      })
      .addCase(getBrand.rejected, state => {
        state.isBrandLoading = false;
        state.brandLoading = false;
      });
  },
});

export default BrandSlice.reducer;
