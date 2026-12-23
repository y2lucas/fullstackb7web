import './style.css'
import {
  CATEGORIAS,
  NOMES_CATEGORIAS,
  type Categoria,
  type Despesa,
} from './types.ts'

const despesas: Despesa[] = []

const form = document.querySelector<HTMLFormElement>('#form-despesa')!
const tituloInput = document.querySelector<HTMLInputElement>('#titulo')!
const valorInput = document.querySelector<HTMLInputElement>('#valor')!
const categoriaSelect =
  document.querySelector<HTMLSelectElement>('#categoria')!
const listaDespesas =
  document.querySelector<HTMLUListElement>('#lista-despesas')!
const listaVazia = document.querySelector<HTMLElement>('#lista-vazia')!
const totalGeral = document.querySelector<HTMLElement>('#total-geral')!
const contadorDespesas =
  document.querySelector<HTMLElement>('#contador-despesas')!

const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function ehCategoria(valor: string): valor is Categoria {
  return CATEGORIAS.includes(valor as Categoria)
}

function limparErro(campo: HTMLInputElement | HTMLSelectElement) {
  campo.removeAttribute('aria-invalid')
  const erro = document.querySelector<HTMLElement>(`#${campo.id}-erro`)
  if (erro) erro.textContent = ''
}

function mostrarErro(
  campo: HTMLInputElement | HTMLSelectElement,
  mensagem: string,
) {
  campo.setAttribute('aria-invalid', 'true')
  const erro = document.querySelector<HTMLElement>(`#${campo.id}-erro`)
  if (erro) erro.textContent = mensagem
}

function criarItemDespesa(despesa: Despesa) {
  const item = document.createElement('li')
  item.className = 'despesa'

  const conteudo = document.createElement('div')
  conteudo.className = 'despesa__conteudo'

  const titulo = document.createElement('strong')
  titulo.className = 'despesa__titulo'
  titulo.textContent = despesa.titulo

  const categoria = document.createElement('span')
  categoria.className = 'despesa__categoria'
  categoria.textContent = NOMES_CATEGORIAS[despesa.categoria]

  conteudo.append(titulo, categoria)

  const valor = document.createElement('strong')
  valor.className = 'despesa__valor'
  valor.textContent = formatadorMoeda.format(despesa.valor)

  item.append(conteudo, valor)
  return item
}

function atualizarResumo() {
  const total = despesas.reduce((soma, despesa) => soma + despesa.valor, 0)
  totalGeral.textContent = formatadorMoeda.format(total)

  for (const categoria of CATEGORIAS) {
    const totalCategoria = despesas
      .filter((despesa) => despesa.categoria === categoria)
      .reduce((soma, despesa) => soma + despesa.valor, 0)

    const elemento = document.querySelector<HTMLElement>(
      `[data-total-categoria="${categoria}"]`,
    )
    if (elemento) {
      elemento.textContent = formatadorMoeda.format(totalCategoria)
    }
  }
}

function atualizarLista() {
  listaDespesas.replaceChildren(
    ...despesas.map((despesa) => criarItemDespesa(despesa)),
  )
  listaVazia.hidden = despesas.length > 0
  contadorDespesas.textContent = `${despesas.length} ${
    despesas.length === 1 ? 'despesa' : 'despesas'
  }`
}

function validarFormulario() {
  const titulo = tituloInput.value.trim()
  const valor = Number(valorInput.value)
  const categoria = categoriaSelect.value

  limparErro(tituloInput)
  limparErro(valorInput)
  limparErro(categoriaSelect)

  let valido = true

  if (!titulo) {
    mostrarErro(tituloInput, 'Informe um título.')
    valido = false
  }

  if (!valorInput.value || !Number.isFinite(valor) || valor <= 0) {
    mostrarErro(valorInput, 'Informe um valor maior que zero.')
    valido = false
  }

  const categoriaValida = ehCategoria(categoria)
  if (!categoriaValida) {
    mostrarErro(categoriaSelect, 'Selecione uma categoria.')
    valido = false
  }

  if (!valido || !categoriaValida) return null

  return { titulo, valor, categoria }
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault()

  const dados = validarFormulario()
  if (!dados) return

  despesas.push({
    id: crypto.randomUUID(),
    ...dados,
  })

  atualizarLista()
  atualizarResumo()
  form.reset()
  tituloInput.focus()
})

form.addEventListener('input', (evento) => {
  if (
    evento.target instanceof HTMLInputElement ||
    evento.target instanceof HTMLSelectElement
  ) {
    limparErro(evento.target)
  }
})
