import foto1 from '../assets/invierno.jpg'
import foto2 from '../assets/mmm.jpg'
import foto3 from '../assets/Cachorro.jpg'
import foto4 from '../assets/selva.jpg'
import Rate from '../components/rate'
import Por from '../components/Por'
import { useState } from 'react'


function Galeria() {

    const [imagenes, setImages] = useState([
        {id:1,src:foto1, rate:0},
        {id:2,src:foto2, rate:0},
        {id:3,src:foto3, rate:0},
        {id:4,src:foto4, rate:0},
        ]);
      const ordenaImagenes = (index, rate) =>{
        const imagenesOrdenadas = [...imagenes]
        imagenesOrdenadas[index].rate = rate
        imagenesOrdenadas.sort((a,b)=>b.rate -a.rate)
        setImages(imagenesOrdenadas)

      }  
    


    return (
        <>
            <div className="galeria">
                {imagenes.map((img,i)=> (
                    <div className = "card1" key={img.id}>
                        <img src={img.src} alt="imagen" className='imagenes'/>
                        <Rate avisaCambio={ordenaImagenes} index={i}/>
                        
                    </div>
                
                ))}
                <Por/>
            </div>
        </>
    )
}

export default Galeria