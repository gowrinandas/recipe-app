import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes } from '../redux/recipeSlice';
import RecipeForm from './RecipeForm';
import RecipeCard from './RecipeCard';

function RecipeList() {

    const dispatch = useDispatch();

    const { recipes, loading, error } = useSelector(
        (state) => state.recipes
    );

    const [search, setSearch] = useState('');
    const [editRecipe, setEditRecipe] = useState(null);

    useEffect(() => {
        dispatch(fetchRecipes());
    }, [dispatch]);

    const filteredRecipes = recipes.filter((item) =>
        item.cuisine.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h2 className="text-center mb-4"> Recipe Collection  </h2>
            <RecipeForm editRecipe={editRecipe}/>
            <input type="text" className="form-control my-4" placeholder="Search by cuisine..." value={search}onChange={(e) => setSearch(e.target.value)}/> 
            {loading && <h4 className="text-center">Loading...</h4>}
            {error && <p className="text-danger">{error}</p>}
            <div className="row">
                {filteredRecipes.map((item) => (
                    <div className="col-md-4 mb-4" key={item.id}>
                        <RecipeCard recipe={item} onEdit={setEditRecipe}/>
                    </div>
                ))}
            </div>
            {filteredRecipes.length === 0 && !loading && ( <p className="text-center">No recipes found</p> )}
        </div>
    );
}

export default RecipeList;
