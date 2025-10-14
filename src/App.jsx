 

// import { useState } from 'react'
// import './App.css'
// import Header from './Component/Header/Header'
// import Hero from './Component/Main/Hero'
// import Players from './Component/Players/Players';
// import Player from './Component/Player/Player';
// import { ToastContainer } from 'react-toastify';
// import Footer from './Component/Footer/Footer';
// import SelectedPlayer from './Component/SelectedPlayer/SelectedPlayer';
 

// function App() {
//   const [coinAdd,setCoinAdd]= useState(0);
//   const [selectedPlayers ,setSelectedPlayers] = useState([]);
   



//   const handleSelectedPlayers = selectedplayer=>
//   {
//     console.log('Selected players');
//     const newPlayers = [...selectedPlayers,selectedplayer];
//     setSelectedPlayers(newPlayers)

    

//   }
  
//   const handleAddCoin= coin =>{

//     console.log('dsfjuisadfa');
    
//     setCoinAdd(coinAdd+ coin);

//   }

//   return (
//     <>
//         <div className='md:max-w-7xl mx-auto px-15 pt-10 body'>
//           <Header coinAdd={coinAdd} ></Header>
//           <Hero
//           handleAddCoin={handleAddCoin}
          
//           ></Hero>
          

//           <Players 
//           handleSelectedPlayers={handleSelectedPlayers}
//           >


//           </Players>

//            <SelectedPlayer
//            coinAdd={coinAdd} 
//            selectedPlayers={selectedPlayers}
//            >


//            </SelectedPlayer>



//         <ToastContainer></ToastContainer>
         

//         {/* <Footer></Footer> */}


//         </div>
       
//     </>
//   )
// }

// export default App


// import { useState } from 'react';
// import './App.css';
// import Header from './Component/Header/Header';
// import Hero from './Component/Main/Hero';
// import Players from './Component/Players/Players';
// import SelectedPlayer from './Component/SelectedPlayer/SelectedPlayer';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// function App() {
//   const [coinAdd, setCoinAdd] = useState(0);
//   const [selectedPlayers, setSelectedPlayers] = useState([]);

//   const handleSelectedPlayers = (selectedPlayer) => {
//     // Check if player is already selected
//     const isAlreadySelected = selectedPlayers.some(
//       (player) => player.name === selectedPlayer.name
//     );

//     if (isAlreadySelected) {
//       toast.error('Player is already selected!', {
//         position: 'top-center',
//       });
//       return;
//     }

//     // Check if enough coins are available
//     if (coinAdd < selectedPlayer.price) {
//       toast.error('Insufficient coins to select this player!', {
//         position: 'top-center',
//       });
//       return;
//     }

//     // Add player to selectedPlayers and deduct price from coins
//     const newPlayers = [...selectedPlayers, selectedPlayer];
//     setSelectedPlayers(newPlayers);
//     setCoinAdd(coinAdd - selectedPlayer.price);

//     toast.success(`${selectedPlayer.name} has been selected!`, {
//       position: 'top-center',
//     });
//   };

//   const handleAddCoin = (coin) => {
//     setCoinAdd(coinAdd + coin);
//   };

//   return (
//     <>
//       <div className="md:max-w-7xl mx-auto px-15 pt-10 body">
//         <Header coinAdd={coinAdd}></Header>
//         <Hero handleAddCoin={handleAddCoin}></Hero>
//         <Players handleSelectedPlayers={handleSelectedPlayers}></Players>
//         <SelectedPlayer coinAdd={coinAdd} selectedPlayers={selectedPlayers}></SelectedPlayer>
//         <ToastContainer />
//       </div>
//     </>
//   );
// }

// export default App;
import { useState } from 'react';
import './App.css';
import Header from './Component/Header/Header';
import Hero from './Component/Main/Hero';
import Players from './Component/Players/Players';
import SelectedPlayer from './Component/SelectedPlayer/SelectedPlayer';
import Footer from './Component/Footer/Footer';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [coinAdd, setCoinAdd] = useState(0);
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  const handleSelectedPlayers = (selectedPlayer) => {
    // Check if player is already selected
    const isAlreadySelected = selectedPlayers.some(
      (player) => player.name === selectedPlayer.name
    );

    if (isAlreadySelected) {
      toast.error('Player is already selected!', {
        position: 'top-center',
      });
      return;
    }

    // Check if maximum 6 players are already selected
    if (selectedPlayers.length >= 6) {
      toast.error('Cannot select more than 6 players!', {
        position: 'top-center',
      });
      return;
    }

    // Check if enough coins are available
    if (coinAdd < selectedPlayer.price) {
      toast.error('Insufficient coins to select this player!', {
        position: 'top-center',
      });
      return;
    }

    // Add player to selectedPlayers and deduct price from coins
    const newPlayers = [...selectedPlayers, selectedPlayer];
    setSelectedPlayers(newPlayers);
    setCoinAdd(coinAdd - selectedPlayer.price);

    toast.success(`${selectedPlayer.name} has been selected!`, {
      position: 'top-center',
    });
  };

  const handleDeletePlayer = (playerToDelete) => {
    // Remove player from selectedPlayers and refund price
    const updatedPlayers = selectedPlayers.filter(
      (player) => player.name !== playerToDelete.name
    );
    setSelectedPlayers(updatedPlayers);
    setCoinAdd(coinAdd + playerToDelete.price);

    toast.success(`${playerToDelete.name} has been removed!`, {
      position: 'top-center',
    });
  };

  // const handleAddCoin = (coin) => {
  //   setCoinAdd(coinAdd + coin);
  //   toast.success(`Added ${coin.toLocaleString()} coins!`, {
  //     position: 'top-center',
  //   });
  // };
  const handleAddCoin = (coin) => {
    setCoinAdd(coinAdd + coin);
    toast.success(`Added ${coin.toLocaleString()} coins!`, {
      position: 'top-center',
    });
  };

  return (
    <>
      <div className="md:max-w-7xl mx-auto px-4 pt-10">
        <Header coinAdd={coinAdd} />
        <Hero handleAddCoin={handleAddCoin} />
        <Players handleSelectedPlayers={handleSelectedPlayers} selectedPlayers={selectedPlayers} />
        <SelectedPlayer
          coinAdd={coinAdd}
          selectedPlayers={selectedPlayers}
          handleDeletePlayer={handleDeletePlayer}
        />
        <Footer />
        <ToastContainer />
      </div>
    </>
  );
}

export default App;
