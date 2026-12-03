export default function FoOldal() {
  return (
    <>
    <section className="fejlec">
        <header className="Header">
            <img src="./képek/névkép.png" alt="NévKép" />
            <div className="gombok">
                <a href="#referenciamunkak" className="referenciakepek">Referencia képek</a>
                <a href="#arajanlatkeres" className="arajanlatgomb">Árajánlatot kérek</a>
                <a href="#rex" className="rexgomb">Rex Biztonsági szolgálat</a>
            </div>
            <div className="TelefonGomb">
                <a href="#telefonhivas" className="azonnalihivas"><p className="hivjonmost">Hívjon most</p><p className="telefonszam">06 30 908 9158</p></a>
            </div>
        </header>
        <div className="emergency">
            <span className="emergency-text"> 
                <strong>Vészhelyzet?  </strong>
                Nincs áram a házban, szikrázik égett szagot érez? 1-2 órán belül a helyszínen vagyok.
            </span>
            <a className="emergencygomb" href="folyamatban">Azonnali hívás</a>
        </div>
    </section>
    <section className="fooldal">
        <div className="szoveg">
            <p className="cimke">Villanyszerelés</p>
            <h1>Pataki Works</h1>
            <p className="leiras">Lakossági és üzleti villanyszerelési feladatok, átlátható egyeztetés és a Rex Biztonsági Szolgálat.</p>
           
        </div>
    </section>
    </>
  ) 
} 