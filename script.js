const form = document.getElementById('form-inscricao');
const btnCancelar = document.getElementById('btn-cancelar');

const inputNascimento = document.getElementById('nascimento');
const inputCpf = document.getElementById('cpf');
const inputEmail = document.getElementById('email');
const inputTelefone = document.getElementById('telefone');

function mostrarErro(input, idErro, mensagem) {
  const containerCampo = input.closest('.campo');
  const spanErro = document.getElementById(idErro);

  containerCampo.classList.add('campo--erro');
  spanErro.textContent = mensagem;
}

function limparErro(input, idErro) {
  const containerCampo = input.closest('.campo');
  const spanErro = document.getElementById(idErro);

  containerCampo.classList.remove('campo--erro');
  spanErro.textContent = '';
}

// 1. VALIDAÇÃO DE DATA DE NASCIMENTO
function validarNascimento() {
  const valor = inputNascimento.value.trim();
  const match = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) {
    mostrarErro(inputNascimento, 'erro-nascimento', 'Insira uma data válida no formato dd/mm/aaaa.');
    return false;
  }

  const dia = parseInt(match[1], 10);
  const mes = parseInt(match[2], 10);
  const ano = parseInt(match[3], 10);

  if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
    mostrarErro(inputNascimento, 'erro-nascimento', 'Insira uma data de nascimento válida.');
    return false;
  }

  const dataInformada = new Date(ano, mes - 1, dia);
  if (
    dataInformada.getFullYear() !== ano ||
    dataInformada.getMonth() !== mes - 1 ||
    dataInformada.getDate() !== dia
  ) {
    mostrarErro(inputNascimento, 'erro-nascimento', 'Essa data não existe no calendário.');
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (dataInformada > hoje) {
    mostrarErro(inputNascimento, 'erro-nascimento', 'A data de nascimento não pode ser no futuro.');
    return false;
  }

  limparErro(inputNascimento, 'erro-nascimento');
  return true;
}

// 2. VALIDAÇÃO DE CPF 
function validarCPF() {
  const cpf = inputCpf.value.replace(/\D/g, '');

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    mostrarErro(inputCpf, 'erro-cpf', 'Insira um CPF válido.');
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9), 10)) {
    mostrarErro(inputCpf, 'erro-cpf', 'Insira um CPF válido.');
    return false;
  }

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(10), 10)) {
    mostrarErro(inputCpf, 'erro-cpf', 'Insira um CPF válido.');
    return false;
  }

  limparErro(inputCpf, 'erro-cpf');
  return true;
}

// 3. VALIDAÇÃO DE E-MAIL 
function validarEmail() {
  const valor = inputEmail.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexEmail.test(valor)) {
    mostrarErro(inputEmail, 'erro-email', 'Insira um e-mail válido.');
    return false;
  }

  limparErro(inputEmail, 'erro-email');
  return true;
}

// 4. VALIDAÇÃO DE TELEFONE 
function validarTelefone() {
  const valor = inputTelefone.value.trim();

  if (/[a-zA-Z]/.test(valor) || /[^0-9()\s-]/.test(valor)) {
    mostrarErro(inputTelefone, 'erro-telefone', 'Insira um número de telefone válido (não use letras).');
    return false;
  }

  const apenasNumeros = valor.replace(/\D/g, '');

  if (apenasNumeros.length !== 10 && apenasNumeros.length !== 11) {
    mostrarErro(inputTelefone, 'erro-telefone', 'Insira um número de telefone válido com DDD.');
    return false;
  }

  limparErro(inputTelefone, 'erro-telefone');
  return true;
}

// ===== MÁSCARAS AUTOMÁTICAS =====

// Máscara de Data: dd/mm/aaaa
inputNascimento.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 8);
  v = v.replace(/(\d{2})(\d)/, '$1/$2');
  v = v.replace(/(\d{2})(\d)/, '$1/$2');
  e.target.value = v;
});

// Máscara de CPF: 000.000.000-00
inputCpf.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  e.target.value = v;
});

// Máscara de Telefone: (00) 00000-0000 ou (00) 0000-0000
inputTelefone.addEventListener('input', (e) => {
  if (/[a-zA-Z]/.test(e.target.value)) {
    return;
  }

  let v = e.target.value.replace(/\D/g, '').slice(0, 11);

  if (v.length > 6) {
    v = v.replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3');
    if (!v.includes('-')) {
      v = v.replace(/^(\d{2})(\d{1,5})/, '($1) $2');
    }
  } else if (v.length > 2) {
    v = v.replace(/^(\d{2})(\d+)/, '($1) $2');
  } else if (v.length > 0) {
    v = v.replace(/^(\d*)/, '($1');
  }

  e.target.value = v;
});

// ===== EVENTOS DE VALIDAÇÃO E ENVIO =====

inputNascimento.addEventListener('blur', validarNascimento);
inputCpf.addEventListener('blur', validarCPF);
inputEmail.addEventListener('blur', validarEmail);
inputTelefone.addEventListener('blur', validarTelefone);

function resetarFormulario() {
  form.reset();
  limparErro(inputNascimento, 'erro-nascimento');
  limparErro(inputCpf, 'erro-cpf');
  limparErro(inputEmail, 'erro-email');
  limparErro(inputTelefone, 'erro-telefone');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nascimentoValido = validarNascimento();
  const cpfValido = validarCPF();
  const emailValido = validarEmail();
  const telefoneValido = validarTelefone();

  if (nascimentoValido && cpfValido && emailValido && telefoneValido) {
    alert('Inscrição validada com sucesso!');
    resetarFormulario();
  }
});

if (btnCancelar) {
  btnCancelar.addEventListener('click', resetarFormulario);
}