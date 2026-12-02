const campo = document.querySelector('#cep');
const mensagem = document.querySelector('#mensagem');
const resultado = document.querySelector('#resultado');
const salvar = document.querySelector('#salvar');
const lista = document.querySelector('#salvos');
const chave = 'enderecos'; // Compatível com os dados da versão original.
const formato = /^\d{5}-?\d{3}$/;
const campos = { cep: 'CEP', logradouro: 'Logradouro', bairro: 'Bairro', localidade: 'Cidade', uf: 'Estado', ddd: 'DDD' };
let selecionado = null;
let consultaAtual = 0;

function numero(cep) {
  return String(cep).replace('-', '');
}

function detalhes(endereco) {
  const dl = document.createElement('dl');
  for (const [campo, nome] of Object.entries(campos)) {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = nome;
    dd.textContent = endereco[campo] || 'Não informado';
    dl.append(dt, dd);
  }
  return dl;
}

function lerSalvos() {
  const registros = JSON.parse(localStorage.getItem(chave) ?? '[]');
  if (!Array.isArray(registros)) throw new Error('Formato de armazenamento inválido');
  return registros.filter(item => item && formato.test(item.cep));
}

function exibirSalvos() {
  lista.replaceChildren();
  salvar.disabled = true;
  try {
    const registros = lerSalvos();
    salvar.disabled = !selecionado || registros.some(item => numero(item.cep) === numero(selecionado.cep));
    if (!registros.length) lista.textContent = 'Nenhum endereço salvo neste navegador.';
    for (const endereco of registros) {
      const cartao = document.createElement('article');
      const remover = document.createElement('button');
      remover.textContent = 'Excluir';
      remover.setAttribute('aria-label', 'Excluir CEP ' + endereco.cep);
      remover.addEventListener('click', () => {
        if (confirm('Excluir o CEP ' + endereco.cep + ' dos endereços salvos?')) {
          atualizarSalvos(itens => itens.filter(item => numero(item.cep) !== numero(endereco.cep)), 'Endereço excluído.');
        }
      });
      cartao.append(detalhes(endereco), remover);
      lista.append(cartao);
    }
  } catch {
    lista.textContent = 'Não foi possível ler os endereços deste navegador.';
  }
}

function atualizarSalvos(alterar, aviso) {
  try {
    const registros = alterar(lerSalvos());
    localStorage.setItem(chave, JSON.stringify(registros));
    mensagem.textContent = aviso;
  } catch {
    mensagem.textContent = 'Não foi possível gravar a alteração neste navegador.';
  }
  exibirSalvos();
}

function limparResultado() {
  consultaAtual++;
  selecionado = null;
  resultado.hidden = true;
  mensagem.textContent = '';
  salvar.disabled = true;
}

campo.addEventListener('input', limparResultado);
document.querySelector('#consulta').addEventListener('submit', async evento => {
  evento.preventDefault();
  limparResultado();
  const cep = campo.value.trim();
  if (!formato.test(cep)) {
    mensagem.textContent = 'Digite um CEP válido, por exemplo 01001-000.';
    campo.focus();
    return;
  }
  const id = consultaAtual;
  mensagem.textContent = 'Consultando…';
  try {
    const resposta = await fetch('https://viacep.com.br/ws/' + numero(cep) + '/json/');
    if (!resposta.ok) throw new Error('Falha HTTP');
    const endereco = await resposta.json();
    if (id !== consultaAtual) return;
    if (endereco.erro) {
      mensagem.textContent = 'CEP não encontrado.';
      return;
    }
    if (!formato.test(endereco.cep) || numero(endereco.cep) !== numero(cep)) throw new Error('Resposta inválida');
    selecionado = endereco;
    document.querySelector('#dados').replaceChildren(detalhes(endereco));
    resultado.hidden = false;
    mensagem.textContent = 'Endereço encontrado.';
    exibirSalvos();
  } catch {
    if (id === consultaAtual) mensagem.textContent = 'Falha na consulta. Confira a conexão e tente novamente.';
  }
});

salvar.addEventListener('click', () => {
  if (!selecionado) return;
  atualizarSalvos(itens => itens.some(item => numero(item.cep) === numero(selecionado.cep))
    ? itens : [...itens, selecionado], 'Endereço salvo.');
});
window.addEventListener('storage', exibirSalvos);
exibirSalvos();
