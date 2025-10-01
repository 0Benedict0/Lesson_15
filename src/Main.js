
import React, { useState } from "react";
import ModalWindow from "./ModalWindow";

const Main = () => {
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => {
    setShowModal (true); 
    };

    const handleCloseModal = () => {
      setShowModal(false)
    };
  
  return (
    <div>
      <header>
         <div className="menu">
          <a> Про мене </a>
          <a> Послуги </a>
          <a> Портфоліо </a>
          <a> Відгуки </a>
          <a> Гарантії </a>
          </div>
         
             <button onClick= {handleOpenModal} className="btn">Зв`язок</button>
             <ModalWindow show= {showModal} onClose= {handleCloseModal}>
              <h2 style= {{color: "#4824ff", fontSize:"40px"}}>Benedict</h2>
              <p style= {{fontSize: "22px"}}> Ви можете зв'язатися зі мною в телеграмі, <br/> або Інстаграмі 👇</p>
             </ModalWindow>

             <a href="https://t.me/Benedict_00" target="_blank"
                className="icon telegram"/>

             <a href="https://t.me/Benedict_00" target="_blank"
                className="icon instagram"/>
             <div className="switch">
                <div className="theme light"></div>
             </div>
      </header>
      <div className="welkome-block">
        <div className="first-block">
          <h1> Веб-дизайн <span className="title">WorkBenedict</span>
              </h1>
          <h2 style= {{ marginBottom: "7%", marginTop: "7%" }} >
               Створюю <span style= {{color: "#4824ff"}}>кращі</span><br/>
               і <span style={{color: "#4824ff" }}> унікальні </span>
               дизайни <br/> під ваш запит</h2>
          <h3> Займаюсь веб-дизайном<br/>
               на протязі <span style={{ color: "#4824ff"}}>2 років </span></h3>
        </div>
      </div>  
    </div>
  );
};

export default Main;
