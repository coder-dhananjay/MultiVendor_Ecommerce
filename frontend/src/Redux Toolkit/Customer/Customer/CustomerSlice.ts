// homeSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { createHomeCategories, fetchHomePageData, fetchHomeCategories, createHomeCategory, updateHomeCategory, deleteHomeCategory } from './AsyncThunk';
import { type HomeCategory, type HomeData } from '../../../types/homeDataTypes';

interface HomeState {
  homePageData: HomeData | null;
  homeCategories: HomeCategory[];
  loading: boolean;
  error: string | null;
}

const initialState: HomeState = {
  homePageData:null,
  homeCategories: [],
  loading: false,
  error: null,
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Handle fetchHomePageData lifecycle
    builder.addCase(fetchHomePageData.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchHomePageData.fulfilled, (state, action: PayloadAction<HomeData>) => {
      state.loading = false;
      state.homePageData = action.payload;
    });
    builder.addCase(fetchHomePageData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to load home page data';
    });

    // Handle createHomeCategories lifecycle
    builder.addCase(createHomeCategories.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createHomeCategories.fulfilled, (state, action) => {
      state.loading = false;
      state.homePageData = action.payload;
    });
    builder.addCase(createHomeCategories.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to create home categories';
    });

    builder.addCase(fetchHomeCategories.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchHomeCategories.fulfilled, (state, action: PayloadAction<HomeCategory[]>) => {
      state.loading = false;
      state.homeCategories = action.payload;
    });
    builder.addCase(fetchHomeCategories.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch home categories';
    });

    builder.addCase(createHomeCategory.fulfilled, (state, action: PayloadAction<HomeCategory>) => {
      state.homeCategories = [...state.homeCategories, action.payload];
    });
    builder.addCase(updateHomeCategory.fulfilled, (state, action: PayloadAction<HomeCategory>) => {
      const index = state.homeCategories.findIndex((item) => item._id === action.payload._id);
      if (index !== -1) {
        state.homeCategories[index] = action.payload;
      }
    });
    builder.addCase(deleteHomeCategory.fulfilled, (state, action: PayloadAction<{ _id?: number | string }>) => {
      state.homeCategories = state.homeCategories.filter((item) => item._id !== action.payload?._id);
    });
  },
});

export default homeSlice.reducer;
