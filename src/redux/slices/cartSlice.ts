import { createSlice } from "@reduxjs/toolkit";

type CartSliceType = {
    items: number;
}

const initialState: CartSliceType = {
    items: 0,
}

const cartSlice = createSlice({
    name: 'cardReducer',
    initialState,
    reducers: {
        addItem: (state) => {
            state.items += 1;
        },
        removeItem: (state) => {
            state.items -= 1;
        }
    }
})

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;