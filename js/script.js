const filtros = document.querySelectorAll('header li');
const itens = document.querySelectorAll('.item');
const botoesFavoritar = document.querySelectorAll('.favoritar');
let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

filtros.forEach(filtro => {
    filtro.addEventListener('click', () => {
        const tipo = filtro.getAttribute('data-filter');

        itens.forEach(item => {
            const itemTipo = item.getAttribute('data-type');

            if (tipo === 'home') {
                item.style.display = 'block';
            } else if (tipo === 'favoritos') {
                item.style.display = favoritos.includes(item.querySelector('p').textContent.trim()) ? 'block' : 'none';
            } else {
                item.style.display = (itemTipo === tipo) ? 'block' : 'none';
            }
        });
    });
});

botoesFavoritar.forEach(botao => {
    botao.addEventListener('click', () => {
        const nome = botao.previousElementSibling.textContent.trim();

        if (favoritos.includes(nome)) {
            favoritos = favoritos.filter(f => f !== nome);
            botao.textContent = '⭐';
        } else {
            favoritos.push(nome);
            botao.textContent = '🌟';
        }

        localStorage.setItem('favoritos', JSON.stringify(favoritos));
    });

    const nome = botao.previousElementSibling.textContent.trim();
    if (favoritos.includes(nome)) botao.textContent = '🌟';
});


window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });
  
 
  document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || link.target === "_blank") return;
  
      e.preventDefault();
      document.body.classList.remove("loaded");
      setTimeout(() => {
        window.location.href = href;
      }, 400); 
    });
  });
  