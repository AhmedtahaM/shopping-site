import { useEffect } from 'react'
import SliderHome from '../../componants/sliderHome/sliderHome';
import ProdactHome from '../../componants/prodactHome/prodactHome';
import Slider2 from '../../componants/slider2/slider2';
function Home() {
useEffect(() =>{
document.title="Home"
},[]);

  return (
    <div className=' '>
<div>

<Slider2/>
    <SliderHome/>
    <ProdactHome/>
</div>
    </div>
  )
}

export default Home
