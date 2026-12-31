import React from 'react';
import RecipeList from './components/RecipeList';

function App() {
    return (
        <div className="bg-light min-vh-100">
            <nav className="navbar navbar-dark bg-dark px-4">
                <h3 className="text-white">Recipe Management</h3>
            </nav>

            <div className="container py-4">
                <RecipeList />
            </div>
             <div className="container text-center py-4">
                <h2 className="fw-bold">Welcome to Recipe Collection</h2>
                <p className="text-secondary">
                    Discover, add and manage your favourite recipes in one place.
                </p>
            </div>

        </div>
    );
}

export default App;