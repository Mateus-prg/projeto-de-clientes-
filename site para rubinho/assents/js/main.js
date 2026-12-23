// ======================================
// LIGHTBOX - GALERIA DE FOTOGRAFIAS
// ======================================

const imagensGaleria = document.querySelectorAll('.galeria-item img');
const lightbox = document.getElementById('lightbox');
const imagemAmpliada = document.getElementById('imagem-ampliada');
const botaoFechar = document.getElementById('fechar-lightbox');
const botaoAnterior = document.getElementById('foto-anterior');
const botaoProximo = document.getElementById('proxima-foto');
const legendaFoto = document.getElementById('legenda-foto');
const contadorFotos = document.getElementById('contador-fotos');

let indiceAtual = 0;

function atualizarImagem() {
    if (!lightbox || !imagemAmpliada || imagensGaleria.length === 0) return;

    imagemAmpliada.src = imagensGaleria[indiceAtual].src;
    imagemAmpliada.alt = imagensGaleria[indiceAtual].alt;

    if (legendaFoto) {
        legendaFoto.textContent = imagensGaleria[indiceAtual].alt;
    }

    if (contadorFotos) {
        contadorFotos.textContent = `${indiceAtual + 1} / ${imagensGaleria.length}`;
    }
}

function fecharLightbox() {
    if (!lightbox || !imagemAmpliada) return;

    lightbox.classList.remove('ativo');
    imagemAmpliada.src = '';
    document.body.style.overflow = '';
}

function proximaImagem() {
    if (imagensGaleria.length === 0) return;

    indiceAtual++;
    if (indiceAtual >= imagensGaleria.length) {
        indiceAtual = 0;
    }
    atualizarImagem();
}

function imagemAnterior() {
    if (imagensGaleria.length === 0) return;

    indiceAtual--;
    if (indiceAtual < 0) {
        indiceAtual = imagensGaleria.length - 1;
    }
    atualizarImagem();
}

// Só ativa o Lightbox se os elementos existirem na página atual
if (lightbox && imagemAmpliada && imagensGaleria.length > 0) {
    imagensGaleria.forEach((imagem, indice) => {
        imagem.addEventListener('click', () => {
            indiceAtual = indice;
            atualizarImagem();
            lightbox.classList.add('ativo');
            document.body.style.overflow = 'hidden';
        });
    });

    if (botaoFechar) {
        botaoFechar.addEventListener('click', fecharLightbox);
    }

    lightbox.addEventListener('click', (evento) => {
        if (evento.target === lightbox) {
            fecharLightbox();
        }
    });

    if (botaoAnterior) {
        botaoAnterior.addEventListener('click', imagemAnterior);
    }

    if (botaoProximo) {
        botaoProximo.addEventListener('click', proximaImagem);
    }

    document.addEventListener('keydown', (evento) => {
        if (!lightbox.classList.contains('ativo')) return;

        if (evento.key === 'Escape') fecharLightbox();
        if (evento.key === 'ArrowRight') proximaImagem();
        if (evento.key === 'ArrowLeft') imagemAnterior();
    });
}


// ======================================
// FORMULÁRIO DE CONTATO (WHATSAPP)
// ======================================

const formularioContato = document.getElementById('formulario-contato');

if (formularioContato) {
    formularioContato.addEventListener('submit', function (event) {
        event.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const servico = document.getElementById('servico').value;
        const mensagem = document.getElementById('mensagem').value.trim();

        // Código do país (55) + DDD + número
        const numeroWhatsApp = '5577981424668';

        const texto = `Olá! Meu nome é ${nome}.

E-mail: ${email}
Telefone: ${telefone}

Serviço desejado: ${servico}

Mensagem:
${mensagem}`;

        const textoCodificado = encodeURIComponent(texto);
        const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`;

        window.open(linkWhatsApp, '_blank', 'noopener,noreferrer');
       //lipar o formulario 
        formularioContato.reset();
    });
}