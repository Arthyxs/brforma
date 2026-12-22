const fits = (s, re) => typeof s === 'string' && re.test(s)

export const placa = s => fits(s, /^[a-z]{3}(?:-?\d{4}|\d[a-z]\d{2})$/i)
export const uf = s => fits(s, /^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$/i)
export const telefone = s => fits(s, /^(?:\+55 ?)?(?:\([1-9]\d\) ?|[1-9]\d)(?:9\d{4}|[2-5]\d{3})-?\d{4}$/)
export const uuid = s => fits(s, /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i)

export function dataBR(s) {
  if (!fits(s, /^\d{2}\/\d{2}\/\d{4}$/)) return false
  const [d,m,y] = s.split('/').map(Number)
  const leap = y%4 === 0 && (y%100 !== 0 || y%400 === 0)
  return y > 0 && d > 0 && d <= [0,31,leap ? 29 : 28,31,30,31,30,31,31,30,31,30,31][m]
}

export function gtin(s) {
  if (!fits(s, /^(?:\d{8}|\d{12,14})$/) || /^0+$/.test(s)) return false
  return [...s].reverse().reduce((n,c,i) => n + Number(c)*(i%2 ? 3 : 1),0)%10 === 0
}

function mod11(s) {
  return !/^0+$/.test(s) && [...s].reduce((n,c,i) =>
    n + (c === 'X' ? 10 : Number(c))*(s.length-i),0)%11 === 0
}

export function isbn(s) {
  if (!fits(s, /^\d(?:[ -]?\d){8}[ -]?[\dX]$|^97[89](?:[ -]?\d){10}$/)) return false
  const digits = s.replace(/[ -]/g,'')
  return digits.length === 10 ? mod11(digits) : gtin(digits)
}

export const issn = s => fits(s, /^\d{4}-?\d{3}[\dX]$/) && mod11(s.replace('-',''))

export function imei(s) {
  if (!fits(s, /^\d{15}$/) || /^0+$/.test(s)) return false
  return [...s].reduce((n,c,i) => {
    const x = Number(c)*(i%2 ? 2 : 1)
    return n + (x>9 ? x-9 : x)
  },0)%10 === 0
}

