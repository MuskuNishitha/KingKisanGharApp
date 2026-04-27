import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Baseurl } from '../../../config/BaseUrl';

const initialState = {
  origin: '',
  originCode: '',
  mob: '',
  otp: '',
  otpLogin: '',
  isAuth: false,
  loginData: '',
  clientid: '',
  email: '',   
  name: '',
  address: [],
  currentAddress: '',
  profilepic: '',
  paymentType: 'CashOnDelivery',
  clientWalletAmount: 0,
  profilepicLoading: true,
  isClientLoading: true,
  isAgentLoading: true,
  clientLoading: true,
  addressmodel: false,
  editaddressmodel: false,
  walletUse: false,
  showMassage: false,
  showGroccery: false,
  massageText: '',
  appVersion: '',
};

export const loginAuthentication = createAsyncThunk(
  'Athentication/loginAuthentication',
  async (formdetails, thunkAPI) => {
    let resp = {
      success: false,
      message: 'new Mobile',
    };
    try {
      const config = {
        Headers: { 'Content-Type': 'application/json' },
        maxBodyLength: Infinity,
      };

      const mob = formdetails.number;
      const otp = formdetails.OTP;

      const url = `https://mobicomm.dove-sms.com//submitsms.jsp?user=Elderwise&key=50f25d1c16XX&mobile=+91${mob}&message=Your%20One-Time%20Password%20%28OTP%29%20is%20${otp}%20Please%20enter%20this%20code%20to%20proceed.%20Thanks%20EW%20shopping%20NSL%20LIFE&senderid=NSLSMS&accusage=1&entityid=1201164562188563646&tempid=1207170244018664874`;

      try {
        const res = await fetch(url);
        res
          .json()
          .then(res => res)
          .catch(err => console.log(err));
      } catch (error) { }

      resp = await axios.get(url);

      return resp;
    } catch (error) {
      return error;
    }
  },
);

export const getClientByMob = createAsyncThunk(
  'user/getClientByMob',
  async (formData, thunkAPI) => {
    let resp = {
      success: false,
      message: 'user not found',
    };
    try {
      const config = {
        Headers: { 'Content-Type': 'application/json' },
      };
      const url = `${Baseurl}/api/v1/client/loginclient`;
      resp = await axios.post(url, formData, config);

      return resp.data;
    } catch (error) {
      return error.response.data;
    }
  },
);

export const clientRegistation = createAsyncThunk(
  'Athentication/clientRegistation',
  async (formData, thunkAPI) => {
    try {
      const config = {
        maxBodyLength: Infinity,
        Headers: { 'Content-Type': 'application/json' },
      };
      const url = `${Baseurl}/api/v1/client/new`;
      const resp = await axios.post(url, formData, config);
      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue('client Not create');
    }
  },
);

export const clientUpdate = createAsyncThunk(
  'Athentication/clientUpdate',
  async (formData, thunkAPI) => {
    try {
      const config = {
        Headers: { 'Content-Type': 'application/json' },
      };
      const url = `${Baseurl}/api/v1/client/Clientid/${formData.claintid}`;
      const resp = await axios.put(url, formData, config);

      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue('client Not create');
    }
  },
);

export const walletTransitionPost = createAsyncThunk(
  'Athentication/walletTransitionPost',
  async (formData, thunkAPI) => {
    try {
      const config = {
        Headers: { 'Content-Type': 'application/json' },
      };
      const url = `${Baseurl}/api/v1/wallet/new`;
      const resp = await axios.post(url, formData, config);
      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue('category Not create');
    }
  },
);

const AthenticationSlice = createSlice({
  name: 'Athentication',
  initialState,
  reducers: {
    setOrigin(state, action) {
      state.origin = action.payload.address;
      state.originCode = {
        lat: action.payload.lat,
        lng: action.payload.lng,
      };
      AsyncStorage.setItem('origin', JSON.stringify(action.payload));
    },
    LoginOtp(state, action) {
      state.mob = action.payload.number;
      state.otp = action.payload.OTP;
      state.otpLogin = action.payload.OTP;
      state.pageStatus = 1;
    },
    paymentTypeChange(state, action) {
      state.paymentType = action.payload;
    },
    pageStatusChange(state, action) {
      state.pageStatus = action.payload;
    },
    addressModelStatus(state, action) {
      state.addressmodel = action.payload;
    },
    editaddressModelStatus(state, action) {
      state.editaddressmodel = action.payload;
    },
    walletUpdate(state, action) {
      state.loginData.WalletBalance = action.payload;
    },
    walletUpdateAfterOrder(state, action) {
      state.loginData.WalletBalance = action.payload;
      AsyncStorage.setItem('loginData', JSON.stringify(state.loginData));
    },
    walletUseUpdate(state, action) {
      state.walletUse = action.payload;
    },
    noaddressUpdate(state, action) {
      AsyncStorage.removeItem('address');
    },
    showGroceryStatus(state, action) {
      state.showGroccery = action.payload.superMartShown;
      state.massageText = action.payload.MassageText;
      state.showMassage = action.payload.massageShown;
    },
    signin(state, action) {
      state.isAuth = action.payload.isAuth;
      state.clientid = action.payload._id;
      state.email = action.payload.Email;
      state.name = action.payload.Name;
      state.loginData = action.payload;
      state.address = action.payload.Addresses;
      if (state.address.length >= 1 && state.currentAddress === '') {
        state.currentAddress = state.address[0];
      }
      AsyncStorage.setItem('loginData', JSON.stringify(state.loginData));
      AsyncStorage.setItem('address', JSON.stringify(state.address));
      AsyncStorage.setItem(
        'currentAddress',
        JSON.stringify(state.currentAddress),
      );
    },
    currAdress(state, action) {
      state.currentAddress = action.payload;
      AsyncStorage.setItem(
        'currentAddress',
        JSON.stringify(state.currentAddress),
      );
    },
    updateAddress(state, action) {
      state.address = action.payload;
      state.currentAddress = state.address[0];
      AsyncStorage.setItem('address', JSON.stringify(state.address));
      AsyncStorage.setItem(
        'currentAddress',
        JSON.stringify(state.currentAddress),
      );
    },
    signout(state, action) {
      state.loginData.isAuth = false;
      state.isAuth = false;
      state.clientid = '';
      state.currentAddress = '';
      state.address = [];
      AsyncStorage.removeItem('loginData');
      AsyncStorage.removeItem('address');
      AsyncStorage.removeItem('currentAddress');
    },
  },
});

export const {
  setOrigin,
  LoginOtp,
  pageStatusChange,
  signin,
  currAdress,
  signout,
  addressModelStatus,
  updateAddress,
  editaddressModelStatus,
  walletUpdate,
  walletUseUpdate,
  walletUpdateAfterOrder,
  paymentTypeChange,
  noaddressUpdate,
  showGroceryStatus,
} = AthenticationSlice.actions;
export const authActions = AthenticationSlice.actions;
export default AthenticationSlice.reducer;
