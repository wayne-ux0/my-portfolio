import { Logo, Plus, Short } from './card'
import './App.css'

function App() {

  return (
    <>
     <section>
     <div id='free'>
      <ul>
        <button>Plus</button>
        <p>For Begginners and Students</p>
        <h1>Free</h1>
        {Plus.map((item) => (
        <li key={item.id}>{item.name}</li>
        ))}
        <button className='downloadBtn'>Download Now!</button>
      </ul>
    </div>

      <div id='free'>
      <ul className='lu'>
        <button className='pr'>PRO</button>
        <p>For Design Professsionals and Design Teams</p>
        <h1>$49</h1>
        {Logo.map((item) => (
        <li key={item.id}>{item.name}</li>
        ))}
        <button className='down'>Buy Now!</button>
        {/* <button className="ton">Preview in Figma</button> */}
      </ul>
    </div>

<div id='fre'>
      <ul className='oo'>
        <button>Plus</button>
        <p>For Design Professsionals and Design Teams</p>
        <h1>$1999</h1>
        {Short.map((item) => (
        <li key={item.id}>{item.name}</li>
        ))} 
        <button className='dow'>Get In Touch!</button>
      </ul>
    </div>
     </section>
    </>
  )
}

export default App;

import React from 'react'
import subscription from './subscription'

const App = () => {
  return (
    <div>
      <div>
        <h1>Choose what works for you</h1>
        <p>Whether you design alone or with a team, we have a plan that fits your needs,  including custom design items</p>
      </div>
      <div>
        
      </div>
    </div>
  )
}

export default App