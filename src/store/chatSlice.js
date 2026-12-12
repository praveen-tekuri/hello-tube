import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        messages: []
    },
    reducers: {
        addChatMessage: (state, action) => {
            // Limit the number of messages to 10 and remove the oldest message if the limit is exceeded
            // state.messages.length >= 10 && state.messages.pop();
            // OR 
            state.messages.splice(10, 1);
            // Add new message to the beginning of the array
            state.messages.unshift(action.payload);
        }
    }
})

export const {addChatMessage} = chatSlice.actions;

export default chatSlice.reducer;