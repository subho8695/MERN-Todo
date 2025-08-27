import { createSlice } from "@reduxjs/toolkit";
export const Todoslice = createSlice({
    name:'todo',
    initialState:{
        active:[],
        complete:[],
        all:[],

        // cnt:0
    },
    reducers:{
        addactive:(state,action)=>{
            state.active = action.payload
            // console.log(state.active);
            
        },
        addcomplete:(state,action)=>{
            // let extra = action.payload
            state.complete = action.payload
        },
        mark:(state,action)=>{
            state.all = action.payload
            // console.log(state.all);
            
        }

        // increment:(state,action)=>{
                    // state.cnt += 1
            // }
    }
})

export const {addactive,addcomplete,mark} = Todoslice.actions
export default Todoslice.reducer