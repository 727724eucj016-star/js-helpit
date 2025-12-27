import React, { createContext, useState } from 'react'
export const AppContext = createContext();
export const AppProvider=({ children })=>{
    const [people,setPeople]=useState([]);

    const addPerson = (name) => {
        setPeople([...people, { id: Date.now(), name, status: null}]);
    };
    const markStatus = (id,status)=>{
        setPeople(
            people.map(p => p.id === id ? { ...p, status}:p)
        );
    };
    return (
        <AppContext.Provider value={{ people,addPerson,markStatus }}>
            {children}
        </AppContext.Provider>
    );
};