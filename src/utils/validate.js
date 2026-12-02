// Returns an error message, or '' when the form is valid.
export function validate(form) {
  const missing = [...form.querySelectorAll('[required]')].filter((f) =>
    f.type === 'checkbox' ? !f.checked : !f.value.trim())
  if (missing.length) {
    missing[0].focus()
    return 'Please complete: ' + missing.map((f) => f.dataset.label || f.name).join(', ') + '.'
  }
  const email = form.querySelector('[type=email]')
  if (email && !/^\S+@\S+\.\S+$/.test(email.value)) { email.focus(); return 'Enter a valid email address.' }
  return ''
}
