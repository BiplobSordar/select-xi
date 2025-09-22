

import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Players from './components/Players.jsx'
import Footer from './components/Footer.jsx'
import toast, { Toaster } from 'react-hot-toast';
import { useState } from 'react'

function App() {
  const [totalBalance, setTotalBalance] = useState(6000000)

  const calculateBalance = (player, operation) => {
    if (!player) return;

    if (operation === "ADD") {
      if (player.price <= totalBalance) {
        setTotalBalance((prev) => prev - Number(player.price));
        return true
      } else {
        toast.error("You do not have enough money to buy this player!");
        return false
      }
    }

    if (operation === "MINUS") {
      setTotalBalance((prev) => prev + Number(player.price));
      return true
    }
  };



  return (
    <div className='container  mx-auto bg-[#ffffff]'>
      <Navbar balance={totalBalance} />
      <Hero />
      <Players calculate={calculateBalance} />
      <Footer />
      <Toaster />
    </div>
  )
}

export default App
