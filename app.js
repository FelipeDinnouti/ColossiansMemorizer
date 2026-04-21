const colossians1 = [
    { v: 1, text: "Paulo, apóstolo de Cristo Jesus, pela vontade de Deus, e o irmão Timóteo," },
    { v: 2, text: "aos santos e fiéis irmãos em Cristo que estão em Colossos. Que a graça e a paz de Deus, nosso Pai, estejam com vocês." },
    { v: 3, text: "Damos sempre graças a Deus, Pai de nosso Senhor Jesus Cristo, quando oramos por vocês," },
    { v: 4, text: "desde que ouvimos da fé que vocês têm em Cristo Jesus e do amor que vocês têm por todos os santos," },
    { v: 5, text: "por causa da esperança que está guardada para vocês nos céus. Desta esperança vocês ouviram falar anteriormente por meio da palavra da verdade do evangelho," },
    { v: 6, text: "que chegou até vocês. Esse evangelho está produzindo fruto e crescendo em todo o mundo, assim como acontece entre vocês, desde o dia em que ouviram e entenderam a graça de Deus na verdade." },
    { v: 7, text: "Isso vocês aprenderam de Epafras, nosso amado conservo e, em relação a vocês, fiel ministro de Cristo," },
    { v: 8, text: "o qual também nos contou do amor que vocês têm no Espírito." },
    { v: 9, text: "Por esta razão, também nós, desde o dia em que soubemos disso, não deixamos de orar por vocês e de pedir que transbordem do pleno conhecimento da vontade de Deus, em toda a sabedoria e entendimento espiritual." },
    { v: 10, text: "Dessa maneira, poderão viver de modo digno do Senhor, para o seu inteiro agrado, frutificando em toda boa obra e crescendo no conhecimento de Deus." },
    { v: 11, text: "Assim, vocês serão fortalecidos com todo o poder, segundo a força da sua glória, em toda a perseverança e paciência, com alegria," },
    { v: 12, text: "dando graças ao Pai, que os capacitou a participar da herança dos santos na luz." },
    { v: 13, text: "Ele nos libertou do poder das trevas e nos transportou para o Reino do seu Filho amado," },
    { v: 14, text: "em quem temos a redenção, a remissão dos pecados." },
    { v: 15, text: "Ele é a imagem do Deus invisível, o primogênito de toda a criação." },
    { v: 16, text: "Pois nele foram criadas todas as coisas, nos céus e sobre a terra, as visíveis e as invisíveis, sejam tronos, sejam soberanias, quer principados, quer potestades. Tudo foi criado por meio dele e para ele." },
    { v: 17, text: "Ele é antes de todas as coisas. Nele tudo subsiste." },
    { v: 18, text: "Ele é a cabeça do corpo, que é a igreja. Ele é o princípio, o primogênito dentre os mortos, para ter a primazia em todas as coisas." },
    { v: 19, text: "Porque Deus achou por bem que, nele, residisse toda a plenitude" },
    { v: 20, text: "e que, havendo feito a paz pelo sangue da sua cruz, por meio dele, reconciliasse consigo mesmo todas as coisas, quer sobre a terra, quer nos céus." },
    { v: 21, text: "E vocês que, no passado, eram estranhos e inimigos no entendimento pelas obras más que praticavam," },
    { v: 22, text: "agora, porém, ele os reconciliou no corpo da sua carne, mediante a sua morte, para apresentá-los diante dele santos, inculpáveis e irrepreensíveis," },
    { v: 23, text: "se é que vocês permanecem na fé, alicerçados e firmes, não se deixando afastar da esperança do evangelho que vocês ouviram e que foi pregado a toda criatura debaixo do céu, e do qual eu, Paulo, me tornei ministro." },
    { v: 24, text: "Agora me alegro nos meus sofrimentos por vocês e preencho o que resta das aflições de Cristo, na minha carne, a favor do seu corpo, que é a igreja," },
    { v: 25, text: "da qual me tornei ministro de acordo com a dispensação da parte de Deus, que me foi confiada em favor de vocês, para dar pleno cumprimento à palavra de Deus:" },
    { v: 26, text: "o mistério que esteve escondido durante séculos e gerações, mas que agora foi manifestado aos seus santos." },
    { v: 27, text: "A estes Deus quis dar a conhecer a riqueza da glória deste mistério entre os gentios, que é Cristo em vocês, a esperança da glória." },
    { v: 28, text: "Este Cristo nós anunciamos, advertindo a todos e ensinando a cada um em toda a sabedoria, a fim de que apresentemos cada pessoa perfeita em Cristo." },
    { v: 29, text: "É para esse fim que eu me empenho, esforçando-me o mais possível, segundo o poder de Cristo que opera poderosamente em mim." }
];

let currentMode = 'reading';
let activeVerseIndex = null;

// Progressos e Rascunhos Separados
let masteredType = new Set();
let userInputsType = {};
let userInputsSorteio = {};

// Controle da aba Sorteio
let shuffledVerseIndices = [];
let currentSorteioIndex = 0;

function setMode(mode) {
    currentMode = mode;
    document.querySelectorAll('header button').forEach(btn => btn.classList.remove('tab-active'));
    document.getElementById(`btn-${mode}`).classList.add('tab-active');
    
    const titles = {
        reading: { t: "Modo Leitura", d: "Leia o texto completo para se familiarizar com o contexto." },
        gaps: { t: "Modo Lacunas", d: "As palavras-chave foram ocultadas. Passe o cursor ou toque para ver." },
        initials: { t: "Modo Iniciais", d: "Apenas as primeiras letras. Ideal para recitação em voz alta." },
        type: { t: "Modo Digitar", d: "Escreva o versículo para testar a sua memória." },
        sorteio: { t: "Modo Sorteio", d: "Versículos em ordem aleatória. Escreva um de cada vez até completar o capítulo!" }
    };

    document.getElementById('mode-title').innerText = titles[mode].t;
    document.getElementById('mode-desc').innerText = titles[mode].d;
    
    if (mode === 'sorteio') {
        if (shuffledVerseIndices.length === 0 || currentSorteioIndex >= colossians1.length) {
            shuffledVerseIndices = colossians1.map((_, i) => i);
            for (let i = shuffledVerseIndices.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffledVerseIndices[i], shuffledVerseIndices[j]] = [shuffledVerseIndices[j], shuffledVerseIndices[i]];
            }
            currentSorteioIndex = 0;
        }
    }

    updateProgressBar();
    renderVerses();
}

function renderVerses() {
    const list = document.getElementById('verses-list');
    list.innerHTML = '';
    
    if (currentMode === 'sorteio' && currentSorteioIndex >= colossians1.length) {
        list.innerHTML = `
            <div class="p-8 text-center bg-green-50 rounded-2xl border border-green-200 shadow-sm">
                <i class="fas fa-trophy text-5xl text-green-500 mb-4"></i>
                <h3 class="text-2xl font-bold text-green-700 mb-2">Sorteio Concluído!</h3>
                <p class="text-green-600">Você digitou todos os versículos do capítulo com sucesso e em ordem aleatória.</p>
                <button onclick="shuffledVerseIndices=[]; setMode('sorteio');" class="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md">Iniciar Novo Sorteio</button>
            </div>`;
        return;
    }

    if (currentMode === 'sorteio') {
        let trackerHtml = `<div class="flex flex-wrap gap-2 mb-6 justify-center p-5 bg-white rounded-2xl border border-slate-200 shadow-sm w-full">`;
        colossians1.forEach((item, idx) => {
            const isCompleted = shuffledVerseIndices.indexOf(idx) < currentSorteioIndex;
            const styleClass = isCompleted ? 'bg-green-500 text-white shadow-md scale-110' : 'bg-slate-100 text-slate-300';
            trackerHtml += `<div class="w-8 h-8 flex items-center justify-center rounded-full text-xs font-bold transition-all duration-500 ${styleClass}" title="Versículo ${item.v}">${item.v}</div>`;
        });
        trackerHtml += `</div>`;
        list.innerHTML += trackerHtml;
    }

    const itemsToRender = currentMode === 'sorteio' 
        ? [{ item: colossians1[shuffledVerseIndices[currentSorteioIndex]], index: shuffledVerseIndices[currentSorteioIndex] }]
        : colossians1.map((item, index) => ({ item, index }));

    const displayMode = currentMode === 'sorteio' ? 'type' : currentMode;
    const currentInputs = currentMode === 'sorteio' ? userInputsSorteio : userInputsType;

    itemsToRender.forEach(({item, index}) => {
        let processedText = item.text;
        const isMastered = currentMode === 'type' ? masteredType.has(index) : false;

        if (displayMode === 'gaps') {
            processedText = item.text.replace(/\b(\w{5,})\b/g, (match) => {
                return `<span class="border-b-2 border-indigo-200 px-1 text-transparent select-none hover:text-indigo-600 hover:border-indigo-500 cursor-help transition-all duration-300">${match}</span>`;
            });
        } else if (displayMode === 'initials') {
            processedText = item.text.split(' ').map(word => {
                const firstChar = word.match(/[a-zA-Záàâãéèêíïóôõöúç]/i);
                if (!firstChar) return word;
                const rest = word.replace(/[a-zA-Záàâãéèêíïóôõöúç]/i, '');
                return `<span class="initials-font text-indigo-700">${firstChar[0]}</span><span class="opacity-10 text-[10px]">${rest}</span>`;
            }).join(' ');
        } else if (displayMode === 'type') {
            if (isMastered) {
                processedText = `<span class="text-slate-700">${item.text}</span>`;
            } else if (currentInputs[index]) {
                processedText = `<span class="text-slate-500 italic">"${currentInputs[index]}"</span>`;
            } else {
                processedText = `<span class="text-slate-300 italic text-sm">Clique aqui para testar este versículo...</span>`;
            }
        }

        const card = document.createElement('div');
        card.className = `verse-card bg-white p-5 rounded-2xl border-2 transition-all ${isMastered ? 'border-green-200 bg-green-50/30' : 'border-white shadow-sm hover:border-indigo-100'} flex gap-4`;
        
        let actionBtn = '';
        let textContainerClass = "flex-grow text-lg leading-relaxed text-slate-700";
        let textContainerClick = "";

        if (displayMode === 'type') {
            actionBtn = `<button onclick="openCheck(${index})" class="w-10 h-10 rounded-full flex items-center justify-center ${isMastered ? 'bg-green-500 text-white' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white'} transition-all"><i class="fas ${isMastered ? 'fa-check' : 'fa-pen'}"></i></button>`;
            textContainerClass += " cursor-pointer hover:bg-slate-50 rounded p-1 -m-1 transition-colors";
            textContainerClick = `onclick="openCheck(${index})"`;
        }

        card.innerHTML = `<div class="flex-none flex flex-col items-center"><span class="text-indigo-300 font-bold text-xs pt-1">${item.v}</span></div><div class="${textContainerClass}" ${textContainerClick}>${processedText}</div><div class="flex-none">${actionBtn}</div>`;
        list.appendChild(card);
    });
}

function openCheck(index) {
    activeVerseIndex = index;
    const currentInputs = currentMode === 'sorteio' ? userInputsSorteio : userInputsType;
    
    document.getElementById('check-verse-num').innerHTML = `<i class="fas fa-pen-nib text-indigo-500"></i> Versículo ${colossians1[index].v}`;
    document.getElementById('check-input').value = currentInputs[index] || '';
    document.getElementById('check-feedback').className = 'hidden mb-4 p-4 rounded-xl text-sm font-medium';
    
    document.getElementById('btn-show-solution').classList.add('hidden');

    const btnSkip = document.getElementById('btn-skip');
    if (btnSkip) {
        if (currentMode === 'sorteio') {
            btnSkip.classList.remove('hidden');
        } else {
            btnSkip.classList.add('hidden');
        }
    }

    document.getElementById('check-modal').classList.remove('hidden');
    setTimeout(() => document.getElementById('check-input').focus(), 100);
}

// Modificado para desfazer progresso se o usuário apagar tudo antes de sair
function closeCheck() { 
    if (activeVerseIndex !== null) {
        const currentInputs = currentMode === 'sorteio' ? userInputsSorteio : userInputsType;
        const userInput = document.getElementById('check-input').value.trim();
        currentInputs[activeVerseIndex] = userInput;
        
        // Se o texto for apagado (ou seja, campo vazio), desfaz a conclusão no modo Digitar
        if (currentMode === 'type' && userInput === '') {
            masteredType.delete(activeVerseIndex);
        }

        renderVerses();
        updateProgressBar(); // Atualiza a barra de progresso caso tenha regredido
    }
    document.getElementById('check-modal').classList.add('hidden'); 
}

function openSolutionModal() {
    const solText = document.getElementById('solution-modal-text');
    solText.innerText = colossians1[activeVerseIndex].text;
    document.getElementById('solution-modal').classList.remove('hidden');
}

function closeSolutionModal() {
    document.getElementById('solution-modal').classList.add('hidden');
    document.getElementById('check-input').focus();
}

function skipSorteio() {
    if (currentMode !== 'sorteio') return;

    if (currentSorteioIndex >= shuffledVerseIndices.length - 1) {
        const feedback = document.getElementById('check-feedback');
        feedback.innerHTML = `<i class="fas fa-info-circle mr-2"></i> Este é o último versículo restante, não há para onde pular!`;
        feedback.className = "mb-4 p-4 rounded-xl text-sm font-medium bg-blue-100 text-blue-700 border border-blue-200 block";
        return;
    }

    const skippedVerse = shuffledVerseIndices.splice(currentSorteioIndex, 1)[0];
    shuffledVerseIndices.push(skippedVerse);

    userInputsSorteio[skippedVerse] = document.getElementById('check-input').value;

    renderVerses();
    openCheck(shuffledVerseIndices[currentSorteioIndex]);

    const feedback = document.getElementById('check-feedback');
    feedback.innerHTML = `<i class="fas fa-forward mr-2"></i> Versículo adiado para o final da fila!`;
    feedback.className = "mb-4 p-4 rounded-xl text-sm font-medium bg-amber-100 text-amber-800 border border-amber-300 block";
    
    setTimeout(() => {
        if (feedback.innerHTML.includes('fa-forward')) {
            feedback.className = 'hidden mb-4 p-4 rounded-xl text-sm font-medium';
        }
    }, 2000);
}

function handleEnter(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault(); 
        if (document.getElementById('solution-modal').classList.contains('hidden')) {
            verifyText();
        }
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const solutionModal = document.getElementById('solution-modal');
        const checkModal = document.getElementById('check-modal');
        
        if (!solutionModal.classList.contains('hidden')) {
            closeSolutionModal();
        } else if (!checkModal.classList.contains('hidden')) {
            closeCheck();
        }
    }
});

function getVisualDiff(original, typed) {
    const oStr = original.replace(/\s+/g, " ").trim();
    const tStr = typed.replace(/\s+/g, " ").trim();

    const tokenize = (str) => {
        const matches = str.matchAll(/[\p{L}\p{N}]+|[^\p{L}\p{N}\s]+|\s+/gu);
        return Array.from(matches).map(m => m[0]);
    };

    const oToksOriginal = tokenize(oStr);
    const tToksOriginal = tokenize(tStr);

    const oToks = [...oToksOriginal].reverse();
    const tToks = [...tToksOriginal].reverse();

    const costDel = 1;
    const costIns = 20;
    const costSub = 15;

    const dp = Array(oToks.length + 1).fill(null).map(() => Array(tToks.length + 1).fill(0));
    
    for (let i = 0; i <= oToks.length; i++) dp[i][0] = i * costDel; 
    for (let j = 0; j <= tToks.length; j++) dp[0][j] = j * costIns;   

    for (let i = 1; i <= oToks.length; i++) {
        for (let j = 1; j <= tToks.length; j++) {
            if (oToks[i-1].toLowerCase() === tToks[j-1].toLowerCase()) {
                dp[i][j] = dp[i-1][j-1]; 
            } else {
                dp[i][j] = Math.min(
                    dp[i-1][j] + costDel,
                    dp[i][j-1] + costIns,
                    dp[i-1][j-1] + costSub
                );
            }
        }
    }

    let i = oToks.length;
    let j = tToks.length;
    const rawEdits = [];
    
    while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && oToks[i-1].toLowerCase() === tToks[j-1].toLowerCase()) {
            rawEdits.push({ type: 'match', o: oToks[i-1], t: tToks[j-1] });
            i--; j--;
        } else if (i > 0 && (j === 0 || dp[i][j] === dp[i-1][j] + costDel)) {
            rawEdits.push({ type: 'del', o: oToks[i-1] });
            i--;
        } else if (j > 0 && (i === 0 || dp[i][j] === dp[i][j-1] + costIns)) {
            rawEdits.push({ type: 'ins', t: tToks[j-1] });
            j--;
        } else {
            rawEdits.push({ type: 'sub', o: oToks[i-1], t: tToks[j-1] });
            i--; j--;
        }
    }

    const isPunctuation = (char) => char && /[.,\/#!$%\^&\*;:{}=\-_`~()?]/.test(char);

    function diffChars(oWord, tWord) {
        let html = '';
        const maxLength = Math.max(oWord.length, tWord.length);
        for (let c = 0; c < maxLength; c++) {
            const charO = oWord[c];
            const charT = tWord[c];
            if (charO !== undefined && charT !== undefined) {
                if (charO === charT) {
                    html += `<span class="text-slate-700">${charT}</span>`;
                } else {
                    let charToShow = charT === ' ' ? '_' : (isPunctuation(charO) || isPunctuation(charT) ? '*' : charT);
                    html += `<span class="error-char">${charToShow}</span>`;
                }
            } else if (charO !== undefined) {
                let charToShow = charO === ' ' ? '_' : (isPunctuation(charO) ? '*' : '-');
                html += `<span class="error-char">${charToShow}</span>`;
            } else if (charT !== undefined) {
                let charToShow = charT === ' ' ? '_' : (isPunctuation(charT) ? '*' : charT);
                html += `<span class="error-char">${charToShow}</span>`;
            }
        }
        return html;
    }

    let resultHtml = '';
    for (const edit of rawEdits) {
        if (edit.type === 'match') {
            resultHtml += `<span class="text-slate-700">${edit.t}</span>`;
        } else if (edit.type === 'sub') {
            resultHtml += diffChars(edit.o, edit.t);
        } else if (edit.type === 'del') {
            resultHtml += edit.o.split('').map(c => {
                let charToShow = c === ' ' ? '_' : (isPunctuation(c) ? '*' : '-');
                return `<span class="error-char">${charToShow}</span>`;
            }).join('');
        } else if (edit.type === 'ins') {
            resultHtml += edit.t.split('').map(c => {
                let charToShow = c === ' ' ? '_' : (isPunctuation(c) ? '*' : c);
                return `<span class="error-char">${charToShow}</span>`;
            }).join('');
        }
    }
    return resultHtml;
}

// Modificado para desfazer progresso se a verificação falhar
function verifyText() {
    const userInput = document.getElementById('check-input').value.trim();
    const currentInputs = currentMode === 'sorteio' ? userInputsSorteio : userInputsType;
    currentInputs[activeVerseIndex] = userInput;

    const original = colossians1[activeVerseIndex].text;
    const feedback = document.getElementById('check-feedback');
    const btnSol = document.getElementById('btn-show-solution');
    
    const simplify = (str) => str.replace(/\s+/g, " ").trim();
    
    feedback.classList.remove('hidden');
    btnSol.classList.add('hidden');
    
    if (simplify(userInput) === simplify(original)) {
        feedback.innerHTML = `<i class="fas fa-check-circle mr-2"></i> Perfeito!`;
        feedback.className = "mb-4 p-4 rounded-xl text-sm font-medium bg-green-100 text-green-700 border border-green-200";
        
        if (currentMode === 'type') {
            masteredType.add(activeVerseIndex);
        }
        
        renderVerses();
        updateProgressBar(); 
        
        setTimeout(() => { 
            if (currentMode === 'sorteio') {
                currentSorteioIndex++;
                updateProgressBar(); 
                
                if (currentSorteioIndex < colossians1.length) {
                    renderVerses();
                    openCheck(shuffledVerseIndices[currentSorteioIndex]);
                } else {
                    closeCheck(); 
                    renderVerses(); 
                }
            } else {
                const nextIndex = activeVerseIndex + 1;
                if (nextIndex < colossians1.length) {
                    openCheck(nextIndex);
                } else {
                    closeCheck(); 
                }
            }
        }, 1200);
    } else {
        // Se errou (ou apagou tudo) após já ter acertado, perde o selo verde
        if (currentMode === 'type') {
            masteredType.delete(activeVerseIndex);
            updateProgressBar(); // Atualiza a barra na hora
        }

        renderVerses(); 
        
        const visualDiff = getVisualDiff(original, userInput);
        
        feedback.innerHTML = `
            <div class="flex items-center mb-2 font-bold text-red-700">
                <i class="fas fa-search mr-2"></i> Análise de erros:
            </div>
            <div class="bg-white/70 p-3 rounded-lg border border-red-200 font-mono text-[17px] tracking-wide leading-relaxed break-words whitespace-pre-wrap">${visualDiff}</div>
        `;
        feedback.className = "mb-4 p-4 rounded-xl text-sm bg-red-50 text-slate-800 border border-red-200 shadow-inner";
        
        btnSol.classList.remove('hidden');
    }
}

function updateProgressBar() {
    const bar = document.getElementById('progress-bar');
    const text = document.getElementById('progress-text');
    const container = document.getElementById('progress-container');
    
    if (['reading', 'gaps', 'initials'].includes(currentMode)) {
        container.classList.add('hidden');
        return;
    } else {
        container.classList.remove('hidden');
    }
    
    let percentage = 0;
    if (currentMode === 'sorteio') {
        percentage = (currentSorteioIndex / colossians1.length) * 100;
    } else {
        percentage = (masteredType.size / colossians1.length) * 100;
    }
    
    bar.style.width = `${percentage}%`;
    if (text) text.innerText = `${Math.round(percentage)}%`;
}

window.onload = () => renderVerses();