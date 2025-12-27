import React, { useContext }from 'react';
import { AppContext } from '../context/AppContext';

function Dashboard() {
    const { people }=useContext(AppContext);

    const total=people.length;
    const present=people.filter(p => p.status === 'Present').length;
    const absent=people.filter(p => p.status === 'Absent').length;

    return (
        <div>
            <h3>Total: {total}</h3>
            <h3>Present: {present}</h3>
            <h3>Absent: {absent}</h3>
        </div>
    );
}
export default Dashboard;