

export default function Header(props){

  const btnColor = props.translateToEnglish ? "#a9e190" :"#767522"

  const btnText = props.translateToEnglish ? "Change to Light Mode" :"Change to Dark Mode"

  const headerColor = props.translateToEnglish ? "#ffffff" :"#eeba0b"

  const textColor = props.translateToEnglish ? "#710000" : "#ffffff"

  

  

  
  return(

    <div className="header"
>
      <header>
        <h2 className="companyName">{props.companyName}</h2>
        

        <div className="header-spacer">
        </div>

        <button onClick={props.handleClick} style = {{backgroundColor:btnColor}}>{btnText}</button>
      </header>
    </div>
  )
}