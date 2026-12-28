# clima-cli

Mostra o clima de uma cidade direto no terminal.
Feito com Node.js e a API Open-Meteo.

## Como usar

Precisa do Node.js 18 ou mais novo.

```
git clone https://github.com/leninfigueiredo74-dotcom/clima-cli.git
cd clima-cli
```

Depois, rode `node index.js` seguido da cidade:

| Comando | O que faz |
| --- | --- |
| `node index.js` | Mostra o clima de Avaré |
| `node index.js Botucatu` | Busca uma cidade pelo nome |
| `node index.js Itapeva MG` | Cidade e sigla do estado |
| `node index.js "Itapeva, Minas Gerais"` | Estado por extenso (com aspas) |

Informe o estado quando houver mais de uma cidade com o mesmo nome.

## O que ele faz

- Mostra temperatura, céu e chance de chuva
- Aceita a sigla do estado
- Avisa se a cidade não existe ou se falta internet

## O que aprendi

- Entendi melhor como funcionam o Git e o GitHub
- Melhorei minha lógica
- Aprendi o que são APIs e como usá-las
- Aprendi a tratar erros, como cidade inexistente e falta de internet