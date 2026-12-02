# Consulta de CEP

Aplicação web para consultar um CEP brasileiro e guardar endereços para uso posterior. A busca usa a API ViaCEP. A lista de endereços fica no navegador de quem fez a consulta.

## Como executar

Extraia o projeto e abra o terminal na pasta do arquivo `index.html`. Com Python 3 instalado, execute:

```sh
python -m http.server 8000
```

No Windows, também é possível usar `py -m http.server 8000`. Acesse **http://localhost:8000**. A consulta ao ViaCEP requer internet. O projeto usa HTML, CSS e JavaScript e dispensa instalação de pacotes.

## Como usar

1. Digite um CEP com oito números, com ou sem hífen, e pressione **Enter** ou **Consultar**. Experimente `01001-000`.
2. Confira logradouro, bairro, cidade, estado e DDD. Campos vazios aparecem como “Não informado”.
3. Clique em **Salvar endereço**. A lista usa o armazenamento local do navegador e continua disponível ao recarregar a página no mesmo endereço.
4. Para remover um registro, clique em **Excluir** e confirme. Cada CEP pode ser salvo apenas uma vez pela interface.

A página distingue formato inválido, CEP inexistente e falha de conexão. Ao editar o CEP, o resultado anterior sai da tela para evitar salvar o endereço errado.

## Arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Formulário de consulta, resultado e lista de endereços. |
| `CEP.css` | Estilos e adaptação da interface para telas pequenas. |
| `CEP.js` | Validação, requisição ao ViaCEP, apresentação e persistência local. |

## Serviço utilizado

[Documentação do ViaCEP](https://viacep.com.br/)
