import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import products from "../../data/products";
import type { Product } from "../../types";

interface ProductsState {
  items: Product[];
  selectedProductId: string | null;
}

const initialState: ProductsState = {
  items: products,
  selectedProductId: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    selectProduct(state, action: PayloadAction<string>) {
      state.selectedProductId = action.payload;
    },
    clearSelectedProduct(state) {
      state.selectedProductId = null;
    },
  },
});

export const { selectProduct, clearSelectedProduct } = productsSlice.actions;
export default productsSlice.reducer;
