import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import cartService from '@/services/cart';
import { extractErrorMessage } from '@/services/api';

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await cartService.get();
    return data.data.cart;
  } catch (err) {
    return rejectWithValue(extractErrorMessage(err));
  }
});

export const addToCart = createAsyncThunk('cart/addItem', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await cartService.addItem(payload);
    return data.data.cart;
  } catch (err) {
    return rejectWithValue(extractErrorMessage(err));
  }
});

export const updateCartItem = createAsyncThunk(
  'cart/updateItem',
  async ({ itemId, quantity }, { rejectWithValue }) => {
    try {
      const { data } = await cartService.updateItem(itemId, { quantity });
      return data.data.cart;
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

export const removeCartItem = createAsyncThunk(
  'cart/removeItem',
  async (itemId, { rejectWithValue }) => {
    try {
      const { data } = await cartService.removeItem(itemId);
      return data.data.cart;
    } catch (err) {
      return rejectWithValue(extractErrorMessage(err));
    }
  }
);

export const applyCoupon = createAsyncThunk('cart/applyCoupon', async (code, { rejectWithValue }) => {
  try {
    const { data } = await cartService.applyCoupon(code);
    return data.data.cart;
  } catch (err) {
    return rejectWithValue(extractErrorMessage(err));
  }
});

export const removeCoupon = createAsyncThunk('cart/removeCoupon', async (_, { rejectWithValue }) => {
  try {
    const { data } = await cartService.removeCoupon();
    return data.data.cart;
  } catch (err) {
    return rejectWithValue(extractErrorMessage(err));
  }
});

export const clearCart = createAsyncThunk('cart/clear', async (_, { rejectWithValue }) => {
  try {
    const { data } = await cartService.clear();
    return data.data.cart;
  } catch (err) {
    return rejectWithValue(extractErrorMessage(err));
  }
});

const initialState = {
  cart: { items: [], coupon: {}, pricing: { subtotal: 0, discount: 0, total: 0 } },
  status: 'idle',
  actionStatus: 'idle', // for add/update/remove — keeps initial load spinner separate
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    resetCartLocal: (state) => {
      state.cart = initialState.cart;
    },
  },
  extraReducers: (builder) => {
    const setCart = (state, action) => {
      state.cart = action.payload;
      state.status = 'succeeded';
      state.actionStatus = 'succeeded';
    };
    const setPending = (state) => {
      state.actionStatus = 'loading';
      state.error = null;
    };
    const setFailed = (state, action) => {
      state.actionStatus = 'failed';
      state.error = action.payload;
    };

    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCart.fulfilled, setCart)
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addToCart.pending, setPending)
      .addCase(addToCart.fulfilled, setCart)
      .addCase(addToCart.rejected, setFailed)
      .addCase(updateCartItem.pending, setPending)
      .addCase(updateCartItem.fulfilled, setCart)
      .addCase(updateCartItem.rejected, setFailed)
      .addCase(removeCartItem.pending, setPending)
      .addCase(removeCartItem.fulfilled, setCart)
      .addCase(removeCartItem.rejected, setFailed)
      .addCase(applyCoupon.pending, setPending)
      .addCase(applyCoupon.fulfilled, setCart)
      .addCase(applyCoupon.rejected, setFailed)
      .addCase(removeCoupon.fulfilled, setCart)
      .addCase(clearCart.fulfilled, setCart);
  },
});

export const { resetCartLocal } = cartSlice.actions;
export default cartSlice.reducer;
