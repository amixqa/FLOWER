import React from 'react'
import './bloom.css'
import postt from '../../assets/post.png'

function Bloom() {
  return (
    <div className='post'>
      <div className="text-post">
        <h1>НАШИ ПОСТАВЩИКИ</h1>
      </div>
      <div className="foofo">
        <img src={postt} alt="" />
      </div>
    </div>
  )
}

export default Bloom