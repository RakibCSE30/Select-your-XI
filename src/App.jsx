 

import { useState } from 'react'
import './App.css'
import Header from './Component/Header/Header'
import Hero from './Component/Main/Hero'
import Players from './Component/Players/Players';
import Player from './Component/Player/Player';

function App() {
  const [coinAdd,setCoinAdd]= useState(0);
  
  const handleAddCoin= coin =>{

    console.log('dsfjuisadfa');
    
    setCoinAdd(coinAdd+ coin);

  }

  return (
    <>
        <div className='md:max-w-7xl mx-auto px-15 pt-10 body'>
          <Header coinAdd={coinAdd} ></Header>
          <Hero
          handleAddCoin={handleAddCoin}
          
          ></Hero>
          

          <Players></Players>
        </div>
       
    </>
  )
}

export default App
