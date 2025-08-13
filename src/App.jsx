import './App.css'
import Toolbar from './components/Toolbar'
import Header from './components/Header'
import { useState } from 'react'

function App() {
  const [headerAcik, setHeaderAcik] = useState(false)
  const [toolbarAcik, settoolbarAcik] = useState(false)

  const toogleHader = () =>{
    setHeaderAcik(!headerAcik)
    if(!headerAcik) settoolbarAcik(false)
  }

  const toogleToolbar = ()=>{
    settoolbarAcik(!toolbarAcik)
    if(!toolbarAcik) setHeaderAcik(false)
  }

  return (
    <>
      <Header menuAcik={headerAcik} toggleMenu={toogleHader}/>
      <main>
        <Toolbar menuAcik={toolbarAcik} toggleMenu={toogleToolbar}/>
      </main>
    </>
  )
}

export default App
