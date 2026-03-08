import data from '../src/etsy.json';
import './App.css';
import Listing from '../src/components/Listing';

import './App.css'

function App() {
  
  return (
    <>
      <Listing items={data} />
    </>
  )
}

export default App
