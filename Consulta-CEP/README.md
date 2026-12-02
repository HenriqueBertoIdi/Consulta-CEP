# Consulta de CEP

Aplicação web para consultar um CEP brasileiro e guardar endereços para uso posterior. A busca usa a API ViaCEP. A lista de endereços fica no navegador de quem fez a consulta.

## Como usar

1. Digite um CEP com oito números, com ou sem hífen, e pressione **Enter** ou **Consultar**. Experimente `01001-000`.
2. Confira logradouro, bairro, cidade, estado e DDD. Campos vazios aparecem como “Não informado”.
3. Clique em **Salvar endereço**. A lista usa o armazenamento local do navegador e continua disponível ao recarregar a página no mesmo endereço.
4. Para remover um registro, clique em **Excluir** e confirme. Cada CEP pode ser salvo apenas uma vez pela interface.

A página distingue formato inválido, CEP inexistente e falha de conexão. Ao editar o CEP, o resultado anterior sai da tela para evitar salvar o endereço errado.

## Serviço utilizado

[Documentação do ViaCEP](https://viacep.com.br/)
