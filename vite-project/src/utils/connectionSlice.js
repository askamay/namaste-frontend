import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
    name: "connections",
    initialState: null,
    reducers:{
        addConnections: (state,action)=>{
            return action.payload
        },
        removeCollections: (state,action) => {
            return null;
        }
    }
})

export const {addConnections, removeCollections} = connectionSlice.actions
export default connectionSlice.reducer;