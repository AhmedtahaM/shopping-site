import axios from "axios"
import { useEffect, useState } from "react"

export default function Brandes() {
  const [dat, setData] = useState([])
  const [selected, setSelected] = useState(null)
 function brands(){
   return  axios.get ('https://ecommerce.routemisr.com/api/v1/brands')
        .then(response=> 
          response
        ).catch(error => error)
    }
    useEffect(() => {
      open()
    }, [])

    
 async function open() {
  let {data} =  await brands()
 setData(data?.data ?? [])
 }

  return (

 <section className="textc">
<div>
  <h1 className=' flex flex-wrap justify-center font-bold text-3xl e pt-5'>
  Brands
  </h1>
</div>
<div className=' flex flex-wrap justify-center p-5 '><div className="b-r1 m-3"></div>
  <div>
    <i className="fa-solid fa-star "></i>
  </div><div className="b-r1 m-3"></div>
</div>

<div className="container1">
    <div className="row1">
{dat?.map((brand, index) => (
<div key={brand._id ?? index} className="md:w-1/4 w-1/2 p-2 sm:p-3 port" onClick={() => setSelected(index)}>
<img src={brand?.image} loading="lazy" className="rounded w-full h-auto" alt={brand?.name} />
</div>
))}
    </div>
</div>

{selected !== null && dat[selected] && (
<div className="bg-black/40 fixed inset-0 flex justify-center items-center z-50" onClick={() => setSelected(null)}>
  <div className="bg-white rounded p-6 mx-4 max-w-lg w-full relative" onClick={(e) => e.stopPropagation()}>
    <button type="button" aria-label="Close" onClick={() => setSelected(null)} className="absolute top-2 end-2 text-lg">
      <i className="fa-solid fa-x"></i>
    </button>
    <div className="flex flex-col items-center gap-4 pt-6">
      <img src={dat[selected]?.image} loading="lazy" className="rounded max-h-64 object-contain" alt={dat[selected]?.name} />
      <div className="text-green-500 font-bold text-xl">{dat[selected]?.name}</div>
    </div>
  </div>
</div>
)}


</section> 


  )
}


{/* <section className="textc">
<div>
  <h1 className=' flex flex-wrap justify-center font-bold text-5xl e pt-5'>
  portfolio component
  </h1>
</div>
<div className=' flex flex-wrap justify-center p-5 '><div className="b-r1 m-3"></div>
  <div>
    <i className="fa-solid fa-star "></i>
  </div><div className="b-r1 m-3"></div>
</div>

<div className="container1">
    <div className="row1">
{dat?.map((data )=>(

<>
<div key={data?.data?._id} className="md:w-1/3 p-5 port " onClick={()=>
setImgOne(true)
}> 
<div className="  relative truncate" >
<div className="lear "> <i className="fa-solid fa-plus text-8xl"></i> </div>
<img src={data?.data?.image} className=' rounded  w-100 truncate  ' alt="Portfolio1" />
</div>

</div>
<div className={imgOne ?'fixed inset-0   flex bg-black bg-opacity-25   backdrop-blur-sm justify-center items-center z-50 ':" hidden" } 
onClick={()=>
  setImgOne(false)
}>
      <img src={data?.data?.image} className="w-40s rounded" alt="" />

      </div>

</>

))}
    </div>
</div>


</section> */}







//hii



// <section className="textc">
//         <div>
//           <h1 className=' flex flex-wrap justify-center font-bold text-5xl e pt-5'>
//           portfolio component
//           </h1>
//         </div>
//         <div className=' flex flex-wrap justify-center p-5 '><div className="b-r1 m-3"></div>
//           <div>
//             <i className="fa-solid fa-star "></i>
//           </div><div className="b-r1 m-3"></div>
//         </div>
      
//         <div className="container1">
//             <div className="row1">

//               <div className="md:w-1/3 p-5 port " onClick={()=>
//                 setImgOne(true)
//               }> 
//                 <div className="  relative truncate" >
//                   <div className="lear "> <i className="fa-solid fa-plus text-8xl"></i> </div>
//                 <img src={Img1} className=' rounded  w-100 truncate  ' alt="Portfolio1" />
//                 </div>
              
//               </div>
            
//             </div>
//         </div>
// {/* model */}
//         <div className={imgOne ?'fixed inset-0   flex bg-black bg-opacity-25   backdrop-blur-sm justify-center items-center z-50 ':" hidden" } 
//         onClick={()=>
//           setImgOne(false)
//         }>
//               <img src={Img1} className="w-40s rounded" alt="" />

//               </div>
      
//         </section>