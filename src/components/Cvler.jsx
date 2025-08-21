import { useEffect, useState } from "react";
import CvSayfaOlusturucu from "./CvSayfaOlusturucu"
import "../styles/cvLer.css"
import img_sil  from "../assets/copKutusu.svg"
import img_kalem from "../assets/kalem.svg"

export default function Cvler(){

    const veri = []
    for(let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i)
        veri.push(JSON.parse(localStorage.getItem(key)))
    }
    
    const [cvLer, setCvler] = useState(veri);
    const [width, setWidth] = useState(window.innerWidth < 450 ? window.innerWidth * 0.8 : (window.innerWidth > 750) ? window.innerWidth * 0.22 : window.innerWidth * 0.4);
    
    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth < 450 ? window.innerWidth * 0.8 : (window.innerWidth > 750) ? window.innerWidth * 0.22 : window.innerWidth * 0.4);      
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize)
        
    }, []);
    
    const cvSil = (id, key) =>{     
        localStorage.removeItem(key)
        setCvler(cvLer.filter(cv => cv.id !== id))    
    } 

    

    return(
        <>
            <div id="div-cvLer">
                {
                    cvLer.length > 0 ? cvLer.map(cv => (
                        <div
                        key={cv.id}
                        className="div-cvSafasi"
                        >
                            <CvSayfaOlusturucu  veri={cv} width={width}/>
                            <div>
                                <button
                                aria-label="Sil"
                                className="button_sil"
                                onClick={()=> cvSil(cv.id,cv.cvIsmi)}
                                ><img src={img_sil} alt="" /></button>
                                <button
                                aria-label="Düzenle"
                                className="button_duzenle"
                                ><img src={img_kalem} alt="" /></button>
                            </div>
                        </div>
                    )) : <CvSayfaOlusturucu  veri={null} width={width}/>
                }
                
            </div>
        </>
    )
}