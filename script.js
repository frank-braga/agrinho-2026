// ANIMAÇÃO DE SCROLL — SEÇÕES APARECEM
function observerSections() {
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });
    sections.forEach(sec => observer.observe(sec));
}

// ANIMAÇÃO DAS BARRAS DE PROGRESSO
function animateProgressBars() {
    const bars = document.querySelectorAll('.progress.fill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target.getAttribute('data-target');
                entry.target.style.width = target + '%';
            }
        });
    }, { threshold: 0.5 });
    bars.forEach(bar => observer.observe(bar));
}

// PREENCHER TABELA COM DADOS SIMULADOS
function carregarTabela() {
    const propriedades = [
        { nome: "Sítio Boa Esperança", area: 25, prod: 7200, bio: 45 },
        { nome: "Fazenda São José", area: 50, prod: 6800, bio: 30 },
        { nome: "Chácara Recanto Verde", area: 15, prod: 8100, bio: 70 },
        { nome: "Agro Família Oliveira", area: 30, prod: 7500, bio: 55 },
        { nome: "Fazenda Palmeiras", area: 80, prod: 6500, bio: 20 },
        { nome: "Sítio Nova Colheita", area: 20, prod: 7800, bio: 60 },
    ];

    const corpo = document.getElementById('corpo-tabela');
    propriedades.forEach(p => {
        const nota = calcularNota(p.prod, p.bio);
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${p.nome}</td>
            <td>${p.area}</td>
            <td>${p.prod.toLocaleString('pt-BR')}</td>
            <td>${p.bio}%</td>
            <td><strong>${nota}</strong></td>
        `;
        corpo.appendChild(linha);
    });
}

// CALCULAR NOTA DE SUSTENTABILIDADE
function calcularNota(produtividade, bioinsumo) {
    const notaProd = Math.min((produtividade / 8500) * 5, 5);
    const notaBio = (bioinsumo / 100) * 5;
    const media = ((notaProd + notaBio) / 2).toFixed(1);
    return media;
}

// NAVEGAÇÃO SUAVE
function smoothScroll() {
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const alvo = document.querySelector(this.getAttribute('href'));
            alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// CALCULADORA DE TRANSIÇÃO INTERATIVA
function criarCalculadora() {
    const container = document.createElement('div');
    container.className = 'section';
    container.id = 'calculadora';
    container.innerHTML = `
        <h2>🧮 Simulador de Transição</h2>
        <div class="calc-box">
            <label>Área de milho (hectares):</label>
            <input type="number" id="calc-area" value="30" min="1">
            <label>Investimento inicial (R$):</label>
            <input type="number" id="calc-invest" value="15000" min="0">
            <button onclick="simular()">Simular Resultados</button>
            <div id="resultado" class="resultado"></div>
        </div>
    `;
    document.body.insertBefore(container, document.querySelector('.footer'));
}

// FUNÇÃO DE SIMULAÇÃO
function simular() {
    const area = parseFloat(document.getElementById('calc-area').value) || 0;
    const invest = parseFloat(document.getElementById('calc-invest').value) || 0;

    const receitaConv = area * 4500;
    const receitaSust = area * 6200;
    const custoEcon = area * 2800;
    const custoSust = area * 1700;
    const lucroConv = receitaConv - custoEcon;
    const lucroSust = receitaSust - custoSust;
    const carbono = (area * 3).toFixed(1);
    const roi = (((lucroSust - lucroConv) / invest) * 100).toFixed(1);

    const res = document.getElementById('resultado');
    res.innerHTML = `
        <h4>Resultado para ${area} hectares:</h4>
        <p>📈 Receita convencional: R$ ${receitaConv.toLocaleString('pt-BR')}</p>
        <p>🌱 Receita sustentável: <strong>R$ ${receitaSust.toLocaleString('pt-BR')}</strong></p>
        <p>💰 Lucro convencional: R$ ${lucroConv.toLocaleString('pt-BR')}</p>
        <p>🌿 Lucro sustentável: <strong>R$ ${lucroSust.toLocaleString('pt-BR')}</strong></p>
        <p>🌍 CO₂ sequestrado: <strong>${carbono} tCO₂e/ano</strong></p>
        <p>📊 ROI sobre investimento: <strong>${roi}%</strong></p>
    `;
    res.classList.add('show');
}

// DESTAQUE NA NAVEGAÇÃO ATIVA
function navAtiva() {
    const secoes = document.querySelectorAll('.section');
    const links = document.querySelectorAll('.nav a');
    window.addEventListener('scroll', () => {
        let atual = '';
        secoes.forEach(sec => {
            const topo = sec.offsetTop - 100;
            if (window.scrollY >= topo) {
                atual = sec.getAttribute('id');
            }
        });
        links.forEach(link => {
            link.style.background = link.getAttribute('href') === '#' + atual
                ? 'var(--verde-claro)'
                : 'transparent';
        });
    });
}

// INICIALIZAR TUDO
document.addEventListener('DOMContentLoaded', () => {
    observerSections();
    animateProgressBars();
    carregarTabela();
    smoothScroll();
    criarCalculadora();
    navAtiva();
});
