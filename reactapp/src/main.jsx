import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>


)
// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import React from 'react'
//with jsx
//const myElement = <p>Have a Nice Day</p>
//let myElement =
//<div>
  //<h1>Good Morning</h1>
  //<p>Have a nice day</p>
  //<p>Good Bye</p>
//</div>

//React Fragment (short hand syntx)
// let clsvar = "firstpara"
// let myElement = <p className={clsvar}>Have A nice Day</p>
// let myElement = <p style={{color:"red"}}>have a nice day</p>
// <React.Fragment>
//   <h1>Good Morning</h1>
//   <p>Have a nice day</p>
//   <p>Good Bye</p>
// </React.Fragment>

// createRoot(document.getElementById('root')).render( myElement
  //<StrictMode>
    //<App />
  //</StrictMode>,
