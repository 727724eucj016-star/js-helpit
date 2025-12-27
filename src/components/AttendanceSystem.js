import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

 function AttendanceSystem() {
     const { people,addPerson,markStatus }=useContext(AppContext);
     const [name, setName]=useState('');
     const handleAdd = () => {
        if(name.trim()==='')return;
        addPerson(name);
        setName('');
     };
     return (
        <div>
            <input placeholder="Enter name" value={name} onChange={(e)=> setName(e.target.value)} 
            onKeyPress={(e)=>e.key==='Enter'&& handleAdd()}/>
           <button onClick={handleAdd}>Add Person</button>
           {people.length===0 && <p>No people added yet</p>}
           <ul>
            {people.map(person =>(
                <li key={person.id}>
                    {person.name}
                    <button onClick={()=>markStatus(person.id,'Present')}>Present</button>
                    <button onClick={()=>markStatus(person.id,'Absent')}>Absent</button>
                </li>
            ))}
           </ul>``
        </div>
     );
 }
 export default AttendanceSystem;