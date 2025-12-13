import { combineReducers, configureStore } from "@reduxjs/toolkit";
import UserSlice from "./user";
import logger from 'redux-logger';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist';
import categories from "./reducer/Categories";
import Donation from "./reducer/Donation"

const rootReducer = combineReducers({
  user: UserSlice,
  categories:categories,
  Donation:Donation
});


const configuration = {
  key: "root",
  version: 1,
  storage: AsyncStorage,
  whitelist: ['user'], 
};

const persistedReducer = persistReducer(configuration, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
    //.concat(logger),
});

export const persistor = persistStore(store);

export default store;