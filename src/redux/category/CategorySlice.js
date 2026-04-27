import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  categoryTotal: [],
  isCategoryAvailable: false,
  shopbyCategory: [],
  vegCategory: [],
  nonvegCategory: [],
  supermartCategory: [],

  isCategoryLoading: true,
};

export const getCategory = createAsyncThunk(
  'Category/getCategory',
  async thunkAPI => {
    try {
      const url = `${Baseurl}/api/v1/category/all`;
      const resp = await axios.get(url);
      return resp.data.categories;
    } catch (error) {
      return thunkAPI.rejectWithValue('404 Not Found');
    }
  },
);

const CategorySlice = createSlice({
  name: 'Category',
  initialState,
  reducers: {
    setCategories(state, action) {
      state.categoryTotal = action.payload.filter(
        category => category.status === true,
      );
      state.shopbyCategory = state.categoryTotal;

      AsyncStorage.setItem(
        'categoryTotal',
        JSON.stringify(state.categoryTotal),
      );

      state.isCategoryLoading = false;
      state.isCategoryAvailable = true;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getCategory.pending, state => {
        state.isCategoryLoading = true;
      })
      .addCase(getCategory.fulfilled, (state, action) => {
        if (action.payload) {
          state.categoryTotal = action.payload.filter(
            category => category.status === true,
          );

          state.shopbyCategory = state.categoryTotal.sort((a, b) =>
            a.priority > b.priority ? 1 : -1,
          );

          state.vegCategory = state.shopbyCategory.filter(
            category => category.superCategoryId === '66cdb9aa4740b2cc1bbdc006',
          );
          state.nonvegCategory = state.shopbyCategory.filter(
            category => category.superCategoryId === '66cdb9a94740b2cc1bbdc004',
          );
          state.supermartCategory = state.shopbyCategory.filter(
            category => category.superCategoryId === '66cdb9a94740b2cc1bbdc002',
          );

          AsyncStorage.setItem(
            'categoryTotal',
            JSON.stringify(state.categoryTotal),
          );
          AsyncStorage.setItem(
            'shopbyCategory',
            JSON.stringify(state.shopbyCategory),
          );

          state.isCategoryLoading = false;
          state.isCategoryAvailable = true;
        }
      })
      .addCase(getCategory.rejected, state => {
        state.isCategoryLoading = false;
      });
  },
});
export const {setCategories} = CategorySlice.actions;
export default CategorySlice.reducer;
