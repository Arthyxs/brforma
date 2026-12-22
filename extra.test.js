import test from 'node:test'
import assert from 'node:assert/strict'
import * as v from './index.js'

const vectors = {
  placa: [['ABC-1234','abc1d23','ABC1234'],['ABC-1D23','AAA123']],
  uf: [['DF','sp'],['BR','XX']],
  telefone: [['+55 (11) 91234-5678','2123456789'],['119123456','(11 912345678']],
  uuid: [['12345678-abcd-4000-8000-123456789abc'],['1234','12345678-abcd-4000-8000-123456789abz']],
  dataBR: [['29/02/2000','31/12/2026'],['29/02/1900','31/04/2025','00/01/2022','01/13/2023','01/01/0000']],
  gtin: [['96385074','036000291452','4006381333931','10012345000017'],['96385073','00000000','4006381333932']],
  isbn: [['0-306-40615-2','978-0-306-40615-7','080442957X'],['4006381333931','0306406153']],
  issn: [['0378-5955','2434-561X'],['03785956','X3785955']],
  imei: [['490154203237518'],['490154203237517','000000000000000']]
}
for (const [name,[good,bad]] of Object.entries(vectors)) test(name,()=>{
  for (const x of good) assert.equal(v[name](x),true,x)
  for (const x of [...bad,undefined,null,{},true,1,[], '',good[0]+' ']) assert.equal(v[name](x),false,String(x))
})
