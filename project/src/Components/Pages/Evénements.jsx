import React from 'react'
import CardEvenements from '../Evenements/CardEvenements'
import AjoutEvent from '../Accueil/AjoutEvent'
import Footer from '../Footer'

function Evenements() {
  return (
    <div>
       <div>

       <div className="mx-5">
        <h1 className="text-3xl font-bold mb-4 mt-20 ml-16">Événements</h1>
       <p className="text-[#4D8099] text-lg ml-16">Découvrez les événements clés de l'industrie numérique au Maroc, des conférences aux ateliers, en passant par les rencontres de réseautage. Trouvez les opportunités qui correspondent à vos intérêts et participez pour élargir votre réseau et vos connaissances.</p>
       </div>           
       </div>

            <CardEvenements/>
            <AjoutEvent/>
            <Footer/>


    </div>
  )
}

export default Evenements
