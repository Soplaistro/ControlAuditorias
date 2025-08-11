import React, { useRef } from "react";
import "./Inicio.css";
import { useNavigate } from "react-router-dom";
import Marco from '../images/Marco.jpg';
import Jose from '../images/Jose.jpg';
import Lalis from '../images/Lalis.jpg';
import Isa from '../images/Isa.jpg';
import AlanT from '../images/AlanT.jpg';
import JuanR from '../images/JuanR.jpg';
import MariaDe from '../images/MariaDe.jpg';
import Wendy from '../images/Wendy.jpg';
import Bernal from '../images/Bernal.jpg';
import Ferna from '../images/Ferna.jpg';
import Rocio from '../images/Rocio.jpg';
import Noe from '../images/Noe.jpg';
import Mari from '../images/Mari.jpg';
import Beatriz from '../images/Beatriz.jpg';

function Slider({ slidesData }) {
  const sliderRef = useRef();
  const navigate = useNavigate();
  const scrollByAmount = (amount) => {
    sliderRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  const handleVerMas = (nombre) => {
    const rutas = {
      "Marco Antonio Moran Martinez": "/marco",
      "Robles Valenciano Jose Luis": "/jose",
      "Eulalia Luevano Aguayo": "/eulalia",
      "Adame Aguilera Ana Isabel": "/isabel",
      "Alan Torres Barba": "/alan",
      "Juan Ricardo Olvera": "/juan",
      "Sarabia Landeros Maria de Lourde": "/sarabia",
      "Wendy Casillas Muñoz": "/wendy",
      "Bernal Flores Juan de Dios": "/bernal",
      "Esparza Reyes Fernando": "/fernando",
      "Hernández Macias Rocío": "/rocio",
      "Horta Hernandez Noe": "/noe",
      "Sandoval Lopez Maria Guadalupe": "/maria",
      "Navarro Solís Beatriz Adriana": "/beatriz",
    };
    navigate(rutas[nombre]);
  };

  return (
    <div className="slider" style={{ paddingTop: 150 }}>
      <div className="slider__content" ref={sliderRef}>
        {slidesData.map((slide) => (
          <div className="slider__item" key={slide.name} title={slide.name}>
            <img
              className="slider__image"
              src={slide.image}
              alt={slide.name}
              onClick={() => handleVerMas(slide.name)}
            />
            <div className="slider__info">
              <h2>{slide.name}</h2>
              <button onClick={() => handleVerMas(slide.name)}></button>
            </div>
          </div>
        ))}
      </div>

      <div className="slider__nav" style={{ display: "flex", justifyContent: "center" }}>
        <button
          className="slider__nav__button slider__nav__button--active"
          onClick={() => scrollByAmount(-sliderRef.current.offsetWidth)}
        >
          Anterior
        </button>
        <button
          className="slider__nav__button slider__nav__button--active"
          onClick={() => scrollByAmount(sliderRef.current.offsetWidth)}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default function Inicio() {
  const slidesData = [
    { name: "Marco Antonio Moran Martinez", image: Marco },
    { name: "Robles Valenciano Jose Luis", image: Jose },
    { name: "Eulalia Luevano Aguayo", image: Lalis },
    { name: "Adame Aguilera Ana Isabel", image: Isa },
    { name: "Alan Torres Barba", image: AlanT },
    { name: "Juan Ricardo Olvera", image: JuanR },
    { name: "Sarabia Landeros Maria de Lourde", image: MariaDe },
    { name: "Wendy Casillas Muñoz", image: Wendy },
    { name: "Bernal Flores Juan de Dios", image: Bernal },
    { name: "Esparza Reyes Fernando", image: Ferna },
    { name: "Hernández Macias Rocío", image: Rocio },
    { name: "Horta Hernandez Noe", image: Noe },
    { name: "Sandoval Lopez Maria Guadalupe", image: Mari },
    { name: "Navarro Solís Beatriz Adriana", image: Beatriz },
  ];

  return <Slider slidesData={slidesData} />;
}
