function login(){
  const user = document.getElementById('user').value;
  const pass = document.getElementById('pass').value;

  // LOGIN SIMPLES (DEPOIS PODE IR PARA BANCO)
  if(user === "admin" && pass === "1234"){
    localStorage.setItem("logado","true");
    window.location.href = "index.html";
  } else {
    alert("Usuário ou senha inválidos");
  }
}
if(user === "admin" && pass === "1234"){
  sessionStorage.setItem("logado","true");
  window.location.href = "index.html";
}

