import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';

// Logger middleware to track Redux actions and state changes
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Redux Action:', action.type);
  console.log('Payload:', action.payload);
  console.log('State Before:', JSON.stringify(store.getState(), null, 2));
  
  const result = next(action);
  
  console.log('State After:', JSON.stringify(store.getState(), null, 2));
  console.log('========================================');
  
  return result;
};

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
  devTools: __DEV__, // Enable Redux DevTools in development
});

// Log initial state on startup
console.log('Redux Store Initialized!');
console.log('Initial State:', JSON.stringify(store.getState(), null, 2));
