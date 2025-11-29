import React from 'react'
import './roza.css'
import photo10 from '../../assets/cvetok1.png'
import photo11 from '../../assets/cvetok2.png'
import photo12 from '../../assets/cvetok3.png'
import photo13 from '../../assets/cvetok4.png'
import photo14 from '../../assets/cvetok5.png'


function Roza() {
    return (
        <div>
            <div className="header4">
                <div className="section10">
                    <div className="section11">
                        <img src={photo10} alt="" />
                    </div>
                    <div className="section12"></div>
                    <div className="section13">
                        <h1 className="tema13"> КОМПОЗИЦИИ  И <br />
                           ШЛЯПНЫЕ КОРОБКИ  </h1> 
                        <p className="tema14"> Композиции могут собираться в любой таре: корзинке, шляпной коробке, вазочке
                            <br /> или декоративных ящиках. Их нет необходимости ставить в вазу, как букеты,<br />
                            потому что цветы питаются при помощи специальной флористической губки <br />
                            под названием оазис. <br />
                            Композиции очень удобные для подарка, или оформления мероприятия.</p>
                        <button className="btn5"> ЗАКАЗАТЬ  </button>
                        <div className="fotki">
                            <img src={photo11} alt="" />
                            <img src={photo12} alt="" />
                            <img src={photo13} alt="" />
                            <img src={photo14} alt="" />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Roza