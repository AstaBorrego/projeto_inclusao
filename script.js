// =========================================================================
// 1. SELETORES GERAIS DO DOM (Declarados sempre no topo para evitar erros de referência)
// =========================================================================
const wrapper = document.getElementById('sliderWrapper');
const container = document.querySelector('.slider-container');
const btnMenuMobile = document.getElementById('btnMenuMobile');
const navMenu = document.getElementById('navMenu');

const btnClarear = document.getElementById('btnClarear');
const btnEscurecer = document.getElementById('btnEscurecer');
const btnVoz = document.getElementById('btnVoz');
const seletorVozes = document.getElementById('seletorVozes');

// Chatbot
const chatBtn = document.getElementById('chatBtn');
const chatWindow = document.getElementById('chatWindow');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

// =========================================================================
// 2. CONFIGURAÇÕES E ESTADOS GLOBAIS
// =========================================================================
let currentIndex = 0;
const totalSlides = 8; 
let sliderInterval;
const tempoTransicao = 4000;

let leituraAtiva = false;
let vozesDisponiveis = [];

const menuMensagem = `Olá! Seja bem-vindo à *EduTour*! 🚌✨<br>Selecione uma opção digitando o número:<br><br><b>1</b> - Produtos/Destinos<br><b>2</b> - Enviar um e-mail<br><b>3</b> - Falar com um humano<br><b>4</b> - Sair`;

// =========================================================================
// 3. EVENTOS DE CLIQUE DOS BOTÕES DE COR (Modo Claro / Modo Escuro)
// =========================================================================
if (btnClarear) {
    btnClarear.addEventListener('click', () => {
        document.body.classList.remove('dark-mode');
        falar("Modo claro ativado");
    });
}

if (btnEscurecer) {
    btnEscurecer.addEventListener('click', () => {
        document.body.classList.add('dark-mode');
        falar("Modo escuro ativado");
    });
}

// =========================================================================
// 4. CONTROLE DO SLIDER INFINITO
// =========================================================================
function showNextSlide() {
    currentIndex++;
    if (currentIndex >= totalSlides) currentIndex = 0;
    if (wrapper) {
        wrapper.style.transform = `translateX(-${currentIndex * 12.5}%)`;
    }
}

function startSlider() { 
    sliderInterval = setInterval(showNextSlide, tempoTransicao); 
}

function stopSlider() { 
    clearInterval(sliderInterval); 
}

if (container) {
    container.addEventListener('mouseenter', stopSlider);
    container.addEventListener('mouseleave', startSlider);
}

// =========================================================================
// 5. MENU RESPONSIVO MOBILE
// =========================================================================
if (btnMenuMobile && navMenu) {
    btnMenuMobile.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = btnMenuMobile.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = btnMenuMobile.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            }
        });
    });
}

// =========================================================================
// 6. CHATBOT SIMULADO (WhatsApp)
// =========================================================================
if (chatBtn && chatWindow && chatCloseBtn) {
    chatBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('open');
        if (chatWindow.classList.contains('open') && chatBody.children.length === 0) {
            addMessage('bot', menuMensagem);
        }
    });

    chatCloseBtn.addEventListener('click', () => chatWindow.classList.remove('open'));
}

function addMessage(sender, text) {
    if (!chatBody) return;
    const msgElement = document.createElement('div');
    msgElement.classList.add('chat-msg', sender);
    msgElement.innerHTML = text;
    chatBody.appendChild(msgElement);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function processUserResponse(msg) {
    const opcao = msg.trim();
    setTimeout(() => {
        switch(opcao) {
            case '1':
                addMessage('bot', 'Temos pacotes incríveis para planetários, museus e parques ecológicos! Confira as fotos das nossas viagens diretamente no banner central.');
                break;
            case '2':
                addMessage('bot', 'Perfeito! Redirecionando seu e-mail para comercial@edutour.com.br...');
                window.location.href = "mailto:comercial@edutour.com.br?subject=Orçamento Passeio Escolar";
                break;
            case '3':
                addMessage('bot', 'Conectando ao WhatsApp real de suporte. Aguarde...');
                setTimeout(() => window.open("https://wa.me/5511964750366?text=Olá,%20vim%20do%20site", "_blank"), 1000);
                break;
            case '4':
                addMessage('bot', 'Atendimento finalizado! Se precisar de algo mais, mande um "Oi". 👋');
                break;
            default:
                addMessage('bot', 'Opção inválida. ❌ Digite um número de 1 a 4.<br><br>' + menuMensagem);
        }
    }, 800);
}

function handleSendMessage() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if(!text) return;
    addMessage('user', text);
    chatInput.value = '';
    processUserResponse(text);
}

if (chatSendBtn) {
    chatSendBtn.addEventListener('click', handleSendMessage);
}
if (chatInput) {
    chatInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') handleSendMessage(); });
}

// =========================================================================
// 7. SISTEMAS AVANÇADOS DE ACESSIBILIDADE POR VOZ
// =========================================================================
function carregarVozes() {
    if (typeof speechSynthesis === 'undefined' || !seletorVozes) return;
    vozesDisponiveis = speechSynthesis.getVoices();
    seletorVozes.innerHTML = '';
    
    vozesDisponiveis.forEach((voz, index) => {
        if (voz.lang.includes('pt') || voz.lang.includes('en')) {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${voz.name} (${voz.lang})`;
            seletorVozes.appendChild(option);
        }
    });
}

if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.onvoiceschanged = carregarVozes;
    carregarVozes();
}

function falar(texto) {
    if (!texto || typeof speechSynthesis === 'undefined') return;
    window.speechSynthesis.cancel(); 
    const fala = new SpeechSynthesisUtterance(texto);
    
    if (vozesDisponiveis.length > 0 && seletorVozes && seletorVozes.value) {
        fala.voice = vozesDisponiveis[seletorVozes.value];
    } else {
        fala.lang = 'pt-BR';
    }
    
    fala.rate = 1.15; 
    window.speechSynthesis.speak(fala);
}

function alternarLeituraVoz(forcarEstado = null) {
    leituraAtiva = forcarEstado !== null ? forcarEstado : !leituraAtiva;

    if (!btnVoz) return;

    if (leituraAtiva) {
        btnVoz.classList.add('ativo');
        btnVoz.innerHTML = `<i class="fas fa-volume-mute"></i> Desligar Voz`;
        falar("Leitura por voz ativada.");
    } else {
        btnVoz.classList.remove('ativo');
        btnVoz.innerHTML = `<i class="fas fa-volume-up"></i> Ouvir Página`;
        window.speechSynthesis.cancel();
        falar("Leitura por voz desativada.");
    }
}

if (btnVoz) {
    btnVoz.addEventListener('click', () => alternarLeituraVoz());
}

function perguntarAtivacaoAcessibilidade() {
    setTimeout(() => {
        falar("Olá! Você prefere que o site realize a leitura dos textos ao passar o mouse? Pressione ENTER para sim ou ESCAPE para não.");
        
        const escutarRespostaInicial = (e) => {
            if (e.key === 'Enter') {
                alternarLeituraVoz(true);
                window.removeEventListener('keydown', escutarRespostaInicial);
            } else if (e.key === 'Escape') {
                alternarLeituraVoz(false);
                window.removeEventListener('keydown', escutarRespostaInicial);
            }
        };
        window.addEventListener('keydown', escutarRespostaInicial);
    }, 1200);
}

function configurarLeituraElementos() {
    const elementosParaLer = document.querySelectorAll('h1, h2, h3, p, .nav-link, .logo a, .slide img, .card-sticky img, .btn-social, footer p, .barra-acessibilidade button, button');

    elementosParaLer.forEach(el => {
        const obterTextoElemento = () => {
            if (!leituraAtiva) return '';
            if (el.tagName.toLowerCase() === 'img') {
                return el.alt ? `Imagem ilustrativa: ${el.alt}` : 'Imagem sem descrição.';
            }
            if (el.getAttribute('aria-label')) {
                return el.getAttribute('aria-label');
            }
            return el.innerText || el.textContent;
        };

        el.addEventListener('mouseenter', () => falar(obterTextoElemento()));
        el.addEventListener('focus', () => falar(obterTextoElemento()));
        el.addEventListener('mouseleave', () => { if(leituraAtiva) window.speechSynthesis.cancel(); });
        el.addEventListener('blur', () => { if(leituraAtiva) window.speechSynthesis.cancel(); });
    });
}

window.addEventListener('keydown', (e) => {
    if (document.activeElement.id === 'chatInput') return;
    if (e.key.toLowerCase() === 'q') alternarLeituraVoz();
});

function inicializarComandosDeVoz() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        console.log("Reconhecimento de fala indisponível no navegador.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true; 
    recognition.lang = 'pt-BR';
    recognition.interimResults = false;

    recognition.onresult = (event) => {
        const comando = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();

        if (comando.includes("ligar voz") || comando.includes("ativar voz")) {
            if (!leituraAtiva) alternarLeituraVoz(true);
        } else if (comando.includes("desligar voz") || comando.includes("desativar voz")) {
            if (leituraAtiva) alternarLeituraVoz(false);
        } else if (comando.includes("escurecer página") || comando.includes("modo escuro")) {
            document.body.classList.add('dark-mode');
            falar("Modo escuro ativado");
        } else if (comando.includes("clarear página") || comando.includes("modo claro")) {
            document.body.classList.remove('dark-mode');
            falar("Modo claro ativado");
        }
    };

    recognition.onend = () => {
        try {
            recognition.start();
        } catch (e) {
            // Ignora erros de inicialização repetida
        }
    };
    
    recognition.start();
}

// =========================================================================
// 8. INICIALIZAÇÃO DO SISTEMA
// =========================================================================
startSlider();
perguntarAtivacaoAcessibilidade();
configurarLeituraElementos();
inicializarComandosDeVoz();