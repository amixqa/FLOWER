import React from 'react'
import './bloosm.css'
import photo10 from '../../assets/inst.svg'
import photo11 from '../../assets/face.svg'
import photo12 from '../../assets/wats.svg'
import photo13 from '../../assets/vk.svg'

function Bloossm() {
  return (
    <div className='footer'>
        <div className="footer-menu">
            <a href="">Cвадебная флористика</a>
            <a href="">Букеты на любые мероприятия</a>
            <a href="">Букеты невесты</a>
            <a href="">Композиции</a>
            <a href="">Оформление мероприятий</a>
        </div>
        <div className="fotoo">
            <img src={photo10} alt="" />
            <img src={photo11} alt="" />
            <img src={photo12} alt="" />
            <img src={photo13} alt="" />
        </div>
      
    </div>
  )
}

export default Bloossm