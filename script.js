const form = document.querySelector('#form');
const lista = document.getElementById('lista-gastos');
const total = document.getElementById('total');
const categoriaItem = document.getElementById('categoriaItem');
const categoriaFiltro = document.getElementById('categoriaFiltro');

let gastos = JSON.parse(localStorage.getItem('gastos')) || [];

renderizar();

// Adicionar gasto
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const descricao = document.getElementById('descricao').value.trim();
  const valor = parseFloat(document.getElementById('valor').value);
  const categoria = categoriaItem.value;

  if (!descricao || isNaN(valor)) return;

  gastos.push({ id: Date.now(), descricao, valor, categoria });
  salvar();
  renderizar();
  form.reset();
});

// Filtrar lista por categoria
categoriaFiltro.addEventListener('change', renderizar);

// Salvar no localStorage
function salvar() {
  localStorage.setItem('gastos', JSON.stringify(gastos));
}

// Renderizar lista
function renderizar() {
  const filtro = categoriaFiltro.value;
  const filtrados = filtro === 'Todos' ? gastos : gastos.filter(g => g.categoria === filtro);

  lista.innerHTML = filtrados.map(g => `
    <li>
      <span>${g.descricao} (${g.categoria})</span>
      <span>R$ ${g.valor.toFixed(2)}</span>
      <div class="botoes-item">
        <button onclick="editarGasto(${g.id})">✏️</button>
        <button onclick="removerGasto(${g.id})">❌</button>
      </div>
    </li>
  `).join('');

  const soma = filtrados.reduce((acc, g) => acc + g.valor, 0);
  total.textContent = soma.toFixed(2);
}

// Remover gasto
function removerGasto(id) {
  gastos = gastos.filter(g => g.id !== id);
  salvar();
  renderizar();
}

// Editar gasto
function editarGasto(id) {
  const gasto = gastos.find(g => g.id === id);
  if (!gasto) return;

  const novaDescricao = prompt('Nova descrição:', gasto.descricao);
  const novoValor = parseFloat(prompt('Novo valor:', gasto.valor));
  const novaCategoria = prompt('Nova categoria:', gasto.categoria);

  if (novaDescricao && !isNaN(novoValor) && novaCategoria) {
    gasto.descricao = novaDescricao;
    gasto.valor = novoValor;
    gasto.categoria = novaCategoria;
    salvar();
    renderizar();
  }
}