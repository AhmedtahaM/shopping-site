import axios from 'axios'
import { useFormik } from 'formik'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup' 
export default function Box() {
  const navigate = useNavigate();
  const [go, setGo] = useState({})
const callApi = async (values) =>{
try{

  const{data} =await axios.put (`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`,values);
  console.log(data);
  navigate("/");
}catch(error){
  console.log(error);
}


}
// const validationSchema = Yup.object({
//   newPassword: Yup.string().min(6, 'Password too short').required('Required'),
//   email: Yup.string().email("Invalid email").required("Email is required")
// });

function validateAllInput(values){
  console.log(values)
  let errors = {};


  let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  let emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/


 
  if(values.email===""){
    errors.email="email is required"
  }else if(!emailRegex.test(values.email)){
    errors.email="Invalid email format"
  }
  if(values.newPassword===""){
    errors.newPassword="password is required"
  }else if(!passwordRegex.test(values.newPassword)){
    errors.newPassword="password should be at least 8 characters long (A) &(numbers) &(a) &(#,&,%)"
  }

   
return errors
}

const resetp = useFormik({
  initialValues :{
    email: '',
    newPassword: '',
  },
  validate:validateAllInput,
  onSubmit:callApi
})



  return (
 <div className='form-page'>
    <h1 className="form-title">reset password</h1>
    <form onSubmit={resetp.handleSubmit}>
        <div className="form-field">
          <label htmlFor="email" className="form-label">email :</label>
          <input type="email" id="email" className="form-input" name="email" placeholder="" onChange={resetp.handleChange} onBlur={resetp.handleBlur} />
          {resetp.errors.email && resetp.touched.email && <span className="form-error">{resetp.errors.email}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="newPassword" className="form-label">password :</label>
          <input type="text" id="newPassword" className="form-input" name="newPassword" placeholder="" onChange={resetp.handleChange} onBlur={resetp.handleBlur} />
          {resetp.errors.newPassword && resetp.touched.newPassword && <span className="form-error">{resetp.errors.newPassword}</span>}
        </div>
        <button className="form-btn" type='submit'>Send code</button>
    </form>
 </div>
  )
}
