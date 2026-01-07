let caixa = JSON.parse(localStorage.getItem('caixa') || '[]');

function carregarCards() {
  const lista = document.querySelector('.lista');
  if(!lista) return;
  lista.innerHTML = '';

  caixa.forEach((l,index) => {
    const card = document.createElement('div');
    card.className = 'card-item';
    card.innerHTML = `
      <h3>${l.tipo.toUpperCase()}</h3>
      <p>Descrição: ${l.descricao}</p>
      <p>Valor: R$ ${parseFloat(l.valor).toFixed(2)}</p>
      <p>Data: ${l.data}</p>
      <div class="acoes">
        <button onclick="editar(${index})">Editar</button>
        <button onclick="apagar(${index})">Apagar</button>
      </div>
    `;
    lista.appendChild(card);
  });
  atualizarDashboardGlobal();
}

function adicionar() {
  const tipo = document.getElementById('tipo').value;
  const descricao = document.getElementById('descricao').value;
  const valor = document.getElementById('valor').value;
  const data = document.getElementById('data').value;

  if(!descricao || !valor || !data){
    alert("Preencha todos os campos!");
    return;
  }

  caixa.push({tipo, descricao, valor, data});
  localStorage.setItem('caixa', JSON.stringify(caixa));

  carregarCards();
  document.getElementById('descricao').value = '';
  document.getElementById('valor').value = '';
  document.getElementById('data').value = '';
  document.getElementById('tipo').value = 'entrada';
}

function apagar(index){
  if(confirm("Deseja apagar este item?")){
    caixa.splice(index,1);
    localStorage.setItem('caixa', JSON.stringify(caixa));
    carregarCards();
  }
}

function editar(index){
  const item = caixa[index];
  const descricao = prompt("Editar descrição:", item.descricao);
  const valor = prompt("Editar valor:", item.valor);
  const data = prompt("Editar data:", item.data);

  if(descricao) item.descricao = descricao;
  if(valor) item.valor = valor;
  if(data) item.data = data;

  localStorage.setItem('caixa', JSON.stringify(caixa));
  carregarCards();
}

// Atualiza dashboard global após alterações
function atualizarDashboardGlobal() {
  if(typeof atualizarDashboard === 'function'){
    atualizarDashboard();
  }
}

// Inicializa ao abrir página
carregarCards();
// Exemplo para cada módulo
function initModulo(nomeModulo){
  let array = JSON.parse(localStorage.getItem(nomeModulo) || '[]');

  function carregarCards(){
    const lista = document.querySelector('.lista');
    if(!lista) return;
    lista.innerHTML = '';
    array.forEach((item,index)=>{
      const card = document.createElement('div');
      card.className='card-item';
      card.innerHTML = `
        <h3>${item.nome||item.tipo.toUpperCase()}</h3>
        ${item.descricao?`<p>Descrição: ${item.descricao}</p>`:''}
        ${item.valor?`<p>Valor: R$ ${parseFloat(item.valor).toFixed(2)}</p>`:''}
        ${item.salario?`<p>Salário: R$ ${parseFloat(item.salario).toFixed(2)}</p>`:''}
        ${item.data?`<p>Data: ${item.data}</p>`:''}
        <div class="acoes">
          <button class="editar" onclick="editar(${index})">Editar</button>
          <button class="apagar" onclick="apagar(${index})">Apagar</button>
        </div>
      `;
      lista.appendChild(card);
    });
    if(typeof atualizarDashboard==='function') atualizarDashboard();
  }

  function adicionar(obj){
    array.push(obj);
    localStorage.setItem(nomeModulo,JSON.stringify(array));
    carregarCards();
  }

  function apagar(index){
    if(confirm("Deseja apagar este item?")){
      array.splice(index,1);
      localStorage.setItem(nomeModulo,JSON.stringify(array));
      carregarCards();
    }
  }

  function editar(index){
    const item=array[index];
    const nome = prompt("Editar nome:", item.nome||item.tipo);
    const valor = prompt("Editar valor:", item.valor||item.salario);
    const data = prompt("Editar data (YYYY-MM-DD):", item.data||'');
    const descricao = prompt("Editar descrição:", item.descricao||'');

    if(nome) item.nome?item.nome=nome:item.tipo=nome;
    if(valor) item.valor?item.valor=valor:item.salario=valor;
    if(data) item.data=data;
    if(descricao) item.descricao=descricao;

    localStorage.setItem(nomeModulo,JSON.stringify(array));
    carregarCards();
  }

  // Expor funções globalmente
  window.adicionarModulo = adicionar;
  window.apagar = apagar;
  window.editar = editar;
  window.carregarCardsModulo = carregarCards;
  carregarCards();
}

// Exemplo: initModulo('caixa'), initModulo('funcionarios'), etc.

function sair(){
  localStorage.removeItem("logado");
  window.location.href="login.html";
}
function sair(){
  sessionStorage.removeItem("logado");
  window.location.href="login.html";
}
