import { useFejlecGorgetes } from "../hooks/gorgetes";


export default function FoOldal() {
    const gorgetes = useFejlecGorgetes(40);
  return (
    <>
    <section className="fejlec">
        <header className={`Header ${gorgetes? "gorgetett" : ""}`}>
            <img src="./képek/Canva - logo kicsi.png" alt="NévKép" className="fejleckep" />
            <div className="gombok">
                <a href="#referenciamunkak" className="referenciakepek">Referencia képek</a>
                <a href="#arajanlatkeres" className="arajanlatgomb">Árajánlatot kérek</a>
                <a href="#rex" className="rexgomb">Rex Biztonsági szolgálat</a>
            </div>
            <div className="TelefonGomb">
                <a href="#telefonhivas" className="azonnalihivas"><p className="hivjonmost">Hívjon most</p><p className="telefonszam">06 30 908 9158</p></a>
            </div>
        </header>
        <div className={`emergency ${gorgetes ? "rejtett" : ""}`}>
            <span className="emergency-text"> 
                <strong>Vészhelyzet?  </strong>
                Nincs áram a házban, szikrázik égett szagot érez? 1-2 órán belül a helyszínen vagyok.
            </span>
            <a className="emergencygomb" href="folyamatban">Azonnali hívás</a>
        </div>
    </section>
    <section className="fooldal">
        <div className="szoveg">
            <h1 className="focimVillany">
                Mert 
                <em className="avillany"> az áram</em>
                <br />
                nem gyerekjáték, szakemberre kell bízni
            </h1>
            <p className="leiras">Egy rosszul bekötött aljzat, egy régi biztosítéktábla vagy barkácsolt kötés könnyen okozhat áramkimaradást, zárlatot, áramütést vagy akár tüzet is. A Pataki Works-nél lakossági és céges villanyszerelést, érthető egyeztetést és a Rex Biztonsági Szolgálatot is megtalálod — precízen, előírás szerint, mintha a saját otthonunkban dolgoznánk.</p>
           
        </div>
        <div className="Fokepdiv"> 
            <img src="./Referencia fotók/Főkép.jpg" alt="Főkép" className="fokep" />
            <p className="fokepleirasa">A munkát minden esetben szabványosan és bemérve adok át, a találgatás helyett pontos műszeres vizsgálattal dolgozok.</p>
        </div>
    </section>
    </>
  ) 
} 