import './style.css'

const SUPABASE_URL = 'https://nrhzzepttddwvsdqfulw.supabase.co/rest/v1'
const SUPABASE_API_KEY = 'sb_publishable_1MGZRvGDRkKr5QrJAtutJA_QBrf0KOT'

const form = document.getElementById('lead-form')
const nomeInput = document.getElementById('nome')
const dddInput = document.getElementById('ddd')
const telefoneInput = document.getElementById('telefone')
const submitBtn = document.getElementById('submit-btn')
const successMessage = document.getElementById('success-message')
const errorApiMessage = document.getElementById('error-api-message')

dddInput.addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '').slice(0, 2)
})

telefoneInput.addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '').slice(0, 10)
})

function clearErrors() {
  document.querySelectorAll('.error-message').forEach(el => el.textContent = '')
  document.querySelectorAll('input').forEach(el => el.classList.remove('input-error'))
  successMessage.style.display = 'none'
  errorApiMessage.style.display = 'none'
}

function showError(fieldId, message) {
  const errorEl = document.getElementById(fieldId + '-error')
  const inputEl = document.getElementById(fieldId)
  if (errorEl) errorEl.textContent = message
  if (inputEl) inputEl.classList.add('input-error')
}

function validate() {
  let valid = true
  const nome = nomeInput.value.trim()
  const ddd = dddInput.value.trim()
  const telefone = telefoneInput.value.trim()

  if (!nome) {
    showError('nome', 'Informe o nome')
    valid = false
  }

  if (!ddd) {
    showError('telefone', 'Informe o DDD')
    valid = false
  } else if (ddd.length < 2) {
    showError('telefone', 'DDD deve ter 2 digitos')
    valid = false
  }

  if (!telefone) {
    showError('telefone', 'Informe o telefone')
    valid = false
  } else if (telefone.length < 8) {
    showError('telefone', 'Telefone deve ter pelo menos 8 digitos')
    valid = false
  }

  return valid
}

async function submitLead(nome, ddd, telefone) {
  const response = await fetch(`${SUPABASE_URL}/leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_API_KEY,
      'Prefer': 'return=minimal',
    },
    body: JSON.stringify({ nome, ddd, telefone }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    const msg = errorData?.message || `Erro ${response.status}: ${response.statusText}`
    throw new Error(msg)
  }
}

form.addEventListener('submit', async function (e) {
  e.preventDefault()
  clearErrors()

  if (!validate()) return

  const nome = nomeInput.value.trim()
  const ddd = dddInput.value.trim()
  const telefone = telefoneInput.value.trim()

  submitBtn.disabled = true
  submitBtn.textContent = 'Cadastrando...'

  try {
    await submitLead(nome, ddd, telefone)
    successMessage.style.display = 'block'
    form.reset()
    setTimeout(() => { successMessage.style.display = 'none' }, 4000)
  } catch (err) {
    errorApiMessage.textContent = err.message
    errorApiMessage.style.display = 'block'
  } finally {
    submitBtn.disabled = false
    submitBtn.textContent = 'Cadastrar'
  }
})
