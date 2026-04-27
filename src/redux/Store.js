import {configureStore} from '@reduxjs/toolkit';
import AthenticationReducers from './authentication/AuthenticationSlice';
import HomeBannerReducer from './allbanners/AllBannerSlice';
import FeatureInWeekReducer from './allbanners/FeatureInWeekSlice';
import TodayFeatureReducer from './allbanners/TodayFeatureSlice';
import BrandReducer from './brand/BrandSlice';
import CategoryReducer from './category/CategorySlice';
import CartReducer from './cart/CartSlice';
import OrderReducer from './order/OrderSlice';
import SubCategoryReducer from './subCategory/SubCategorySlice';
import SubCategorySliderReducer from './subcatSlider/SubCatSlider';

export const store = configureStore({
  reducer: {
    Athentication: AthenticationReducers,
    HomeBanner: HomeBannerReducer,
    FeatureInWeek: FeatureInWeekReducer,
    TodayFeature: TodayFeatureReducer,
    Brand: BrandReducer,
    Category: CategoryReducer,
    Cart: CartReducer,
    Order: OrderReducer,
    SubCategory: SubCategoryReducer,
    SubCategorySlider: SubCategorySliderReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});
