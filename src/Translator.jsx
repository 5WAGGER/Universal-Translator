import React from 'react'
export default function Translator(props){

  // title, description, exceptions, convertFrom, convertToo, toEnglish



  //style = {{backgroundColor:textColor}}

  const textColor = props.toEnglish ? "#ffffff" : "#014A53"


  

  

  //if saving more than 4 input given forms change state to an object with state
  const [formData, setFormData] = React.useState(
    {
      morse: "",
      
    })

  
  
  
  function handleChange(event){
    const {name, value, type,} = event.target


    
   
     const morseData = props.convertToo
     const data = props.convertFrom
   
    
    

    


    var toMorse = {};
    
data.forEach((key, i) => toMorse[key] = morseData[i]);
    setFormData(prevFormData=>{
      let output = ""
    
      const input = value.toLowerCase()

      for (let i = 0; i < input.length; i++) {

        var letter = input[i]

        output += toMorse[letter]
}
      
      return{
        ...prevFormData,
        [name]: output
      }
    })
  }
  
  
  
  return(
    <div>
      
      <h1 style = {{color:textColor}} className="strong">{props.title}:</h1>
      <p style = {{color:textColor}}>{props.description}</p>

      <form>

        <label style = {{color:textColor}} htmlFor="morse">Enter English ({props.exception})</label>
        <input
          type="text"
          placeholder='English to Morse Code'
          onChange={handleChange}
          name="morse"
          
        />

       
      </form>

      <h1 style = {{color:textColor}}>{props.title}: {formData.morse}</h1>
     

    </div>

  )
}