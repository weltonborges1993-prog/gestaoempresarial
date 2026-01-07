let caixa = JSON.parse(localStorage.getItem('caixa')||'[]');
let funcionarios = JSON.parse(localStorage.getItem('funcionarios')||'[]');
let materiais = JSON.parse(localStorage.getItem('materiais')||'[]');
let dividas = JSON.parse(localStorage.getItem('dividas')||'[]');

function atualizarDashboard(){
  const totalEntradas = caixa.filter(l=>l.tipo==='entrada').reduce((a,l)=>a+parseFloat(l.valor),0);
  const totalSaidas = caixa.filter(l=>l.tipo==='saida').reduce((a,l)=>a+parseFloat(l.valor),0);
  const saldo = totalEntradas-totalSaidas;
  document.getElementById('totalEntradas').innerText=totalEntradas.toFixed(2);
  document.getElementById('totalSaidas').innerText=totalSaidas.toFixed(2);
  document.getElementById('saldo').innerText=saldo.toFixed(2);

  const totalSalarios = funcionarios.reduce((a,f)=>a+parseFloat(f.salario),0);
  document.getElementById('totalSalarios').innerText=totalSalarios.toFixed(2);

  document.getElementById('totalMateriais').innerText=materiais.length;

  const totalDividas = dividas.reduce((a,d)=>a+parseFloat(d.valor),0);
  document.getElementById('totalDividas').innerText=totalDividas.toFixed(2);

  atualizarGrafico();
}

function atualizarGrafico(){
  const ctx = document.getElementById('graficoPizza').getContext('2d');
  const data={
    labels:['Saldo Caixa','Salários','Materiais','Dívidas'],
    datasets:[{
      data:[
        caixa.filter(l=>l.tipo==='entrada').reduce((a,l)=>a+parseFloat(l.valor),0) -
        caixa.filter(l=>l.tipo==='saida').reduce((a,l)=>a+parseFloat(l.valor),0),
        funcionarios.reduce((a,f)=>a+parseFloat(f.salario),0),
        materiais.length,
        dividas.reduce((a,d)=>a+parseFloat(d.valor),0)
      ],
      backgroundColor:['#2196f3','#ff9800','#4caf50','#f44336']
    }]
  };
  if(window.pizzaChart) window.pizzaChart.destroy();
  window.pizzaChart=new Chart(ctx,{type:'pie',data:data,options:{responsive:true,plugins:{legend:{position:'bottom'}}}});
}

atualizarDashboard();
function sair(){
  sessionStorage.removeItem("logado");
  window.location.href="login.html";
}
