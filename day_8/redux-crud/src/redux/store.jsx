import {configureStore} from '@reduxjs/toolkit'
import  useReducer  from './studentSlice';

const store = configureStore({
    reducer: {
          students: useReducer
    }
})


export default store;