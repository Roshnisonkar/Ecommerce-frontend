import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isMobileMenuOpen: false,
  isFilterDrawerOpen: false,
  isCartDrawerOpen: false,
  quickViewProductSlug: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    toggleFilterDrawer: (state) => {
      state.isFilterDrawerOpen = !state.isFilterDrawerOpen;
    },
    closeFilterDrawer: (state) => {
      state.isFilterDrawerOpen = false;
    },
    toggleCartDrawer: (state) => {
      state.isCartDrawerOpen = !state.isCartDrawerOpen;
    },
    closeCartDrawer: (state) => {
      state.isCartDrawerOpen = false;
    },
    openQuickView: (state, action) => {
      state.quickViewProductSlug = action.payload;
    },
    closeQuickView: (state) => {
      state.quickViewProductSlug = null;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  toggleFilterDrawer,
  closeFilterDrawer,
  toggleCartDrawer,
  closeCartDrawer,
  openQuickView,
  closeQuickView,
} = uiSlice.actions;

export default uiSlice.reducer;
