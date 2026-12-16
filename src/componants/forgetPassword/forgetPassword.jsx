import axios from 'axios'
import { useFormik } from 'formik'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
const forgetPassword = () => {
    const navigate = useNavigate();
    const callAPI = async (values) => {
        console.log(values);
        try {
            const {data} = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,values);
            console.log(data);
            navigate("/verify-code")
        } catch (error) {
            console.log(error)
        }
    }
    const validationSchema = Yup.object({
        email: Yup.string().email("Invalid email").required("Email is required")
    })
    const resetEmail = useFormik({
        initialValues: {
            email : "",
        },
        validationSchema,
        onSubmit: callAPI,
    })
  return (
    <div className='form-page'>
      <form onSubmit={resetEmail.handleSubmit}>
        <h1 className="form-title">Enter your email</h1>
        <div className="form-field">
          <label htmlFor="email" className="form-label">email :</label>
          <input value={resetEmail.values.email} type="email" id="email" className="form-input" name="email" placeholder="" onChange={resetEmail.handleChange} onBlur={resetEmail.handleBlur} />
          {resetEmail.errors.email && resetEmail.touched.email && <span className="form-error">{resetEmail.errors.email}</span>}
        </div>
        <button type="submit" className="form-btn">Send Verification code</button>
      </form>
    </div>
  )
}

export default forgetPassword
