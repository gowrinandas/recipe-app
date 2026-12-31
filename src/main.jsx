import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Provider } from 'react-redux';
import recipeStore from './redux/recipeStore';

ReactDOM.createRoot(document.getElementById('root')).render(
    <Provider store={recipeStore}>
        <App />
    </Provider>
);