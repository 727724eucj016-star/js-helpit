import React from 'react';
import Main from './components/Main';
import { AppProvider } from './context/AppContext';
import Dashboard from './components/Dashboard';
import AttendanceSystem from './components/AttendanceSystem';
import Home from './components/Home';

function App() {
    return (
        <AppProvider>
            <Main />
        </AppProvider>
    );

}
export default App;