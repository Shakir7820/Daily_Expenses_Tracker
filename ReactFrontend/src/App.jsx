
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './components/signup.jsx';
import Login from './components/Login.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import Dashboard from './components/Dashboard.jsx';
import AddExpense from './components/AddExpense.jsx';
import ManageExp from './components/ManageExp.jsx';
import ExpenseReport from './components/ExpenseReport.jsx';
import ChangePassword from './components/ChangePassword.jsx';


function App() {
    return (
        <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login/>}/>
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path="/add-expense" element={<AddExpense/>}/>
                <Route path="/manage-expense" element={<ManageExp/>}/>
                <Route path="/expense-report" element={<ExpenseReport/>}/>
                <Route path="/change-password" element={<ChangePassword/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
