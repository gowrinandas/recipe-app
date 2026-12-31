
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addRecipe, updateRecipe } from '../redux/recipeSlice';

function RecipeForm({ editRecipe }) {

    const dispatch = useDispatch();
    const [name, setName] = useState('');
    const [image, setImage] = useState('');
    const [cuisine, setCuisine] = useState('');

    useEffect(() => {
        if (editRecipe) {
            setName(editRecipe.name);
            setImage(editRecipe.image);
            setCuisine(editRecipe.cuisine);
        }
    }, [editRecipe]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const recipe = {
            id: editRecipe ? editRecipe.id : Date.now(),
            name,
            image,
            cuisine
        };

        if (editRecipe) {
            dispatch(updateRecipe(recipe));
        } else {
            dispatch(addRecipe(recipe));
        }

        setName('');
        setImage('');
        setCuisine('');
    };

    return (
        <div className="container mt-4">

            <h3>{editRecipe ? 'Edit Recipe' : 'Add Recipe'}</h3>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Recipe Name</label>
                    <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label>Image URL</label>
                    <input type="text" className="form-control" value={image} onChange={(e) => setImage(e.target.value)} required/>
                </div>
                <div className="mb-3">
                    <label>Cuisine</label>
                    <input type="text" className="form-control" value={cuisine} onChange={(e) => setCuisine(e.target.value)}  required />
                </div>

                <button type="submit" className="btn btn-primary">
                    {editRecipe ? 'Update' : 'Add Recipe'}
                </button>

            </form>
        </div>
    );
}

export default RecipeForm;
