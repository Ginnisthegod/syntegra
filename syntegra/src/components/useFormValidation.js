import { useState } from 'react'

const NAME_REGEX    = /^[a-zA-Z\s'\-\.]+$/
const EMAIL_REGEX   = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MESSAGE_REGEX = /^[a-zA-Z0-9\s.,!?;:()\-'"\n]+$/

export const validators = {
  name:    v => !v.trim()                ? 'Full name is required.'
                : v.trim().length < 2    ? 'Name must be at least 2 characters.'
                : !NAME_REGEX.test(v)    ? 'Name must contain letters only — no numbers or special characters.'
                : '',

  email:   v => !v.trim()               ? 'Email address is required.'
                : !EMAIL_REGEX.test(v)  ? 'Please enter a valid email address (e.g. you@company.com).'
                : '',

  message: v => !v.trim()               ? 'Message is required.'
                : v.trim().length < 10  ? 'Please provide a little more detail (at least 10 characters).'
                : !MESSAGE_REGEX.test(v) ? 'Message contains unsupported characters.'
                : '',

  company: () => '',   // optional — no validation needed

  service: () => '',   // optional dropdown

  linkedin: v => v && v.trim() && !/^https?:\/\/.+/.test(v.trim())
                ? 'Please enter a valid URL starting with http:// or https://'
                : '',
}

export function useFormValidation(initialFields) {
  const [errors, setErrors] = useState({})

  const validate = (field, value) => {
    const rule = validators[field]
    const msg  = rule ? rule(value) : ''
    setErrors(prev => ({ ...prev, [field]: msg }))
    return msg === ''
  }

  const validateAll = (form) => {
    const newErrors = {}
    let valid = true
    Object.keys(form).forEach(field => {
      const rule = validators[field]
      const msg  = rule ? rule(form[field]) : ''
      newErrors[field] = msg
      if (msg) valid = false
    })
    setErrors(newErrors)
    return valid
  }

  const clearErrors = () => setErrors({})

  return { errors, validate, validateAll, clearErrors }
}
