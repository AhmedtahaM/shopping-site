import axios from 'axios'
import { useFormik } from 'formik'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import *as yup from 'yup'
export default function Verfycode() {

let navigate =  useNavigate( ) 

  const callapi = async (values) => {
    console.log(values)
    try {
      const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`, values);
      console.log(data)
    navigate('/reset-password')
    } catch (error) {
      console.log(error)
    }

  }

  const validationSchema = yup.object({
    resetCode: yup.string().required("code is required")
  })


  const vrifyCode = useFormik({


    initialValues: {
      resetCode: ''
    },
    validationSchema,
    onSubmit: callapi
  })

  return (
    <div className='form-page'>
      <h1 className="form-title">verification code</h1>
      <form onSubmit={vrifyCode.handleSubmit}>
        <div className="form-field">
          <label htmlFor="resetCode" className="form-label">verification code :</label>
          <input value={vrifyCode.value} type="resetCode" id="resetCode" className="form-input" name="resetCode" placeholder="Verification" onChange={vrifyCode.handleChange} onBlur={vrifyCode.handleBlur} />
          {vrifyCode.errors.resetCode && <span className="form-error">{vrifyCode.errors.resetCode}</span>}
        </div>
        <button className="form-btn" type='submit'>Send code</button>
      </form>
    </div>
  )
}
