import { useEffect, useState } from "react"
//import { useLocation } from "react-router-dom"
import img_email from "../assets/mail.png"
import img_lokasyon from "../assets/lokasyon.png"
import img_telefon from "../assets/telefon.png" 
import "../styles/cvSayfaOlusturucu.css"


export default function CvSayfaOlusturucu({veri, width}){
    
    const [yeniveri, setYeniVeri] = useState(veri)  

    useEffect(()=>{
        setYeniVeri(veri)
    },[veri])

    if(!yeniveri){
        return <h1> Henüz Kayıt Yok</h1>
    }
    
    const height = (width * 297) / 210
    const fontSize = width / 50
    
    


    


    return (
        <>

        <div 
        className="cvSayfasi" 
        aria-label="Sayfa Görünümü"
        style={{
            width: `${width}px`,
            height: `${height}px`,
            fontSize: `${fontSize}px`
        }}
        >
            <div 
            className="div-kisiselBilgiler"
            style={{
                padding: `${width / 10}px`
            }}
            >
                <h1>{yeniveri.kisiselBilgiler?.isimSoyIsim}</h1>
                <div>
                    <p><img 
                    src={img_email} 
                    alt="mail"
                    style={{
                        width: `${fontSize}px`,
                        marginRight: `${fontSize / 2}px`
                    }} 
                    />{yeniveri.kisiselBilgiler?.email}</p>
                    <p><img 
                    src={img_telefon} 
                    alt="telefon"
                    style={{
                        width: `${fontSize}px`,
                        marginRight: `${fontSize / 2}px`
                    }} 
                    />{yeniveri.kisiselBilgiler?.telefon}</p>
                    <p><img 
                    src={img_lokasyon} 
                    alt="lokasyon"
                    style={{
                        width: `${fontSize}px`,
                        marginRight: `${fontSize / 2}px`
                    }} 
                    />{yeniveri.kisiselBilgiler?.adres}</p>
                </div>
            </div>
            <div
            className="div-egitimler"
            style={{
                margin: `${width / 18}px `
            }}
            >
                <h2>Eğitim</h2>
                {yeniveri.egitimler && yeniveri.egitimler.map( (e) => 
                (
                    <div 
                    key={e.id}
                    style={{
                        gap: `${fontSize / 2}px`,
                        marginTop: `${fontSize * 2}px`
                    }}
                    >
                        <div>
                            <p>{e.egitimTarihi}</p>
                        </div>
                        <div>
                            <h3>{e.okulAdi}</h3>
                            <p>{e.derece}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div
            className="div-deneyimler"
            style={{
                margin: `${width / 18}px `
            }}
            >
                <h2>Deneyim</h2>
                {
                    yeniveri.deneyimler && yeniveri.deneyimler.map((e) =>(
                        <div
                        key={e.id}
                        style={{
                            marginTop: `${fontSize * 2}px`
                        }}
                        >
                            <h3>{e.deneyimAdi}</h3>
                            <p>{e.deneyimim}</p>
                        </div>
                    ))
                }
            </div>
        </div>     
        
        </>
    )
} 