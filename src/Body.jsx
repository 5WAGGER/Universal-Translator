


/*1. In a vanilla JS app, at what point in the form submission
   process do you gather all the data from the filled-out form?
Right before the form is submitted.


2. In a React app, when do you gather all the data from
   the filled-out form?
As the form is being filled out. The data is all held in local state.


3. Which attribute in the form elements (value, name, onChange, etc.)
   should match the property name being held in state for that input?
`name` property.


4. What's different about saving the data from a checkbox element
   vs. other form elements?
A checkbox uses the `checked` property to determine what should
be saved in state. Other form elements use the `value` property instead.


5. How do you watch for a form submit? How can you trigger
   a form submit?
- Can watch for the submit with an onSubmit handler on the `form` element.
- Can trigger the form submit with a button click.*/

import Translator from './Translator'

import ListOfTranslators from "./ListOfTranslators.js"


export default function Body(props){
  
//style = {{backgroundColor:btnColor}}
 //translateToEnglish

  const backgroundColor = props.translateToEnglish ? "#014A53" : "#ffffff"
  
  
  
  return(
    <div className="body-content" style = {{backgroundColor:backgroundColor}}>
      <div className="main">
        <div className="wrapper">
          
          <Translator
            {...ListOfTranslators[0]}
            toEnglish= {props.translateToEnglish}
            
            
            
            />

          <Translator
            {...ListOfTranslators[1]}
            toEnglish= {props.translateToEnglish}
            

            
            />

          <Translator
            {...ListOfTranslators[2]}
            toEnglish= {props.translateToEnglish}
            
            />

          
          
          
        </div>
      </div>
      
      
    </div>
    
  )
}