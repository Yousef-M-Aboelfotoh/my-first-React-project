import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// imports extirnal libraris
import axios from "axios"; // for api
import moment from "moment/moment"; // for date
import "moment/min/locales"; // for date
import { useTranslation } from "react-i18next";

// global variable
let cancleAxios = null;

// thunk function use it to create async code
export const fetchwether = createAsyncThunk(
  "wetherApi/fetchWether",
  async () => {
    // calling api with axios
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=30.044133&lon=31.234483&appid=93d01db558b64f557e97a19e60242dfe",
      {
        cancelToken: new axios.CancelToken((e) => {
          cancleAxios = e;
        }),
      }
    );

    const tempNum = Math.round(response.data.main.temp - 272.15);
    const min = Math.round(response.data.main.temp_min - 272.15);
    const max = Math.round(response.data.main.temp_max - 272.15);
    const description = response.data.weather[0].description;
    const icon = response.data.weather[0].icon;
    return {
      tempNum: tempNum,
      min: min,
      max: max,
      description: description,
      icon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
    };
  }
);

// slice function
const wetherApiSlice = createSlice({
  name: "wetherApi",
  initialState: {
    result: "empty",
    wether: {},
    isLoading: false,
  },
  reducers: {
    changeResult: (state, action) => {
      state.result = "changed";
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchwether.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchwether.fulfilled, (state, action) => {
        state.isLoading = false;
        state.wether = action.payload;
      })
      .addCase(fetchwether.rejected, (state, action) => {
        state.isLoading = true;
      });
  },
});

export const { changeResult } = wetherApiSlice.actions;
export default wetherApiSlice.reducer;
