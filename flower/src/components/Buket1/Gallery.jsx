import React from 'react'
import './gallery.css'
import photo1 from '../../assets/vesna.svg'
import photo2 from '../../assets/obsh.png'
import photo3 from '../../assets/mysh.png'

function Gallery() {
    return (
        <div>
            <div className="header1">
                <div className="section1">
                    <img src={photo1} alt="" />
                    <a href=""> УСЛУГИ </a>
                    <a href=""> АКЦИИ </a>
                    <a href=""> КОМПОЗИЦИИ</a>
                    <a href=""> ПОДАРОЧНЫЕ КАРТЫ</a>
                    <a href=""> НАШИ ПАРТНЕРЫ</a>
                    <p> +7 (916) 392 17 77</p>
                </div>
                <div className="section2">
                    <h1> ФЛОРИСТИКА <br />
                        С ДУШОЙ </h1>
                </div>
                <div className="section4">
                </div>
                <div className="section3">
                     <button>  СМОТРЕТЬ РАБОТЫ  </button>
                </div>
                <div className="foto1">
                  <img src={photo2} alt="" /> 
                  <h6> смотреть работы </h6>
                </div>
                <div className="foto2">
                    <img src={photo3} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Gallery