import { configureStore } from '@reduxjs/toolkit';
import recipeSlice from './recipeSlice';

const recipeStore = configureStore({
    reducer: {
        recipes: recipeSlice
    }
});

export default recipeStore;