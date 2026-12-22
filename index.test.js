import test from 'node:test'
import assert from 'node:assert/strict'
import {cpf, cnpj, cep, boleto, pixType} from './index.js'

const line = '00190500954014481606906809350314337370000000100'
const bar = '00193373700000001000500940144816060680935031'
const cases = [
  [cpf, ['52998224725','529.982.247-25'], ['11111111111','52998224724','529.982247-25']],
  [cnpj, ['12.ABC.345/01DE-35','12abc34501de35','04.252.011/0001-10'], ['00000000000000','12ABC34501DE34','12ABC34501DE3A','12ÁBC34501DE35']],
  [cep, ['01001-000','01001000'], ['01001 000','0100100','x01001000']],
  [boleto, [line, bar, '00190.50095 40144.816069 06809.350314 3 37370000000100'], [line+'0',line.slice(1),'0'.repeat(44)]]
]
for (const [fn, good, bad] of cases) {
  test(fn.name, () => {
    for (const v of good) assert.equal(fn(v),true,v)
    for (const v of [...bad, null, undefined, {}, [], 123, '', ' '+good[0]]) assert.equal(fn(v),false,String(v))
  })
}
test('Pix', () => {
  for (const [key,type] of Object.entries({
    '52998224725':'cpf','04252011000110':'cnpj','+5511999999999':'phone',
    'dev+br@example.org':'email','12345678-abcd-4000-8000-123456789abc':'evp'
  })) assert.equal(pixType(key),type)
  for (const v of [null, '529.982.247-25','+0123','x@-a.org','a..b@example.org','a'.repeat(75)+'@a.br','52998224724']) assert.equal(pixType(v),null)
})
test('Reject corrupted field digits and general DV', () => {
  for (const i of [9,20,31,32]) {
    for (let d=0; d<10; d++) {
      if (String(d)!==line[i]) assert.equal(boleto(line.slice(0,i)+d+line.slice(i+1)),false)
    }
  }
})
test('All alternative check pairs for Receita example', () => {
  for (let i=0;i<100;i++) assert.equal(cnpj('12ABC34501DE'+String(i).padStart(2,'0')),i===35)
})
