import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import wishlistService from '@/services/wishlist';
import { extractErrorMessage } from '@/services/api';

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await wishlistService.get();
    return data.data.wishlist;
  } catch (err) {
    return rejectWithValue(extractErrorMessage(err));
  }
});

export const toggleWishlistItem = createAsyncThunk(
  'wishlist/toggle',
  async ({ productId, isInWishlist }, { rejectWithValue }) => {
    try {
      const { data } = isInWishlist
        ? await wishlistService.remove(productId)
        : await wishlistService.add(productId);
      return data.data.wishlist;
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

const initialState = {
  wishlist: { products: [] },
  status: 'idle',
  error: null,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    resetWishlistLocal: (state) => {
      state.wishlist = initialState.wishlist;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.wishlist = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(toggleWishlistItem.fulfilled, (state, action) => {
        state.wishlist = action.payload;
      });
  },
});

export const { resetWishlistLocal } = wishlistSlice.actions;
export default wishlistSlice.reducer;
