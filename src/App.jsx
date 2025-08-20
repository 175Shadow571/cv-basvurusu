import './App.css'
import React, {useState, useEffect} from 'react'
import Toolbar from './components/Toolbar'
import Header from './components/Header'
import { Routes, Route, useLocation } from 'react-router-dom'
import CvDuzenle from './components/CvDuzenle'
import Cvler from './components/Cvler'

function App() {
  const [headerAcik, setHeaderAcik] = useState(false)
  const [toolbarAcik, settoolbarAcik] = useState(false)
  const [urlKontrolu, seturlKontrolu] = useState(false)

  const location = useLocation()

  useEffect(()=>{
    if(location.pathname === "/cvOlustur/cvDuzenle") {seturlKontrolu(true)}
    else {seturlKontrolu(false)} 
    setHeaderAcik(false)
    settoolbarAcik(false)
  },[location])
  
  const toogleHeader = () =>{
    setHeaderAcik(!headerAcik)
    if(!headerAcik) settoolbarAcik(false)
  }

  const toogleToolbar = ()=>{
    settoolbarAcik(!toolbarAcik)
    if(!toolbarAcik) setHeaderAcik(false)
  }

  return (
    <>
      <Header menuAcik={headerAcik} toggleMenu={toogleHeader}/>
      <main>
        {urlKontrolu && <Toolbar menuAcik={toolbarAcik} toggleMenu={toogleToolbar}/>}


        <Routes>
          <Route path='/cvOlustur/cvDuzenle' element={<CvDuzenle />}/>
          <Route path='/cvOlustur/Cvler' element={<Cvler/>}/>
        </Routes>
      </main>

      
    </>
  )
}

export default App
