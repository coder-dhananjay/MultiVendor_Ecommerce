// src/slices/userSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { type User, type UserState, type Address } from "../../types/userTypes";
import { api } from "../../Config/Api";
import {type  RootState } from "../Store";

const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
  profileUpdated: false,
};

// Define the base URL for the API
const API_URL = "/api/users";

export const fetchUserProfile = createAsyncThunk<
  User,
  { jwt: string; navigate: any }
>(
  "user/fetchUserProfile",
  async (
    { jwt, navigate }: { jwt: string; navigate: any },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.get(`${API_URL}/profile`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      console.log(" user profile ", response.data);
      if (response.data.role === "ROLE_ADMIN") {
        navigate("/admin");
      }
      return response.data;
    } catch (error: any) {
      console.log("error ", error.response);
      return rejectWithValue("Failed to fetch user profile");
    }
  }
);

export const deleteUserAddress = createAsyncThunk<
  { addressId: string },
  { addressId: string; jwt: string }
>(
  "user/deleteUserAddress",
  async (
    { addressId, jwt }: { addressId: string; jwt: string },
    { rejectWithValue }
  ) => {
    try {
      await api.delete(`${API_URL}/address/${addressId}`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      return { addressId };
    } catch (error: any) {
      console.log("error ", error.response);
      return rejectWithValue("Failed to delete address");
    }
  }
);

export const addUserAddress = createAsyncThunk<
  any,
  { address: Address; jwt: string }
>(
  "user/addUserAddress",
  async ({ address, jwt }, { rejectWithValue }) => {
    try {
      const response = await api.post(`${API_URL}/address`, address, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      return response.data;
    } catch (error: any) {
      console.log("error ", error.response);
      return rejectWithValue("Failed to add address");
    }
  }
);

export const updateUserProfile = createAsyncThunk<
  User,
  { profile: { fullName?: string; mobile?: string; email?: string }; jwt: string }
>(
  "user/updateUserProfile",
  async ({ profile, jwt }, { rejectWithValue }) => {
    try {
      const response = await api.put(`${API_URL}/profile`, profile, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      return response.data;
    } catch (error: any) {
      console.log("error ", error.response);
      return rejectWithValue(
        error?.response?.data?.message || "Failed to update user profile"
      );
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    resetUserState: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
      state.profileUpdated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchUserProfile.fulfilled,
        (state, action: PayloadAction<User>) => {
          state.user = action.payload;
          state.loading = false;
        }
      )
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteUserAddress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteUserAddress.fulfilled,
        (state, action: PayloadAction<{ addressId: string }>) => {
          if (state.user?.addresses) {
            state.user.addresses = state.user.addresses.filter(
              (address) => address._id?.toString() !== action.payload.addressId
            );
          }
          state.loading = false;
        }
      )
      .addCase(deleteUserAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
    builder
      .addCase(addUserAddress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addUserAddress.fulfilled, (state, action: PayloadAction<any>) => {
        if (state.user?.addresses) {
          state.user.addresses = [...state.user.addresses, action.payload];
        }
        state.loading = false;
      })
      .addCase(addUserAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.profileUpdated = false;
      })
      .addCase(
        updateUserProfile.fulfilled,
        (state, action: PayloadAction<User>) => {
          state.user = action.payload;
          state.loading = false;
          state.profileUpdated = true;
        }
      )
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.profileUpdated = false;
      });
  },
});

export const { resetUserState } = userSlice.actions;

export default userSlice.reducer;

export const selectUser = (state: RootState) => state.user.user;
export const selectUserLoading = (state: RootState) => state.user.loading;
export const selectUserError = (state: RootState) => state.user.error;
