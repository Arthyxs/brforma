import * as validators from './index.js'
const formats = {
  cnpj:['CNPJ numérico ou alfanumérico','12.ABC.345/01DE-35','Máscara opcional e dois dígitos verificadores.'],
  cpf:['CPF','529.982.247-25','Onze dígitos com verificação do par final.'],
  cep:['CEP','01001-000','Oito dígitos com hífen opcional.'],
  boleto:['Boleto bancário','00190500954014481606906809350314337370000000100','Código de 44 ou linha de 47 dígitos em reais. Confira os dígitos verificadores.'],
  pixType:['Chave Pix','dev@example.org','Classificação aproximada de chaves sem máscara.'],
  placa:['Placa brasileira','ABC1D23','Use ABC-1234, ABC1234 ou ABC1D23.'],
  telefone:['Telefone brasileiro','(11) 91234-5678','Inclua DDD e número fixo ou celular. +55 é opcional.'],
  uf:['UF','SP','Sigla de um estado ou do Distrito Federal.'],
  dataBR:['Data brasileira','29/02/2024','Use DD/MM/AAAA com uma data existente.'],
  gtin:['GTIN / EAN / UPC','4006381333931','8, 12, 13 ou 14 dígitos com verificador.'],
  isbn:['ISBN','978-0-306-40615-7','ISBN de 10 ou 13 posições com verificador.'],
  issn:['ISSN','0378-5955','Oito posições com verificador.'],
  imei:['IMEI','490154203237518','Quinze dígitos com verificação de Luhn.'],
  uuid:['UUID','12345678-abcd-4000-8000-123456789abc','Formato hexadecimal 8-4-4-4-12.']
}
const el = id => document.getElementById(id)
const kind = el('kind'), box = el('values')
for (const [key,[title]] of Object.entries(formats)) kind.add(new Option(title,key))
function render(){
  const key = kind.value
  const [,example,rule] = formats[key]
  el('hint').textContent = rule
  el('snippet').textContent = key + "('" + example + "')"
  let total = 0, valid = 0
  const list = el('items')
  list.replaceChildren()
  box.value.split('\n').forEach((value,i)=>{
    if (!value) return
    const result = validators[key](value)
    total++
    if (result) valid++
    const row = document.createElement('div')
    row.className = result ? 'ok' : 'err'
    row.textContent = 'Linha '+(i+1)+(result ? '   ✓ Aceita' : '   × Revisar')+(typeof result==='string' ? ' · '+result : '')
    list.append(row)
  })
  el('summary').textContent = total ? valid+' de '+total+' passaram' : 'Aguardando valores'
  el('detail').textContent = total>valid ? 'Revise a regra do formato e confira se há espaços extras.' : 'Linhas vazias são ignoradas.'
}
function sample(){
  const example = formats[kind.value][1]
  box.value = example+'\n'+(kind.value==='cnpj'?'12.ABC.345/01DE-36':kind.value==='gtin'?'4006381333932':example+'!')
  render()
}
el('sample').onclick = sample
el('clear').onclick = ()=>{ box.value='';render();box.focus() }
kind.onchange = () => {
  el('copied').hidden = true
  render()
}
// Share only the validator name. Never include pasted data in a URL.
el('share').onclick = async () => {
  const url = new URL(location.pathname, location.origin)
  url.hash = kind.value
  const feedback = el('copied')
  try {
    await navigator.clipboard.writeText(url.href)
    feedback.textContent = 'Link do exemplo copiado sem os valores digitados.'
  } catch {
    feedback.textContent = 'Copie o link do exemplo: ' + url.href
  }
  feedback.hidden = false
}
box.oninput = render
const requested = location.hash.slice(1)
if (Object.hasOwn(formats,requested)) kind.value = requested
sample()
