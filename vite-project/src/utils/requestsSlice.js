import { createSlice } from "@reduxjs/toolkit";

const requestsSlice = createSlice({
    name: "requests",
    initialState: null,
    reducers:{
        addRequests: (state,action)=>{
            return action.payload
        },
        remveRequest: (state,action) => {
            const newArray = state.filter((r)=> r._id!== action.payload);
            return newArray;
        }
    }
})

export const {addRequests,remveRequest} = requestsSlice.actions;
export default requestsSlice.reducer;