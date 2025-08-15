import React, { useState } from 'react'
import Navbar from '../Navbar/Index';
import Footer from '../Footer/Index';

const UserLayout = ({children}) => {
  let [students , setStudents]=useState(["Abdullah" , "Atif" , "Wasay" , "abudllah"]);

  let totalStudents = students.length; //Drived State

  function addStudent(){
    setStudents([...students , "Asad"])
    console.log(totalStudents);
  }

  return (
    <>
    <Navbar />
    <h1>{totalStudents}</h1>
    <button onClick={()=>{addStudent()}}>Add Student</button>

<Footer />
    </>
  )
}

export default UserLayout
