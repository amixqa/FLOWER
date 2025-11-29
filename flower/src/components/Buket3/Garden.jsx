import React from 'react'
import './garden.css'
import photo5 from '../../assets/cvety.1.jpg'

function Garden() {
  return (
    <div className='header2'>
      <div className="section5">
        <h1>
          АКЦИОННЫЕ <br />
          ПРЕДЛОЖЕНИЯ
          
        </h1>
        <p>
          При заказе свадебного  предоставляется скидка на <br />
           букет невесты и бутоньерку в размере 30%
        </p>
        <button> ЗАКАЗАТЬ ОФОРМЛЕНИЕ </button>
      </div>
      <div className="foto6">
        <img src={photo5} alt="" />
        <div className="border"></div>
      </div>

      
    </div>
  )
}

export default Garden