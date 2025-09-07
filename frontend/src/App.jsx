import React , {useState} from 'react';
import { BrowserRouter as Router, Routes, Route  } from 'react-router-dom';
import Navbar from './components/NavBar';
import './App.css';
import HomePage from './Pages/HomePage';

function App(){
    return(
        <>
            <Navbar/>
            <HomePage/>
        </>
    )
}

export default App;