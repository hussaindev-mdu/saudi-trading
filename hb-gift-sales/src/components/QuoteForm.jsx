import { useEffect, useState } from 'react'
import { categories } from '../data/categories'
import { config } from '../config'
import Icon from './Icon'

const draftKey = 'hb-gift-sales-quote-draft'
const emptyForm = {
  name: '',
  company: '',
  phone: '',
  email: '',
  product: '',
  quantity: '',
  details: '',
}

function readDraft() {
  try {
    const saved = window.localStorage.getItem(draftKey)
    if (!saved) return emptyForm
    const parsed = JSON.parse(saved)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new TypeError('Saved quote draft is not an object.')
    }
    return { ...emptyForm, ...parsed }
  } catch (error) {
    console.warn('Unable to load the saved quote draft.', error)
    return emptyForm
  }
}

function buildRequest(form) {
  return [
    'Wholesale quote request',
    '',
    `Name: ${form.name}`,
    `Company: ${form.company || 'Not provided'}`,
    `Phone / WhatsApp: ${form.phone || 'Not provided'}`,
    `Email: ${form.email || 'Not provided'}`,
    `Product type: ${form.product || 'Not specified'}`,
    `Quantity: ${form.quantity || 'Not specified'}`,
    '',
    'Details:',
    form.details || 'No additional details',
  ].join('\n')
}

export default function QuoteForm() {
  const [form, setForm] = useState(readDraft)
  const [requestText, setRequestText] = useState('')
  const [formError, setFormError] = useState('')
  const [copyMessage, setCopyMessage] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(draftKey, JSON.stringify(form))
    } catch (error) {
      console.warn('Unable to save the quote draft.', error)
    }
  }, [form])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) {
      setFormError('Please enter your name.')
      return
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setFormError('Please add at least one way for us to reach you: phone or email.')
      return
    }
    setRequestText(buildRequest(form))
    setCopyMessage('')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(requestText)
      setCopyMessage('Request copied to clipboard.')
    } catch (clipboardError) {
      try {
        const textArea = document.createElement('textarea')
        textArea.value = requestText
        textArea.setAttribute('readonly', '')
        textArea.style.position = 'fixed'
        textArea.style.opacity = '0'
        document.body.appendChild(textArea)
        textArea.select()
        const copied = document.execCommand('copy')
        textArea.remove()
        setCopyMessage(copied ? 'Request copied to clipboard.' : 'Copy was not available. Select and copy the request text above.')
      } catch (fallbackError) {
        console.warn('Clipboard copy was unavailable.', clipboardError, fallbackError)
        setCopyMessage('Copy was not available. Select and copy the request text above.')
      }
    }
  }

  const mailSubject = `Wholesale quote request – ${form.company.trim() || form.name.trim()}`
  const mailto = `mailto:${config.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(requestText)}`
  const whatsappNumber = config.whatsapp.replace(/\D/g, '')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(requestText)}`

  return (
    <div className="quote-form-wrap">
      {requestText ? (
        <div aria-live="polite" className="success-panel">
          <div className="success-heading">
            <span className="success-icon"><Icon name="check" size={20} /></span>
            <div><h3>Your request is ready</h3><p>Choose how you’d like to send it to our team.</p></div>
          </div>
          <pre className="request-preview">{requestText}</pre>
          <div className="success-actions">
            <a className="button button--gold" href={mailto}><Icon name="mail" size={18} /> Open in email app</a>
            <button className="button button--outline-dark" onClick={handleCopy} type="button"><Icon name="copy" size={18} /> Copy text</button>
            {config.whatsapp && <a className="button button--whatsapp" href={whatsappUrl} rel="noreferrer" target="_blank">Send on WhatsApp</a>}
          </div>
          {copyMessage && <p aria-live="polite" className="form-status">{copyMessage}</p>}
          <button className="text-button" onClick={() => setRequestText('')} type="button">Edit your request</button>
        </div>
      ) : (
        <form className="quote-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="form-field">
              <span>Name <span className="required-mark">*</span></span>
              <input autoComplete="name" name="name" onChange={updateField} required value={form.name} />
            </label>
            <label className="form-field">
              <span>Company</span>
              <input autoComplete="organization" name="company" onChange={updateField} value={form.company} />
            </label>
            <label className="form-field">
              <span>Phone / WhatsApp</span>
              <input autoComplete="tel" name="phone" onChange={updateField} placeholder="+966" type="tel" value={form.phone} />
            </label>
            <label className="form-field">
              <span>Email</span>
              <input autoComplete="email" name="email" onChange={updateField} type="email" value={form.email} />
            </label>
            <label className="form-field">
              <span>Product type</span>
              <select name="product" onChange={updateField} value={form.product}>
                <option value="">Select a category</option>
                {categories.map((category) => <option key={category.title} value={category.title}>{category.title}</option>)}
                <option value="Mixed / several items">Mixed / several items</option>
              </select>
            </label>
            <label className="form-field">
              <span>Quantity</span>
              <input inputMode="numeric" name="quantity" onChange={updateField} value={form.quantity} />
            </label>
            <label className="form-field form-field--full">
              <span>Details</span>
              <textarea name="details" onChange={updateField} placeholder="Share your idea, logo or artwork needs, delivery location and timing." rows="4" value={form.details} />
            </label>
          </div>
          <p className="form-helper">Name and at least one contact method (phone or email) are required.</p>
          {formError && <p aria-live="assertive" className="form-error" role="alert">{formError}</p>}
          <button className="button button--gold form-submit" type="submit">Prepare my quote request <Icon name="arrow" size={18} /></button>
        </form>
      )}
    </div>
  )
}
