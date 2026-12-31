import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchRecipes = createAsyncThunk(
    'recipe/fetchRecipes',
    async () => {
        const result = await axios.get('https://dummyjson.com/recipes');
        localStorage.setItem('allRecipes', JSON.stringify(result.data.recipes));
        return result.data.recipes;
    }
);

const recipeSlice = createSlice({
    name: 'recipes',
    initialState: {
        recipes: [],
        allRecipesDummy: [],
        error: null,
        loading: false
    },

    reducers: {
        searchRecipes: (state, action) => {
            state.recipes = state.allRecipesDummy.filter(
                item => item.cuisine.toLowerCase().includes(action.payload)
            );
        },

        addRecipe: (state, action) => {
            state.recipes.push(action.payload);
            state.allRecipesDummy.push(action.payload);
        },

        deleteRecipe: (state, action) => {
            state.recipes = state.recipes.filter(
                item => item.id !== action.payload
            );

            state.allRecipesDummy = state.allRecipesDummy.filter(
                item => item.id !== action.payload
            );
        },

        updateRecipe: (state, action) => {
            const index = state.allRecipesDummy.findIndex(
                item => item.id === action.payload.id
            );

            if (index !== -1) {
                state.allRecipesDummy[index] = action.payload;
            }

            state.recipes = state.allRecipesDummy;
        }
    },

    extraReducers: (builder) => {

        builder.addCase(fetchRecipes.fulfilled, (state, action) => {
            state.recipes = action.payload;
            state.allRecipesDummy = action.payload;
            state.loading = false;
            state.error = '';
        });

        builder.addCase(fetchRecipes.pending, (state) => {
            state.recipes = [];
            state.allRecipesDummy = [];
            state.loading = true;
            state.error = '';
        });

        builder.addCase(fetchRecipes.rejected, (state, action) => {
            state.recipes = [];
            state.allRecipesDummy = [];
            state.loading = false;
            state.error = action.error.message ?? 'Unable to load recipes.';
        });
    }
});

export const {
    searchRecipes,
    addRecipe,
    deleteRecipe,
    updateRecipe
} = recipeSlice.actions;

export default recipeSlice.reducer;
