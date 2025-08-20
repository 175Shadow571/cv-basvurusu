import "../styles/header.css"
import { useNavigate } from "react-router-dom"

function Button({name,
    id,
    onClick = null,
    className="button_menu button_menuNav",
    tabIndex = 0
}){
    return <button 
    id={id}
    className={className}
    onClick={onClick}
    tabIndex={tabIndex}
    > {name} </button>
}

export default function Header({menuAcik, toggleMenu}){
    const navigate = useNavigate()
   

    return(
        <header>
            <nav id="nav" className={`menuBar ${menuAcik ? "navAc" : ""}`} aria-label="Ana Menü" >

                <Button 
                name="Menü"
                id="button_menu"
                className="button_menuBar" 
                onClick={toggleMenu}/>
                


                <Button 
                name="Yeni cv oluştur" 
                id="button_yeniCv" 
                tabIndex={menuAcik ? 0 : -1} 
                onClick={()=> navigate("/cvOlustur/cvDuzenle")}
                />

                <Button 
                name="Cv'ler" 
                id="button_cvler" 
                tabIndex={menuAcik ? 0 : -1}
                onClick={()=> navigate("/cvOlustur/Cvler")}
                />

                <Button 
                name="Son cv'yi düzenle" 
                id="button_sonCvyiDuzenle" 
                tabIndex={menuAcik ? 0 : -1}
                />

                <Button 
                name="Özel sayfa düzeni" 
                id="button_ozelSayfaDuzeni" 
                tabIndex={menuAcik ? 0 : -1}
                />

            </nav>
        </header>
    )
}