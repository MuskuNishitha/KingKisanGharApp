import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Baseurl} from '../../../config/BaseUrl';

const initialState = {
  clientOrder: [].slice().reverse(),
  currentOrder: '',
  paymentUpdateOrder: '',
  ordersLoading: true,
  isordersLoading: true,
};

export const newOrder = createAsyncThunk(
  'order/newOrder',
  async (formData, thunkAPI) => {
    try {
      const config = {
        Headers: {'Content-Type': 'application/json'},
      };
      const url = `${Baseurl}/api/v1/order/new`;
      const resp = await axios.post(url, formData, config);
      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(' grocer order not create');
    }
  },
);

export const getOrderbyClId = createAsyncThunk(
  'order/getOrderbyClId',
  async (clientid = 0, thunkAPI) => {
    try {
      const url = `${Baseurl}/api/v1/order/tenOrderbyclient/${clientid}`;
      const resp = await axios.get(url);

      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue('Pincode Not Found');
    }
  },
);
export const gerenatenewTokrnId = createAsyncThunk(
  'order/gerenatenewTokrnId',
  async (orderId = 0, thunkAPI) => {
    try {
      const url = `${Baseurl}/api/v1/order/generatenewtoken/${orderId}`;

      const resp = await axios.get(url);
      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue('Pincode Not Found');
    }
  },
);

export const updateOrder = createAsyncThunk(
  'Order/updateOrder',
  async (formData, thunkAPI) => {
    try {
      const config = {
        Headers: {'Content-Type': 'application/json'},
      };
      const url = `${Baseurl}/api/v1/order/${formData.orderid}`;

      const resp = await axios.put(url, formData, config);

      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue('order Not Updated');
    }
  },
);

const OrderSlice = createSlice({
  name: 'Order',
  initialState,
  reducers: {
    clearOrder(state, action) {
      state.clientOrder = [];
      state.currentOrder = '';
      AsyncStorage.setItem(' clientOrder', JSON.stringify(state.clientOrder));
      AsyncStorage.setItem(' currentOrder', JSON.stringify(state.currentOrder));
    },
    setpaymentUpdateOrder(state, action) {
      state.paymentUpdateOrder = action.payload.order;
      AsyncStorage.setItem(
        ' paymentUpdateOrder',
        JSON.stringify(state.paymentUpdateOrder),
      );
    },
    setpaymentUpdateOrderClear(state, action) {
      state.paymentUpdateOrder = '';
      AsyncStorage.setItem(
        ' paymentUpdateOrder',
        JSON.stringify(state.paymentUpdateOrder),
      );
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getOrderbyClId.pending, state => {
        state.isordersLoading = true;
      })
      .addCase(getOrderbyClId.fulfilled, (state, action) => {
        state.clientOrder = action.payload.order;
        AsyncStorage.setItem('clientOrder', JSON.stringify(state.clientOrder));
        state.isordersLoading = false;
      })
      .addCase(getOrderbyClId.rejected, state => {
        state.isordersLoading = false;
      })
      .addCase(newOrder.pending, state => {
        state.ordersLoading = true;
      })
      .addCase(newOrder.fulfilled, (state, action) => {
        if (action.payload.success) {
          state.clientOrder = [action.payload.order, ...state.clientOrder];
          state.currentOrder = action.payload.order;
          AsyncStorage.setItem(
            'clientOrder',
            JSON.stringify(state.clientOrder),
          );
          AsyncStorage.setItem(
            'currentOrder',
            JSON.stringify(state.currentOrder),
          );
        }
        state.ordersLoading = false;
      })
      .addCase(newOrder.rejected, state => {
        state.ordersLoading = false;
      })
      .addCase(updateOrder.pending, state => {
        state.ordersLoading = true;
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        if (action.payload.success) {
          state.clientOrder = state.clientOrder.filter(
            order => order._id !== action.payload.order._id,
          );
          state.clientOrder = [action.payload.order, ...state.clientOrder];
          AsyncStorage.setItem(
            'clientOrder',
            JSON.stringify(state.clientOrder),
          );
          AsyncStorage.setItem(
            'currentOrder',
            JSON.stringify(state.currentOrder),
          );
        }
        state.ordersLoading = false;
      })
      .addCase(updateOrder.rejected, state => {
        state.ordersLoading = false;
      });
  },
});
export const {clearOrder, setpaymentUpdateOrder, setpaymentUpdateOrderClear} =
  OrderSlice.actions;
export default OrderSlice.reducer;
