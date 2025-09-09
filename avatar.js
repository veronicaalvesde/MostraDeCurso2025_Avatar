//Nome do avatar:

const nomeDigitadoEl = document.querySelector('#digita-nome');
const nomeAtualEl = document.querySelector('#avatar-nome');

nomeDigitadoEl.addEventListener('change', () => {
    nomeAtualEl.innerHTML = nomeDigitadoEl.value;
})

//Cor da pele:

const corEscolhidaEl = document.querySelector('#escolhe-cor');
const corpoEl = document.querySelector('#avatar-corpo');
const cabecaEl = document.querySelector('#avatar-cabeca');

corEscolhidaEl.addEventListener('change', () => {
    corpoEl.style.backgroundColor = `${corEscolhidaEl.value}`;
    cabecaEl.style.backgroundColor = `${corEscolhidaEl.value}`;
})

// Cabelo:

const opcoesCabeloEl = document.querySelectorAll('#opcoes-cabelo');
const cabeloAtualEl = document.querySelector('#avatar-cabelo');

for(let cabeloEl of opcoesCabeloEl)
{
    cabeloEl.addEventListener('change', () => {
        cabeloAtualEl.src = `${cabeloEl.value}`;
    })
}

// Acessórios 

const ativaOculosEl = document.querySelector('#ativa-oculos');
const ativaLacoEl = document.querySelector('#ativa-laco');
const ativaBandanaEl = document.querySelector('#ativa-bandana');

const oculosEl = document.querySelector('#avatar-oculos');
const lacoEl = document.querySelector('#avatar-lacinhos');
const bandanaEl = document.querySelector('#avatar-bandana');

ativaOculosEl.addEventListener('click', () => {
    oculosEl.classList.toggle('visivel');
});

ativaLacoEl.addEventListener('click', () => {
    lacoEl.classList.toggle('visivel');
});

ativaBandanaEl.addEventListener('click', () => {
    bandanaEl.classList.toggle('visivel');
});

// Botão baixar imagem

const botaoBaixarAvatarEl = document.querySelector('#baixar-avatar');
const avatarEl = document.querySelector('#avatar-preview');

function baixarAvatar() {
    html2canvas(avatarEl, {useCORS: true}).then(function (canvas) {
        let imagemCodificadaEmURL = canvas.toDataURL();

        let linkEl = document.createElement('a');
        linkEl.download = 'avatar.png';
        linkEl.href = imagemCodificadaEmURL;
    
        document.body.appendChild(linkEl);
    
        linkEl.click();
      }
    );
}

botaoBaixarAvatarEl.addEventListener('click', baixarAvatar());