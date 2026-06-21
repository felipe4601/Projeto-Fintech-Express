// ==========================================
// SELEÇÃO DE ELEMENTOS FIXOS (Sempre no HTML)
// ==========================================
const barraLateral = document.getElementById('painel-sistema')?.querySelector('aside');
const containerDinamico = document.getElementById('conteudo-dinamico');

// ==========================================
// FUNÇÃO CENTRAL DE CARREGAMENTO (FETCH)
// ==========================================
const carregarTela = async (nomeTela) => {
  try {
    // Busca o arquivo HTML isolado dentro da pasta 'telas'
    const resposta = await fetch(`${nomeTela}.html`);
    if (!resposta.ok) throw new Error(`Não foi possível encontrar a tela: ${nomeTela}.html`);
    
    const htmlObtido = await resposta.text();
    
    // Injeta o HTML dentro do container principal do index.html
    containerDinamico.innerHTML = htmlObtido;

    // Gerencia a exibição da Sidebar automaticamente
    if (['login', 'cadastro-funcionario'].includes(nomeTela)) {
      barraLateral?.classList.add('hidden'); // Esconde no login
    } else {
      barraLateral?.classList.remove('hidden'); // Mostra no sistema
      atualizarEstiloAbas(nomeTela);
    }
  } catch (erro) {
    containerDinamico.innerHTML = `
      <div class="p-8 text-red-500 font-semibold bg-red-50 rounded-xl m-4 border border-red-200">
        ⚠️ Erro de carregamento: ${erro.message} <br>
        <small class="text-neutral-500 font-normal">Verifique se o arquivo existe na pasta 'telas' e se você está rodando com o Live Server.</small>
      </div>`;
  }
};

// ==========================================
// CONTROLE DE ESTILO ATIVO DA SIDEBAR
// ==========================================
function atualizarEstiloAbas(abaAtiva) {
  const btnHome = document.getElementById('nav-home');
  const btnRotas = document.getElementById('nav-rotas');
  const btnMotoristas = document.getElementById('nav-motorista');

  if (!btnHome || !btnRotas || !btnMotoristas) return;

  const classeInativa = "w-full h-12 hover:bg-blue-950/40 rounded-xl flex items-center gap-4 px-4 text-sm font-medium text-neutral-300 text-left cursor-pointer transition-colors";
  btnHome.className = classeInativa;
  btnRotas.className = classeInativa;
  btnMotoristas.className = classeInativa;

  if (abaAtiva === 'home') btnHome.className = "w-full h-12 bg-white/10 rounded-xl flex items-center gap-4 px-4 text-sm font-medium text-white text-left cursor-pointer";
  if (['rotas', 'cadastro-rota'].includes(abaAtiva)) btnRotas.className = "w-full h-12 bg-white/10 rounded-xl flex items-center gap-4 px-4 text-sm font-medium text-white text-left cursor-pointer";
  if (['motorista', 'cadastro-motorista'].includes(abaAtiva)) btnMotoristas.className = "w-full h-12 bg-white/10 rounded-xl flex items-center gap-4 px-4 text-sm font-medium text-white text-left cursor-pointer";
}

// ==========================================
// ESCUTADORES FIXOS (Botões da Sidebar)
// ==========================================
document.getElementById('nav-home')?.addEventListener('click', () => carregarTela('home'));
document.getElementById('nav-rotas')?.addEventListener('click', () => carregarTela('rotas'));
document.getElementById('nav-motorista')?.addEventListener('click', () => carregarTela('motorista'));
document.getElementById('nav-sair')?.addEventListener('click', () => carregarTela('login'));

// ==========================================
// DELEGAÇÃO DE EVENTOS (Resolve o problema do Login)
// ==========================================
// Como os botões das telas injetadas nascem depois, interceptamos o clique no documento inteiro
document.addEventListener('click', (evento) => {
  const idBotao = evento.target.id;

  // Se o clique foi no botão Entrar (que veio do login.html)
  if (idBotao === 'btn-entrar') {
    carregarTela('home');
  }
  // Se o clique foi no link de Cadastro do funcionário
  if (idBotao === 'link-ir-cadastro-func') {
    carregarTela('cadastro-funcionario');
  }
  // Botão voltar do cadastro de funcionário
  if (idBotao === 'btn-voltar-login') {
    carregarTela('login');
  }
  // Fluxos internos de Rotas e Motoristas
  if (idBotao === 'btn-ir-cadastrar-rota') carregarTela('cadastro-rota');
  if (idBotao === 'btn-cancelar-rota') carregarTela('rotas');
  if (idBotao === 'btn-ir-cadastrar-motorista') carregarTela('cadastro-motorista');
  if (idBotao === 'btn-cancelar-motorista') carregarTela('motorista');
  if (idBotao === 'btn-proximo-motorista') carregarTela('motorista');
});

// ==========================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ==========================================
// Abre direto na tela de login ao carregar o index
window.addEventListener('DOMContentLoaded', () => carregarTela('login'));