import "../styles/toolbar.css"
import { useNavigate } from "react-router-dom"


function Button({name,
    id,
    onClick = null,
    className="button_menu button_menuTollbar",
    tabIndex = 0
}){
    return <button 
    id={id}
    className={className}
    onClick={onClick}
    tabIndex={tabIndex}
    > {name} </button>
}

export default function Toolbar({menuAcik, toggleMenu}){

    const navigate = useNavigate()

    return(
        <div id="toolbar" aria-label="Düzenleme Araçları" className={`menuBar ${menuAcik ? "navAc" : ""}`}>

            <Button 
            name="Araçlar" 
            id="button_araclar" 
            className="button_menuBar" 
            onClick={toggleMenu}
            />

            <Button 
            name="Sayfayı Düzenle" 
            tabIndex={menuAcik ? 0 : -1}
            onClick={()=> navigate("/cvOlustur/cvDuzenle")}
            />

            <Button 
            name="Sayfa Yapısı" 
            tabIndex={menuAcik ? 0 : -1}
            onClick={() => navigate("/cvOlustur/sayfaYapisi")}
            />

            <Button 
            name="Özel Sayfa Düzeni Oluştur" 
            tabIndex={menuAcik ? 0 : -1}
            onClick={() => navigate("/cvOlustur/sonCvyiDuzenle")}
            />

            <Button 
            className="button_menu button_menuTollbar button_indir"
            name="Sayfa pdf indir" 
            tabIndex={menuAcik ? 0 : -1}
            />

        </div>
    )
}