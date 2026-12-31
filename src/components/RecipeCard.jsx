import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteRecipe } from '../redux/recipeSlice';

function RecipeCard({ recipe, onEdit }) {

    const dispatch = useDispatch();

    return (
        <div className="card h-100 shadow-sm">
            <img src={recipe.image} className="card-img-top" alt={recipe.name} style={{ height: '200px', objectFit: 'cover' }}/>
            <div className="card-body">
                <h5 className="card-title">{recipe.name}</h5>
                <p className="text-secondary"> Cuisine: {recipe.cuisine}</p>
                <button className="btn btn-warning me-2" onClick={() => onEdit(recipe)} > Edit </button>
                <button className="btn btn-danger" onClick={() => dispatch(deleteRecipe(recipe.id))}> Delete </button>
            </div>
        </div>
    );
}

export default RecipeCard;