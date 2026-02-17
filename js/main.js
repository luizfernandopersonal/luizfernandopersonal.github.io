// 1. Lógica do Modal de Imagem
        const modal = document.getElementById("modal-imagem");
        const modalImg = document.getElementById("img01");
        const imagensZoom = document.querySelectorAll(".imagem-zoom");
        const spanFechar = document.getElementsByClassName("fechar")[0];

        imagensZoom.forEach(img => {
            img.addEventListener('click', function(){
                modal.style.display = "flex";
                modalImg.src = this.src;
            });
        });

        spanFechar.onclick = function() {
            modal.style.display = "none";
        }
        
        // Fechar ao clicar fora da imagem
        modal.onclick = function(e) {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        }

        // 2. Animação de Scroll (Fade in ao entrar na tela)
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                }
            });
        }, { threshold: 0.1 });

        const elementosAnimados = document.querySelectorAll('.animar-entrada');
        elementosAnimados.forEach(el => observador.observe(el));

        // 3. Lógica do Formulário para WhatsApp
        const formulario = document.getElementById('form-whatsapp');

formulario.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const idade = document.getElementById('idade').value;
    const telefone = document.getElementById('telefone').value;
    const email = document.getElementById('email').value;
    const plano = document.getElementById('plano').value;

    const numeroWhatsapp = "5524999279646"; 

    let texto = "";

    if (plano === "Ainda não decidi") {
        texto = `Olá, Luiz! Me chamo *${nome}*.
            Tenho ${idade} anos e estou interessado em saber mais sobre os planos disponíveis.
            Meus contatos:
            Email: ${email}
            Telefone: ${telefone}`;
        } else {
            texto = `Olá, Luiz! Me chamo *${nome}*.
            Tenho ${idade} anos.
            Estou interessado no plano: *${plano}*.
            Meus contatos:
            Email: ${email}
            Telefone: ${telefone}`;
    }

    const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(texto)}`;

    window.open(url, '_blank');
});


        // 4. Menu hambúrguer (mobile) - abrir/fechar com acessibilidade
        (function(){
            const menuToggle = document.getElementById('menu-toggle');
            const mobileMenu = document.getElementById('menu-mobile');

            if (!menuToggle || !mobileMenu) return;

            function closeMobileMenu() {
                mobileMenu.classList.remove('open');
                mobileMenu.setAttribute('aria-hidden', 'true');
                menuToggle.setAttribute('aria-expanded', 'false');
            }

            function openMobileMenu() {
                mobileMenu.classList.add('open');
                mobileMenu.setAttribute('aria-hidden', 'false');
                menuToggle.setAttribute('aria-expanded', 'true');
            }

            function toggleMobileMenu() {
                if (mobileMenu.classList.contains('open')) closeMobileMenu(); else openMobileMenu();
            }

            menuToggle.addEventListener('click', toggleMobileMenu);

            menuToggle.addEventListener('keydown', function(e){
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMobileMenu(); }
            });

            // Fechar ao clicar em um link do menu
            mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileMenu));

            // Fechar com ESC
            document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeMobileMenu(); });

            // Fechar ao clicar fora do menu
            document.addEventListener('click', function(e){
                if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    closeMobileMenu();
                }
            });
        })();