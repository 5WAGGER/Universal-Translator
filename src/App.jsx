import './App.css'

import React from 'react'


import Header from './Header'
import Body from './Body'






export default function App() {

  const [toEnglish, setToEnglish] = React.useState(true)

  function changeToEnglish(){
    setToEnglish(prevToEnglish=>{
      return(
        !prevToEnglish
      )
  }
    )
  }

  return (
    <main>
      <Header 
        companyName="Translators"
        buttonText="Made by Quentin Jeriko"
        translateToEnglish={toEnglish}
        handleClick={changeToEnglish}
        
      />

      
      <Body
        translateToEnglish={toEnglish}
      />

     
      
      
    </main>
  )
}
