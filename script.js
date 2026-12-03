// =====================================
// 1. CATÁLOGO DE PRODUTOS (8 PEÇAS)
// =====================================
const PRODUTOS = {
  branco: {
    id: 'branco',
    nome: 'Vestido Branco Detalhado',
    categoria: 'vestidos',
    preco: 149.90,
    imagem: 'vestido-branco.jpg',
    descricao: 'Vestido longo em tecido nobre com corte discreto nos ombros, caimento leve e acabamento minimalista.'
  },
  preto: {
    id: 'preto',
    nome: 'Vestido Midi Preto Minimalista',
    categoria: 'vestidos',
    preco: 169.90,
    imagem: 'vestido-preto.jpg',
    descricao: 'Vestido midi preto com decote assimétrico sutil e caimento estruturado em alfaiataria leve.'
  },
  linho: {
    id: 'linho',
    nome: 'Conjunto de Linho Off-White',
    categoria: 'conjuntos',
    preco: 229.90,
    imagem: 'conjunto-linho.jpg',
    descricao: 'Conjunto sofisticado de colete estruturado e calça pantalona confeccionados em linho nobre off-white.'
  },
  macacao: {
    id: 'macacao',
    nome: 'Macacão Alfaiataria Preto',
    categoria: 'macacoes',
    preco: 219.90,
    imagem: 'macacao-alfaiataria.jpg',
    descricao: 'Macacão sem mangas em alfaiataria preta com cinto minimalista e modelagem pantalona elegante.'
  },
  'saia-midi': {
    id: 'saia-midi',
    nome: 'Conjunto Blusa Algodão & Saia Midi',
    categoria: 'conjuntos',
    preco: 189.90,
    imagem: 'blusa-saia-midi.jpg',
    descricao: 'Blusa branca em algodão peruano combinada com saia midi preta de cintura alta e caimento impecável.'
  },
  floral: {
    id: 'floral',
    nome: 'Vestido Floral',
    categoria: 'vestidos',
    preco: 149.90,
    imagem: 'vestido-floral.jpg',
    descricao: 'Vestido com estampa floral delicada que une conforto, fluidez e elegância para o dia a dia.'
  },
  vinho: {
    id: 'vinho',
    nome: 'Vestido Vinho de Alça',
    categoria: 'vestidos',
    preco: 149.90,
    imagem: 'vestido-vinho.jpg',
    descricao: 'Vestido leve e descontraído com alças finas, pensado para acompanhar o movimento com sofisticação.'
  },
  natal: {
    id: 'natal',
    nome: 'Vestido de Natal',
    categoria: 'vestidos',
    preco: 179.90,
    imagem: 'img_vestido.jpg',
    descricao: 'Peça destaque da Coleção de Natal com corte assimétrico, caimento estruturado e presença marcante.'
  }
};

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// =====================================
// 2. ACESSIBILIDADE (TEMA E FONTE)
// =====================================
const btnTheme = document.getElementById('btn-theme');
const btnFontPlus = document.getElementById('btn-font-plus');
const btnFontMinus = document.getElementById('btn-font-minus');
let currentFontSize = parseInt(localStorage.getItem('fontSize'), 10) || 16;

document.documentElement.style.fontSize = `${currentFontSize}px`;

if (localStorage.getItem('tema') === 'dark') {
  document.body.classList.add('dark-mode');
}

if (btnTheme) {
  btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('tema', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
  });
}

if (btnFontPlus && btnFontMinus) {
  btnFontPlus.addEventListener('click', () => {
    if (currentFontSize < 22) {
      currentFontSize += 2;
      document.documentElement.style.fontSize = `${currentFontSize}px`;
      localStorage.setItem('fontSize', currentFontSize);
    }
  });

  btnFontMinus.addEventListener('click', () => {
    if (currentFontSize > 12) {
      currentFontSize -= 2;
      document.documentElement.style.fontSize = `${currentFontSize}px`;
      localStorage.setItem('fontSize', currentFontSize);
    }
  });
}

// =====================================
// 3. BUSCA E FILTRO POR CATEGORIA (INDEX)
// =====================================
const searchInput = document.getElementById('search-input');
const productItems = document.querySelectorAll('.product-item');
const filterButtons = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('no-results');
let categoriaAtiva = 'todos';

function filtrarProdutos() {
  if (productItems.length === 0) return;
  const termo = searchInput ? searchInput.value.toLowerCase().trim() : '';
  let encontrados = 0;

  productItems.forEach((item) => {
    const titulo = item.querySelector('h3').textContent.toLowerCase();
    const categoria = item.dataset.category;
    const matchBusca = titulo.includes(termo);
    const matchCategoria = categoriaAtiva === 'todos' || categoria === categoriaAtiva;
    const visivel = matchBusca && matchCategoria;

    item.style.display = visivel ? '' : 'none';
    if (visivel) encontrados++;
  });

  if (noResults) {
    noResults.classList.toggle('d-none', encontrados > 0);
  }
}

if (searchInput) {
  searchInput.addEventListener('input', filtrarProdutos);
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    categoriaAtiva = btn.dataset.category;
    filtrarProdutos();
  });
});

// =====================================
// 4. CARRINHO (STORAGE + BADGE)
// =====================================
function getCart() {
  return JSON.parse(localStorage.getItem('eva_cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('eva_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const totalItems = getCart().reduce((acc, item) => acc + item.quantidade, 0);
  badge.textContent = totalItems;
}

function addItemToCart(produto, tamanho) {
  const cart = getCart();
  const existente = cart.find(item => item.id === produto.id && item.tamanho === tamanho);

  if (existente) {
    existente.quantidade += 1;
  } else {
    cart.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      imagem: produto.imagem,
      tamanho: tamanho,
      quantidade: 1
    });
  }

  saveCart(cart);
}

// =====================================
// 5. PÁGINA DE PRODUTO
// =====================================
const productTitleEl = document.getElementById('product-title');
if (productTitleEl) {
  const params = new URLSearchParams(window.location.search);
  const prodId = params.get('id') || 'branco';
  const produtoAtual = PRODUTOS[prodId] || PRODUTOS.branco;

  document.title = `${produtoAtual.nome} | EvaUnicFashion`;
  productTitleEl.textContent = produtoAtual.nome;
  document.getElementById('breadcrumb-title').textContent = produtoAtual.nome;
  document.getElementById('product-price').textContent = formatarMoeda(produtoAtual.preco);
  document.getElementById('product-installments').textContent =
    `ou 3x de ${formatarMoeda(produtoAtual.preco / 3)} sem juros`;
  document.getElementById('product-description').textContent = produtoAtual.descricao;

  const mainPhoto = document.getElementById('main-photo');
  mainPhoto.src = produtoAtual.imagem;
  mainPhoto.alt = produtoAtual.nome;

  const thumbs = document.querySelectorAll('#gallery-thumbs img');
  thumbs.forEach((thumb) => {
    thumb.src = produtoAtual.imagem;
    thumb.addEventListener('click', () => {
      mainPhoto.src = thumb.src;
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // Produtos relacionados dinâmicos
  const relatedContainer = document.getElementById('related-products');
  if (relatedContainer) {
    const relacionados = Object.values(PRODUTOS)
      .filter(p => p.id !== produtoAtual.id)
      .slice(0, 3);

    relatedContainer.innerHTML = relacionados.map(p => `
      <div class="col-md-4">
        <article class="card product-card h-100 p-3 text-center">
          <img src="${p.imagem}" alt="${p.nome}" class="mb-3">
          <h3 class="h5">${p.nome}</h3>
          <p class="product-price">${formatarMoeda(p.preco)}</p>
          <a href="produto.html?id=${p.id}" class="btn-primario w-100 mt-auto">Ver Detalhes</a>
        </article>
      </div>
    `).join('');
  }

  // Seletor de tamanho
  let selectedSize = 'M';
  const sizeButtons = document.querySelectorAll('.size-btn');
  sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedSize = btn.textContent;
    });
  });

  // Adicionar ao carrinho
  const btnAddCart = document.getElementById('btn-add-cart');
  const addFeedback = document.getElementById('add-feedback');

  btnAddCart.addEventListener('click', () => {
    addItemToCart(produtoAtual, selectedSize);
    addFeedback.textContent = `${produtoAtual.nome} (Tam: ${selectedSize}) adicionado à sacola!`;
    addFeedback.classList.remove('d-none');
  });

  // Comprar agora
  document.getElementById('btn-buy-now').addEventListener('click', () => {
    addItemToCart(produtoAtual, selectedSize);
    window.location.href = 'carrinho.html';
  });

  // Cálculo simulado de CEP
  document.getElementById('btn-calc-cep').addEventListener('click', () => {
    const cep = document.getElementById('cep-input').value.replace(/\D/g, '');
    const cepResult = document.getElementById('cep-result');

    if (cep.length !== 8) {
      cepResult.textContent = 'Digite um CEP válido com 8 números.';
    } else {
      cepResult.textContent = 'Entrega Padrão: R$ 19,90 (5 a 7 dias úteis) | Frete Grátis acima de R$ 299,00.';
    }
  });
}

// =====================================
// 6. PÁGINA DO CARRINHO
// =====================================
const cartListEl = document.getElementById('cart-items-list');
let descontoPercentual = 0;

function renderCart() {
  if (!cartListEl) return;

  const cart = getCart();
  const titleCount = document.getElementById('cart-title-count');
  const subtotalEl = document.getElementById('cart-subtotal');
  const shippingEl = document.getElementById('cart-shipping');
  const discountRow = document.getElementById('discount-row');
  const discountEl = document.getElementById('cart-discount');
  const totalEl = document.getElementById('cart-total');

  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);
  titleCount.textContent = totalItens;

  if (cart.length === 0) {
    cartListEl.innerHTML = `
      <div class="text-center py-4">
        <p class="text-muted-custom mb-3">Sua sacola está vazia no momento.</p>
        <a href="index.html#catalogo" class="btn-primario">Explorar Coleção</a>
      </div>
    `;
    subtotalEl.textContent = formatarMoeda(0);
    shippingEl.textContent = formatarMoeda(0);
    totalEl.textContent = formatarMoeda(0);
    discountRow.classList.add('d-none');
    return;
  }

  cartListEl.innerHTML = cart.map((item, index) => `
    <div class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom" style="border-color: var(--cor-borda) !important;">
      <div class="d-flex align-items-center gap-3">
        <img src="${item.imagem}" alt="${item.nome}" class="cart-item-img">
        <div>
          <h3 class="h6 mb-1">${item.nome}</h3>
          <p class="small text-muted-custom mb-1">Tamanho: ${item.tamanho}</p>
          <p class="small fw-semibold mb-0">${formatarMoeda(item.preco)}</p>
        </div>
      </div>

      <div class="d-flex align-items-center gap-2">
        <button type="button" class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
        <span class="px-2 small">${item.quantidade}</span>
        <button type="button" class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
        <button type="button" class="btn btn-link btn-sm text-muted-custom ms-2" onclick="removeItem(${index})">Remover</button>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
  const frete = subtotal >= 299 ? 0 : 19.90;
  const desconto = subtotal * descontoPercentual;
  const total = subtotal - desconto + frete;

  subtotalEl.textContent = formatarMoeda(subtotal);
  shippingEl.textContent = frete === 0 ? 'Grátis' : formatarMoeda(frete);
  totalEl.textContent = formatarMoeda(total);

  if (desconto > 0) {
    discountRow.classList.remove('d-none');
    discountEl.textContent = `- ${formatarMoeda(desconto)}`;
  } else {
    discountRow.classList.add('d-none');
  }
}

window.changeQty = function(index, delta) {
  const cart = getCart();
  cart[index].quantidade += delta;
  if (cart[index].quantidade <= 0) {
    cart.splice(index, 1);
  }
  saveCart(cart);
  renderCart();
};

window.removeItem = function(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
};

const btnApplyCoupon = document.getElementById('btn-apply-coupon');
if (btnApplyCoupon) {
  btnApplyCoupon.addEventListener('click', () => {
    const code = document.getElementById('coupon-input').value.trim().toUpperCase();
    const msg = document.getElementById('coupon-msg');

    if (code === 'EVA10') {
      descontoPercentual = 0.10;
      msg.textContent = 'Cupom aplicado: 10% de desconto!';
    } else {
      descontoPercentual = 0;
      msg.textContent = 'Cupom inválido. Tente EVA10.';
    }
    renderCart();
  });
}

const btnCheckout = document.getElementById('btn-checkout');
if (btnCheckout) {
  btnCheckout.addEventListener('click', () => {
    const cart = getCart();
    if (cart.length === 0) {
      alert('Adicione ao menos uma peça na sacola antes de finalizar.');
      return;
    }
    alert('Pedido realizado com sucesso! Obrigada por comprar na EvaUnicFashion.');
    saveCart([]);
    descontoPercentual = 0;
    renderCart();
  });
}

// =====================================
// 7. FORMULÁRIOS (CONTATO E LOGIN)
// =====================================
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('contact-feedback');
    feedback.textContent = 'Mensagem enviada com sucesso! Retornaremos em breve.';
    feedback.classList.remove('d-none');
    contactForm.reset();
  });
}

const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('login-feedback');
    feedback.textContent = 'Login realizado! Redirecionando para a loja...';
    feedback.classList.remove('d-none');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1200);
  });
}

// Inicialização
updateCartBadge();
renderCart();
