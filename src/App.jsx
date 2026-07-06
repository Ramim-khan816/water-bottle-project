import './App.css'
import Bottles from './components/Bottles/Bottles'
import { Suspense } from 'react'

const bottlesPromise = fetch('./bottle.json').then(res => res.json())


function App() {
   

  return (
    <>
          <div className='app-card'>
            <h1>Buy some water Bottle</h1>
           <Suspense fallback={<h3>wait for finishing</h3>}>
               
               <Bottles bottlesPromise={bottlesPromise}>

               </Bottles>

           </Suspense>
          </div>
       
    </>
  )
}

export default App
