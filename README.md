# brforma

Validação local de dados brasileiros para formulários e APIs em JavaScript e TypeScript.
Sem dependências, telemetria ou consultas externas. Funciona em navegadores com módulos ES e Node.js 22+.

## Instalação

```sh
npm install https://github.com/Arthyxs/brforma/releases/download/v1.0.0/arthyxs-brforma-1.0.0.tgz
```

```js
import { cpf, cnpj, cep, pixType, boleto } from '@arthyxs/brforma'

cnpj('12.ABC.345/01DE-35') // true
cnpj('12ABC34501DE36')     // false
cpf('529.982.247-25')      // true
cep('01001-000')           // true
pixType('dev@example.org') // 'email'
boleto('00190.50095 40144.816069 06809.350314 3 37370000000100') // true
```

## Contrato

Passe strings para preservar zeros à esquerda. Entradas de outros tipos retornam
`false` ou, para `pixType`, `null`. Espaços extras e máscaras parciais são rejeitados.

| Função | Escopo |
| --- | --- |
| cpf | 11 dígitos, com ou sem máscara. Verifica os dois dígitos e rejeita sequências uniformes. |
| cnpj | 12 caracteres ASCII alfanuméricos e dois dígitos, com ou sem máscara. Aceita minúsculas. Usa o valor ASCII da letra maiúscula menos 48. |
| cep | Formato de oito dígitos com hífen opcional após o quinto. Não verifica se o endereço existe. |
| pixType | Heurística para chaves sem máscara. Retorna cpf, cnpj (somente numérico), phone (prefixo + e 2 a 15 dígitos), email (subconjunto ASCII minúsculo até 77 caracteres), evp (formato UUID minúsculo) ou null. |
| boleto | Cobrança bancária em reais. Aceita código de 44 dígitos ou linha de 47, inclusive com a máscara do exemplo. Confere o DV geral e, na linha, os três DVs de campo. Não cobre contas de consumo de 48 dígitos. |

Um resultado positivo não comprova situação cadastral, titularidade, registro no DICT,
autenticidade ou segurança de pagamento. Confira o beneficiário no banco.
Para migrar um formulário de CNPJ, evite converter a entrada em número ou remover
todos os caracteres não numéricos. Isso descartaria letras válidas.

## Desenvolvimento

Clone o repositório e execute `npm test`. Não é necessário instalar dependências.
Para contribuir, inclua um teste de regressão com dados sintéticos ou exemplos públicos
e cite a especificação quando mudar uma regra. Não publique dados pessoais em issues.

## Referências

- [Receita Federal — CNPJ alfanumérico](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf)
- [Banco Central — DICT](https://bcb.gov.br/content/estabilidadefinanceira/pix/API-DICT.html)
- [Manual de cobrança da Caixa](https://www.crmpr.org.br/uploadAddress/manual_caixa_sigcb%5B2532%5D.pdf)

Licença MIT.
