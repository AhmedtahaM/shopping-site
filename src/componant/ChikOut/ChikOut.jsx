import{ useContext, useEffect, useState } from 'react'
import { useFormik } from 'formik';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Lodar from '../../componants/lodar/lodar';
import { cartContext } from '../../Context/cartContext/cartContext'

function ChikOut() {
      const {removeAll} = useContext (cartContext)
    const [cartId, setCartId] = useState()
    const{getcart ,Online }=  useContext (cartContext)
    async function getTcart(){
        let {data}=  await getcart()

        setCartId(data. cartId);
        }
        
useEffect(() => {
    getTcart()
}, [])
async function remoA () {
    await removeAll();

   
    
     
   }


;
console.log(cartId)


    const [error, setError] = useState("")


    async  function handleChikout (values) {
        
const {data} = await Online(cartId,values);
window.location=data.config.url
    }



  useEffect(() =>{
    document.title="Register"
    },[]);


function validateAllInput(values){
  console.log(values)
  let errors = {};

  let phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;

 


  if(values.phone===""){
    errors.phone="phone is required"
  }else if(!phoneRegex.test(values.phone)){
    errors.phone="phone is not a valid password";
}  

  if(values.city===""){
    errors.city="city is required"
  } 
  if(values.details===""){
    errors.details="details is required"
  } 

  if(values.phone===""){
    errors.phone="phone is required"
  }else if(!phoneRegex.test(values.phone)){
    errors.phone="phone is not a valid password";
}  
return errors
}
let formik=  useFormik({
initialValues:{
    details:'',
    city:'',

    phone:'',
},
validate:validateAllInput,

onSubmit:handleChikout 

});

let [done ,setDone] = useState(true)

const allIsDone = ()=>
{
  let submitBtn = document.getElementById('submit');
  if(formik.errors.name&& formik.errors.email&& formik.errors.password  &&formik.errors.city &&formik.errors.phone==true )  {
    setDone(false)
    submitBtn.removeAttribute('disabled');
    
  } else {
    setDone(true)
  }
}
window.addEventListener('done',allIsDone)


const [isVisible, setIsVisible] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setIsVisible(false);
  }, 1000); 

  return () => clearTimeout(timer);
}, []);


  return (

<div>
    { isVisible?   <Lodar/>  :  
 <section className="form-page">
            <h1 className="form-title">Checkout</h1>

<form  onSubmit={formik.handleSubmit}>
            <div className="form-field">
                <label htmlFor="details" className="form-label">details :</label>
                <input type="text" id="details" className="form-input" name="details" placeholder="" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.details}/>
                {formik.errors.details && formik.touched.details &&( <span className='form-error'>
                  {formik.errors.details}
                </span>)}
            </div>
            <div className="form-field">
                <label htmlFor="city" className="form-label">city :</label>
                <input type="text" id="city" className="form-input" name="city" placeholder="" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.city}/>
                {formik.errors.city && formik.touched.city &&( <span className='form-error'>
                  {formik.errors.city}
                </span>)}
            </div>
            <div className="form-field">
                <label htmlFor="phone" className="form-label">phone :</label>
                <input type="text" id="phone" className="form-input" name="phone" placeholder="" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.phone}/>
                {formik.errors.phone && formik.touched.phone &&( <span className='form-error'>
                  {formik.errors.phone}
                </span>)}
            </div>
            {error ? <div className='form-alert'>{error}</div> : null}
            <button onClick={()=>{remoA()}} type="submit" id='submit' className={done ? 'form-btn' : 'form-btn form-btn-alt'}>Register</button>
            </form>
        </section>
 }
  </div>
  )
}
export default ChikOut;
