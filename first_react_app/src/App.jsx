

// // import './App.css'
// // import App from './App.jsx'//Default Import

// import { use, useEffect, useState } from "react";
// import Bulb from "./components/Bulb";
// import Courses from "./components/Courses/Index";
// import Footer from "./components/Footer/Index";
// import Hero from "./components/Hero/Index";
// import Navbar from "./components/Navbar/Index";
// import Todo from "./components/Todo/index";
// import MyForm from "./components/MyForm";

// // import {App } from './App.jsx'//Named Import
// // export function App() {
//  function App() {
//   let [products, setProducts]=useState([])
//   function getProducts(){
//     //could be get or post/put/patch/delete
//     fetch('https://dummyjson.com/products').then((res)=>{res.json()
//     .then(data=>{
//       console.log(data.products)
//       setProducts(data.products);

//     })})
//   }
//   useEffect(()=>{getProducts();},[])
// // let age = 23
// // const courses=[
// // {
// //   title:"Frontend Mastery with Next.js",
// //   description:"Learn Frontend Mastery with Next.js with hands on project experience.",
// //   duration:"3 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },
// // {
// //   title:"Backend Mastery with Node.js",
// //   description:"Backend Mastery with Node.js with hands on project experience.",
// //   duration:"3 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },
// // {
// //   title:"Full Stack Mastery with MERN",
// //   description:"Full Stack Mastery with MERN with hands on project experience.",
// //   duration:"13 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },
// // {
// //   title:"Python Mastery",
// //   description:"Learn Pyton with hands on project experience.",
// //   duration:"2.5 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },
// // {
// //   title:"Python Mastery",
// //   description:"Learn Pyton with hands on project experience.",
// //   duration:"2.5 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },
// // {
// //   title:"Python Mastery",
// //   description:"Learn Pyton with hands on project experience.",
// //   duration:"2.5 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },
// // {
// //   title:"Python Mastery",
// //   description:"Learn Pyton with hands on project experience.",
// //   duration:"2.5 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },
// // {
// //   title:"Python Mastery",
// //   description:"Learn Pyton with hands on project experience.",
// //   duration:"2.5 hrs",
// //   thumbnail:"react-logo-new.jpg"

// // },

  
// // ];

//   return (
//     <>
//     {/* <Navbar/>
//     <Hero  title="Learn React JS in 90 Days" thumbnail="react-logo-new.jpg"/>
//   <Footer/> */}
//       {/* <Todo></Todo> */}
//       <MyForm></MyForm>
//   {/* <Hero title="Learn Generative AI" thumbnail="ai-banner.png" />
//   <Courses courses={products}/> */}
//     </>
//   )
// }

// export default App;

import { useEffect, useState } from 'react'
import axios from 'axios' // Axios import
import './App.css'
// import Courses from './component/Courses/Index'
// import Hero from './component/Hero/Index'
// import Footer from './component/footer/footer'
// import Navbar from './component/navbar/nav'
import MyForm from './components/MyForm'
import UserLayout from './components/UserLayout/App'

function App() {
  let [products, setProducts] = useState([])

  // Axios se data fetch
  async function getProducts() {
    try {
      const res = await axios.get('https://dummyjson.com/products?limit=100')
      console.log(res.data.products)
      setProducts(res.data.products)
    } catch (error) {
      console.error("Error fetching products:", error)
    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  return (
    <>
      {/* <Navbar />
      <Hero title="learn generative ai" thumbnail="tech.webp" />
      <Courses courses={products} />
      <Hero title="learn react in js" thumbnail="react-logo.jpg" />
      <Footer /> */}
      {/* <MyForm></MyForm> */}

      <UserLayout />
    </>
  )
}

export default App
  
