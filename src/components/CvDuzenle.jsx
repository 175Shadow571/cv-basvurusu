import { useEffect, useState, useRef} from "react"
import "../styles/cvDuzenle.css"
import CvSayfaOlusturucu from "./CvSayfaOlusturucu"
import img_sil from "../assets/copKutusu.svg"
import img_ok from "../assets/ok.svg"
import img_uzunOk from "../assets/uzunOk.svg"

function BaslikGorunumu({
    className, 
    name, 
    clickButton1,  clickButton2, 
    button1Label = "Sil", button2Label = "Eğitim Alanı Dünzenle (Aç, Kapa)", 
    formAcikmi
}){


    return (
        <div 
        className={`${className} ${!formAcikmi && "formKapali"}`}
        >
            <h3>{name}</h3>

            <div>
                <button 
                 type="button"
                 onClick={clickButton1}
                 aria-label={button1Label}>
                    <img src={img_sil} alt="" />
                </button>

                <button 
                 type="button"
                 onClick={e => clickButton2(e, formAcikmi ? "kapat" : "ac")} 
                 aria-label={button2Label}>
                    <img src={img_ok} alt="" />
                </button>
            </div>
        </div>
    )
}

function InputEgitimlerAlaniOlustur({
    divFormClassName = "div-formEgitim", 
    divBaslikClassName = "div-egitimAcKapaButton",
    alanId,
    functionSil,
    egitim,
    egitimDegistir,
    formAcikmi,
    fomrFunction,
    islem
}){





    return(
        <>
        <BaslikGorunumu 
        className={divBaslikClassName}
        name={egitim.egitimBasligi}
        clickButton1={()=>functionSil(alanId, "sil")}
        clickButton2={fomrFunction}
        formAcikmi={formAcikmi}
        />


        {formAcikmi && <div 
        className={`${divFormClassName} 
        ${(islem === "ac") && "formAc"}
        ${(islem === "kapat") && "formKapat"}
        `}
        onAnimationEnd={()=>fomrFunction(null, islem === "kapat" && "animasyonKapatBitti")}
        >



            <form>
                <div>
                    <label htmlFor="egitimBasligi">Eğitim Alani İçin Başlık Giriniz</label>
                    <input 
                    type="text"
                    id="egitimBasligi"
                    name="egitimBasligi" 
                    value={egitim.egitimBasligi}
                    onChange={e =>egitimDegistir(e.target.name, e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="okulAdi">Okul Adı</label>
                    <input 
                    type="text" 
                    id="okulAdi"
                    name="okulAdi"
                    value={egitim.okulAdi}
                    onChange={e =>egitimDegistir(e.target.name, e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="egitimTarihi">Eğitim Yılınız</label>
                    <input 
                    type="date" 
                    id="egitimTarihi"
                    name="egitimTarihi"
                    value={egitim.egitimTarihi}
                    onChange={e =>egitimDegistir(e.target.name, e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="derece">Derece</label>
                    <input 
                    type="text" 
                    id="derece"
                    name="derece"
                    value={egitim.derece}
                    onChange={e =>egitimDegistir(e.target.name, e.target.value)}
                    />
                </div>
{/*                 <button type="button">Kaydet</button>
                <button type="button" onClick={()=>functionSil(alanId)}>İptal</button> */}
            </form>
        </div>}
        </>
    )
}



function InputDeneyimlerAlaniOlustur({
    divFormClassName = "div-formEgitim", 
    divBaslikClassName = "div-deneyimlerAcKapaButton",
    alanId,
    functionSil,
    deneyim,
    deneyimDegistir,
    formAcikmi,
    fomrFunction,
    islem
}){
    

    return(
    <>
    <BaslikGorunumu 
    className={divBaslikClassName}
    name={deneyim.deneyimAdi}
    clickButton1={()=>functionSil(alanId, "sil")}
    clickButton2={fomrFunction}
    formAcikmi={formAcikmi}
    />
    {formAcikmi && <div 
        className={`${divFormClassName} 
        ${(islem === "ac") && "formAc"}
        ${(islem === "kapat") && "formKapat"}
        `}
        onAnimationEnd={()=>fomrFunction(null, islem === "kapat" && "animasyonKapatBitti")}
    >
        <form>
            <div>
                <label htmlFor="deneyimBasligi">Deneyim İçin Başlık Giriniz</label>
                <input 
                type="text"
                id="deneyimBasligi"
                name="deneyimAdi" 
                value={deneyim.deneyimAdi}
                onChange={e =>deneyimDegistir(e.target.name, e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="deneyimim">Denyiminiz</label>
                <textarea 
                name="deneyimim" 
                id="deneyimim"
                value={deneyim.deneyimim}
                onChange={e =>deneyimDegistir(e.target.name, e.target.value)}
                ></textarea>
            </div>
{/*             <button type="button">Kaydet</button>
            <button type="button" onClick={()=>functionSil(alanId)}>İptal</button> */}
        </form>
    </div>}
    </>
    )
}


export default function CvDuzenle(){

    
    const [cvIsmi, setCvIsmi] = useState("")

    const [kisiselBilgiler, setKisiselBilgiler] = useState({
        isimSoyIsim: "",
        email: "",
        telefon: "",
        adres: ""
    })

    const [egitimler, setEgitimler] = useState([])
    const [deneyimler, setDeneyimler] = useState([])

    function civiIsmiDegistir(e){
        setCvIsmi((e.target.value))
    }

    function kisiselBilgilerDegistir(e){
        const {name, value} = e.target;
        setKisiselBilgiler((onceki) =>({
            ...onceki,
            [name]: value
        }))
    }

    const egitimDegistir = (id, name, value) => {
        setEgitimler(prev => prev.map(e => 
            e.id === id ? {...e, [name]: value} : e
        ));
    }
    const deneyimDegistir = (id, name, value) => {
        setDeneyimler(prev => prev.map(e => 
            e.id === id ? {...e, [name]: value} : e
        ));
    }

    const egitimAlaniEkle = ()=>{        
        const id = Date.now() 
        setEgitimler([...egitimler, {
            id: id,
            egitimBasligi: "Başlık",
            okulAdi: "",
            egitimTarihi: "",
            derece: "",
            formAcikmi: true,
            islem: ""
        }])        
    }
    const deneyimAlaniEkle = ()=>{
        const id = Date.now()
        setDeneyimler([...deneyimler, {
            id: id,
            deneyimAdi: "Başlık",
            deneyimim: "",
            formAcikmi: true,
            islem: ""
        }])

    }
    
    const egitimAlanSil = (id, islem)=>{
        switch (islem) {
            case "sil":
                egitimFormuAcKapa(id, null, "sil")
                break;
        
            default:
                setEgitimler(egitimler.filter(a=> a.id !== id))
                break;
        }
    }
    const deneyimAlanSil = (id, islem)=>{
        switch (islem) {
            case "sil":
                deneyimFormuAcKapa(id, null, islem)
                break;
        
            default:
                setDeneyimler(deneyimler.filter(a=> a.id !== id))
                break;
        }
    }


    const [cv, setCv] = useState()

    useEffect(() =>{
        if(cvIsmi.length < 1) return
        const veri = {cvIsmi,id:Date.now(),kisiselBilgiler, egitimler, deneyimler}
        setCv(veri)

        const handler = setTimeout(()=>{
            localStorage.setItem(cvIsmi, JSON.stringify(veri))            
        },500)


        return () => clearTimeout(handler)
    }, [kisiselBilgiler, egitimler, deneyimler, cvIsmi])


    const egitimFormuAcKapa = (id, e = null, yapilacak)=>{                        
        e?.target.classList.toggle("okAnimasyonu")        
        switch (yapilacak) {
            case "ac":
                setEgitimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, formAcikmi: true, islem: "ac"} 
                    : value
                ))
                break;
        
            case "kapat":
                setEgitimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, islem: "kapat"} 
                    : value
                ))
                break;
            case "animasyonKapatBitti":
                setEgitimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, formAcikmi: false} 
                    : value
                ))
                break;
            case "sil":
                setEgitimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, islem: "sil"} 
                    : value
                ))
                break;
        }
    }

    const deneyimFormuAcKapa = (id, e, yapilacak)=>{
        e?.target.classList.toggle("okAnimasyonu")
        switch (yapilacak) {
            case "ac":
                setDeneyimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, formAcikmi: true, islem: "ac"} 
                    : value
                ))
                break;
        
            case "kapat":
                setDeneyimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, islem: "kapat"} 
                    : value
                ))
                break;
            case "animasyonKapatBitti":
                setDeneyimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, formAcikmi: false} 
                    : value
                ))
                break;
            case "sil":
                setDeneyimler(onceki => onceki.map(value =>
                    value.id === id ? 
                    {...value, islem: "sil"} 
                    : value
                ))
                break;
        }
    }



    const [width, setWidth] = useState(window.innerWidth * 0.8);
    const [divBilgiBoloncugu, setDivBilgiBoloncugu] = useState(true)
    
    useEffect(() => {
        
        const handleResize = () => setWidth(window.innerWidth * 0.8);      
        window.addEventListener("resize", handleResize);

        
        const klavyeTakibi = (e)=>{
            if(e.ctrlKey && e.key === "s"){
                e.preventDefault()
                setDivBilgiBoloncugu(true)
            }   
        }
        window.addEventListener("keydown", klavyeTakibi)
        

        return (
            () => window.removeEventListener("resize", handleResize),
            () => window.removeEventListener("keydown", klavyeTakibi)
        );
    }, []);


    const kaydirilacakYer = useRef(null) 

    const uzunOkTıklandı = () => {
        kaydirilacakYer.current?.scrollIntoView({ behavior: "smooth" })
    }


    return(
        <>
            <div id="sayfaDuzenlemeKısmı" aria-label="Sayfa Düzenleme Kısmı" >
                <div id="div_cvBaslik">
                    <label htmlFor="cvIsmi">Cv İsmi</label> 
                    <input 
                    type="text"
                    id="cvIsmi"
                    name="cvIsmi"
                    value={cvIsmi}
                    onChange={civiIsmiDegistir}
                    placeholder="cv ismi girniz"
                    />
                </div>
                <div id="kisiselBilgiler">
                        <h2>Kişisel Bilgiler</h2>
                    <form>
                        <div>
                            <label htmlFor="isimSoyIsim">Ad Soyad</label>
                            <input 
                            type="text"
                            id="isimSoyIsim" 
                            name="isimSoyIsim" 
                            value={kisiselBilgiler.isimSoyIsim}
                            onChange={kisiselBilgilerDegistir}
                            placeholder="İsminizi ve Soy İsiminizi Giriniz."
                            />
                        </div>
                        <div>
                            <label htmlFor="email">Email</label>
                            <input 
                            type="email" 
                            id="email"
                            name="email"
                            value={kisiselBilgiler.email} 
                            onChange={kisiselBilgilerDegistir}
                            placeholder="Emailinizi Giriniz"
                            />
                        </div>
                        <div>
                            <label htmlFor="telefon">Telefon Numarası</label>
                            <input 
                            type="number" 
                            id="telefon"
                            name="telefon" 
                            value={kisiselBilgiler.telefon} 
                            onChange={kisiselBilgilerDegistir}
                            placeholder="örn: +90536..."
                            />
                        </div>
                        <div>
                            <label htmlFor="adres">Adres</label>
                            <textarea 
                            id="adres"
                            name="adres" 
                            value={kisiselBilgiler.adres}
                            onChange={kisiselBilgilerDegistir}                            
                            ></textarea>
                        </div>

                    </form>
                </div>
                <div id="egitimim" className="egitimVeDeneyimAlanlari">
                    <div>
                        <h2>Eğitimlerim</h2>
                        <button className="button_ekle" onClick={egitimAlaniEkle}>Ekle</button>
                    </div>
                    {egitimler.map((alan)=>(
                        <div 
                        className={`denemyimKapsayici ${alan.islem === "sil" && "formSil"}`} 
                        key={alan.id}
                        onTransitionEnd={()=> alan.islem === "sil" && egitimAlanSil(alan.id)}
                        >

                            <InputEgitimlerAlaniOlustur 
                            alanId={alan.id} 
                            functionSil={egitimAlanSil}
                            egitim={alan}
                            egitimDegistir={(name, value)=> egitimDegistir(alan.id, name, value)}
                            formAcikmi={alan.formAcikmi}
                            fomrFunction={(e, islem) => egitimFormuAcKapa(alan.id, e, islem)}
                            islem={alan.islem}
                            />
                        </div>
                    ))}
                </div>
                <div id="deneyimlerim" className="egitimVeDeneyimAlanlari">
                    <div>
                        <h2>Deneyimlerim</h2>
                        <button className="button_ekle" onClick={deneyimAlaniEkle}>Ekle</button>
                    </div>
                    {deneyimler.map((alan)=>(
                        <div 
                        className={`denemyimKapsayici ${alan.islem === "sil" && "formSil"}`} 
                        key={alan.id}
                        onTransitionEnd={()=> alan.islem === "sil" && deneyimAlanSil(alan.id)}
                        >
                            
                            <InputDeneyimlerAlaniOlustur 
                            alanId={alan.id}
                            functionSil={deneyimAlanSil}
                            deneyim={alan}
                            deneyimDegistir={(name, value) => deneyimDegistir(alan.id, name, value)}
                            formAcikmi={alan.formAcikmi}                           
                            fomrFunction={(e, islem) => deneyimFormuAcKapa(alan.id, e, islem)}
                            islem={alan.islem}
                            />
                        </div>
                    ))}
                </div>


                <div className="div-kaydir">
                    <img 
                    src={img_uzunOk} 
                    alt="Aşşağı Yönde Ok" 
                    onClick={uzunOkTıklandı}
                    />
                </div>


                <div className="div-UyariBoloncugu">
                    <h1>Uyarı</h1>
                    <p>Cv ismi kayıt için önemlidir eğerki kullandığınız isimde başka bir cv var ise ozaman önceki cv kaybolur.</p>
                </div>

                { divBilgiBoloncugu && 
                    <div 
                    className="div-BilgilendirmeBoloncugu"
                    onAnimationEnd={()=>setDivBilgiBoloncugu(false)}
                    >
                        <p>Cv'ler otomatik kayıt edilmektedir.</p>
                    </div>
                }

            </div>
            <div
            ref={kaydirilacakYer}
            >
                    <CvSayfaOlusturucu 
                    veri={cv ? cv : null} 
                    width={width}
                    />
            </div>
        </>
    )
}