import { useEffect, useRef, useState } from 'react'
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
  logo: '',
  city: '',
  date: '',
  details: '',
}

const logoOptions = ['Yes — add our logo', 'No logo needed', 'Not sure yet']

// Message shown wherever customers might want to send artwork (no upload field by design).
function LogoNote() {
  const whatsapp = config.whatsapp.replace(/\D/g, '')
  return (
    <p className="form-logo-note">
      <Icon name="copy" size={16} />
      <span>Have a logo or artwork? After sending your enquiry, share it with us on {config.whatsapp ? <a href={`https://wa.me/${whatsapp}`} rel="noreferrer" target="_blank">WhatsApp</a> : 'WhatsApp'} or by <a href={`mailto:${config.email}`}>email</a>.</span>
    </p>
  )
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

function clearDraft() {
  try {
    window.localStorage.removeItem(draftKey)
  } catch (error) {
    console.warn('Unable to clear the saved quote draft.', error)
  }
}

function buildRequest(form) {
  return [
    'Wholesale quote request',
    '',
    `Name: ${form.name}`,
    `Company: ${form.company || 'Not provided'}`,
    `WhatsApp number: ${form.phone || 'Not provided'}`,
    `Business email: ${form.email || 'Not provided'}`,
    `Product category: ${form.product || 'Not specified'}`,
    `Quantity: ${form.quantity || 'Not specified'}`,
    `Logo customisation: ${form.logo || 'Not specified'}`,
    `Delivery city: ${form.city || 'Not specified'}`,
    `Required by: ${form.date || 'Not specified'}`,
    '',
    'Details:',
    form.details || 'No additional details',
  ].join('\n')
}

function subjectFor(form) {
  return `Wholesale quote request – ${form.company.trim() || form.name.trim()}`
}

// Sends the request to Formspree, which emails it to the business inbox.
async function sendToFormspree(form, honeypot) {
  const payload = {
    _subject: subjectFor(form),
    name: form.name.trim(),
    company: form.company.trim() || 'Not provided',
    phone: form.phone.trim() || 'Not provided',
    product: form.product || 'Not specified',
    quantity: form.quantity.trim() || 'Not specified',
    logo_customisation: form.logo || 'Not specified',
    delivery_city: form.city.trim() || 'Not specified',
    required_by: form.date || 'Not specified',
    details: form.details.trim() || 'No additional details',
    _gotcha: honeypot,
  }
  // Formspree uses the `email` field as the reply-to address, so only send it when given.
  if (form.email.trim()) payload.email = form.email.trim()

  // Sent as form data (not JSON) so the browser makes a single simple request with no CORS preflight.
  const body = new FormData()
  Object.entries(payload).forEach(([key, value]) => body.append(key, value))
  const response = await fetch(`https://formspree.io/f/${config.formspreeId}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
  })
  if (!response.ok) {
    const data = await response.json().catch(() => null)
    const message = data?.errors?.map((error) => error.message).join(' ') || `Formspree responded with ${response.status}.`
    throw new Error(message)
  }
}

export default function QuoteForm({ headingLevel: PanelHeading = 'h3' }) {
  const [form, setForm] = useState(readDraft)
  // idle → sending → sent | fallback (manual email / WhatsApp / copy)
  const [status, setStatus] = useState('idle')
  const [sentName, setSentName] = useState('')
  const [requestText, setRequestText] = useState('')
  const [formError, setFormError] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const honeypotRef = useRef(null)
  // Earliest selectable "required by" date; computed once per visit.
  const [today] = useState(() => new Date().toISOString().slice(0, 10))

  useEffect(() => {
    if (status === 'sent') return
    try {
      window.localStorage.setItem(draftKey, JSON.stringify(form))
    } catch (error) {
      console.warn('Unable to save the quote draft.', error)
    }
  }, [form, status])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setFormError('')
  }

  const showManualOptions = (notice = '') => {
    setRequestText(buildRequest(form))
    setFormError(notice)
    setCopyMessage('')
    setStatus('fallback')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    if (!form.name.trim()) {
      setFormError('Please enter your name.')
      return
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setFormError('Please add at least one way for us to reach you: WhatsApp number or business email.')
      return
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError('Please check your email address — it doesn’t look complete.')
      return
    }

    if (!config.formspreeId) {
      showManualOptions()
      return
    }

    setStatus('sending')
    setFormError('')
    try {
      await sendToFormspree(form, honeypotRef.current?.value || '')
      setSentName(form.name.trim())
      setForm(emptyForm)
      clearDraft()
      setStatus('sent')
    } catch (error) {
      console.warn('Formspree submission failed.', error)
      showManualOptions('We couldn’t send your request automatically. Please send it using one of the options below — your details are already filled in.')
    }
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

  const mailto = `mailto:${config.email}?${config.altEmail ? `cc=${encodeURIComponent(config.altEmail)}&` : ''}subject=${encodeURIComponent(subjectFor(form))}&body=${encodeURIComponent(requestText)}`
  const whatsappNumber = config.whatsapp.replace(/\D/g, '')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(requestText)}`

  if (status === 'sent') {
    return (
      <div className="quote-form-wrap">
        <div aria-live="polite" className="success-panel" role="status">
          <div className="success-heading">
            <span className="success-icon"><Icon name="check" size={20} /></span>
            <div>
              <PanelHeading>Thank you{sentName ? `, ${sentName}` : ''} — your request is on its way</PanelHeading>
              <p>Our team has received your details and will get back to you shortly with suitable products and pricing.</p>
            </div>
          </div>
          <LogoNote />
          <div className="success-actions success-actions--sent">
            {config.whatsapp && <a className="button button--whatsapp" href={`https://wa.me/${whatsappNumber}`} rel="noreferrer" target="_blank">Need it sooner? Chat on WhatsApp</a>}
          </div>
          <button className="text-button" onClick={() => setStatus('idle')} type="button">Send another request</button>
        </div>
      </div>
    )
  }

  return (
    <div className="quote-form-wrap">
      {status === 'fallback' ? (
        <div aria-live="polite" className="success-panel">
          <div className="success-heading">
            <span className="success-icon"><Icon name={formError ? 'mail' : 'check'} size={20} /></span>
            <div><PanelHeading>{formError ? 'Send your request directly' : 'Your request is ready'}</PanelHeading><p>{formError || 'Choose how you’d like to send it to our team.'}</p></div>
          </div>
          <pre className="request-preview">{requestText}</pre>
          <div className="success-actions">
            <a className="button button--gold" href={mailto}><Icon name="mail" size={18} /> Open in email app</a>
            <button className="button button--outline-dark" onClick={handleCopy} type="button"><Icon name="copy" size={18} /> Copy text</button>
            {config.whatsapp && <a className="button button--whatsapp" href={whatsappUrl} rel="noreferrer" target="_blank">Send on WhatsApp</a>}
          </div>
          {copyMessage && <p aria-live="polite" className="form-status">{copyMessage}</p>}
          <button className="text-button" onClick={() => { setStatus('idle'); setFormError('') }} type="button">Edit your request</button>
        </div>
      ) : (
        <form className="quote-form" noValidate onSubmit={handleSubmit}>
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
              <span>WhatsApp number</span>
              <input autoComplete="tel" name="phone" onChange={updateField} placeholder="+966" type="tel" value={form.phone} />
            </label>
            <label className="form-field">
              <span>Business email</span>
              <input autoComplete="email" name="email" onChange={updateField} type="email" value={form.email} />
            </label>
            <label className="form-field">
              <span>Product category</span>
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
            <label className="form-field">
              <span>Logo customisation</span>
              <select name="logo" onChange={updateField} value={form.logo}>
                <option value="">Select an option</option>
                {logoOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            <label className="form-field">
              <span>Delivery city</span>
              <input autoComplete="address-level2" name="city" onChange={updateField} placeholder="e.g. Riyadh, Jeddah" value={form.city} />
            </label>
            <label className="form-field">
              <span>Required by</span>
              <input min={today} name="date" onChange={updateField} type="date" value={form.date} />
            </label>
            <label className="form-field form-field--full">
              <span>Additional requirements</span>
              <textarea name="details" onChange={updateField} placeholder="Colours, packaging, budget or anything else we should know." rows="4" value={form.details} />
            </label>
            {/* Spam trap: hidden from people, bots fill it in and Formspree discards those. */}
            <input aria-hidden="true" autoComplete="off" className="form-honeypot" name="_gotcha" ref={honeypotRef} tabIndex={-1} />
          </div>
          <LogoNote />
          <p className="form-helper">Name and at least one contact method (WhatsApp number or business email) are required.</p>
          {formError && <p aria-live="assertive" className="form-error" role="alert">{formError}</p>}
          <button aria-busy={status === 'sending'} className="button button--gold form-submit" disabled={status === 'sending'} type="submit">
            {status === 'sending' ? <><span aria-hidden="true" className="button-spinner" /> Sending your request…</> : <>{config.formspreeId ? 'Send my quote request' : 'Prepare my quote request'} <Icon name="arrow" size={18} /></>}
          </button>
        </form>
      )}
    </div>
  )
}
