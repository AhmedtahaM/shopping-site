import{ useContext, useEffect, useState } from 'react'
import { useFormik } from 'formik';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { acountContext } from '../../Context/AcountContext';
import Lodar from '../../componants/lodar/lodar';





  function Login() {
const  {setToken}    =   useContext(acountContext)
let navigate= useNavigate();
    const [error, setError] = useState("")
      function handleLogin (values) {
      //call api
      axios .post ("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
      .then((data) =>{ 

        if (data.data.message === "success"){
          console.log(data.data.token)
          localStorage.setItem('token', data.data.token);
          setToken(data.data.token)
        navigate('/')
        }
        })
      . catch((error) =>
        setError(error.response.data.message));}




  useEffect(() =>{
    document.title="Login"
    },[]);



    

function validateAllInput(values){
  console.log(values)
  let errors = {};


  let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
  let emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/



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

onSubmit:handleLogin 

});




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
            <h1 className="form-title">login</h1>

<form onSubmit={formik.handleSubmit}>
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
                  {formik.errors.password}</span>)}
            </div>

            {error ? <div className='form-alert'>{error}</div> : null}
            <button type="submit" id='submit' className="form-btn">login</button>

            <Link className='form-link' to="/forget">
            forget your password ?
            </Link>
            </form>

        </section>

 }
  </div>
  )
}
export default Login;

