EvaUnicFashion

"Looks Lindos, Mulheres Únicas."

O que é

A EvaUnicFashion é uma loja virtual de moda feminina desenvolvida com foco em estética minimalista, elegância atemporal e navegação intuitiva. Construído em HTML5, CSS3, Bootstrap 5 e JavaScript puro, o projeto apresenta uma vitrine digital sofisticada em paleta monocromática (preto e branco), pensada para destacar as peças com leveza e oferecer uma experiência de compra fluida em qualquer dispositivo.

O que faz

A aplicação cobre toda a jornada de navegação e compra de roupas femininas sem depender de um servidor back-end. Na página inicial, o visitante encontra um carrossel de coleções em destaque e um catálogo com oito peças — entre vestidos, conjuntos e macacões — que podem ser filtradas por categoria ou pesquisadas pelo nome em tempo real.

Ao selecionar uma peça, a página de produto carrega dinamicamente suas informações, galeria de fotos, seletor de tamanhos (PP ao GG), cálculo simulado de frete por CEP, abas informativas e sugestões de produtos relacionados. Os itens escolhidos vão para a sacola de compras, onde é possível ajustar quantidades, remover produtos, aplicar o cupom promocional EVA10, acompanhar o frete grátis para pedidos acima de R$ 299,00 e finalizar a compra. O site conta ainda com páginas de acesso (login) e formulário de contato com retorno visual imediato.

Valor e Diferencial

O grande diferencial da EvaUnicFashion está na combinação entre identidade visual limpa e acessibilidade nativa. Todas as páginas trazem uma barra dedicada que permite alternar entre o modo claro e o modo escuro, além de ajustar o tamanho da fonte (A+ e A-), salvando automaticamente essas preferências no navegador.

A proposta estética em preto e branco, aliada à tipografia editorial (Playfair Display para títulos e Montserrat para leitura), valoriza a curadoria de tecidos nobres — como linho e algodão peruano — sem poluição visual. Tecnicamente, o uso estratégico do Bootstrap 5 garante responsividade completa mantendo o projeto leve, rápido e fácil de manter.

Frase de Impacto

"Looks Lindos, Mulheres Únicas."

Guia do Usuário

Para explorar a loja, basta abrir a página inicial (index.html). No topo, a barra de acessibilidade permite adaptar o contraste da tela e o tamanho dos textos conforme sua preferência. Logo abaixo, o menu principal dá acesso rápido às seções da página, ao campo de busca por nome da peça, à área de login e à sacola de compras com contador de itens em tempo real.

Na seção de roupas, utilize os botões de categoria (Todos, Vestidos, Conjuntos e Macacões) ou digite na barra de pesquisa para encontrar o modelo desejado. Ao clicar em Ver Detalhes, escolha o tamanho ideal, consulte o prazo de entrega informando um CEP de 8 dígitos e clique em Adicionar à Sacola ou Comprar Agora. Dentro da sacola (carrinho.html), você pode revisar seu pedido, inserir o cupom EVA10 para receber 10% de desconto e concluir a compra.

Arquitetura e Estrutura do Código

O projeto segue uma arquitetura front-end estática e desacoplada, onde todas as páginas compartilham uma única folha de estilos e um único arquivo de scripts, facilitando a consistência visual e a manutenção do código.

Tecnologias Utilizadas

A base estrutural utiliza HTML5 semântico com atributos de acessibilidade (aria-label, role e hierarquia clara de cabeçalhos). O layout responsivo, a barra de navegação colapsável, o carrossel da página inicial, as abas de produto e os formulários são estruturados com Bootstrap 5.3 via CDN. A estilização customizada em CSS3 utiliza variáveis nativas (:root e body.dark-mode) para controlar toda a paleta monocromática de forma centralizada. Toda a interatividade é feita em JavaScript puro (ES6+), utilizando localStorage para persistência de dados e URLSearchParams para roteamento dinâmico de produtos.

Organização dos Arquivos

Todos os arquivos devem permanecer na mesma pasta raiz para que os caminhos relativos de estilos, scripts e imagens funcionem corretamente:

EvaUnicFashion/
├── index.html               # Página inicial (carrossel, catálogo, diferenciais e contato)
├── produto.html             # Página dinâmica de detalhes do produto
├── carrinho.html            # Sacola de compras, cupom e resumo do pedido
├── login.html               # Página de acesso do cliente
├── style.css                # Tema P&B, modo escuro e ajustes sobre o Bootstrap
├── script.js                # Catálogo de dados, filtros, carrinho e acessibilidade
├── README.md                # Documentação do projeto
└── *.jpg                    # Imagens das 8 peças do catálogo


Funcionamento Interno

Em script.js, o objeto PRODUTOS centraliza os metadados de cada peça (identificador, nome, categoria, preço, imagem e descrição). Quando o usuário acessa produto.html?id=preto, o script lê o parâmetro id da URL, busca o item correspondente e preenche automaticamente o título, breadcrumb, preço, parcelamento em 3x, galeria e vitrine de itens relacionados.

O estado da sacola é armazenado na chave eva_cart do localStorage em formato JSON, permitindo que os itens selecionados permaneçam salvos mesmo ao navegar entre páginas ou recarregar o navegador. Da mesma forma, as chaves tema e fontSize preservam as escolhas de acessibilidade em toda a aplicação.

Guia do Desenvolvedor

Como Executar Localmente

Por ser um projeto puramente front-end sem etapa de build, não há necessidade de instalar dependências. Basta extrair os arquivos na mesma pasta junto às imagens (.jpg) e abrir o arquivo index.html diretamente em qualquer navegador moderno. Para uma experiência de desenvolvimento mais próxima de produção, recomenda-se abrir a pasta no VS Code e utilizar a extensão Live Server.

Como Adicionar Novos Produtos

Para incluir uma nova peça na loja, adicione primeiro o arquivo de imagem na pasta raiz do projeto. Em seguida, registre o novo item no objeto PRODUTOS dentro de script.js, definindo uma chave única, nome, categoria (vestidos, conjuntos ou macacoes), preço, caminho da imagem e descrição. Por fim, adicione o card correspondente dentro da #product-grid em index.html apontando o link do botão para produto.html?id=sua-chave e definindo o atributo data-category com a mesma categoria cadastrada.

Como Personalizar Cores e Temas

Toda a identidade visual está concentrada nas variáveis CSS no topo do arquivo style.css. Alterando os valores de --cor-fundo, --cor-superficie, --cor-texto, --cor-primaria e --cor-borda dentro de :root (tema claro) e body.dark-mode (tema escuro), as mudanças são refletidas automaticamente em todas as páginas, botões, cards e formulários.
