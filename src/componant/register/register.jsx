import{ useEffect, useState } from 'react'
import { useFormik } from 'formik';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Lodar from '../../componants/lodar/lodar';



  function Register() {
    
let navigate= useNavigate();
    const [error, setError] = useState("")
      function handleRegister (values) {
      //call api
      axios .post ("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
     .then((data) =>{ 

      if (data.data.message === "success")
      {
      navigate('/login')
      }
      })
      . catch((error) =>
        setError( error.response.data.message));}




  useEffect(() =>{
    document.title="Register"
    },[]);


    function validateAllInput(values){
      console.log(values)
      let errors = {};
    
      let nameRegex = /^[\p{L}][\p{L} .'-]{2,49}$/u;
      let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
      let emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/
      let phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;
    
      if (values.name ===""){
        errors.name="name is required"
      } else if (!nameRegex.test(values.name)){
        errors.name="name should be 3 to 50 letters"
      }
      if(values.email===""){
        errors.email="email is required"
      }else if(!emailRegex.test(formik.values.email)){
        errors.email="Invalid email format"
      }
      if(values.password===""){
        errors.password="password is required"
      }else if(!passwordRegex.test(values.password)){
        errors.password="password should be at least 8 characters long (A) &(numbers) &(a) &(#,&,%)"
      }
      if(values.rePassword===""){
        errors.rePassword="re-password is required"
      }else if(values.rePassword!==values.password){
        errors.rePassword="re-password is not a valid password";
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
    name:'',
    email:'',
    password:'',
    rePassword:'',
    phone:'',
},
validate:validateAllInput,

onSubmit:handleRegister 

});

let [done ,setDone] = useState(true)

const allIsDone = ()=>
{
  let submitBtn = document.getElementById('submit');
  if(formik.errors.name&& formik.errors.email&& formik.errors.password  &&formik.errors.repassword &&formik.errors.phone==true )  {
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
  }, 5000); 

  return () => clearTimeout(timer);
}, []);


  return (

<div>
    { isVisible?   <Lodar/>  :  
 <section className="form-page">
            <h1 className="form-title">register now</h1>

<form  onSubmit={formik.handleSubmit}>
            <div className="form-field">
                <label htmlFor="name" className="form-label">userName :</label>
                <input type="text" id="name" className="form-input" name="name" placeholder="" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.name}/>
                {formik.errors.name && formik.touched.name &&( <span className='form-error'>
                  {formik.errors.name}
                </span>)}
            </div>
            <div className="form-field">
                <label htmlFor="email" className="form-label">email :</label>
                <input type="email" id="email" className="form-input" name="email" placeholder="" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email}/>
                {formik.errors.email && formik.touched.email &&( <span className='form-error'>
                  {formik.errors.email}
                </span>)}
            </div>
            <div className="form-field">
                <label htmlFor="password" className="form-label">password :</label>
                <input type="password" id="password" className="form-input" name="password" placeholder="" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.password}/>
                {formik.errors.password && formik.touched.password &&( <span className='form-error'>
                  {formik.errors.password}
                </span>)}
            </div>
            <div className="form-field">
                <label htmlFor="rePassword" className="form-label">repassword :</label>
                <input type="password" id="rePassword" className="form-input" name="rePassword" placeholder="" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.rePassword}/>
                {formik.errors.rePassword && formik.touched.rePassword &&( <span className='form-error'>
                  {formik.errors.rePassword}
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
            <button type="submit" id='submit' className={done ? 'form-btn' : 'form-btn form-btn-alt'}>Register</button>
            </form>
        </section>
 }
  </div>
  )
}
export default Register;
