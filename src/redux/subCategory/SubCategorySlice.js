import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  subCategoryTotal: [],

  dryfruitSubcatfilter: [],
  munchiesSubcatfilter: [],
  teacoffeeSubCat: [],
  instantfoodSubCat: [],
  chocolatesSubcat: [],
  biscuitsSubCat: [],
  bathbodySubCat: [],
  homeandkitchenSubCat: [],

  isSubCategoryAvailable: false,
  isSubCategoryLoading: true,
};

export const getSubCategory = createAsyncThunk(
  'subCategory/getSubCategory',
  async thunkAPI => {
    try {
      const url = `${Baseurl}/api/v1/subcategory/all`;
      const resp = await axios.get(url);
      return resp.data.SubCategories;
    } catch (error) {
      return thunkAPI.rejectWithValue('404 Not Found');
    }
  },
);

const SubCategorySlice = createSlice({
  name: 'SubCategory',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getSubCategory.pending, state => {
        state.isSubCategoryLoading = true;
      })
      .addCase(getSubCategory.fulfilled, (state, action) => {
        if (action.payload) {
          state.subCategoryTotal = action.payload.filter(
            subcat => subcat.status === true,
          );
          state.dryfruitSubcatfilter = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48d8c198c3f7c3c3204',
          );
          state.munchiesSubcatfilter = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48e8c198c3f7c3c3225',
          );
          state.teacoffeeSubCat = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48e8c198c3f7c3c3231',
          );
          state.instantfoodSubCat = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48d8c198c3f7c3c3213',
          );
          state.chocolatesSubcat = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48e8c198c3f7c3c321c',
          );
          state.biscuitsSubCat = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48e8c198c3f7c3c3234',
          );
          state.bathbodySubCat = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48e8c198c3f7c3c3237',
          );
          state.homeandkitchenSubCat = state.subCategoryTotal.filter(
            subcat => subcat.categoryId === '66cdc48e8c198c3f7c3c3240',
          );

          AsyncStorage.setItem(
            'subCategoryTotal',
            JSON.stringify(state.subCategoryTotal),
          );

          state.isSubCategoryLoading = false;
          state.isSubCategoryAvailable = true;
        }
      })
      .addCase(getSubCategory.rejected, state => {
        state.isSubCategoryLoading = false;
      });
  },
});

export const {} = SubCategorySlice.actions;
export default SubCategorySlice.reducer;
