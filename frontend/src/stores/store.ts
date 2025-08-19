import { configureStore } from '@reduxjs/toolkit';
import styleReducer from './styleSlice';
import mainReducer from './mainSlice';
import authSlice from './authSlice';

import usersSlice from "./users/usersSlice";
import news_itemsSlice from "./news_items/news_itemsSlice";
import raw_sourcesSlice from "./raw_sources/raw_sourcesSlice";
import tickersSlice from "./tickers/tickersSlice";
import rolesSlice from "./roles/rolesSlice";
import permissionsSlice from "./permissions/permissionsSlice";
import organizationsSlice from "./organizations/organizationsSlice";

export const store = configureStore({
  reducer: {
    style: styleReducer,
    main: mainReducer,
    auth: authSlice,

users: usersSlice,
news_items: news_itemsSlice,
raw_sources: raw_sourcesSlice,
tickers: tickersSlice,
roles: rolesSlice,
permissions: permissionsSlice,
organizations: organizationsSlice,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
