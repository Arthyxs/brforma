// Only accept strings. Numeric coercion loses leading zeros.
const matches = (value, pattern) => typeof value === 'string' && pattern.test(value)
const clean = value => value.replace(/[.\/-]/g, '').toUpperCase()

function checkPair(value, weights) {
  let base = value.slice(0, -2)
  for (let i = 0; i < 2; i++) {
    const sum = [...base].reduce((total, c, j) =>
      total + (c.charCodeAt(0) - 48) * weights[j + 1 - i], 0)
    const remainder = sum % 11
    base += remainder < 2 ? 0 : 11 - remainder
  }
  return base === value
}

export function cpf(value) {
  if (!matches(value, /^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/)) return false
  const digits = clean(value)
  return !/^(\d)\1+$/.test(digits) && checkPair(digits, [11,10,9,8,7,6,5,4,3,2])
}

export function cnpj(value) {
  if (!matches(value, /^(?:[a-z0-9]{12}\d{2}|[a-z0-9]{2}\.[a-z0-9]{3}\.[a-z0-9]{3}\/[a-z0-9]{4}-\d{2})$/i)) return false
  const id = clean(value)
  return !/^(\d)\1+$/.test(id) && checkPair(id, [6,5,4,3,2,9,8,7,6,5,4,3,2])
}

export const cep = value => matches(value, /^\d{5}-?\d{3}$/)

export function pixType(value) {
  if (matches(value, /^\d{11}$/) && cpf(value)) return 'cpf'
  if (matches(value, /^\d{14}$/) && cnpj(value)) return 'cnpj'
  if (matches(value, /^\+[1-9]\d{1,14}$/)) return 'phone'
  if (matches(value, /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/)) return 'evp'
  if (matches(value, /^[a-z0-9.!#$%&'*+/=?^_{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/)
      && value.length <= 77 && !/(^\.|\.\.|\.@|@-|-\.)/.test(value)
      && !/(\.-|-$)/.test(value)) return 'email'
  return null
}

function fieldValid(field) {
  const sum = [...field.slice(0, -1)].reverse().reduce((total, digit, i) => {
    const n = Number(digit) * (i % 2 ? 1 : 2)
    return total + (n > 9 ? n - 9 : n)
  }, 0)
  return (sum + Number(field.at(-1))) % 10 === 0
}

export function boleto(value) {
  if (!matches(value, /^(?:\d{44}|\d{47}|\d{5}\.\d{5} \d{5}\.\d{6} \d{5}\.\d{6} \d \d{14})$/)) return false
  let code = value.replace(/[. ]/g, '')
  if (code.length === 47) {
    const fields = [code.slice(0,10), code.slice(10,21), code.slice(21,32)]
    if (!fields.every(fieldValid)) return false
    // Move the general DV, due factor and amount ahead of the free field.
    code = code.slice(0,4) + code.slice(32) + code.slice(4,9)
      + code.slice(10,20) + code.slice(21,31)
  }
  if (code[3] !== '9' || code.startsWith('000')) return false
  const body = code.slice(0,4) + code.slice(5)
  const sum = [...body].reverse().reduce((total, d, i) => total + Number(d) * (2 + i % 8), 0)
  const dv = 11 - sum % 11
  return Number(code[4]) === (dv >= 10 ? 1 : dv)
}

export * from './extra.js'
