import { createSlice } from "@reduxjs/toolkit";

const cacheSlice = createSlice({
    name: "cache",
    initialState: {},
    reducers: {
        updateCache: (state, action) => {
            // Merge objects
            Object.assign(state, action.payload);
        }
    }
})

export const {updateCache} = cacheSlice.actions;
export default  cacheSlice.reducer;