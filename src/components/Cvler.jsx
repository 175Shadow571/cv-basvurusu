import CvSayfaOlusturucu from "./CvSayfaOlusturucu"

export default function Cvler(){


    const cvLer = [];
    for(let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i)
        cvLer.push(JSON.parse(localStorage.getItem(key)))
    }

    return(
        <>
            <CvSayfaOlusturucu veri={cvLer.length > 0 ? cvLer : null} width={300}/>
        </>
    )
}