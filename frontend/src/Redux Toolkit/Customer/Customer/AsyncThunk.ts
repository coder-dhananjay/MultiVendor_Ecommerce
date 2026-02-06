import { createAsyncThunk } from '@reduxjs/toolkit';
import {type HomeCategory, type HomeData } from '../../../types/homeDataTypes';
import { api } from '../../../Config/Api';

// Async thunk to fetch home page data with try-catch for error handling
export const fetchHomePageData = createAsyncThunk<HomeData>(
  'home/fetchHomePageData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/home-page');
      console.log("home page ",response.data)
      return response.data;
    } catch (error: any) {
      // Handle the error and return it to be used in rejected action
      const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch home page data';
      console.log("errr ",errorMessage,error)
      return rejectWithValue(errorMessage);
    }
  }
);

export const createHomeCategories = createAsyncThunk<HomeData, HomeCategory[]>(
  'home/createHomeCategories',
  async (homeCategories, { rejectWithValue }) => {
    try {
      const response = await api.post('/home/categories', homeCategories);
      console.log("home categories ",response.data)
      return response.data;
    } catch (error: any) {
      // Handle the error and return it to be used in rejected action
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create home categories';
      console.log("errr ",errorMessage,error)
      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchHomeCategories = createAsyncThunk<HomeCategory[]>(
  'home/fetchHomeCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/home/home-category');
      return response.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch home categories';
      return rejectWithValue(errorMessage);
    }
  }
);

export const createHomeCategory = createAsyncThunk<HomeCategory, HomeCategory>(
  'home/createHomeCategory',
  async (category, { rejectWithValue }) => {
    try {
      const response = await api.post('/home/home-category', category, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
      });
      return response.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create home category';
      return rejectWithValue(errorMessage);
    }
  }
);

export const updateHomeCategory = createAsyncThunk<HomeCategory, { id: number | string; category: Partial<HomeCategory> }>(
  'home/updateHomeCategory',
  async ({ id, category }, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/home/home-category/${id}`, category, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
      });
      return response.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update home category';
      return rejectWithValue(errorMessage);
    }
  }
);

export const deleteHomeCategory = createAsyncThunk<{ _id?: number | string }, number | string>(
  'home/deleteHomeCategory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/home/home-category/${id}`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
      });
      return response.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to delete home category';
      return rejectWithValue(errorMessage);
    }
  }
);
