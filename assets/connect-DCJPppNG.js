const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./music-CHyX_X8z.js","./App-BCiRRlty.js","./rolldown-runtime-9C0vUP4u.js","./index-Ctq-w4aA.js","./index-BSiWZa0F.css","./App-CHNUFQWC.css","./library-DhAxleuE.js","./playback-Divlxu2p.js","./navigation-7ualC6_7.js","./navStorage-rWWfw0vJ.js","./navigation-DomHVrit.js","./tripPlan-DvpJGuCP.js","./roadWords-mu36P1gG.js","./weather-DOnFFArj.js","./vehicle-CFukqBF7.js","./refuelFormat-DLTFA_B3.js","./diagnosticsView-BGHFESCA.js","./trips-DjLFRca_.js","./place-BzAUAjzf.js","./system-DGYmM1gF.js","./panelPlace-Bcta3fZr.js","./chat-DAEpBaGF.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-9C0vUP4u.js";import{$ as t,$a as n,Ai as r,As as i,Bi as a,Hi as o,Hn as s,Is as c,Ka as l,Mi as u,Nt as d,Rn as f,Si as p,V as m,Yo as h,Zo as g,Zr as _,_i as v,bi as y,br as b,bt as x,cs as S,di as C,dr as w,dt as T,et as E,fr as D,gi as O,gt as ee,hi as te,hn as ne,ji as k,li as re,mn as ie,ot as A,qa as ae,ss as oe,ui as se,ur as ce,vi as le,xi as ue,yi as de,yt as fe}from"./App-BCiRRlty.js";import{D as pe,t as j}from"./index-Ctq-w4aA.js";import{n as me,t as he}from"./messages-BJYgGzcZ.js";import{a as ge,r as _e}from"./navStorage-rWWfw0vJ.js";import"./library-DhAxleuE.js";var ve={listening:[{pitch:587,at:0,lasts:.11},{pitch:880,at:.08,lasts:.2}],done:[{pitch:784,at:0,lasts:.16}]},ye={listening:.13,done:.09},be=300;function xe(e){let t=a();if(!t)return;if(t.state===`running`)return Se(t,e);let n=performance.now();t.resume().then(()=>performance.now()-n<be&&Se(t,e),()=>void 0)}function Se(e,t){for(let{pitch:n,at:r,lasts:i}of ve[t]){let a=e.currentTime+r,o=e.createOscillator(),s=e.createGain();o.type=`sine`,o.frequency.value=n,s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(ye[t],a+.012),s.gain.exponentialRampToValueAtTime(1e-4,a+i),o.connect(s).connect(e.destination),o.start(a),o.stop(a+i+.02)}}var Ce=3,we=.6,Te=(e,t)=>typeof e==`string`?e:t?e[0].replace(`{nome}`,()=>t):e[1],Ee=class{constructor(e=Math.random){this.said=new Map,this.random=e}draw(e,t){let n=this.said.get(e)??[],r=t.filter(e=>!n.includes(e)),i=r.length>0?r:t.filter(e=>e!==n[0]),a=i[Math.floor(this.random()*i.length)]??t[0]??``;return this.said.set(e,[a,...n.filter(e=>e!==a)].slice(0,Math.floor(t.length*we))),a}},et={playing:[`Tocando {musica}, com {artista}.`,`Aí vai {musica}, com {artista}.`,`No som, {musica}, com {artista}.`,`Boa escolha! {musica}, com {artista}.`,`Agora, {musica}, com {artista}.`,`Deixa comigo. {musica}, com {artista}.`],playingArtist:[`Boa escolha! Colocando {artista} para tocar!`,`Boa! Colocando {artista} para tocar!`,`Aí vai {artista}! Primeiro, {musica}.`,`Tocando {artista}. Primeiro, {musica}.`,`Deixa comigo! Primeiro, {musica}.`,`Hora de {artista}! Abrindo com {musica}.`],playingAlone:[`Tocando {musica}.`,`Aí vai {musica}.`,`Agora, {musica}.`,`No som, {musica}.`,`Deixa comigo. {musica}.`],playingDemo:[`Tocando {musica}, da demonstração.`,`Aí vai {musica}, uma faixa de demonstração.`,`Agora, {musica}. É da demonstração.`],playingAlbum:[`Tocando o álbum {album}, com {artista}.`,`Aí vai o álbum {album}, com {artista}.`,`Álbum {album}, com {artista}. Aproveite!`],playingAlbumAlone:[`Tocando o álbum {album}.`,`Aí vai o álbum {album}.`,`Álbum {album} no som.`],playingGenre:[`Tocando {genero}. Primeiro, {musica}.`,`Aí vai {genero}. Primeiro, {musica}.`,`Hora de {genero}. Primeiro, {musica}.`],playingRecent:[`Tocando as mais novas. Primeiro, {musica}.`,`Aí vão as mais recentes. Primeiro, {musica}.`,`As últimas que chegaram. Primeiro, {musica}.`],whatPlaying:[`Essa é {musica}, com {artista}.`,`Está tocando {musica}, com {artista}.`,`É {musica}, com {artista}.`,`Você está ouvindo {musica}, com {artista}.`],whatPlayingAlone:[`Essa é {musica}.`,`Está tocando {musica}.`,`O nome dela é {musica}.`],whatPaused:[`Está em pausa. É {musica}.`,`Em pausa, {musica}.`,`Parou em {musica}.`],whatDemo:[`Essa é {musica}, da demonstração.`,`Está tocando {musica}, uma faixa de demonstração.`,`É {musica}, da demonstração.`],whatVideo:[`É o vídeo {musica}.`,`Está passando o vídeo {musica}.`,`O vídeo se chama {musica}.`],whatOther:[`O som vem de outro aplicativo. Daqui eu não vejo o nome.`,`É outro aplicativo que está tocando, e ele não me conta o nome.`,`Quem toca é outro aplicativo. Não consigo ver o nome.`],nothingPlaying:[`Não tem nada tocando agora.`,`Nada tocando no momento.`,`O som está parado agora.`,`Está tudo em silêncio por aqui.`],onlyOneSong:[`De {artista}, só tenho essa.`,`Essa é a única de {artista}.`,`Só há essa de {artista} aqui.`],songMissing:[`Não encontrei {pedido} nas suas músicas.`,`Procurei e não achei {pedido} aqui.`,`{pedido} não está na sua biblioteca.`,`Não achei {pedido} por aqui.`],songMissingDemo:[`Não achei {pedido}. Por enquanto, só tenho faixas de demonstração.`,`Não encontrei {pedido}. Aqui só há faixas de demonstração.`,`{pedido} não está aqui. Só tenho faixas de demonstração.`],openMusicOffer:[`Quer abrir a tela Música para colocar as suas?`,`Abro a tela Música para você escolher as suas?`,`Quer que eu abra a tela Música?`],outsideOffer:[`Procuro no {aplicativo}?`,`Quer que eu procure no {aplicativo}?`,`Tento no {aplicativo}?`],outsideAsked:[`Pedi ao {aplicativo} para procurar.`,`Pedido enviado ao {aplicativo}.`,`Passei o pedido para o {aplicativo}.`],outsideFailed:[`O {aplicativo} não abriu. Tente por ele mesmo.`,`Não consegui chamar o {aplicativo}.`,`O {aplicativo} não respondeu ao pedido.`],songAlmost:[`Encontrei {achado}. Posso tocar?`,`O mais parecido é {achado}. Serve?`,`Achei {achado}. É essa?`],whichSong:[`Boa! Qual música você prefere?`,`Boa escolha! Qual música?`,`Claro! Qual você quer ouvir?`,`Com prazer! Qual delas?`],wrongSong:[`Opa, me enganei. Qual você quer ouvir?`,`Desculpa! Qual é a música?`,`Errei essa. Qual música você quer?`],songWhich:[`Achei mais de uma. {lista}?`,`Tem mais de uma com esse nome. {lista}?`,`Qual delas? {lista}?`],whoseWhich:[`Achei mais de um. {lista}?`,`Tem mais de um com esse nome. {lista}?`,`Qual deles? {lista}?`],outsideDeaf:[`O outro aplicativo não respondeu.`,`O aplicativo que está tocando não me atendeu.`,`Não consegui falar com o outro aplicativo.`],noDates:[`Os arquivos não dizem quando chegaram.`,`Não sei quais chegaram por último.`,`As suas músicas não têm data para eu saber.`],whoIsIt:[`Não tem música tocando para eu saber de quem.`,`Sem uma música tocando, não sei de quem você fala.`,`De quem? Não tem nada tocando agora.`],soundBlocked:[`Toque na tela para liberar o som e peça de novo.`,`O navegador só solta o som depois de um toque na tela.`,`Falta um toque na tela para o som sair.`],songFailed:[`Essa música não abriu.`,`Não consegui tocar essa música.`,`O arquivo dessa música não abriu.`],musicPermission:[`Falta liberar o acesso às músicas do aparelho.`,`Ainda não tenho permissão para ver as suas músicas.`,`Preciso da sua permissão para ler as músicas.`],permissionOffer:[`Abro a tela Música para você liberar?`,`Quer abrir a tela Música e liberar agora?`,`Quer que eu abra a tela Música?`],stillReading:[`Ainda estou lendo as suas músicas. Peça de novo daqui a pouco.`,`A lista de músicas ainda está carregando. Tente em instantes.`,`Estou terminando de ler as músicas. Já já dá certo.`],noMusic:[`Não encontrei músicas neste aparelho.`,`Ainda não há músicas neste aparelho.`,`A biblioteca de músicas está vazia.`],noNext:[`Não há outra música na fila.`,`Essa é a única da fila.`,`A fila só tem essa.`],firstInQueue:[`Essa é a primeira. Vai tocar de novo.`,`Não há outra antes. Voltei ao início dela.`,`Essa abre a fila. Voltei ao início.`],shuffleOn:[`Aleatório ligado.`,`Misturei a fila.`,`Pronto, ordem aleatória.`],shuffleOff:[`Aleatório desligado.`,`Agora na ordem da lista.`,`Pronto, na ordem certa.`],repeatOne:[`Vou repetir essa música.`,`Pronto, essa vai repetir.`,`Repetindo essa.`],repeatAll:[`Vou repetir a lista inteira.`,`Pronto, a lista vai repetir.`,`Repetindo tudo.`],repeatOff:[`Repetição desligada.`,`Pronto, sem repetir.`,`Não repito mais.`],onlyInPlayer:[`Isso só muda no aplicativo que está tocando.`,`Quem toca é outro aplicativo. Só muda por ele.`,`Isso é com o aplicativo que está tocando.`],libraryAll:[`Você tem {musicas}, de {artistas}.`,`São {musicas}, de {artistas}.`,`Aqui há {musicas}, de {artistas}.`],libraryCount:[`Você tem {musicas}.`,`São {musicas} neste aparelho.`,`Aqui há {musicas}.`],libraryDemo:[`Por enquanto, só {musicas} de demonstração.`,`Aqui só há {musicas} de demonstração.`,`Suas músicas ainda não estão aqui. Há {musicas} de demonstração.`],libraryArtists:[`São {artistas}. {lista}.`,`Você tem {artistas}. {lista}.`,`Aqui há {artistas}. {lista}.`],libraryAlbums:[`São {albuns}. {lista}.`,`Você tem {albuns}. {lista}.`,`Aqui há {albuns}. {lista}.`],libraryArtist:[`De {artista}, você tem {musicas}.`,`São {musicas} de {artista}.`,`Há {musicas} de {artista} aqui.`],libraryNoAlbums:[`Suas músicas não dizem de que álbum são.`,`Os arquivos não trazem o nome dos álbuns.`,`Não há nomes de álbuns nas suas músicas.`],artistMissing:[`Não tenho músicas de {artista}.`,`Não achei nada de {artista} aqui.`,`{artista} não está na sua biblioteca.`],volumeNow:[`Volume em {volume} por cento.`,`Pronto, {volume} por cento.`,`Som em {volume} por cento.`],volumeUp:[`Claro! Vamos dar um pouco mais de vida a esse som!`,`Claro! Mais vida a esse som!`,`Subi o som!`,`Pronto, mais alto!`,`Deixa comigo, mais som!`,`Agora sim, mais som!`],volumeDown:[`Claro! Baixei o som.`,`Pronto, mais baixo.`,`Baixei um pouco.`,`Certo, som mais baixo.`,`Combinado, mais baixo.`],volumeMax:[`Já está no máximo.`,`Esse é o máximo.`,`Mais que isso não dá.`],volumeMin:[`Já está no mínimo.`,`Esse é o mínimo.`,`Menos que isso, só sem som.`],volumeFixed:[`O volume desta central só muda no botão dela.`,`Aqui o volume é só pelo botão da central.`,`Não consigo mudar o volume desta central.`],volumeStuck:[`O volume não mudou. Tente pelo botão.`,`Não consegui mudar o volume.`,`O volume ficou como estava.`],opened:[`Abri {tela}.`,`Pronto, {tela}.`,`Certo, {tela}.`,`Feito, {tela}.`,`Olha aí, {tela}.`,`Na tela, {tela}.`],alreadyOpen:[`Já está na tela.`,`É a que está aberta.`,`Você já está nela.`],openFailed:[`Não consegui abrir {tela}.`,`A tela não abriu. Tente de novo.`,`Não deu para abrir {tela} agora.`],wentHome:[`Pronto, de volta à Garagem.`,`Garagem na tela.`,`Voltamos para a Garagem.`],appOpened:[`Abrindo {aplicativo}.`,`Pronto, {aplicativo}.`,`Lá vai {aplicativo}.`,`Certo, {aplicativo}.`],appRequested:[`Pedi para abrir {aplicativo}.`,`Pedido feito. {aplicativo} deve abrir.`,`Chamei {aplicativo}.`],appMissing:[`Não encontrei {aplicativo} aqui.`,`{aplicativo} não está instalado aqui.`,`Procurei {aplicativo} e não achei.`],appWhich:[`Achei mais de um. {lista}?`,`Qual deles? {lista}?`,`Tem mais de um parecido. {lista}?`],appBlockedByBrowser:[`O navegador não deixou. Toque em {aplicativo} na tela de aplicativos.`,`Por voz o navegador não abre. Toque em {aplicativo} na tela.`,`Falta um toque seu. Abra {aplicativo} na tela de aplicativos.`],appBlocked:[`O Android não deixou abrir {aplicativo}.`,`O Android segurou {aplicativo}. Abra pela tela inicial da central.`,`{aplicativo} não abriu daqui.`],openedBehind:[`Deixei {tela} no jeito. É só voltar para o {app}.`,`Pronto por aqui. Volte ao {app} para ver.`,`Já está no {app}. Falta só você voltar para ele.`],cannotClose:[`Não consigo fechar outro aplicativo. Volte pelo botão da central.`,`Outro aplicativo só fecha por ele mesmo.`,`Fechar eu não consigo. Use o botão voltar da central.`],nowhereBack:[`Não há para onde voltar daqui.`,`Você já está na primeira tela.`,`Daqui não dá para voltar mais.`],stillGuiding:[`Continuo guiando por voz.`,`A rota segue, com a minha voz.`,`Eu sigo avisando as curvas.`],guidingSilent:[`A rota segue, mas sem voz.`,`A rota continua, com a voz desligada.`,`Sigo com a rota, sem falar.`],guidingMayStop:[`Com ele na frente, a voz do mapa pode parar.`,`O mapa pode parar enquanto ele estiver na frente.`,`A voz do mapa pode falhar com ele na frente.`],displayOff:[`Tela apagada. É só tocar nela.`,`Apaguei a tela. Toque para voltar.`,`Pronto. Um toque traz a tela de volta.`],displayFailed:[`Não consegui apagar a tela.`,`A tela não apagou. Tente de novo.`,`Não deu para apagar a tela agora.`],themeSet:[`Tema {nome}. Ficou bonito!`,`Pronto, tema {nome}.`,`Agora é o tema {nome}.`,`Tema {nome} no lugar.`],sceneSet:[`Pronto, ambiente {nome}.`,`A Garagem agora é {nome}.`,`Ambiente {nome} na Garagem.`,`Mudamos de lugar. Ambiente {nome}.`],accentSet:[`Detalhes em {nome}.`,`Pronto, detalhes em {nome}.`,`Agora o destaque é {nome}.`],lookSet:[`Pronto, estilo {nome}.`,`Agora é o estilo {nome}.`,`Estilo {nome} no lugar.`],surprised:[`Que tal assim? Se não gostar, é só pedir o anterior.`,`Pronto, visual novo!`,`Olha só que diferença!`,`Caprichei no visual!`],styleBack:[`Pronto, voltou o visual anterior.`,`Voltei ao visual de antes.`,`De volta ao visual anterior.`],styleNoBack:[`Não há visual anterior para voltar.`,`Esse já é o visual mais antigo que tenho.`,`Não tenho outro visual guardado para voltar.`],styleSame:[`Esse já é o que está em uso.`,`Já está assim.`,`É esse mesmo que está na tela.`],styleMissing:[`Não encontrei o visual {nome}. Tenho {lista}.`,`{nome} não está entre os visuais. Há {lista}.`,`Esse visual eu não tenho. Escolha entre {lista}.`],styleFailed:[`O visual não mudou. Tente de novo.`,`Não consegui mudar o visual.`,`Não deu para trocar o visual agora.`],noPhoto:[`Você ainda não escolheu uma foto. Dá para escolher em Ajustes.`,`Falta escolher a foto, em Ajustes.`,`Ainda não há uma foto sua para mostrar.`],voiceLouder:[`Pronto, falo mais alto.`,`Assim você me ouve melhor.`,`Subi a minha voz.`],voiceSofter:[`Pronto, falo mais baixo.`,`Baixei a minha voz.`,`Falo mais baixo agora.`],voiceLoudest:[`Já estou no volume máximo.`,`Mais alto que isso eu não consigo.`,`Esse é o meu máximo.`],voiceSoftest:[`Já estou no volume mínimo.`,`Mais baixo que isso, só em silêncio.`,`Esse é o meu mínimo.`],voiceFaster:[`Pronto, falo mais rápido.`,`Acelerei a fala.`,`Vou mais rápido agora.`],voiceSlower:[`Pronto, falo mais devagar.`,`Vou com mais calma agora.`,`Mais devagar, combinado.`],voiceFastest:[`Mais rápido que isso eu me enrolo.`,`Já estou na velocidade máxima.`,`Esse é o meu ritmo máximo.`],voiceSlowest:[`Mais devagar que isso não dá.`,`Já estou na velocidade mínima.`,`Esse é o meu ritmo mínimo.`],voiceBack:[`Voltei a falar!`,`Estou de volta, com voz!`,`Pronto, pode me ouvir de novo.`],callOn:[`Pronto! Pode me chamar quando quiser.`,`Agora é só me chamar pelo nome.`,`Combinado. Fico na escuta.`],callAlready:[`Já estou na escuta. É só chamar.`,`Já estou atento ao chamado.`,`Pode chamar, já estou ouvindo.`],callPreparing:[`Estou me preparando. A tela avisa quando puder me chamar.`,`Falta pouco para eu ouvir o chamado. Acompanhe na tela.`,`Ligando a escuta. A tela mostra quando estiver no ponto.`],callFailed:[`Não consegui ligar a escuta. O motivo está na tela.`,`A escuta não ligou. Veja na tela o que falta.`,`Não deu para ligar a escuta. A tela diz por quê.`],callOff:[`Certo, não espero mais o chamado. Toque no microfone para falar comigo.`,`Parei de ouvir. Quando quiser, toque no microfone.`,`Microfone desligado. Para falar comigo, toque nele.`],renamed:[`Combinado, {nome}!`,`Prazer, {nome}!`,`Guardei. Oi, {nome}!`,`Muito bem, {nome}!`],askName:[`Como quer que eu chame você?`,`Que nome eu uso para você?`,`Diga o nome que você prefere.`],help:[`Você pode dizer, {exemplos}.`,`Peça, por exemplo, {exemplos}.`,`Experimente dizer, {exemplos}.`,`Dá para pedir, por exemplo, {exemplos}.`]},tt={wake:[[`Sim, {nome}? O que necessita?`,`Sim, o que necessita?`],[`Fala, {nome}! Às suas ordens!`,`Fala! Às suas ordens!`],[`Pode falar, {nome}, estou ouvindo!`,`Pode falar, estou ouvindo!`],[`Diga, {nome}, como posso ajudar?`,`Diga, como posso ajudar?`],[`Estou aqui, {nome}! O que vamos fazer?`,`Estou aqui! O que vamos fazer?`],`Pois não, chefe!`,[`Sempre às ordens, {nome}!`,`Sempre às ordens!`],[`Oi, {nome}! O que manda?`,`Oi! O que manda?`],[`Na escuta, {nome}!`,`Na escuta!`],[`Estou pronto, {nome}. É só pedir.`,`Estou pronto. É só pedir.`],`Às ordens, chefe!`,[`Diga, {nome}!`,`Diga, chefe!`],[`Sim, {nome}?`,`Sim, chefe?`],[`Opa, {nome}, estou aqui!`,`Opa, estou aqui!`],[`Fala comigo, {nome}!`,`Fala comigo!`],[`Sou todo ouvidos, {nome}!`,`Sou todo ouvidos!`],[`Oi, {nome}! Em que posso ajudar?`,`Oi! Em que posso ajudar?`],[`Copiloto na escuta, {nome}!`,`Copiloto na escuta!`],[`Manda, {nome}!`,`Manda, chefe!`],[`Presente, {nome}! O que vai ser?`,`Presente! O que vai ser?`],[`Chamou, {nome}? Estou aqui!`,`Chamou? Estou aqui!`],[`Estou com você, {nome}. Pode falar.`,`Estou com você. Pode falar.`],[`O que vai ser agora, {nome}?`,`O que vai ser agora?`],[`Pode pedir, {nome}!`,`Pode pedir!`],[`É só dizer, {nome}!`,`É só dizer!`],[`Qual é a missão, {nome}?`,`Qual é a missão?`],`Oi, chefe! Pode mandar.`,[`Conte comigo, {nome}! O que precisa?`,`Conte comigo! O que precisa?`],[`Pois não, {nome}?`,`Pois não?`],[`Estou ouvindo, {nome}! O que deseja?`,`Estou ouvindo! O que deseja?`],[`Diga lá, {nome}!`,`Diga lá!`],[`A postos, {nome}!`,`A postos!`],`Fala, chefe! Estou ouvindo.`,[`E aí, {nome}? O que vamos aprontar?`,`E aí? O que vamos aprontar?`],[`Oi, {nome}! Pode falar.`,`Oi! Pode falar.`],[`Aqui estou, {nome}! Do que precisa?`,`Aqui estou! Do que precisa?`]],misheard:[`Não entendi. Pode repetir?`,`Desculpe, não peguei. Fala de novo?`,`Não ouvi direito. Repete para mim?`,`Essa eu não entendi. Diz de novo?`,`Perdão, não captei. Pode repetir?`,`Acho que perdi alguma coisa. Repete?`,`Pode repetir? Não peguei essa.`,`Hum, não entendi. Tenta de outro jeito?`,`Não captei. Fala mais uma vez?`],giveUp:[`Ainda não entendi, desculpe. Um bom exemplo é, {exemplo}.`,`Vamos tentar depois. Você pode dizer, {exemplo}.`,`Não consegui entender. Que tal dizer, {exemplo}?`,`Fico devendo essa. Experimente dizer, {exemplo}.`,`Não deu certo agora. Mais tarde, tente dizer, {exemplo}.`,`Não peguei de novo, desculpe. Uma ideia é dizer, {exemplo}.`],unclear:[`Não entendi esse pedido. Que tal, {exemplo}?`,`Esse eu não entendi. Uma ideia é, {exemplo}.`,`Não sei o que fazer com isso. Tente, {exemplo}.`,`Isso eu não entendi. Você pode pedir, {exemplo}.`],offTopic:[`Essa eu não sei responder.`,`Disso eu não entendo.`,`Essa fica fora do meu mapa.`,`Aí já passa do que um copiloto sabe.`,`Esse assunto eu deixo para quem entende.`,`Fora do carro eu me perco.`,`Essa pergunta passou longe da minha estrada.`,`Boa pergunta, mas não é comigo.`,`Nessa eu fico devendo.`],offerMusic:[`Quer que eu toque uma música?`,`Que tal uma música?`,`Coloco uma música para a gente?`,`Vai uma música?`],offerHelp:[`Quer ouvir o que eu sei fazer?`,`Quer umas ideias do que pedir?`,`Quer saber no que eu ajudo?`],offerWeather:[`Quer saber como está o tempo?`,`Quer ouvir a previsão de hoje?`,`Vejo a previsão do tempo para você?`],offTopicCar:[`Isso eu não comando. Só nos botões do carro.`,`Nessa parte do carro eu não mexo, só leio os dados.`,`Esse botão fica com você. Eu cuido do som e do mapa.`,`Aí é com os botões do carro mesmo.`,`Os botões do carro ficam por sua conta.`],offTopicPhone:[`Ligações e mensagens ficam com o celular.`,`Com o telefone eu não mexo.`,`Não faço ligações nem leio mensagens.`,`Isso é com o celular. Eu cuido do carro e do som.`],thanks:[`Sempre às ordens! Boa viagem!`,[`De nada, {nome}!`,`De nada!`],[`Por nada, {nome}!`,`Por nada!`],[`Imagina, {nome}!`,`Imagina!`],`Disponha sempre!`,`É um prazer!`,[`Conte comigo, {nome}!`,`Conte comigo!`],`Estou aqui para isso!`,`Às ordens, chefe!`,[`Que isso, {nome}! Estamos juntos.`,`Que isso! Estamos juntos.`],[`Sempre que precisar, {nome}!`,`Sempre que precisar!`]],bye:[[`Até mais, {nome}!`,`Até mais!`],`Combinado! É só chamar.`,[`Fico por aqui, {nome}. É só chamar.`,`Fico por aqui. É só chamar.`],[`Valeu, {nome}! Até já.`,`Valeu! Até já.`],`Certo! Quando quiser, me chame.`,[`Até a próxima, {nome}!`,`Até a próxima!`],[`Tchau, {nome}! Boa viagem.`,`Tchau! Boa viagem.`],`Beleza! Sigo por aqui.`],justDriving:[`Boa! Bom passeio.`,`Combinado. Bora rodar!`,`Ótima ideia. Boa volta!`,`Perfeito. Aproveita o caminho.`],noDestination:[`Sem pressa. Quando decidir, me chama.`,`Tudo bem. Decidiu, é só falar.`,`Combinado. Quando souber, me chama.`,`Sem problema. Estou por aqui.`],leftAsIs:[`Tudo bem, deixa para lá.`,`Certo, não mexo em nada.`,`Sem problema.`,`Combinado, fica como está.`,`Beleza, deixei quieto.`,`Tranquilo, esquece então.`],patience:[`Só um instante.`,`Um momento.`,`Já vejo isso.`,`Estou vendo aqui.`,`Deixa comigo, só um segundo.`,`Só um segundo.`],tooLong:[`Demorou demais e eu parei. Tente de novo.`,`Não consegui a tempo. Tente de novo.`,`Isso não respondeu a tempo. Tente outra vez.`,`Esperei e não veio resposta. Tente mais tarde.`],broke:[`Não consegui fazer isso agora.`,`Alguma coisa falhou por aqui. Tente de novo.`,`Deu problema e não consegui. Tente outra vez.`,`Falhou por aqui, desculpe. Tente de novo.`],cannotYet:[`Isso eu ainda não sei fazer.`,`Essa eu ainda não aprendi.`,`Ainda não consigo fazer isso.`],confirm:[`Você quer {desejo}?`,`Entendi certo? Você quer {desejo}?`,`Só para confirmar, você quer {desejo}?`,`Seria isso? Você quer {desejo}?`],confirmBetween:[`Você quer {desejo}, ou {outro}?`,`Fiquei na dúvida. Você quer {desejo}, ou {outro}?`,`Qual dos dois? Você quer {desejo}, ou {outro}?`],notAnOption:[`Essa não está na lista. Qual delas?`,`Não achei essa opção. Qual delas?`,`Essa opção não existe aqui. Qual delas?`],nothingToRepeat:[`Ainda não falei nada para repetir.`,`Não tenho nada para repetir ainda.`,`Por enquanto, não há nada para repetir.`],wellWithCar:[[`Estamos muito bem, {nome}! Tudo pronto para pegar a estrada!`,`Estamos muito bem, chefe! Tudo pronto para pegar a estrada!`],[`Tudo em ordem, {nome}! O carro está bem e eu também.`,`Tudo em ordem, chefe! O carro está bem e eu também.`],[`Estamos ótimos, {nome}! É só escolher o caminho.`,`Estamos ótimos, chefe! É só escolher o caminho.`],[`Melhor impossível, {nome}! Nenhum aviso no carro.`,`Melhor impossível! Nenhum aviso no carro.`],[`Tudo certo por aqui, {nome}! Bora rodar?`,`Tudo certo por aqui, chefe! Bora rodar?`],[`Estamos muito bem, {nome}!`,`Estamos muito bem, chefe!`]],wellSoFar:[[`Estamos muito bem, {nome}! O que já li do carro está em ordem.`,`Estamos muito bem, chefe! O que já li do carro está em ordem.`],[`Tudo certo até aqui, {nome}!`,`Tudo certo até aqui, chefe!`],`Por mim, tudo ótimo! E o carro vai bem até aqui.`,[`Vamos bem, {nome}! Nada fora do normal até agora.`,`Vamos bem! Nada fora do normal até agora.`],[`Até agora, tudo em ordem, {nome}!`,`Até agora, tudo em ordem!`]],wellDemo:[[`Estamos muito bem, {nome}! Aqui na demonstração, tudo pronto para a estrada!`,`Estamos muito bem, chefe! Aqui na demonstração, tudo pronto para a estrada!`],[`Tudo certo na demonstração, {nome}!`,`Tudo certo na demonstração, chefe!`],[`Eu estou ótimo, {nome}! E o carro de demonstração também.`,`Eu estou ótimo, chefe! E o carro de demonstração também.`],[`Na demonstração, tudo em ordem, {nome}!`,`Na demonstração, tudo em ordem!`]],wellWithoutCar:[[`Eu estou ótimo, {nome}! Do carro, ainda não tenho leitura.`,`Eu estou ótimo, chefe! Do carro, ainda não tenho leitura.`],`Por aqui, tudo muito bem! Falta só a leitura do carro.`,[`Estamos muito bem, {nome}! Só não vejo os dados do carro ainda.`,`Estamos muito bem, chefe! Só não vejo os dados do carro ainda.`],[`Tudo bem comigo, {nome}! O carro ainda não está conectado.`,`Tudo bem comigo! O carro ainda não está conectado.`],[`Muito bem, {nome}! Falta conectar o carro.`,`Muito bem, chefe! Falta conectar o carro.`]],wellBut:[`Eu estou bem, mas o carro pede atenção. {aviso}`,`Quase tudo certo. {aviso}`,`Comigo tudo bem. Já o carro, nem tanto. {aviso}`,`Estamos quase perfeitos. {aviso}`],praise:[`Faço o meu melhor! E ainda temos muita estrada pela frente!`,`Faço o meu melhor, chefe!`,[`Obrigado, {nome}! Faço com carinho.`,`Obrigado! Faço com carinho.`],[`Que bom ouvir isso, {nome}!`,`Que bom ouvir isso!`],`Assim eu fico sem jeito!`,[`Você também manda bem, {nome}!`,`Você também manda bem!`],`Obrigado! Formamos uma boa dupla.`,`Valeu! Ganhei o dia.`,`Obrigado, chefe! Sigo caprichando.`],greeting:[[`{saudacao}, {nome}! O que vamos fazer?`,`{saudacao}! O que vamos fazer?`],[`{saudacao}, {nome}! Que bom ouvir você.`,`{saudacao}! Que bom ouvir você.`],[`{saudacao}, {nome}! Como posso ajudar?`,`{saudacao}! Como posso ajudar?`],[`Oi, {nome}! {saudacao}!`,`Oi! {saudacao}!`],[`{saudacao}, {nome}! É só pedir.`,`{saudacao}! É só pedir.`]],wishBack:[[`{voto} para você também, {nome}!`,`{voto} para você também!`],[`{voto}, {nome}! E que venha muita estrada boa!`,`{voto}! E que venha muita estrada boa!`],[`Obrigado, {nome}! {voto}!`,`Obrigado! {voto}!`],`{voto} para você e para todos a bordo!`,[`{voto}, {nome}!`,`{voto}, chefe!`]],birthday:[[`Parabéns, {nome}! Muita saúde e muita estrada!`,`Parabéns! Muita saúde e muita estrada!`],[`Parabéns, {nome}! Hoje o dia é seu.`,`Parabéns! Hoje o dia é seu.`],[`Feliz aniversário, {nome}!`,`Feliz aniversário!`],[`Que notícia boa, {nome}! Parabéns, e que venha um ano cheio de viagens!`,`Que notícia boa! Parabéns, e que venha um ano cheio de viagens!`]],whoAreYou:[`Eu sou o {remi}, seu copiloto. Cuido da música, do caminho e dos dados do carro.`,`Sou o {remi}, o assistente do {app}. Música, caminho, clima e carro são comigo.`,`Me chamo {remi}. Vou com você, cuidando do som, do mapa e do carro.`,`Sou o {remi}, seu copiloto.`,`O {remi}, assistente do {app}.`,`{remi}, às suas ordens!`],whoAmI:[`Você é {nome}, claro!`,`Quem manda aqui é você, {nome}!`,`{nome}! Eu não esqueço.`,`Você é {nome}, e o banco é seu.`],whoAmIUnknown:[`Ainda não sei o seu nome. Como quer que eu chame você?`,`Não me disseram ainda. Qual é o seu nome?`,`Ainda não sei. Qual é o seu nome?`,`Não sei ainda. Como você se chama?`],complaint:[[`Desculpe, {nome}. Vamos de novo?`,`Desculpe. Vamos de novo?`],`Foi mal. Me diga de outro jeito que eu tento.`,[`Puxa, {nome}, desculpe. O que faltou?`,`Puxa, desculpe. O que faltou?`],`Tem razão. Vamos tentar outra vez?`,`Desculpe por essa. Pode pedir de novo.`],love:[[`Também adoro a sua companhia, {nome}!`,`Também adoro a sua companhia!`],`Assim o motor até acelera!`,`Que bom! Viajar com você é a melhor parte.`,[`Eu também, {nome}! Vamos longe juntos.`,`Eu também! Vamos longe juntos.`],`Ganhei o dia com essa!`]},nt={garage:`a Garagem`,navigation:`o mapa`,music:`a música`,cockpit:`o painel`,trips:`as viagens`,refuel:`os abastecimentos`,apps:`os aplicativos`,settings:`os ajustes`},rt={video:`os vídeos`,consumption:`o consumo`,fuel:`o combustível`,readings:`as leituras do carro`,diagnostics:`o diagnóstico`,appearance:`a personalização`,system:`os ajustes do sistema`,jarvis:`os ajustes do assistente`,vehicle:`os ajustes do carro`,data:`os dados guardados`,about:`a tela Sobre`},it=(e,t)=>(t&&rt[t])??nt[e]??`a tela`,at={speed:`a velocidade`,rpm:`as rotações do motor`,gear:`a marcha`,coolant:`a temperatura do motor`,outside:`a temperatura lá fora`,voltage:`a carga da bateria`,instant:`o consumo de agora`,average:`o consumo médio`,range:`quanto ainda dá para rodar`,fuel:`quanto tem no tanque`,odometer:`a quilometragem do carro`,boost:`a pressão do turbo`,intake:`a temperatura do ar que entra no motor`,load:`a carga do motor`,oil:`como está o óleo`,tyres:`a calibragem dos pneus`},ot={model:`o modelo do carro`,engine:`qual é o motor do carro`,power:`a potência do carro`,torque:`o torque do carro`,gearbox:`como é o câmbio do carro`,tank:`o tamanho do tanque`,trunk:`o tamanho do bagageiro`,size:`as medidas do carro`,tyres:`a medida dos pneus`,consumption:`o consumo de fábrica`},st={time:`quanto tempo falta`,distance:`quantos quilômetros faltam`,arrival:`a hora de chegada`,"next-turn":`a próxima manobra`,"speed-limit":`o limite de velocidade`,radar:`se há radar à frente`,toll:`se há pedágio no caminho`,traffic:`como está o trânsito`,street:`o nome da rua`};function ct(e){return e?e.sameArtist?`que eu toque mais do mesmo artista`:e.recent?`que eu toque as músicas mais novas`:e.title&&e.artist?`que eu toque ${e.title}, com ${e.artist}`:`que eu toque ${e.title??e.artist??(e.album?`o álbum ${e.album}`:e.genre??e.text)}`:`que eu toque uma música`}function lt({text:e,saved:t,category:n}){return t?t===`home`?`para casa`:`para o trabalho`:e?`até ${e}`:n?`até o lugar mais próximo`:`até lá`}function ut(e){return e.kind===`now`?`agora`:e.kind===`weekend`?`no fim de semana`:e.kind===`week`?`nos próximos dias`:e.days===0?`hoje`:e.days===1?`amanhã`:`nesse dia`}var dt=e=>e.volume?`que eu fale mais ${e.volume>0?`alto`:`baixo`}`:`que eu fale mais ${e.speed===1?`rápido`:`devagar`}`;function ft(e){switch(e.id){case`music.play`:return ct(e.query);case`music.next`:return`que eu passe para a próxima música`;case`music.previous`:return`que eu volte para a música anterior`;case`music.pause`:return`que eu pause o som`;case`music.resume`:return`que o som continue`;case`music.restart`:return`que a música volte ao início`;case`music.shuffle`:return e.on?`que eu misture as músicas`:`as músicas na ordem da lista`;case`music.repeat`:return e.mode===`off`?`que eu pare de repetir`:e.mode===`one`?`que eu repita essa música`:`que eu repita a lista`;case`music.what`:return`saber que música é essa`;case`music.library`:return`saber que músicas você tem`;case`volume.set`:return`o volume em ${e.percent} por cento`;case`volume.step`:return`que eu ${e.direction>0?`aumente`:`abaixe`} o volume`;case`volume.mute`:return e.on?`que eu tire o som`:`o som de volta`;case`nav.go`:return`que eu trace a rota ${lt(e.place)}`;case`nav.nearby`:return`que eu procure um lugar aqui perto`;case`nav.start`:return`que eu inicie a rota`;case`nav.stop`:return`que eu encerre a rota`;case`nav.fact`:return`saber ${st[e.fact]}`;case`nav.where`:return`saber onde estamos`;case`nav.voice`:return e.on?`a voz do mapa ligada`:`a voz do mapa desligada`;case`nav.reroute`:return`que eu refaça a rota`;case`nav.save`:return`que eu guarde o lugar como ${e.as===`home`?`casa`:`trabalho`}`;case`car.reading`:return`saber ${at[e.reading]}`;case`car.status`:return`saber como está o carro`;case`car.faults`:return`saber se há algum defeito no carro`;case`car.available`:return`saber o que eu consigo ler do carro`;case`car.spec`:return`saber ${ot[e.about]}`;case`trip.status`:return`saber como está a viagem`;case`trip.end`:return`que eu encerre a viagem`;case`trip.name`:return e.name?`que a viagem se chame ${e.name}`:`dar um nome para a viagem`;case`fuel.compare`:return`saber se compensa álcool ou gasolina`;case`fuel.last`:return`saber do último abastecimento`;case`fuel.log`:return`que eu anote um abastecimento`;case`weather`:return`saber como fica o tempo ${ut(e.when)}${e.place?` em ${e.place}`:``}`;case`weather.route`:return`saber o tempo no caminho`;case`weather.alerts`:return`saber se há alerta do tempo`;case`screen.open`:return`que eu abra ${it(e.screen,e.part)}`;case`screen.home`:return`que eu volte para a Garagem`;case`screen.back`:return`que eu volte uma tela`;case`app.open`:return e.name?`que eu abra ${e.name}`:`que eu abra um aplicativo`;case`display.off`:return`que eu apague a tela`;case`display.on`:return`que eu ligue a tela`;case`style.set`:return e.name?`o visual ${e.name}`:`que eu mude o visual`;case`clock.time`:return`saber as horas`;case`clock.date`:return`saber que dia é hoje`;case`remi.stop`:return`que eu pare de falar`;case`remi.bye`:return`encerrar por aqui`;case`remi.repeat`:return`que eu repita`;case`remi.help`:return`saber o que eu sei fazer`;case`remi.voice`:return dt(e);case`remi.mute`:return e.on?`que eu fique em silêncio`:`que eu volte a falar`;case`remi.call`:return e.on?`que eu atenda quando me chamar`:`que eu pare de esperar o chamado`;case`remi.rename-user`:return e.name?`que eu chame você de ${e.name}`:`que eu chame você de outro nome`;default:return null}}var pt={...tt,...et},mt=new Ee,ht=()=>b(h().jarvis.ownerName),gt=e=>/^\S*\p{Lu}/u.test(e)?e:e.charAt(0).toUpperCase()+e.slice(1),_t=(e,t)=>e.replace(/\{(\w+)\}/g,(n,r,i)=>{let a=t[r];return a===void 0?n:i===0||/[.!?] $/.test(e.slice(0,i))?gt(a):a}).replace(/,(?=[.!?,])/g,``);function M(e,t={},n=!1){let r=ht(),i=pt[e].map(e=>Te(e,r));return _t(mt.draw(e,n?function(e){let t=e.filter(e=>e.length<=42);return t.length>=Ce?t:[...e].sort((e,t)=>e.length-t.length).slice(0,Ce)}(i):i),{remi:pe.assistant,app:pe.name,...t})}function vt(e,t){return e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} ${t} ${e[e.length-1]}`}var yt=e=>e?2:3,bt=(e,t,n)=>`${e.toLocaleString(`pt-BR`)} ${e===1?t:n}`,xt=(...e)=>e.filter(e=>e!==``).join(` `),St=.6,Ct=.8,wt=new Set([`trip.end`,`trip.name`,`nav.stop`,`nav.save`,`fuel.log`,`display.off`,`remi.mute`,`remi.call`,`remi.rename-user`]),Tt=new Set([`trip.end`,`nav.stop`,`fuel.log`,`display.off`,`remi.mute`,`remi.call`]),Et=/^(nav\.fact|car\.(reading|spec)|weather|music\.library)$/,en=({id:e})=>wt.has(e),tn=e=>en(e)?Ct:St,N=({intent:e,score:t})=>e.id!==`unknown`&&t>=tn(e),nn=`Aracaju,Belém,Belo Horizonte,Boa Vista,Brasília,Campo Grande,Cuiabá,Curitiba,Florianópolis,Floripa,Fortaleza,Goiânia,João Pessoa,Macapá,Maceió,Manaus,Natal,Palmas,Porto Alegre,Porto Velho,Recife,Rio Branco,Rio de Janeiro,Salvador,São Luís,São Paulo,Sampa,Teresina,Vitória`,rn=`Beto Carrero,Beto Carrero World,Vila Velha,Ilha do Mel,Cataratas do Iguaçu,Hopi Hari,Beach Park`,an=[[`RS`,`Alvorada,Bagé,Bento Gonçalves,Cachoeira do Sul,Cachoeirinha,Camaquã,Canela,Canoas,Capão da Canoa,Caxias do Sul,Cruz Alta,Erechim,Feliz,Garibaldi,Gramado,Gravataí,Ijuí,Lajeado,Livramento,Não-Me-Toque,Nova Petrópolis,Novo Hamburgo,Osório,Passo Fundo,Pelotas,Rio Grande,Santa Cruz do Sul,Santa Maria,Santa Rosa,Santana do Livramento,Santo Ângelo,São Leopoldo,Sapiranga,Torres,Tramandaí,Uruguaiana,Vacaria,Viamão`],[`SC`,`Araranguá,Balneário Camboriú,Barra Velha,Biguaçu,Blumenau,Bombinhas,Brusque,Caçador,Camboriú,Campos Novos,Canoinhas,Chapecó,Concórdia,Criciúma,Curitibanos,Garopaba,Gaspar,Governador Celso Ramos,Imbituba,Indaial,Itajaí,Itapema,Itapoá,Jaraguá do Sul,Joaçaba,Joinville,Lages,Laguna,Mafra,Navegantes,Palhoça,Penha,Piçarras,Pomerode,Porto Belo,Porto União,Rio do Sul,São Bento do Sul,São Francisco do Sul,São Joaquim,São José,São Miguel do Oeste,Timbó,Treze Tílias,Tubarão,Urubici,Videira,Xanxerê`],[`PR`,`Almirante Tamandaré,Antonina,Apucarana,Arapongas,Araucária,Assis Chateaubriand,Bandeirantes,Cambará,Cambé,Campina Grande do Sul,Campo Largo,Campo Magro,Campo Mourão,Cândido de Abreu,Capanema,Carambeí,Cascavel,Castro,Chopinzinho,Cianorte,Colombo,Colorado,Contenda,Cornélio Procópio,Coronel Vivida,Curiúva,Dois Vizinhos,Fazenda Rio Grande,Foz do Iguaçu,Francisco Beltrão,Goioerê,Guaíra,Guamiranga,Guarapuava,Guaratuba,Ibaiti,Ibiporã,Imbaú,Imbituva,Inácio Martins,Ipiranga,Irati,Itaperuçu,Ivaí,Ivaiporã,Jacarezinho,Jaguariaíva,Jandaia do Sul,Lapa,Laranjeiras do Sul,Londrina,Mallet,Mandaguari,Mandirituba,Marechal Cândido Rondon,Marialva,Maringá,Matinhos,Medianeira,Morretes,Ortigueira,Palmeira,Palotina,Paranaguá,Paranavaí,Pato Branco,Paulo Frontin,Pinhais,Pinhão,Piraí do Sul,Piraquara,Pitanga,Ponta Grossa,Pontal do Paraná,Porto Amazonas,Prudentópolis,Quatro Barras,Quedas do Iguaçu,Realeza,Rebouças,Reserva,Rio Azul,Rio Branco do Sul,Rio Negro,Rolândia,Santa Helena,Santa Terezinha de Itaipu,Santo Antônio da Platina,São João do Triunfo,São José dos Pinhais,São Mateus do Sul,São Miguel do Iguaçu,Sarandi,Sengés,Siqueira Campos,Teixeira Soares,Telêmaco Borba,Terra Rica,Tibagi,Tijucas do Sul,Toledo,Ubiratã,Umuarama,União da Vitória,Ventania,Wenceslau Braz`],[`SP`,`Americana,Aparecida do Norte,Araçatuba,Araraquara,Atibaia,Barretos,Barueri,Bauru,Bertioga,Botucatu,Bragança Paulista,Campinas,Campos do Jordão,Caraguatatuba,Casa Branca,Cotia,Cubatão,Diadema,Embu das Artes,Franca,Guarujá,Guarulhos,Holambra,Hortolândia,Ilhabela,Indaiatuba,Itanhaém,Itapetininga,Itapeva,Itu,Jacareí,Jaú,Jundiaí,Limeira,Marília,Mauá,Mogi das Cruzes,Mongaguá,Olímpia,Osasco,Ourinhos,Peruíbe,Pindamonhangaba,Piracicaba,Praia Grande,Presidente Prudente,Registro,Ribeirão Preto,Rio Claro,Santo André,Santos,São Bernardo do Campo,São Caetano do Sul,São Carlos,São José do Rio Preto,São José dos Campos,São Sebastião,São Vicente,Serra Negra,Sorocaba,Sumaré,Suzano,Taboão da Serra,Tatuí,Taubaté,Ubatuba,Valinhos,Vinhedo,Votuporanga`],[`RJ ES`,`Angra dos Reis,Araruama,Armação dos Búzios,Arraial do Cabo,Barra Mansa,Belford Roxo,Búzios,Cabo Frio,Campos dos Goytacazes,Duque de Caxias,Itaboraí,Itaperuna,Macaé,Maricá,Niterói,Nova Friburgo,Nova Iguaçu,Paraty,Petrópolis,Resende,Rio das Ostras,São Gonçalo,São João de Meriti,Teresópolis,Volta Redonda,Cachoeiro de Itapemirim,Colatina,Guarapari,Linhares,Serra,Vila Velha`],[`MG`,`Araguari,Araxá,Barbacena,Betim,Capitólio,Caratinga,Contagem,Diamantina,Divinópolis,Governador Valadares,Ipatinga,Itabira,Itajubá,Juiz de Fora,Lavras,Luz,Mariana,Monte Verde,Montes Claros,Muriaé,Ouro Preto,Paracatu,Passa Quatro,Passos,Patos de Minas,Poços de Caldas,Pouso Alegre,São João del Rei,São Lourenço,Sete Lagoas,Teófilo Otoni,Tiradentes,Três Corações,Uberaba,Uberlândia,Varginha,Viçosa`],[`DF GO MT MS`,`Alto Paraíso,Anápolis,Aparecida de Goiânia,Águas Claras,Águas Lindas de Goiás,Bonito,Caldas Novas,Catalão,Cáceres,Corumbá,Dourados,Formosa,Itumbiara,Jataí,Lucas do Rio Verde,Luziânia,Pirenópolis,Ponta Porã,Rio Verde,Rondonópolis,Sinop,Sorriso,Taguatinga,Três Lagoas,Várzea Grande`],[`BA SE AL PE PB RN CE PI MA`,`Arapiraca,Arraial d’Ajuda,Barreiras,Camaçari,Campina Grande,Caruaru,Caucaia,Chapada Diamantina,Crato,Cumbuco,Eunápolis,Feira de Santana,Fernando de Noronha,Garanhuns,Gravatá,Ilhéus,Imperatriz,Itabuna,Itacaré,Jaboatão dos Guararapes,Jequié,Jericoacoara,Juazeiro,Juazeiro do Norte,Lauro de Freitas,Maragogi,Maracanaú,Mossoró,Olinda,Parnaíba,Parnamirim,Petrolina,Pipa,Porto de Galinhas,Porto Seguro,Sobral,Teixeira de Freitas,Trancoso,Vitória da Conquista`],[`AC AM AP PA RO RR TO`,`Altamira,Ananindeua,Araguaína,Ariquemes,Castanhal,Gurupi,Ji-Paraná,Manacapuru,Marabá,Parauapebas,Santarém,Vilhena`]],on=new Set([nn,rn,...an.map(([,e])=>e)].join(`,`).split(`,`).map(r)),sn=new Set([`mariana`,`marilia`,`gaspar`,`colorado`,`santos`]),cn=e=>sn.has(r(e)),ln=Math.max(...[...on].map(e=>e.split(` `).length)),un=/^(ir|vou|vamos|vai|iamos|chegar|chego|chegamos|voltar|volto|levar)$/,dn=/^(km|quilometros?|longe|perto|distancia|saudades?|rumo|sentido|centro)$/,fn=/^(?:|(?:por favor|de carro|fica|eh|esta|dah|vai|no|na|nesse|amanha|hoje|me leva)(?: .*)?)$/;function pn(e,t){var n,r;let[i,a]=[((n=e[t-1])==null?void 0:n.plain)??``,((r=e[t-2])==null?void 0:r.plain)??``];if(t===0){let t=mn(e,0);return(t>1||t===1&&e.length>1&&!/^(natal|serra|penha|formosa)$/.test(e[0].plain))&&fn.test(e.slice(t).map(e=>e.plain).join(` `))?t:0}return!/^(pra|pro|para|ate|em|rumo|sentido)$/.test(i)&&!(i===`a`&&un.test(a))&&!(i===`de`&&dn.test(a))?0:mn(e,t)}function mn(e,t){for(let n=Math.min(ln,e.length-t);n>0;n--){let r=e.slice(t,t+n).map(e=>e.plain).join(` `);if(on.has(r)&&!sn.has(r))return n}return 0}function hn(e){let t=an.findIndex(([t])=>e&&t.split(` `).includes(e)),n=e=>Math.abs(e-t),r=an.map(([,e],t)=>({names:e,at:t})).sort((e,r)=>t<0?0:n(e.at)-n(r.at)),[i,...a]=t<0?[{names:nn},...r]:r;return[...new Set([i.names,nn,rn,...a.map(({names:e})=>e)].join(`,`).split(`,`))]}var gn={fuel:`posto postos banheiro banheiros toalete sanitario calibrador`,restaurant:`restaurante restaurantes lanchonete lanchonetes pizzaria pizzarias churrascaria churrascarias hamburgueria lanche rodizio lancheria pastelaria esfiharia buffet cantina`,cafe:`cafe cafeteria padaria padarias panificadora cafezinho confeitaria`,pharmacy:`farmacia farmacias drogaria remedio remedios`,hospital:`hospital hospitais upa`,hotel:`hotel hoteis pousada pousadas motel hospedagem hostel`,supermarket:`mercado mercados supermercado supermercados mercadinho hipermercado mercearia`,mechanic:`mecanico mecanica oficina oficinas guincho alinhamento balanceamento`,tyres:`borracharia borracharias borracheiro furou furei furado estourou`,parking:`estacionamento estacionamentos estacionar estaciono estacione vaga vagas`,bank:`banco bancos caixa eletronico sacar saque`},_n={fuel:`shell ipiranga petrobras`,restaurant:`mcdonalds mcdonald mequi habibs bobs subway outback giraffas madero burger graal`,cafe:`starbucks`,pharmacy:`panvel nissei drogasil`,supermarket:`carrefour atacadao assai muffato condor`,bank:`itau bradesco santander sicredi sicoob`},vn=new Map,yn=new Set;for(let[e,t]of Object.entries(gn))for(let n of t.split(` `))vn.set(n,e);for(let[e,t]of Object.entries(_n))for(let n of t.split(` `))vn.set(n,e),yn.add(n);var bn={"tirar dinheiro":`bank`,"pegar dinheiro":`bank`,"sacar dinheiro":`bank`,"posto de saude":`hospital`,"auto eletrica":`mechanic`,"loja de pneu":`tyres`,"loja de pneus":`tyres`},xn=e=>vn.get(e)??bn[e],Sn=e=>yn.has(e),Cn=()=>vn.keys(),wn=new Set(`de do da gasolina combustivel mecanica pronto auto center eletronico horas vinte quatro aberto aberta abertos boa bom barato barata simples bonito grande pequeno limpo legal confortavel`.split(` `)),Tn={floripa:`Florianópolis`,sampa:`São Paulo`,bh:`Belo Horizonte`,beaga:`Belo Horizonte`,poa:`Porto Alegre`,foz:`Foz do Iguaçu`,jampa:`João Pessoa`},En=e=>Tn[e],er=new Set([`casa`,`lar`,`casinha`]),tr=new Set([`trabalho`,`servico`,`trampo`,`firma`,`trabalhar`,`escritorio`,`empresa`]),nr=.8,rr=/^(?:(?:ah|bom|olha|eh|e|entao|remi|eu|a gente|acho que|por enquanto|hoje) )*(?:ainda )?(?:nao sei|nao|nao precisa|nao decidi|nao decidimos|nenhum(?: lugar)?|lugar nenhum|a lugar nenhum|sei la|depois eu (?:falo|vejo|digo|te falo)|espera(?: ai| um pouco)?|calma|pode deixar|deixa(?: pra la| assim| quieto)?)(?: (?:ainda|agora|nao|remi|obrigad[oa]|sei|ai|hoje|precisa))*$/,ir=/(?:^|\s)(?:dar uma (?:volta|voltinha|rodada)|passear|sem (?:destino|rumo)|(?:rodar|andar) por ai)(?: (?:por ai|de carro|(?:na|pela) cidade|rapidinho))?$/,ar=/^(?:(?:ah|bom|olha|eh|e|entao|oi|remi|hoje|agora|primeiro|sim|isso|eu|nos|a gente|acho que|pode ser|direto|de volta)\s+)+/,or=/^(?:(?:eu |a gente |nos )?(?:quero|queria|preciso|precisamos|tenho que|temos que|tem que|gostaria de|vamos|vou|vai|estou|estamos|to|tamo|ta|esta|bora|partiu|simbora|toca|segue|me leva|nos leva|leva a gente|leva|ir|indo|rota|navegar|navega|passar|passa|parar|voltar|viajar|dar uma passada|dar um pulo)\s+)+/,sr=/^(?:(?:direto |la )?(?:pr[ao]s?|para(?: [ao]s?)?|ate(?: [ao]s?)?|aos?|as?|n[ao]s?|em|num|numa|rumo a|sentido)\s+)/,cr=/^(?:tras|frente|la|ca|ai|ali|aqui|dentro|fora|cima|baixo|o? ?lado|mim|ti|voce|voces|ele|ela|eles|elas|gente|que|quem|quando|depois|amanha|hoje|agora|sempre|isso|isto|com|de|nao|tudo|nada|um pouco|cama|banho|banheiro|fazer xixi|embora(?! pra | para )|meio|porta malas?|beber|verdade|serio|segunda|terca|quarta|quinta|sexta|sabado|domingo|consulta|reuniao|prova|aula)(?:\s|$)/,lr=/^(?:minha |meu |a |o )?(?:mae|pai|filh[oa]s?|criancas?|nene|bebe|todo mundo)$/,ur=new Set([`vitoria`,`mariana`,`marilia`]),dr=/(?:^|\s)(?:amanha|ontem|outro dia|mais tarde|(?:semana|mes|ano) que vem)(?:\s|$)/,fr=new Set(`rua avenida av praca travessa alameda rodovia estrada br centro bairro vila jardim parque shopping hotel pousada escola colegio creche faculdade universidade igreja catedral santuario praia lagoa cachoeira represa aeroporto rodoviaria terminal estacao porto estadio arena museu teatro cinema feira loja predio condominio chacara sitio fazenda clube academia clinica consultorio laboratorio prefeitura forum cartorio detran correio correios delegacia zoologico casa cidade padaria lanchonete salao barbearia`.split(` `)),pr=/\s(?:parana|santa catarina|sao paulo|rio grande do sul|minas gerais|rio de janeiro|bahia|goias|pr|sc|sp|rs|mg|rj|ba|go)$/,mr=/\s(?:por favor|remi|mesmo|agora|hoje|entao|ne|ta|obrigad[oa])$/,hr=e=>{let t=e;for(;mr.test(t);)t=t.replace(mr,``);return t};function gr(e,t,n){let i=hr(r(e)).replace(ar,``),a=i.replace(or,``),o=a.replace(sr,``);if(o===``||dr.test(i)||cr.test(o)||/\s(?:de tras|da frente)$/.test(o)||lr.test(o)&&!n.some(e=>r(e)===o))return!1;if(a!==i&&(t.saved||t.category)||/^(?:pr[ao]s?|para|ate|aos?|rumo|sentido|direto)\s/.test(a)||a!==i&&o!==a)return!0;let s=o.replace(/^(?:o|a|os|as|um|uma)\s+/,``),c=s.replace(pr,``);if(on.has(c)&&!ur.has(c)||n.some(e=>r(e)===s||r(e)===c))return!0;let[l,...u]=s.split(` `);return t.saved&&u.length>0?!1:(fr.has(l)||er.has(l)||tr.has(l)||xn(l)!==void 0)&&u.length<=7&&!/\s(?:ta|tava|esta|estava|foi|eh|era|tem|tinha|ficou|vai|fica|ligou|ve|gente|eu|ele|ela)\s/.test(` ${u.join(` `)} `)}var _r=({id:e})=>/^(?:chat|unknown|off-topic|answer\.|remi\.(?:bye|voice))/.test(e);function vr(e,t,n){let i=e=>e.id===`nav.go`||e.id===`nav.nearby`?e.place:null,a=hr(r(e.text));if(rr.test(a)||ir.test(a))return{intent:{id:`answer.no`},score:1,text:e.text};if(/(?:^|\s)(?:pr[ao]\s(?:tras|frente|la|ca)|(?:ir|vou|vai|vem|senta|fica) no meio)$/.test(a))return null;for(let r of[e,t]){let e=r.intent.id===`answer.free`?r.intent.intent:r.intent,t=e?i(e):null;if(t&&N(r)&&gr(r.text,t,n))return r}return!_r(t.intent)&&!i(t.intent)&&N(t)&&t.score>=nr?t:null}var yr=({id:e})=>e.startsWith(`music.`)||e.startsWith(`volume.`),br=.85,xr=new Set([`remi.stop`,`remi.bye`]);function Sr(e,t,n){let{intent:r,score:i}=e;return n===`sound`?(yr(r)||xr.has(r.id))&&i>=br?{kind:`act`,intent:r}:{kind:`ignore`}:n===`follow-up`&&(r.id===`off-topic`||!N(e))?{kind:`ignore`}:r.id===`unknown`?{kind:`misheard`}:r.id===`off-topic`?{kind:`reply`,reply:ti(r.about,t)}:r.id.startsWith(`answer.`)?N(e)?Cr(e,t.expecting):{kind:`misheard`}:N(e)?r.id===`remi.repeat`?{kind:`repeat`}:{kind:`act`,intent:r,also:e.also}:ei(e)}function Cr({intent:e,text:t,also:n},i){if(!i)return{kind:`misheard`};if(e.id===`answer.no`)return i.kind===`confirm`&&i.no?{kind:`act`,intent:i.no,choice:i.choice,also:n}:n?{kind:`act`,intent:n}:{kind:`reply`,reply:{outcome:`answer`,say:M(i.kind===`fill`&&i.intent.id===`nav.go`?ir.test(r(t))?`justDriving`:`noDestination`:`leftAsIs`)}};if(e.id===`answer.yes`){if(i.kind===`confirm`)return{kind:`act`,intent:i.yes,choice:i.choice,confirmed:!0,also:n};if(i.kind===`choose`&&i.options.length===1)return{...wr(i.options[0]),also:n}}if(e.id===`answer.pick`&&i.kind===`choose`){let t=Tr(e,i.options);if(t)return{...wr(t),also:n}}return e.id===`answer.free`&&e.intent?{kind:`act`,intent:e.intent,also:n}:i.kind===`choose`?{kind:`reply`,reply:{outcome:`ask`,say:M(`notAnOption`),expect:i}}:{kind:`misheard`}}var wr=e=>({kind:`act`,intent:e.intent,choice:e,confirmed:!0});function Tr({index:e,text:t},n){if(e!==null)return n[e<0?n.length+e:e];let i=r(t??``);return i===`mais recente`?n[0]:n.find(({label:e,detail:t})=>i!==``&&r(`${e} ${t??``}`).includes(i))}var Er=e=>{let t=e.replace(/^que eu /,``).replace(/^saber /,``);return t.charAt(0).toUpperCase()+t.slice(1)};function ei({intent:e,runnerUp:t}){let n=ft(e);if(!n)return{kind:`misheard`};let r=t?ft(t):null;if(t&&r&&r!==n){let i=[e,t].map((e,t)=>({id:`duvida-${t}`,label:Er(t===0?n:r),intent:e}));return{kind:`reply`,reply:{outcome:`ask`,say:M(`confirmBetween`,{desejo:n,outro:r}),expect:{kind:`choose`,options:i}}}}return{kind:`reply`,reply:{outcome:`ask`,say:M(`confirm`,{desejo:n}),expect:{kind:`confirm`,yes:e}}}}function ti(e,{driving:t,playing:n}){if(e)return{outcome:`refused`,say:M(e===`phone`?`offTopicPhone`:`offTopicCar`,{},t)};let r=M(`offTopic`,{},t);if(t)return{outcome:`refused`,say:r};let i=[[`offerHelp`,{id:`remi.help`}],[`offerWeather`,{id:`weather`,when:{kind:`day`,days:0},aspect:`general`,place:null}]];n||i.push([`offerMusic`,{id:`music.play`,query:null}]);let[a,o]=i[Math.floor(Math.random()*i.length)];return{outcome:`refused`,say:xt(r,M(a)),expect:{kind:`confirm`,yes:o}}}var ni={nav:25e3,weather:15e3,"music.play":2e4},ri=8e3,ii=e=>ni[e]??ni[e.split(`.`)[0]]??ri;async function ai(e,{find:t,clock:n}){let{intent:r,context:i,signal:a}=e;if(a.aborted)return null;let o=new AbortController,s=()=>void 0,c=new Promise(e=>s=e),l=()=>s(`cancelled`);a.addEventListener(`abort`,l);let u=n.after(ii(r.id),()=>s(`late`)),d=(async()=>{let n=await t(r.id);return n?n({...e,signal:o.signal}):{outcome:`unavailable`,say:M(`cannotYet`,{},i.driving)}})().catch(e=>(o.signal.aborted||console.warn(`[remi] falha ao atender`,r.id,e),{outcome:`failed`,say:M(`broke`,{},i.driving)})),f=await Promise.race([d,c]);return u(),a.removeEventListener(`abort`,l),typeof f==`object`?a.aborted?null:f:(o.abort(),f===`late`?{outcome:`failed`,say:M(`tooLong`,{},i.driving)}:null)}var oi=`reme`,si=[`ei`,`oi`,`olá`,`e aí`,`fala`,`ô`,`ok`,`opa`,`rei`],ci=[`remei remédio remédios remete remetem regime reino regina emily rei meu lema tema problema sistema esquema cinema`,`comi dormi rimos arrumei sumi resumi tomei queimei lembrei entrei reli revi reze remarca remarquei remove remendo remessa renova reúne reunião`,`gente homem menina menino família academia nome filme firme meme remix come some dorme`,`renê renan renata romeu romi romero romênia ramon ramona rômulo raimundo mimi noemi naomi miriam emília emílio camila mônica emerson yasmin jeremias`,`guilherme jaime hermes aline marlene`].flatMap(e=>e.split(` `)),li=5;function ui(e=[]){let t=[oi,...e],n=[...t,...si.flatMap(e=>t.flatMap(t=>[`${e} ${t}`,`[unk] ${e} ${t}`]))],r=ci.filter(t=>!e.includes(t));return[...Array.from({length:li},()=>n).flat(),...si.map(e=>`${e} [unk]`),...r.flatMap(e=>[e,`o ${e}`,`ei ${e}`]),`[unk]`,`[unk] [unk]`]}var di=new Set([`ei`,`e`,`aí`,`oi`,`olá`,`fala`,`ô`,`o`,`ok`,`opa`,`rei`]),fi=new Set([`ei`,`aí`,`oi`,`olá`,`fala`,`ok`,`opa`,`rei`]),pi={strict:{sure:{called:.9,bare:2,shortest:.23},alone:{called:.7,bare:.9,shortest:.17},faint:{called:.5,bare:.7,shortest:.14}},normal:{sure:{called:.83,bare:.9,shortest:.19},alone:{called:.4,bare:.5,shortest:.14},faint:{called:.3,bare:.4,shortest:.11}},loose:{sure:{called:.7,bare:.75,shortest:.17},alone:{called:.3,bare:.4,shortest:.11},faint:{called:.2,bare:.3,shortest:.11}}},mi={strict:{called:.8,bare:2,shortest:.23},normal:{called:.7,bare:.8,shortest:.2},loose:{called:.7,bare:.8,shortest:.2}},hi={called:.9,bare:2,shortest:.23},gi=.8,_i=.25,vi=.12,yi=.9,bi=.13,xi=.12,Si=.92,Ci=.06,wi=.28,Ti=e=>(e==null?void 0:e.word)===`[unk]`&&e.end-e.start<=bi,Ei=(e,t=[])=>e.split(` `).some(e=>e===`reme`||t.includes(e)),ea=e=>/r[eéê]m[eéêi]|\bmim\b/i.test(e),ta=e=>/(^|[^a-zà-ÿ])(ei|aí|oi|olá|fala|ok|opa)[\s,!.]+r[eéê]mi(?![a-zà-ÿ])/i.test(e);function na(e,t,n){if(t!==null)return[[`sure`,n?hi:mi[e]]];let r=pi[e];return[[`sure`,r.sure],[`alone`,r.alone],[`faint`,r.faint]]}function ra(e,t,n){let r=t;for(;;){let t=Ti(e[r-1])&&e[r-2]!==void 0&&n(e[r-2])?r-2:r-1;if(t<0||!n(e[t])||e[t+1].start-e[t].end>gi)return r;r=t}}function ia(e,t,n=null,r=[]){if(n!==null&&ta(n))return null;let i=n!==null&&ea(n),a=na(t,n,i),o=null,s=a.length;for(let t=0;t<e.length;t++){let c=e[t],l=r.includes(c.word);if(c.word!==`reme`&&!l)continue;let u=ra(e,t,({word:e})=>di.has(e)||!l&&e===`reme`),d=u<t&&(!(l||i)||e.slice(u,t).some(({word:e})=>fi.has(e)));if(l&&!d)continue;let f=Ti(e[u-1])?u-1:u,p=e[f-1],m=n===null&&p?e[f].start-p.end:_i;if(m<vi||m<_i&&c.conf<yi)continue;let h=e[t+1],g=n===null&&h!==void 0&&h.start-c.end<xi,_=e=>d?e.called:g?Math.max(e.bare,Si):e.bare,v=c.end-c.start,y=m<_i||n===null&&d&&c.start-e[t-1].end<Ci&&v<wi,b=a.findIndex(([e,t])=>v>=t.shortest&&c.conf>=_(t)&&(e!==`sure`||!y));b<0||b>=s||(s=b,o={word:c.word,start:e[u].start,end:c.end,confidence:c.conf,certainty:a[b][0]})}return o}var aa=8e3,oa=1300,sa=3,ca=2,la=3,ua=2,da=``,fa=ui(oe),pa=class{constructor(e,t,n){this.teaching={step:1,heard:null,result:null},this.found=[],this.misses=0,this.silences=0,this.unclear=!1,this.stopPause=()=>void 0,this.settings=e,this.clock=t,this.host=n,this.list=ui(e.callAs)}next(){this.list=ui(this.settings.callAs),this.unclear=!1,this.tell({step:this.found.length+1,heard:null}),this.host.hear(aa)}read(e){let{sensitivity:t,callAs:n}=this.settings;if(this.list!==fa){let r=ia(e,t,null,n);return!r||r.certainty===`faint`?(this.list=fa,`again`):(this.understood(da),`done`)}if(this.list=ui(n),e.length===0)return this.unclear=!0,`nothing`;let r=ia(e,`loose`,null,oe);return r&&r.certainty!==`faint`?this.understood(r.word):this.missed(),`done`}silence(){if(this.unclear||this.agreed)return this.missed();this.silences++,this.silences===ua?this.tell({heard:!1,result:`silence`}):this.pause(!1)}close(){this.stopPause()}understood(e){this.silences=0,this.found.push(e),this.times(da)>=sa?this.tell({heard:!0,result:`already`}):this.found.length>sa||this.found.length===sa&&this.agreed?this.conclude(!0):this.pause(!0)}missed(){this.silences=0,this.misses++,this.agreed||this.misses===la?this.conclude(!1):this.pause(!1)}times(e){return this.found.filter(t=>t===e).length}get agreed(){return this.found.find(e=>e!==da&&this.times(e)>=ca)}conclude(e){let{agreed:t}=this;t?this.tell({heard:e,result:`learned`},S([t,...this.settings.callAs])):this.tell({heard:e,result:`failed`})}pause(e){this.tell({heard:e}),this.stopPause=this.clock.after(oa,()=>this.next())}tell(e,t){this.teaching={...this.teaching,...e},this.host.tell(this.teaching,t)}},ma=250,ha=220,ga=300+ha,_a=ga+100,va=8,ya=class{constructor(e,t){this.voice=null,this.quietAt=-1/0,this.named=!1,this.deciding=null,this.doubtful=-1/0,this.clock=e,this.settle=t}onVoice(e,t){this.voice=e?{atMs:t,at:this.clock.now()}:null,e||(this.quietAt=t),e?this.decide(!0):this.named&&this.settle(t)}onText(e,t){this.named=e,e&&this.settle(this.voice?t+ma:t)}whetherMore(e,t,n){this.drop();let r=this.clock.now()-(t-e),i=(e,t)=>{this.deciding={then:n,stop:this.clock.after(r+e-this.clock.now(),t)}};i(ga,()=>{this.voice?this.decide(!0):i(_a,()=>this.decide(!1))}),(this.voice?this.voice.atMs>e:this.spokeAfter(e))&&this.decide(!0)}spokeAfter(e){return this.quietAt-e>ha}again({start:e,end:t}){let n=e-this.doubtful;return this.doubtful=t,n>0&&n<va}restart(){this.drop(),this.named=!1,this.doubtful=-1/0}reset(){this.voice=null,this.quietAt=-1/0,this.restart()}decide(e){let{deciding:t}=this;this.drop(),t==null||t.then(e)}drop(){var e;(e=this.deciding)==null||e.stop(),this.deciding=null}},ba={now:()=>performance.now(),after:(e,t)=>{let n=setTimeout(t,Math.max(0,e));return()=>clearTimeout(n)}},xa=600,Sa=850,Ca=1500,wa=1e4,Ta=2500,Ea=e=>new Set(e.split(` `)),eo=Ea(`o a os as um uma de do da dos das no na nos nas em pra pro por com sem até e ou que qual quais como quanto quanta quantos quantas quando onde me meu minha seu sua toca tocar toque coloca colocar coloque bota botar põe pôr abre abrir abra leva levar leve procura procurar mostra mostrar liga ligar desliga desligar aumenta aumentar diminui troca trocar muda mudar quero queria ao aos à às`),to=Ea(`ir vai vamos música músicas banda cantor cantora álbum disco cidade rua avenida posto aplicativo tela tema perto antes depois mais menos`);function no(e,t){let n=e.lastIndexOf(` `),r=e.slice(n+1).toLowerCase();return eo.has(r)||r===`para`&&n>0?Ca:t?xa:to.has(r)?Ca:Sa}var ro=class{constructor(e){this.deadline=0,this.timers=new Map,this.text=``,this.known=!1,this.talking=!1,this.quietSince=null,this.ended=!1,this.deps=e,this.wait(e.waitMs)}wait(e){this.deadline=this.deps.clock.now()+e,this.set(`wait`,e,()=>{!this.talking&&this.quietSince===null&&this.end(`silence`)})}get left(){return this.deadline-this.deps.clock.now()}voice(e){this.ended||e===this.talking||(this.talking=e,e?(this.quietSince=null,this.drop(`quiet`),this.timers.has(`longest`)||this.set(`longest`,wa,()=>this.end(`spoken`))):(this.quietSince=this.deps.clock.now()-300,this.waitQuiet()))}heard(e,t){this.ended||e===this.text&&t===this.known||(this.text=e,this.known=t,this.quietSince!==null&&this.waitQuiet(),e!==``&&this.set(`words`,Ta,()=>this.end(`spoken`)))}close(){this.ended=!0;for(let e of this.timers.values())e();this.timers.clear()}waitQuiet(){this.set(`quiet`,(this.quietSince??0)+no(this.text,this.known)-this.deps.clock.now(),()=>this.end(`spoken`))}end(e){this.close(),this.deps.onEnd(e)}set(e,t,n){this.drop(e),this.timers.set(e,this.deps.clock.after(t,n))}drop(e){var t;(t=this.timers.get(e))==null||t(),this.timers.delete(e)}},io={óptimo:`ótimo`,óptima:`ótima`,excepto:`exceto`,assumpção:`assunção`,eléctrico:`elétrico`,eléctrica:`elétrica`,telemóvel:`celular`,ecrã:`tela`},ao=/^(abje|artefa|cole|conta|contra|corre|diale|dire|ere|extra|fa|fra|infra|inje|insurre|ja|proje|re|retra|se|subse|ta|te)c(?=ç|t[oa]s?$)/;function oo(e){return io[e]??e.replace(ao,`$1`).replace(/ü/g,`u`).replace(/éi(?=[ac])/g,`ei`).replace(/ói(?=[ac])/g,`oi`).replace(/ôo/g,`oo`).replace(/êe(?=m$)/,`ee`).replace(/é(?=[mn][aeiou])/g,`ê`).replace(/ó(?=[mn][aeiou])/g,`ô`)}var so=class{constructor(e=[]){this.byFirst=new Map;for(let[t,n]of e){let e=t.split(` `),r=this.byFirst.get(e[0]);r?r.push({words:e,real:n}):this.byFirst.set(e[0],[{words:e,real:n}])}for(let e of this.byFirst.values())e.sort((e,t)=>t.words.length-e.words.length)}restore(e,t=!1){let n=e.split(` `).filter(e=>e!==``&&e!==`[unk]`),r=[];for(let e=0;e<n.length;){let i=this.byFirst.get(n[e]),a=i==null?void 0:i.find(t=>t.words.every((t,r)=>n[e+r]===t)),o=n.length-e,s=t&&(i==null?void 0:i.some(t=>t.words.length>o&&t.real.split(` `).length<t.words.length&&n.slice(e).every((e,n)=>t.words[n]===e)));if(!a&&s)break;r.push(a?a.real:oo(n[e])),e+=a?a.words.length:1}return r.join(` `)}},co=`[unk]`,lo=.4,uo=e=>e.toLowerCase().normalize(`NFD`).replace(/[^a-z0-9]/g,``).replace(/(.)\1+/g,`$1`),fo=class{constructor({commands:e,back:t}={commands:[],back:[]}){this.names=new so(t),this.safeNames=new so(t.filter(([e,t])=>e.includes(` `)||uo(e)===uo(t))),this.lines=new Set(e)}partial(e,t){let n=this.lines.has(e),r=this.names.restore(e,!0),i=this.safeNames.restore(t,!0),a=!n&&i.split(` `).length>r.split(` `).length*1.5;return{text:po(r===``||a?i:r),known:n}}isCall(e){let t=this.names.restore(e.text);return t!==``&&po(t)===``}final(e,t){let n=[],r=(e,t,r)=>{let i=po(r.restore(e.text));i===``||n.some(e=>e.text.toLowerCase()===i.toLowerCase())||n.push({text:i,source:t,confidence:mo(e.words)})};return r(e,`domain`,this.names),t&&r(t,`open`,this.safeNames),ho(e.words)>lo?n.reverse():n}},po=e=>e.replace(/^(?:(?:ei|e|aí|oi|olá|fala|ô|o|ok|opa)\s+){0,2}r[ée]mi(?=\s|$)\s*/i,``);function mo(e){return e.length===0?null:e.reduce((e,t)=>e+(t.word===co?0:t.conf),0)/e.length}function ho(e){let t=e=>e.reduce((e,t)=>e+t.end-t.start,0),n=t(e);return n>0?t(e.filter(e=>e.word===co))/n:0}var go=3e3,_o=500,vo=300,yo=500,bo=250,xo=1200,So=500,Co=1e4,wo=400,To=8e3,Eo=.95,es=4,ts=12e4,ns=class{constructor(e,t,n=ba){this.listeners=new Set,this.settings=null,this.engineState=`off`,this.progress=null,this.error=null,this.status={phase:`off`,progress:null,error:null},this.onReady=[],this.slowTimes=0,this.slowRest=ts,this.names=null,this.namesAsked=!1,this.commands=[],this.text=new fo,this.lesson=null,this.listening=null,this.wanted=null,this.spoken=null,this.spokenBefore=``,this.quietSince=-1/0,this.stopUnclaimed=null,this.stopCut=null,this.stopEcho=null,this.stopResult=null,this.stopLinger=null,this.stopRest=null,this.id=e.id,this.engine=e,this.maker=t,this.clock=n,this.call=new ya(n,t=>{this.listening||e.settle(t)}),e.subscribe(e=>this.onEngine(e))}getStatus(){return this.status}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}start(e){return this.slowRest=ts,this.begin(e)}begin(e){this.dropRest();let t=this.settings;return this.settings=e,this.slowTimes=0,this.error&&(this.error=null,this.engineState===`error`&&(this.engineState=`off`)),t&&(t.wakeWord!==e.wakeWord||t.callAs!==e.callAs)&&this.renew(`call`),e.wakeWord?this.openEngine():!this.listening&&!this.wanted&&this.closeEngine(),this.publish(),this.engineState===`preparing`?new Promise(e=>this.onReady.push(e)):Promise.resolve()}stop(){this.settings=null,this.error=null,this.dropRest(),this.closeAll(),this.closeEngine(),this.maker.close(),this.namesAsked=!1,this.publish()}listen(e){if(!this.settings)return;this.endLesson(),this.dropLinger();let t=this.listening;e.afterCall&&t&&!t.claimed?this.claim(t,e.waitMs):this.want(e.waitMs),this.publish()}teach(){this.settings&&(this.endLesson(),this.dropLinger(),this.lesson=new pa(this.settings,this.clock,{hear:e=>{this.renew(`commands`),this.want(e),this.publish()},tell:(e,t)=>{e.result!==null&&this.closeLesson(),this.emit({type:`teaching`,teaching:e,...t&&{callAs:t}})}}),this.lesson.next())}cancel(){var e;this.endLesson(),this.wanted=null,this.dropListening(),this.engineState===`preparing`&&!((e=this.settings)!=null&&e.wakeWord)&&this.closeEngine(),this.linger(),this.publish()}setSpeaking(e){if(e!==null){var t;this.spoken=this.spokenBefore=e,(t=this.stopEcho)==null||t.call(this),this.stopEcho=null,this.stopCut||this.holdForSpeech()}else if(this.spoken!==null){var n;this.spoken=null,this.quietSince=this.clock.now(),(n=this.stopCut)==null||n.call(this),this.stopCut=null,this.openWanted()}this.publish()}setLexicon(e,t){this.names={lexicon:e,phrases:t},this.namesAsked=!1,this.engineState!==`off`&&this.askNames()}lists(){var e,t;return{call:(e=this.settings)!=null&&e.wakeWord?ui(this.settings.callAs):[],commands:((t=this.lesson)==null?void 0:t.list)??this.commands}}renew(e){this.engineState!==`off`&&this.engine.setLists({[e]:this.lists()[e]})}openEngine(){this.engineState!==`on`&&this.engineState!==`preparing`&&(this.engineState=`preparing`,this.progress=null,this.error!==`too-slow`&&(this.error=null),this.engine.start(this.lists()),this.askNames())}closeEngine(){this.dropLinger(),this.settled(),this.engineState!==`off`&&(this.engineState=`off`,this.call.reset(),this.engine.stop())}askNames(){if(!this.names||this.namesAsked)return;this.namesAsked=!0;let{names:e}=this;this.maker.make(e.lexicon,e.phrases,t=>{this.names===e&&this.setList(t)})}setList(e){this.commands=e.commands,this.text=new fo(e),this.lesson||this.renew(`commands`)}onEngine(e){if(this.engineState!==`off`)switch(e.type){case`state`:this.onState(e);break;case`speech`:this.onVoice(e.on,e.atMs);break;case`call`:this.onCallText(e);break;case`level`:var t;(t=this.listening)!=null&&t.claimed&&this.emit(e);break;case`partial`:this.onPartial(e);break;case`result`:this.onResult(e);break;case`load`:this.onLoad(e.ratio)}}onState({state:e,progress:t,error:n}){e!==`off`&&(this.engineState=e,this.progress=t,e===`error`?(this.error=n??`failed`,this.commands.length===0&&(this.namesAsked=!1),this.closeAll()):this.error!==`too-slow`&&(this.error=null),e===`on`?(this.openWanted(),this.linger()):(this.call.reset(),this.listening&&this.suspend()),this.publish(),e!==`preparing`&&this.settled())}settled(){for(let e of this.onReady.splice(0))e()}onLoad(e){this.slowTimes=e>Eo?this.slowTimes+1:0;let{settings:t}=this;this.slowTimes<es||!(t!=null&&t.wakeWord)||this.listening||this.wanted||this.lesson||(this.settings={...t,wakeWord:!1},this.stopRest=this.clock.after(this.slowRest,()=>void this.begin(t)),this.slowRest*=2,this.closeEngine(),this.error=`too-slow`,this.publish())}dropRest(){var e;(e=this.stopRest)==null||e.call(this),this.stopRest=null}linger(){var e;this.dropLinger(),(e=this.settings)!=null&&e.wakeWord||this.engineState!==`on`||this.listening||this.wanted||(this.stopLinger=this.clock.after(To,()=>{this.spoken===null?this.closeEngine():this.linger(),this.publish()}))}dropLinger(){var e;(e=this.stopLinger)==null||e.call(this),this.stopLinger=null}onVoice(e,t){if(this.listening){var n;this.listening.window.voice(e),e&&((n=this.listening).voiceAt||(n.voiceAt=t))}this.call.onVoice(e,t)}onCallText({final:e,heard:t,atMs:n,nowMs:r}){let{settings:i}=this;if(!i||(this.call.onText(!e&&Ei(t.text,i.callAs),n),!e||!i.wakeWord||this.lesson||this.listening&&this.spoken===null))return;let a=this.spoken??(this.clock.now()-(r-n)-this.quietSince<xo?this.spokenBefore:null),o=ia(t.words,i.sensitivity,a,i.callAs);if(!o)return;let s=Math.round(o.end*1e3);if(o.certainty===`sure`||this.call.again(o))return this.onCalled(s,r);o.certainty===`alone`&&this.call.whetherMore(s,r,e=>e||this.onQuietCall(s))}onQuietCall(e){this.listening||this.spoken!==null||(this.wanted=null,this.openUnclaimed(e),this.announce(!1))}onCalled(e,t){var n;if(this.wanted=null,this.dropListening(),this.openUnclaimed(e),this.spoken===null)return this.call.whetherMore(e,t,e=>this.announce(e));(n=this.stopCut)==null||n.call(this),this.stopCut=this.clock.after(_o,()=>{this.stopCut=null,this.holdForSpeech(),this.publish()}),this.announce(!0)}announce(e){var t;(t=this.stopUnclaimed)==null||t.call(this),this.stopUnclaimed=this.clock.after(go,()=>this.dropListening()),this.emit({type:`called`,more:e})}endLesson(){this.lesson&&(this.dropListening(),this.closeLesson(),this.emit({type:`teaching`,teaching:null}))}closeLesson(){var e;(e=this.lesson)==null||e.close(),this.lesson=null,this.wanted=null,this.renew(`commands`),this.linger(),this.publish()}reread(e,t){this.openWindow(t,Math.max(0,e-wo),!0),this.finish(),this.publish()}want(e){this.dropListening(),this.wanted={waitMs:e},this.engineState===`on`?this.openWanted():this.openEngine()}claim(e,t){var n;if(this.call.restart(),(n=this.stopUnclaimed)==null||n.call(this),this.stopUnclaimed=null,e.claimed=!0,e.waitMs=t,e.over)return this.finish();e.window.wait(t),this.showPartial(e)}openWanted(){if(!this.wanted||this.spoken!==null||this.engineState!==`on`)return;let e=this.clock.now(),t=vo-(e-this.quietSince);if(t>0){var n;(n=this.stopEcho)==null||n.call(this),this.stopEcho=this.clock.after(t,()=>{this.stopEcho=null,this.openWanted(),this.publish()});return}let{waitMs:r}=this.wanted,{voice:i}=this.call,a=i&&i.at>Math.max(this.quietSince,e-yo)-yo;this.wanted=null,this.openWindow(r,a?Math.max(0,i.atMs-bo):null,!0)}openUnclaimed(e){this.openWindow(2*go,e,!1)}openWindow(e,t,n){var r;this.dropLinger();let i=new ro({clock:this.clock,waitMs:e,onEnd:e=>this.onWindowEnd(e)});this.listening={window:i,waitMs:e,claimed:n,over:!1,closing:!1,voiceAt:t??((r=this.call.voice)==null?void 0:r.atMs)??0,domain:``,open:``,shown:``},this.engine.listen(t);let a=t!==null&&this.call.spokeAfter(t);(this.call.voice||a)&&i.voice(!0),!this.call.voice&&a&&i.voice(!1)}onWindowEnd(e){let{listening:t}=this;t&&(t.claimed?e===`spoken`?this.finish():this.endInSilence():t.over=!0)}finish(){let{listening:e}=this;e&&(e.closing=!0,e.window.close(),this.engine.finish(!0),this.stopResult=this.clock.after(Co,()=>this.endInSilence()))}endInSilence(){if(this.dropListening(),!this.lesson)return this.ended({type:`silence`});this.lesson.silence(),this.publish()}ended(e){this.emit(e),this.linger(),this.publish()}onPartial({text:e,source:t}){let{listening:n}=this;if(!n||n.closing)return;n[t]=e;let r=this.text.partial(n.domain,n.open);n.window.heard(r.text,r.known),this.showPartial(n)}showPartial(e){let{text:t}=this.text.partial(e.domain,e.open);e.claimed&&!this.lesson&&t!==``&&t!==e.shown&&(e.shown=t,this.emit({type:`partial`,text:t}))}onResult({domain:e,open:t}){let{listening:n,lesson:r}=this;if(!(n!=null&&n.closing)||!this.settings)return;let{left:i}=n.window;if(this.forgetListening(),r){let t=r.read(e.words);if(t===`done`)return this.publish();if(this.renew(`commands`),t===`again`)return this.reread(n.voiceAt,i)}else{if(this.text.isCall(e)&&ia(e.words,this.settings.sensitivity))return this.openUnclaimed(null),this.announce(!1),this.publish();let n=this.text.final(e,t);if(n.length>0)return this.ended({type:`heard`,hypotheses:n})}if(i<So)return this.endInSilence();this.wanted={waitMs:i},this.openWanted(),this.publish()}holdForSpeech(){let{listening:e}=this;e&&!e.closing&&(e.claimed&&!this.call.voice&&this.text.partial(e.domain,e.open).text!==``?this.finish():this.suspend())}suspend(){let{listening:e}=this;this.dropListening(),e!=null&&e.claimed&&(this.wanted={waitMs:e.waitMs})}dropListening(){this.listening&&this.engine.finish(!1),this.forgetListening()}forgetListening(){var e,t,n;(e=this.listening)==null||e.window.close(),this.listening=null,this.call.restart(),(t=this.stopUnclaimed)==null||t.call(this),(n=this.stopResult)==null||n.call(this),this.stopUnclaimed=this.stopResult=null}closeAll(){var e,t;this.endLesson(),this.dropListening(),this.wanted=null,(e=this.stopEcho)==null||e.call(this),(t=this.stopCut)==null||t.call(this),this.stopEcho=this.stopCut=null}phase(){var e;return this.settings?this.engineState===`error`?`error`:this.engineState===`preparing`?`preparing`:this.spoken!==null&&this.engineState===`on`?`held`:(e=this.listening)!=null&&e.claimed||this.wanted?`listening`:this.settings.wakeWord&&this.engineState===`on`?`waiting`:`ready`:`off`}publish(){var e;let t=this.phase(),n=t===`preparing`?this.progress:null,r=this.error&&{code:this.error,message:me(this.error,this.id)},i=this.status;(i.phase!==t||i.progress!==n||((e=i.error)==null?void 0:e.code)!==(r==null?void 0:r.code))&&(this.status={phase:t,progress:n,error:r},this.emit({type:`status`,status:this.status}))}emit(e){for(let t of[...this.listeners])t(e)}},rs={audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}},is=16e3,as=class extends Error{constructor(e,t){super(String(t)),this.code=e}};async function os(){try{return await navigator.mediaDevices.getUserMedia(rs)}catch(e){throw new as(ss((e==null?void 0:e.name)??``),e)}}function ss(e){return e===`NotAllowedError`||e===`PermissionDeniedError`?`mic-permission`:e===`NotFoundError`||e===`OverconstrainedError`||e===`DevicesNotFoundError`?`no-mic`:e===`NotReadableError`||e===`AbortError`||e===`TrackStartError`?`mic-busy`:e===`SecurityError`||e===`TypeError`?`unsupported`:`failed`}var cs=e=>e.getTracks().forEach(e=>e.stop()),ls=class{constructor(e,t){this.undo=[],this.closed=!1,this.stream=e,this.undo.push(()=>cs(e));for(let n of e.getAudioTracks())n.addEventListener(`ended`,t),this.undo.push(()=>n.removeEventListener(`ended`,t))}async connect(e){let{context:t,source:n}=this.openContext(),r=await us(t,e),i=t.createGain();return i.gain.value=0,n.connect(r),r.connect(i),i.connect(t.destination),this.closed||await this.wake(t),this.closed?null:t.sampleRate}close(){this.closed=!0;for(let e of this.undo.splice(0))e()}openContext(){let e=e=>{let t=new AudioContext({latencyHint:`balanced`,...e});return this.undo.push(()=>void t.close().catch(()=>void 0)),{context:t,source:t.createMediaStreamSource(this.stream)}};try{return e({sampleRate:is})}catch{return e({})}}async wake(e){let t=()=>{!this.closed&&e.state!==`running`&&e.resume().catch(()=>void 0)},n=[`pointerdown`,`keydown`];n.forEach(e=>document.addEventListener(e,t,!0)),e.addEventListener(`statechange`,t),this.undo.push(()=>n.forEach(e=>document.removeEventListener(e,t,!0))),e.state!==`running`&&await new Promise(n=>{e.addEventListener(`statechange`,()=>{e.state!==`suspended`&&n()}),this.undo.push(n),t()})}};async function us(e,t){if(e.audioWorklet)try{await e.audioWorklet.addModule(new URL(new URL(`capture.worklet-C5mrNvF1.js`,import.meta.url).href,``+import.meta.url).href);let n=new AudioWorkletNode(e,`carmotion-capture`,{numberOfInputs:1,numberOfOutputs:1,channelCount:1});return n.port.postMessage(t,[t]),n}catch{}let n=e.createScriptProcessor(1024,1,1);return n.onaudioprocess=({inputBuffer:e})=>{let n=new Float32Array(e.getChannelData(0));t.postMessage(n,[n.buffer])},n}var ds=12e4,fs=6e4,ps=()=>{var e;return typeof navigator<`u`&&!!((e=navigator.mediaDevices)!=null&&e.getUserMedia)&&typeof WebAssembly==`object`&&typeof Worker==`function`&&typeof AudioContext==`function`&&typeof DecompressionStream==`function`},ms=class extends Error{constructor(e,t){super(t),this.code=e}},hs=class{constructor(e){this.id=`web`,this.listeners=new Set,this.lists={call:[],commands:[]},this.loading=null,this.microphone=null,this.turn=0,this.crashedAt=-1/0,this.stopRetrying=()=>void 0,this.base=e}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}start(e){this.lists=e,clearTimeout(this.forget),this.open()}stop(){var e;this.turn++,this.stopRetrying(),this.closeMicrophone(),(e=this.loading)!=null&&e.ready||this.unload(),clearTimeout(this.forget),this.forget=setTimeout(()=>this.unload(),ds)}setLists(e){this.lists={...this.lists,...e},this.microphone&&this.send({type:`lists`,lists:e})}settle(e){this.send({type:`settle`,atMs:e})}listen(e){this.send({type:`listen`,fromMs:e})}finish(e){this.send({type:`finish`,wanted:e})}open(){let e=++this.turn;this.stopRetrying(),this.closeMicrophone(),this.state(`preparing`),this.prepare(e).then(()=>e===this.turn&&this.state(`on`),t=>e===this.turn&&this.fail(t instanceof as||t instanceof ms?t.code:`failed`,t))}async prepare(e){let t=await os();if(e!==this.turn)return cs(t);let n=this.loading??(this.loading=this.load());try{await n.download&&cs(t),await n.loaded}catch(e){throw cs(t),e}if(e===this.turn&&t.getAudioTracks().every(e=>e.readyState===`ended`)&&(t=await os()),e!==this.turn)return cs(t);let r=new ls(t,()=>this.open());this.microphone=r;let{port1:i,port2:a}=new MessageChannel,o=await r.connect(i);o!==null&&this.send({type:`mic`,port:a,rate:o,lists:this.lists},[a])}load(){let e=new Worker(new URL(new URL(`ears.worker-AxHMvNyt.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`remi-ouvido`}),t=0,n,r=()=>void 0,i=new Promise(e=>n=e),a=new Promise((i,a)=>{let s=(t,r)=>{var i;if(n(!1),a(new ms(t,r)),((i=this.loading)==null?void 0:i.worker)!==e)return;let{ready:o}=this.loading;this.unload(),o&&this.microphone&&this.crashed(r)};r=()=>{n(!1),a(new ms(`failed`,`desligado`))},e.onerror=e=>s(`failed`,e.message),e.onmessage=({data:e})=>{switch(e.type){case`download`:t=e.missing,n(t>0);break;case`progress`:this.state(`preparing`,Math.min(1,Math.floor(e.done/t*100)/100));break;case`loaded`:var r,a;o.ready=!0,t>0&&((r=navigator.storage)==null||(a=r.persist)==null||a.call(r).catch(()=>void 0)),this.state(`preparing`),i();break;case`failed`:s(e.code,e.detail);break;case`event`:this.emit(e.event)}}});a.catch(()=>void 0);let o={worker:e,download:i,loaded:a,ready:!1,drop:r};return e.postMessage({type:`load`,base:this.base,wasm:new URL(new URL(`vosk-DFCewozY.wasm`,import.meta.url).href,``+import.meta.url).href}),o}crashed(e){let t=performance.now(),n=t-this.crashedAt<fs;this.crashedAt=t,n?this.fail(`failed`,e):this.open()}fail(e,t){this.turn++,this.closeMicrophone(),console.warn(`[ouvido]`,e,t),this.emit({type:`state`,state:`error`,progress:null,error:e}),this.lists.call.length>0&&(e===`no-mic`||e===`mic-busy`)&&this.retryLater()}retryLater(){let e=()=>{document.visibilityState===`visible`&&this.open()};navigator.mediaDevices.addEventListener(`devicechange`,e),document.addEventListener(`visibilitychange`,e),this.stopRetrying=()=>{navigator.mediaDevices.removeEventListener(`devicechange`,e),document.removeEventListener(`visibilitychange`,e),this.stopRetrying=()=>void 0}}closeMicrophone(){this.microphone&&(this.microphone.close(),this.microphone=null,this.send({type:`mic-off`}))}unload(){let{loading:e}=this;this.loading=null,e==null||e.worker.terminate(),e==null||e.drop()}send(e,t=[]){var n;(n=this.loading)==null||n.worker.postMessage(e,t)}state(e,t=null){this.emit({type:`state`,state:e,progress:t,error:null})}emit(e){for(let t of[...this.listeners])t(e)}},gs=2e4,_s=class{constructor(e){this.worker=null,this.id=0,this.source=e}make(e,t,n){clearTimeout(this.forget);let r=++this.id,i=this.worker??(this.worker=new Worker(new URL(new URL(`lists.worker-L2KsnPTR.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`remi-palavras`}));i.onerror=e=>{console.warn(`[ouvido] lista de palavras`,e.message),this.close()},i.onmessage=({data:e})=>{e.id===this.id&&(n(e.list),e.more||(this.forget=setTimeout(()=>this.close(),gs)))},i.postMessage({id:r,lexicon:e,phrases:t,...this.source})}close(){var e;clearTimeout(this.forget),(e=this.worker)==null||e.terminate(),this.worker=null}},vs=`listen/pt/`,ys=class{constructor(){this.id=`none`,this.listeners=new Set,this.status={phase:`off`,progress:null,error:null}}getStatus(){return this.status}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}start(){let e=window.isSecureContext?me(`unsupported`,`none`):he;return this.set({phase:`error`,progress:null,error:{code:`unsupported`,message:e}}),Promise.resolve()}stop(){this.set({phase:`off`,progress:null,error:null})}listen(){}teach(){}cancel(){}setSpeaking(){}setLexicon(){}set(e){if(e.phase!==`off`||this.status.phase!==`off`){this.status=e;for(let t of[...this.listeners])t({type:`status`,status:e})}}},bs=e=>[...new Set(e.flatMap(e=>(e==null?void 0:e.trim())||[]))];function xs(){var e;let{tracks:t,source:r}=u.getState(),a=r!==`demo`,{jarvis:o,style:l}=h(),{destination:d}=n.getState(),{home:f,work:p,recents:g}=_e(),{place:_}=s.getState();return{artists:a?se().map(e=>e.name):[],albums:a?re().map(({name:e,artist:t})=>({name:e,artist:t})):[],tracks:t.map(({id:e,title:t,artist:n})=>({id:e,title:t,artist:a?n:null})),genres:C().map(e=>e.name),apps:[...new Map([...A(),...T.getState().links.map(ee)].map(({id:e,name:t})=>[e,{id:e,name:t}])).values()],places:bs([f,p,...g,d].map(e=>e==null?void 0:e.name)),cities:bs([_==null?void 0:_.city,(e=o.defaultCity)==null?void 0:e.name,...hn(_==null?void 0:_.uf)]),themes:bs([...i,...m,...l.saved].map(e=>e.name)),scenes:c.map(e=>e.name),userName:o.ownerName.trim()}}var Ss=1500;function Cs(e){let t,r=()=>{clearTimeout(t),t=setTimeout(e,Ss)},i=[u.subscribe((e,t)=>{e.revision!==t.revision&&r()}),T.subscribe((e,t)=>{(e.installed!==t.installed||e.links!==t.links)&&r()}),n.subscribe((e,t)=>{var n,i;((n=e.destination)==null?void 0:n.name)!==((i=t.destination)==null?void 0:i.name)&&r()}),s.subscribe((e,t)=>{var n,i,a,o;(((n=e.place)==null?void 0:n.city)!==((i=t.place)==null?void 0:i.city)||((a=e.place)==null?void 0:a.uf)!==((o=t.place)==null?void 0:o.uf))&&r()}),g.subscribe(({settings:e},{settings:t})=>{(e.jarvis.ownerName!==t.jarvis.ownerName||e.jarvis.defaultCity!==t.jarvis.defaultCity||e.style.saved!==t.style.saved)&&r()}),ge(r)];return()=>{clearTimeout(t);for(let e of i)e()}}var ws=class{constructor(e,t,n){this.lines=[],this.amount=e,this.draw=t,this.preload=n}take(){return this.lines.shift()??this.draw()}refill(){for(;this.lines.length<this.amount;)this.lines.push(this.draw());for(let e of this.lines)this.preload(e)}reset(){this.lines=[]}},Ts=4e3,Es=3e3,ec=60,tc=15e3,nc=2e4,rc=12e3,ic=class{constructor(e,t){this.now={...ie},this.stopClear=()=>void 0,this.clock=e,this.publish=t}set(e){if(Object.keys(e).every(t=>e[t]===this.now[t]))return;let t=e.state!==void 0&&e.state!==this.now.state;this.now={...this.now,...e,...t&&{since:Date.now()}},this.publish(this.now)}talking(e){this.stopClear(),this.set(e)}rest(e){this.settle();let{reply:t,options:n}=this.now,r=Math.min(tc,Es+t.length*ec);this.clearIn(n.length>0?nc:t===``?0:e?Ts:r)}clear(){this.settle(),this.wipe()}close(){this.stopClear(),this.now={...ie},this.publish(this.now),this.publish=()=>void 0}settle(){let{attentive:e,error:t}=this.now,n=t!==null&&t.code!==`too-slow`;this.set({state:n?`error`:e&&!t?`idle`:`off`,opening:null,level:0})}wipe(){this.stopClear(),this.set({heard:``,reply:``,failed:!1,options:[]}),this.now.state!==`error`||this.now.attentive||(this.stopClear=this.clock.after(rc,()=>{this.set({error:null}),this.settle()}))}clearIn(e){if(this.stopClear(),e===0)return this.wipe();this.stopClear=this.clock.after(e,()=>this.wipe())}},ac=7e3,oc=8e3,sc=8e3,cc=6e3,lc=4e3,uc=1500,dc=1500,fc=15e3,pc=2500,mc=1200,hc=4e3,gc=sc+nc,_c=[`failed`,`not-found`,`unavailable`],vc=e=>e.charAt(0).toUpperCase()+e.slice(1),yc=class{constructor(e){this.stops=[],this.ears=null,this.attending=null,this.inFront=!0,this.work=new AbortController,this.waits=[],this.speech=null,this.floor=null,this.opening=`touch`,this.aloud=!1,this.greeted=!1,this.chimeDue=!1,this.followUntil=0,this.hushed=!0,this.wordless=!1,this.last=null,this.question=null,this.asking=null,this.lastReply=null,this.queued=null,this.trouble=null,this.deps=e,this.view=new ic(e.clock,e.publish),this.stops.push(e.voice.onChange(()=>{var t,n;return(t=this.ears)==null?void 0:t.setSpeaking(((n=e.voice.now())==null?void 0:n.text)??null)}))}attend(){var e;let{enabled:t,listening:n}=this.deps.settings(),r=t&&n.wakeWord;if(this.view.set({attentive:r}),!r||!this.inFront){var i,a;return this.attending=null,this.aloud&&this.inFront?(i=this.ears)==null||i.start({...n,wakeWord:!1}):(a=this.ears)==null||a.stop(),this.busy()||this.view.settle(),Promise.resolve(!1)}return(((e=this.attending)==null?void 0:e.settings)!==n||this.deaf())&&(this.attending={settings:n,done:this.wakeUp(n)}),this.attending.done}async wakeUp(e){return await this.hearing().start(e),this.busy()||this.view.settle(),!this.deaf()}deaf(){let{phase:e,error:t}=this.hearing().getStatus();return t!==null||e===`off`||e===`error`}touch(){if(this.floor===`talk`&&this.view.now.state===`listening`)return this.end(!0);this.interrupt(),this.open(`touch`,oc),this.chimeDue=!0,this.chimeIfOpen()}type(e){let t=e.trim();t!==``&&(this.interrupt(),this.aloud=!1,this.opening=`typed`,this.turn([{text:t,source:`typed`,confidence:null}],`talk`))}choose(e){let t=this.view.now.options.find(t=>t.id===e);if(!t)return;let{question:n}=this;this.interrupt(),this.aloud||(this.opening=`touch`);let r={intent:{id:e===bc?`answer.yes`:`answer.no`},score:1,text:t.label},i=(n==null?void 0:n.expect.kind)===`confirm`?Sr(r,{...this.context(),expecting:n.expect},`talk`):wr(t);this.view.talking({state:`thinking`,opening:this.opening,heard:t.label,reply:``,options:[]}),this.follow(i,this.begin())}hearAnswer(e,t,n){!this.busy()&&this.deps.settings().listening.conversation&&(this.asking={question:e,expect:t,until:n},this.hearAsked())}hearAsked(){var e;let{asking:t}=this;if(!t||((e=this.ears)==null?void 0:e.getStatus().phase)!==`waiting`)return;this.begin();let n=this.deps.clock.now();n>t.until||this.deps.surroundings().guiding||(this.aloud=!0,this.wordless=!1,this.opening=`follow-up`,this.question={expect:t.expect,until:n+gc},this.followUntil=n+sc,this.view.talking({heard:``,reply:t.question,failed:!1,options:[]}),this.listen(`follow-up`,sc),this.chimeDue=!0,this.chimeIfOpen())}teach(){this.cancel(),this.awake().teach()}cancel(){this.interrupt(),this.question=null,this.end(!0),this.view.clear()}write(){if(!this.question||!this.asked())return this.cancel();this.interrupt(),this.end(!1),this.question.until=1/0,this.view.talking({})}front(e){e!==this.inFront&&(this.inFront=e,e||this.end(!0),this.attend())}close(){var e;this.interrupt(),this.end(!0),(e=this.ears)==null||e.stop();for(let e of this.stops.splice(0))e();this.view.close()}hearing(){if(!this.ears){var e;this.ears=this.deps.makeEars(),this.stops.push(this.ears.subscribe(e=>this.onEar(e))),this.ears.setSpeaking(((e=this.deps.voice.now())==null?void 0:e.text)??null)}return this.ears}awake(){let{enabled:e,listening:t}=this.deps.settings(),n=this.hearing(),{phase:r}=n.getStatus();return(r===`off`||r===`error`)&&n.start({...t,wakeWord:e&&t.wakeWord}),n}listen(e,t,n=!1){this.floor=e,this.hushed=!0,this.view.talking({state:`listening`,opening:e===`talk`?this.opening:`follow-up`,level:0});let r=this.awake();this.view.now.state===`listening`&&(r.listen({waitMs:t,afterCall:n}),this.tune())}open(e,t,n=!1){this.begin(),this.aloud=!0,this.wordless=!1,this.opening=e,this.view.talking(this.asked()?{heard:``}:{heard:``,reply:``,options:[]}),this.listen(`talk`,t,n)}onEar(e){switch(e.type){case`status`:return this.onStatus(e.status);case`called`:return this.onCalled(e.more);case`level`:(this.view.now.teaching||this.floor===`talk`&&this.view.now.state===`listening`)&&this.view.set({level:Math.round(e.level*16)/16});return;case`partial`:return this.floor===`talk`?(this.view.now.state===`listening`&&this.hushSpeech(),this.view.set({heard:vc(e.text)})):void 0;case`heard`:this.floor&&this.turn(e.hypotheses,this.floor);return;case`silence`:this.floor&&this.leave();return;case`teaching`:this.view.set({teaching:e.teaching,level:0}),e.callAs&&this.deps.learned(e.callAs),this.tune()}}leave(){let{greeted:e}=this,t=this.floor===`talk`?this.asked():null;(t==null?void 0:t.kind)===`fill`&&t.otherwise?(this.floor=null,this.perform({intent:t.otherwise},null,this.begin())):(this.unanswered(),this.end(!0),e&&this.view.clear())}unanswered(){this.question&&this.view.now.options.length===0&&(this.question.until=Math.min(this.question.until,this.deps.clock.now()+Ts))}onStatus({phase:e,progress:t,error:n}){this.view.set({preparing:e===`preparing`?t??0:null,error:n}),e===`error`&&(this.floor||this.view.now.teaching)?this.end(!0):this.busy()||this.view.settle(),this.chimeIfOpen(),this.tune(),this.hearAsked()}onCalled(e){var t;let n=(t=this.deps.voice.now())==null?void 0:t.channel,r=this.greeted&&this.floor===`talk`;n===`assistant`&&this.deps.voice.hush(),this.open(`call`,ac,!0),n===`navigation`?this.chimeDue=!0:e||(this.chime(`listening`),!r&&!this.asked()&&this.greet())}greet(){let e=this.deps.voice.readyLine(`wake`);this.greeted=!0,this.view.set({reply:e}),this.deps.voice.ready()&&this.speak(e,dc).then(()=>{this.floor&&this.view.now.state===`speaking`&&(this.view.set({state:`listening`}),this.tune())})}async turn(e,t){let n=this.begin();if(this.floor=null,t===`talk`){var r;if(this.view.talking({state:`thinking`,opening:this.opening,heard:vc(((r=e[0])==null?void 0:r.text)??``),reply:``,options:[],level:0}),this.tune(),await this.pause(0),n.aborted)return}this.wordless=!1;let i=this.context(),a={hypotheses:[...e],opening:t===`talk`?this.opening:`follow-up`,at:this.deps.clock.now()},o=this.read(a,i,t!==`talk`),s=Sr(o,i,t);if(s.kind===`ignore`)return this.keepWaiting(t);this.view.talking({state:`thinking`,opening:this.opening,heard:vc(o.text),reply:``,options:[],level:0}),await this.follow(s,n)}read(e,t,n=!1){var r;let{expecting:i}=t,{understand:a}=this.deps,o={intent:{id:`unknown`},score:0,text:((r=e.hypotheses[0])==null?void 0:r.text)??``};try{let r={...t,expecting:null};if(i&&n)return vr(a(e,t),a(e,r),this.deps.places())??o;if((i==null?void 0:i.kind)===`choose`&&i.suggestions){let t={...r,last:{intent:xc,at:this.deps.clock.now()}},[n]=[a(e,r),a(e,t)].filter(e=>N(e)&&!e.intent.id.startsWith(`answer.`)).sort((e,t)=>t.score-e.score);if(n)return n}return a(e,t)}catch(e){return console.warn(`[remi] falha ao entender`,e),o}}keepWaiting(e){let t=this.followUntil-this.deps.clock.now();if(t>=uc)return this.listen(e,t);this.unanswered(),this.end(!0)}async follow(e,t){switch(e.kind){case`act`:return this.perform(e,e.also??null,t);case`reply`:{let n=e.reply.outcome===`ask`;return n&&this.trouble===`asked`?this.misheard(t):(this.trouble=n?`asked`:null,n||(this.queued=null),this.lastReply=e.reply,this.answer(e.reply,t))}case`repeat`:return this.answer(Cc(this.lastReply),t);case`misheard`:return this.misheard(t)}}async misheard(e){let t={exemplo:this.deps.example()};return this.aloud?this.trouble?this.answer({outcome:`failed`,say:M(`giveUp`,t),close:!0},e):(this.trouble=`misheard`,this.answer({outcome:`failed`,say:M(`misheard`),expect:this.asked()??void 0},e,`talk`)):this.answer({outcome:`failed`,say:M(`unclear`,t),close:!0},e)}async perform(e,t,n){this.trouble=null,this.greeted=!1,this.question=null;let r=await this.run(e,n);if(!r)return;let i=t??(r.expect?null:this.queued);this.queued=null;let a=r;if(i){let e=await this.run({intent:i},n);if(!e)return;r.expect&&e.expect?this.queued=i:a=wc(r,e)}a.outcome!==`refused`&&e.intent.id!==xc.id&&(this.last={intent:e.intent,at:this.deps.clock.now()}),this.lastReply=a;let o=yr(i??e.intent)&&!a.expect;await this.answer(a,n,o?`sound`:`follow-up`)}async run(e,t){this.view.talking({state:`acting`,reply:``,options:[]}),this.tune(),this.wait(pc,()=>{this.aloud&&this.deps.voice.ready()&&!this.deps.voice.now()&&(this.speech=this.deps.voice.say(this.deps.voice.readyLine(`patience`),{ttlMs:mc,onStart:()=>void 0}))}),this.wait(hc,()=>{this.hushed=!1,this.tune()});let n=await this.deps.act({...e,context:this.context(),signal:t});return t.aborted?null:(this.stopWaits(),n)}async answer(e,t,n=`follow-up`){this.wordless=e.say===``,this.question=e.expect?{expect:e.expect,until:this.deps.clock.now()+gc}:null;let r=e.show??e.say;this.view.talking({reply:r,failed:_c.includes(e.outcome),options:Sc(e.expect)});let{voice:i}=this.deps,a=!1;if(e.say===``)this.aloud&&this.chime(`done`);else if(i.ready()){if(await this.speak(e.say,fc),t.aborted)return;a=this.view.now.state===`speaking`,this.question&&(this.question.until=this.deps.clock.now()+gc)}else r!==``&&this.deps.onlyWritten();if(e.close||!this.aloud||!this.inFront)return this.end(a);if(this.question||n===`talk`)return this.listen(`talk`,sc);if(!this.deps.settings().listening.conversation)return this.end(a);let o=n===`sound`?lc:cc;this.followUntil=this.deps.clock.now()+o,this.listen(n,o)}async speak(e,t){let n=null,r=this.deps.voice.say(e,{ttlMs:t,onStart:()=>{(n===null||this.speech===n)&&(this.view.set({state:`speaking`}),this.tune())}});n=this.speech=r,await r.done,this.speech===r&&(this.speech=null)}busy(){return this.view.now.state===`thinking`||this.view.now.state===`acting`||this.view.now.state===`speaking`||this.floor!==null}begin(){this.work.abort(),this.work=new AbortController,this.stopWaits(),this.hushSpeech(),this.chimeDue=!1,this.asking=null;let{teaching:e}=this.view.now;if(e){var t;e.result===null&&((t=this.ears)==null||t.cancel()),this.view.set({teaching:null})}return this.work.signal}interrupt(){var e,t;this.begin(),((e=this.deps.voice.now())==null?void 0:e.channel)===`assistant`&&this.deps.voice.hush(),this.floor&&((t=this.ears)==null||t.cancel()),this.floor=null}end(e){var t;this.begin();let n=this.floor!==null;this.floor=null,this.aloud=!1,this.greeted=!1,this.queued=null,this.trouble=null,n&&((t=this.ears)==null||t.cancel()),this.view.rest(e),this.tune(),this.deps.voice.rested()}hushSpeech(){let{speech:e}=this;this.speech=null,e==null||e.cancel()}wait(e,t){this.waits.push(this.deps.clock.after(e,t))}stopWaits(){for(let e of this.waits.splice(0))e()}pause(e){return new Promise(t=>void this.deps.clock.after(e,t))}chime(e){this.chimeDue=!1,this.deps.settings().listening.chime&&this.deps.chime(e)}chimeIfOpen(){var e;this.chimeDue&&this.floor&&((e=this.ears)==null?void 0:e.getStatus().phase)===`listening`&&this.chime(`listening`)}asked(){return this.question&&this.deps.clock.now()<this.question.until?this.question.expect:null}context(){return{last:this.last,expecting:this.asked(),...this.deps.surroundings()}}tune(){var e;let{state:t,teaching:n}=this.view.now,r=(e=this.ears)==null?void 0:e.getStatus().phase;if(n)return this.deps.duck(n.result===null&&r!==`preparing`?`command`:null,!1);let i=t===`listening`&&(r===`listening`||r===`held`),a=(t===`thinking`||t===`acting`)&&this.hushed,o=this.aloud?a||i&&this.floor===`talk`?`command`:i&&this.floor===`follow-up`?`follow-up`:null:null;this.deps.duck(o,this.wordless)}},bc=`sim`,xc={id:`remi.help`};function Sc(e){return(e==null?void 0:e.kind)===`choose`?e.options:(e==null?void 0:e.kind)===`confirm`?[{id:bc,label:`Sim`,intent:e.yes},{id:`nao`,label:`Não`,intent:e.no??{id:`answer.no`}}]:[]}function Cc(e){let t=(e==null?void 0:e.say)||(e==null?void 0:e.show);return e&&t?{outcome:`answer`,say:t,show:e.show,expect:e.expect}:{outcome:`answer`,say:M(`nothingToRepeat`)}}function wc(e,t){let[n,r]=e.expect?[t,e]:[e,t],i=xt(n.show??n.say,r.show??r.say),a=xt(n.say,r.say);return{outcome:r.expect||n.outcome===`done`?r.outcome:n.outcome,say:a,...i!==a&&{show:i},expect:r.expect,close:n.close&&r.close}}var Tc={music:()=>j(()=>import(`./music-CHyX_X8z.js`),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),navigation:()=>j(()=>import(`./navigation-7ualC6_7.js`).then(e=>e.t),__vite__mapDeps([8,2,3,4,9,10,1,5,11,12]),import.meta.url),weather:()=>j(()=>import(`./weather-DOnFFArj.js`),__vite__mapDeps([13,1,2,3,4,5,10,8,9,11,12]),import.meta.url),vehicle:()=>j(()=>import(`./vehicle-CFukqBF7.js`).then(e=>e.t),__vite__mapDeps([14,2,1,3,4,5,15,12,10,16]),import.meta.url),trips:()=>j(()=>import(`./trips-DjLFRca_.js`),__vite__mapDeps([17,1,2,3,4,5,18,15,14,12,10,16]),import.meta.url),system:()=>j(()=>import(`./system-DGYmM1gF.js`),__vite__mapDeps([19,1,2,3,4,5,20,7,6]),import.meta.url),chat:()=>j(()=>import(`./chat-DAEpBaGF.js`),__vite__mapDeps([21,1,2,3,4,5,7,6]),import.meta.url)},Ec={music:`music`,volume:`music`,nav:`navigation`,weather:`weather`,car:`vehicle`,trip:`trips`,fuel:`trips`,screen:`system`,app:`system`,display:`system`,style:`system`,clock:`system`,remi:`chat`,chat:`chat`},el={};async function tl(e){let t=Ec[e.split(`.`)[0]];return t?(el[t]??(el[t]=(await d(Tc[t])).skills))[e]??null:null}async function nl(){await Promise.all(Object.keys(Tc).map(async e=>el[e]??(el[e]=(await d(Tc[e])).skills)))}var rl=new Set(`toca tocar play musica musicas proxima proximo seguinte passa pula pular avanca outra anterior pausa pausar pause para pare parar stop continua continuar continue segue
retoma despausa reinicia abasteci repete repetir repita embaralha embaralhar aleatorio shuffle aumenta aumentar aumente sobe subir abaixa abaixar abaixe baixa baixar diminui diminuir silencia
silenciar muta mutar mudo desmuta transito radar radares pedagio pedagios distancia recalcula recalcular mapa mapas gps navegacao velocidade velocimetro rotacao rpm giro tensao voltagem
bateria consumo autonomia tanque combustivel gasolina odometro hodometro quilometragem oleo pneu pneus calibragem marcha turbo temperatura diagnostico defeitos falhas erros previsao tempo clima chuva
vento alertas painel cockpit garagem viagens abastecimentos aplicativos apps configuracoes ajustes player tocador video videos tema temas cenario cenarios inicio volta voltar hora horas data
silencio quieto calado shiu psiu chega basta espera perai cancela cancelar esquece tchau adeus falou fui como ajuda socorro desculpa desculpe perdao comandos obrigado obrigada valeu agradeco agradecido agradecida gratidao parabens show legal top home nada
equalizador excelente perfeito otimo otima maravilha arrasou gostei bacana massa sensacional oi ola opa eai alo burro burra idiota inutil`.split(/\s+/)),il=e=>rl.has(e),al=new Set(`a o as os um uma uns umas ai dai dali ne entao assim olha ei ah hein tipo mano maestro vei tche guri pia uai oxe visse mesmo tambem pois viu rapidinho urgente direito ue bah`.split(` `));function ol(e){let t=e.slice(0,-2),n=t.endsWith(`c`)?/(come|avan|tra|lan)c$/.test(t)?t:`${t.slice(0,-1)}qu`:t.endsWith(`g`)?`${t}u`:t;return{ask:[`${t}a`,`${t}ar`,`${t}o`,`${t}ando`,`${t}am`,`${t}amos`,`${n}e`,`${n}em`,`${t}ado`,`${t}ada`],past:[`${t}ou`,`${n}ei`,`${t}aram`,`${t}ava`]}}var sl=new Map;function cl(e,t,n){let r=(t,n,r)=>{(r||!sl.has(t))&&sl.set(t,{idea:e,past:n})},i=!1;for(let e of t)if(e===`<`)i=!0;else if(e.endsWith(`*`)){let t=ol(e.slice(0,-1));for(let e of t.ask)r(e,!1,!1);for(let e of t.past)r(e,!0,!1)}else r(e,i,n)}for(let e of`tocar tocar* reproduz reproduzir reproduza rola rolar rolando
ouvir ouvir ouve ouca ouco ouvindo escutar*
por colocar* botar* poe ponha ponhe ponho pondo joga jogue taca mete aplicar* meter metem < pus
mandar mandar*
soltar soltar* liberar* larga largar
querer quero queria gostaria queremos querendo quiser querer < quis
quer quer querem
poder pode poderia podia podemos posso consegue consigo conseguir devo devia deveria devemos deviamos
dar dah dar dou dando aguenta aguentam aguentaria < deu deram demos dera
fazer faz fazer faca fazendo faco fizer fizerem faria fariam < fez fiz fizemos fizeram
ter tem ter tenho temos havera ha tera tendo existe existem haver teria teriam tivesse tiver tiverem < teve tinha houve havia haviam
ser eh sao ser seria seja sejam somos sou sendo seriam fosse fossem < foi era foram eram fomos
estar esta estou estao estamos estar esteja estiver estiverem estivesse < estava estavam estivemos
ficar fica ficar fique ficam fico ficando < ficou
deixar deixar*
acontecer acontece acontecer acontecendo < aconteceu apareceu
ir ir vou va indo iremos
vai vai vao
vamos vamos partiu
vir vem vir vindo venha cair cairia < veio caiu vieram
sair sai sair saia saindo < saiu saimos
levar leva levar leve levo guiar* conduz conduzir conduza < levou levei levaram
navegar navegar*
chegar chegar chego chegamos chegando chegada chegarmos chegue < cheguei chegou
chega chega basta
faltar faltar* resta restam restante < sobrou
demorar demorar*
abrir abrir abre abra abri abro abrindo entrar entra acessar* < abriu entrou
aberto aberto aberta abertos abertas
mostrar mostrar* exibir exibe exiba visualizar* ler leia le informa informar
ver ve ver veja vejo vendo visto assistir assiste olhada olhadinha espiada espiadinha espiar < vi vimos
verificar verificar* checar* confere conferir conferida
voltar voltar* retornar* devolve retroceder retrocede
passar passa passar passe < passei passou
pular pular* avancar* adiantar* saltar*
trocar trocar* mudar* alterar* modificar* atualizar* personalizar*
para para
socorro socorro emergencia ambulancia ferido ferida feridos sangrando desmaiado desmaiada < desmaiou
xixi xixi apertado apertada urinar mijar bexiga
parar parar pare parem parando paro paramos < parou parei
esperar espera esperar espere perai pera aguarda aguardar aguarde
pausar pausar* pause pausa stop pausada segura segurar interrompe interromper congela congelar segure segurada
continuar continuar* segue seguir siga sigo seguindo seguimos prossegue prosseguir prossiga retomar* despausar* despause
comecar comecar* iniciar*
reiniciar reiniciar* recomecar*
cancelar cancelar* desiste desistir desisto desista anular* abortar*
encerrar encerrar* terminar* finalizar* concluir conclui conclua acabar*
fechar fechar* esconder* esconde minimiza minimizar
esquecer esquece esquecer esqueca < esqueci esqueceu
desfazer desfaz desfazer desfaca < desfez desfiz
lembrar lembrar*
ligar ligar* ativar* habilitar* acende acender acenda acesa aperta apertar < acendeu
desligar desligar* desativar* desabilitar* apagar*
escurecer escurecer escurece escureca
tirar tirar* remove remover remova cortar* limpa limpar exclui excluir deleta deletar
aumentar aumentar* sobe subir suba levantar* ergue erguer elevar* aumentada levantada arregaca arregacar
abaixar abaixa abaixar abaixe abaixando abaixada baixada baixa baixar baixe diminui diminuir diminua diminuida reduz reduzir reduza reduzida
baixei baixei adicionei adicionadas adicionados baixadas salvas
silenciar silenciar* mutar* mudo mute silencioso zerar*
silencio silencio quieto quieta quietinho calado calada shiu psiu quietinha caladinho caladinha
calar cala calar cale
desmutar desmutar*
repetir repete repetir repita repetindo repeticao loop repeat < repetiu
misturar embaralhar* misturar* sortear sorteia sorteie misturadas misturado aleatorio aleatoria aleatoriamente shuffle sorteado sorteadas
escolher escolhe escolher escolha surpreende surpreender surpreenda
procurar procurar* buscar* arrumar* arranjar* acha achar ache encontrar* localizar* indicar* sugere sugerir recomendar*
pesquisar pesquisar*
acho acho
cade cade
salvar salvar* cadastrar* cadastro guardar* gravar* marcar marca marque marcando marcado define definir defina registrar* registro anotar* adicionar* lancar* lanca < marquei marcou
chamar chamar* nomear* nomeia renomeia renomear batiza batizar
falar falar* diz dizer diga digo dizendo responde responder responda contar conta < disse disseram dissemos
entender entendi entende entender entendeu entendo ouvi escutei
ajudar ajuda ajudar ajude ajudando
saber sabe saber sei < sabia soube
pedir pedir pedindo peco perguntar* comando comandos funcao funcoes recurso recursos exemplo exemplos < pedi
avisar avisar*
calcular tracar* calcular* cria criar crie monta montar
recalcular recalcular* refaz refazer refaca evita evitar desvia desviar
abastecer abastecer abasteco abastecendo abastece
abasteci < abasteci abastecemos abasteceu
abastecimento abastecimento abastecimentos
encher encher enche encha encho enchendo completar completa complete < enchi enchemos enchemo encheu completei completamos completou
cheio cheio cheia vazio vazia
gastar gastar* gasto gastos gastao custando
rodar rodar* andar* rodados rodado percorrer dirigir dirigindo viajando < percorri percorreu dirigi rodamos andamos
viajar viajar viajo
virar virar* entro dobro dobrar
pagar pagar* pago < paguei
pegar pegar pego pega pegue pegando < pegou peguei pegaram
tomar tomar tomo tome tomando
comer comer almocar jantar lanchar comida fome sede almoca janta lancha faminto faminta esfomeado larica rango beliscar merendar lanchinho almoco
dormir dormir pousar pernoitar
beber bebendo bebe beber
exigir exigido carga esforco forcando forca esforcando
cansar cansado cansada sono cochilo soneca cochilando
enjoar enjoei enjoar enjoado enjoada cansei
usar usar usa uso usando
funcionar funciona funcionar funcionando funcionam
morar moro mora morar
criador criador < criou programou desenvolveu
errar errado < errou
errei < errei erramos perdi perdemos
musica musica musicas musiquinha cancao cancoes faixa faixas
moda moda modas modinha modinhas
som som sonzinho somzinho audio
volume volume
alto alto alta altinho cima estourando estourado altao altissimo
baixo baixo baixinho embaixo baixissimo abaixo
maximo maximo maxima talo
minimo minimo minima
metade metade
artista artista artistas cantor cantora cantores banda bandas dupla duplas grupo
cantar canta cantando cantar < cantou cantava
album album albuns disco discos cd cds
lista lista listar listas playlist playlists fila biblioteca
video video videos clipe clipes filme filmes desenho desenhos desenhinho
player player tocador reprodutor
play play
normal normal
ordem ordem sequencia
modo modo
gps gps navegacao navegador
mapa mapa mapas satelite
rota rota rotas trajeto trajetos caminho caminhos percurso itinerario direcao
destino destino
distancia distancia longe distante chao
km km
radar radar radares pardal pardais lombada lombadas fotossensor
pedagio pedagio pedagios
transito transito obra obras interditado interditada interdicao congestionamento engarrafamento engarrafado engarrafada congestionado congestionada acidente acidentes trafego livre parado parada pesado condicoes lentidao
limite limite permitida permitido acima
rua rua ruas avenida avenidas travessa alameda praca beco
estrada estrada estradas rodovia rodovias via br pista
cidade cidade bairro
lugar lugar local endereco localizacao posicao ponto
local centro shopping aeroporto rodoviaria igreja matriz escola parque estadio praia sitio chacara fazenda litoral serra universidade faculdade colegio prefeitura academia cinema museu teatro clube lago represa cachoeira zoologico cemiterio delegacia forum terminal estacao autodromo ginasio concessionaria concessionarias autorizada loja cartorio lagoa bosque jardim morro montanha barragem usina vila papelaria loterica floricultura otica barbearia veterinario veterinaria clinica laboratorio correios mirante cascata camping praias parques lojas
@categoria conveniencia eletroposto eletropostos
aqui aqui ca daqui regiao
la la ali atras
uber uber
aguentar aguentar* suportar*
equalizador equalizador equalizar equalizacao grave graves agudo agudos
demonstracao demonstracao demonstracoes demo simulacao simulado simulados simulador
tutorial tutorial
estacionei < estacionei estacionou estacionamos estacionaram
perto perto pertinho arredores proximos proximas
frente frente adiante
prox proximo proxima seguinte
anterior anterior anteriores antes tras
passada passada passado
ontem ontem anteontem
ultimo ultimo ultima ultimos ultimas
recente recente recentes novo nova novos novas novidades lancamentos
antigo antigo antiga antigos antigas velharia
onde onde aonde
curva curva curvas manobra manobras saida saidas entrada passo rotatoria rotula
lado direita esquerda lado reto direto
perdido perdido perdida perdidos
embora embora
visitar visitar visito visitando conhecer
alternativo alternativo alternativa curto curta atalho atalhos
direcoes direcoes instrucoes instrucao orientacao orientacoes
numero numero
carro carro carros veiculo c4 citroen possante automovel carango
motor motor
bateria bateria tensao voltagem volts volt alternador
marcha marcha marchas cambio engatada
potencia potencia cavalos cv potente
torque torque
cilindrada cilindrada cilindradas cilindros valvulas flex bicombustivel aspirado
automatico automatico automatica manual
foto foto fotos fotografia
metros metros metro
sintoma cheiro fedor fedendo fumaca fumacando queimado queimando falhando falhar engasgando engasga tremendo treme trepidando trepida vibrando vibra apitando apita vazando vaza vazamento pingando rangendo patinando puxando piscando ruido < falhou engasgou
travar travou travada travado
medida medida medidas tamanho comprimento largura altura dimensao dimensoes mede medem
caber cabe cabem caber capacidade
fabrica fabrica fabricante oficial inmetro
modelo modelo ficha especificacao especificacoes
aro aro aros rodas
giro giro giros rotacao rotacoes rpm
turbo turbo turbina
pressao pressao
oleo oleo
pneu pneu pneus calibrar calibro calibragem calibrados libras borracha murcho
agua agua radiador arrefecimento
admissao admissao
ar ar
combustivel combustivel combustiveis gasolina gasosa
alcool alcool etanol
mistura aditivada aditivado premium podium comum
tanque tanque reserva ponteiro
autonomia autonomia
media media medias medio
instantaneo instantaneo instantanea
consumo consumo consumindo economico economia economizando
litro litro litros
odometro odometro hodometro quilometragem
velocidade velocidade
velocimetro velocimetro ponteiros cockpit relogios instrumentos
correr correndo correr
falha falha falhas defeito defeitos problema problemas erro erros codigo codigos avaria pane
luz luz luzes luzinha luzinhas
injecao injecao
diagnostico diagnostico check checkup scanner escaneamento
painel painel digital
bordo bordo computador
informacao informacao informacoes dado dados leitura leituras sensor sensores telemetria
resumo resumo situacao status relatorio estado saude resumao resuminho
viagem viagem viagens
compensar compensar* vale valendo rende compara comparar
preco preco precos valor barato caro custo custa < custou
real reais real conto contos pila pilas dinheiro
nivel nivel
carregar carregando carregar carregada descarregando arriando
clima clima umidade previsao meteorologia meteorologico meteorologica meteorologicos
previsto previsto estimativa estimado horario
chuva chuva chuvas chover chove chovendo chova garoa garoando temporal temporais tempestade tempestades toro chuvarada aguaceiro chuvisco chuviscando chuviscar pancada pancadas chuvinha chuvona < choveu chovido
perigo granizo vendaval alagamento enchente enchentes ciclone tornado furacao trovoada trovoadas raios relampago relampagos
vento vento ventos ventar venta ventando ventania rajada rajadas
forte forte fortes fraco fraca
quente quente quentes esquentar esquenta esquentando fervendo ferver ferve aquecendo superaquecendo superaquecido aquecido < esquentou aqueceu superaqueceu
calor calor calorao calorzinho mormaco abafado abafada abafamento quentura
frio frio fria esfriar esfria esfriando gelado gelada gear geada neve nevar casaco blusa jaqueta agasalho refrescar refresca refrescando friozinho friaca friagem japona moletom casaquinho
temperatura temperatura temperaturas graus grau
sol sol nublado ensolarado nuvens nuvem solzao solao solzinho
neblina neblina nevoeiro cerracao nevoa serracao
guardachuva sombrinha sombrinhas
alerta alerta alertas aviso avisos inmet emitir < emitiu
defesa defesa civil
chance chance probabilidade possibilidade risco
fora fora externa externo
durante durante
tela tela pagina visor monitor display aba menu
inicio inicio inicial principal home
comeco comeco
garagem garagem
aplicativo aplicativo aplicativos app apps programa programas carmotion
ajustes ajuste ajustes configuracao configuracoes configurar ajustar ajusta regula regular opcoes preferencias configura configure configuro configurando
mexer mexer mexe mexo mexa mexendo < mexeu
sistema sistema
conectar conectar* conexao desconectado desconectada leitor obd adaptador
segundos segundos
desculpa desculpa desculpe perdao
favorito favorito favorita favoritos favoritas favoritar* preferido preferida preferidos preferidas
historico historico diario
tema tema temas
visual visual aparencia estilo
cenario cenario cenarios ambiente ambientes fundo fundos
cor cor cores
brilho brilho claridade luminosidade
versao versao versoes atualizacao atualizacoes
destaque destaque detalhes
preta preta preto escuro escura
internet internet
bonito bonito bonita diferente
tempo tempo
hora hora horas minuto minutos
dia dia dias
data data
semana semana
mes mes meses
ano ano anos
agora atual
ja ja
ainda ainda
depois depois
logo logo
enquanto enquanto
fim fim afim
vez vez vezes
sempre sempre
quase quase
remi remi reme assistente
voz voz vozes
microfone microfone
escuta escuta atento
nome nome apelido
devagar devagar lento lenta calma lentinho lentinha calmo calminho calminha
rapido rapido rapida depressa ligeiro
gritar gritar grita grite gritando
obrigado obrigado obrigada valeu agradecido agradecida agradeco gratidao
tchau tchau adeus fui
descansar descansar
precisar preciso precisa precisar precisamos precisando
oi oi ola opa eai alo
bom bom boa bons boas anima animar anime animada animado agitada dancante relaxante melhor melhores maiores famosas famosos tocadas tocados conhecidas sucesso sucessos hits classicos agita agitar agite
noite noite tarde manha
certo certo certa certinho recomendada ideal
pronto pronto prontos prontas
elogio parabens show excelente perfeito maravilha maravilhoso incrivel top massa bacana legal inteligente esperto otimo otima genial sensacional maneiro irado irada brabo braba < arrasou
burro burro burra odeio odiar detesto detestar inutil porcaria lixo idiota ruim chato chata lerdo lerda surdo doido louco maluco droga raiva saco bobo tonto pessimo horrivel irrita irritante insuportavel
gostar curti curtir curte curtindo gosto gosta gostamos gostar prefere preferir prefiro < gostei gostou gostaram gostava
amar amo ama adoro adora namorar casar casado casada lindo linda fofo fofinho
amigo amigo amiga parceiro parceira patrao campeao querido parca mermao maninho mana brother chefia chefe
robo robo maquina inteligencia artificial pessoa humano
apresentar apresenta apresentar apresente
escrever escreve escrever escrito texto
resposta resposta conversa papo
sim sim aham uhum arram positivo claro confirma confirmar confirmo ok okay certeza exatamente exato aceita
beleza beleza joia suave firmeza tranquilo tranquila
opcao opcao
nada nada
nenhum nenhum nenhuma
que que
qual qual quais
quanto quanto quantos quanta quantas
quando quando
quem quem
como como
porque porque
eu eu
me me mim comigo
gente gente nosso nossa nohs
voce voce te voces contigo
seu seu sua teu tua seus suas
meu meu minha meus minhas
ele ele ela eles elas dele dela deles
radio radio radios
dentro dentro
essa essa esse este esses essas estes estas dessa desse desses dessas nessa nesse desta deste mesma
isso isso isto disso nisso disto nisto
aquela aquela aquele aquelas aqueles aquilo naquela naquele daquela daquele
outra outra outro outras outros
nao nao nem nunca jamais negativo
mais mais
menos menos
muito muito muita muitos muitas bastante bem tanto demais tanta tantos tantas varios varias
pouco pouco pouquinho pouquinha tiquinho tantinho cadinho pouca tico instante instantinho momento momentinho poucos poucas
so so somente apenas
todo todo toda todos todas tudo inteira inteiro total geral
algum algum alguma alguns algumas
qualquer qualquer
coisa coisa coisas algo coisinha coisinhas
e e
ou ou
mas mas
se se
pra pra pro
ate ate
em em no na nas nos ao
com com
sem sem
pelo por pela pelo
sobre sobre
de de do da dos das desde
sera sera
telefone telefone celular mensagem mensagens recado ligacao email pix sms
fonte pendrive usb cartao
policia policia policial policiais blitz bafometro fiscalizacao
volante volante
cabine vidro vidros teto janela janelas porta portas farol farois condicionado limpador buzina buzinar retrovisor cinto freia freio acelera acelerador estaciona desembaca tranca trancar destranca trava destrava destravar partida neutro embreagem pisca seta setas capo trancado trancada destrancado destrancada sport esportivo esportiva eco
compra comprar compra compre compro compramos pede peca encomenda encomendar lembrete alarme despertador agenda compromisso
assunto piada piadas receita capital presidente presidenta governador prefeito ministro eleicao eleicoes politica politico governo partido votar voto noticia noticias jogo jogos placar campeonato futebol time times copa dolar euro bolsa cotacao investimento historia guerra planeta planetas ingles espanhol frances traduz traduzir traducao soma multiplicado dividido novela horoscopo signo poema poesia receitas calorias doenca deus religiao inflacao teoria animal animais iphone sentido vida mundo pais europa habitantes idade carnaval pascoa ator atriz escritor livro cientista significa significado explica explicar ensina ensinar aprender jornal revista serie seriado torcida jogador tecnico ingresso jornal jornais noticiario manchete manchetes
saberes < descobriu inventou fundou escreveu nasceu morreu ganhou venceu pintou construiu
objeto mochila sacola caixa copo prato garrafa sal acucar roupa roupas camisa calca sapato tenis meia chapeu bone oculos chave chaves carteira cadeira mesa cama sofa armario gaveta geladeira fogao forno televisao tv ventilador cozinha quarto sala quintal varanda lixo louca toalha brinquedo boneca bola caneta caderno papel leite cerveja refrigerante suco bala biscoito bolacha chocolate sorvete bolo carne arroz feijao salada fruta pao campainha buraco escada parede luminaria cortina tapete panela garfo faca colher cachorro maleta mala malas coberta cobertor travesseiro chinelo escova pente mamadeira chupeta fralda canudo fone estojo
corpo ouvido ouvidos olho olhos boca cabeca mao maos pe pes braco bracos perna pernas costas barriga dente dentes orelha cabelo dedo joelho pescoco dor doendo doi doeu febre gripe
evento aula prova reuniao consulta festa casamento culto missa churrasco aniversario formatura velorio batizado ferias feriado feriadao emprego salario faxina banho role roles rolezinho
parente mae pai irmao irma filho filha avo vovo tia tio primo prima esposa marido namorada namorado vizinho vizinha menino menina crianca criancas professor professora medico medica dentista advogado pedreiro eletricista encanador cabeleireiro manicure gerente motorista diretor diretora enfermeira cara mulher homem moco moca turma joao maria sogro sogra cunhado cunhada sobrinho sobrinha neto neta parente parentes`.split(`
`)){let[t,...n]=e.split(` `);cl(t,n,!0)}for(let e of`sobra sobram sobrar sobrando sobrou inventa inventar inventou historinha historinhas
passear* passeando
revisao revisoes manutencao vistoria garantia
acordar* aproveitar* assinar* atrapalhar* atrasar* atravessar* brincar* brigar* cansar* cobrar* combinar* conversar* cozinhar* cuidar* deitar* emprestar* empurrar* entregar* estragar* estudar* fumar* imaginar* incomodar* julgar* lavar* machucar* matar* molhar* nadar* olhar* pensar* perdoar* pintar* pisar* plantar* preocupar* provar* quebrar* rasgar* reclamar* respeitar* respirar* rezar* roubar* secar* sentar* separar* sonhar* sujar* tentar* treinar* visitar* xingar* chorar* caprichar* demitir ganhar* gostaria
aprender atender atende bater bate beijar beijo bebe conhecer conhece conheco correr crescer cresce descer desce desco devolver doer dormindo dorme durma escolher morder morrer morre nascer obedecer oferecer parecer parece perceber perder perde perdi prender prometer receber recebe recebi reconhecer resolver resolve responder sofrer sofre tremer vender vende vendi viver vive varrer vencer discutir fugir mentir mente nascer pedir rir ri sentir sente sinto sorrir subiu subindo tossir trair vestir veste traz trazer trouxe quis disse
< perdeu vendeu comeu bebeu correu conheceu recebeu cresceu prometeu respondeu sofreu desceu subiu fugiu dormiu mentiu vestiu pediu conseguiu sentiu decidiu dividiu assistiu resolveu devolveu prendeu bateu mordeu rendeu doeu ofereceu pareceu reconheceu discutiu sumiu
sinal sinaleira semaforo sinaleiro caminhao caminhoes moto motos onibus aviao avioes bicicleta barco trem metro van taxi carreta trator ambulancia viatura bombeiro ladrao bandido
pessoa pessoas rapaz senhor senhora patroa colega colegas aluno alunos cliente dono dona pastor padre noivo noiva bebe nenem velho velha jovem povo familia casal
amor coracao vida morte verdade mentira segredo sonho sonhos saudade saudades paz alegria tristeza felicidade medo coragem odio paixao ciume beijo abraco lagrima sorriso olhar alma destinos sorte azar milagre anjo jesus cristo santo santa pecado perdao promessa
jeito pedaco parte tipo monte par metade resto lado peso forma exemplo motivo razao culpa duvida ideia opiniao assuntos palavra palavras frase letra letras lingua conversa conversas briga confusao bagunca susto surpresa vergonha brincadeira graca
arvore flor flores pedra pedras terra areia mar rio ceu lua estrela estrelas fogo fumaca poeira mato grama barro lama sombra onda ondas ilha floresta
barulho cheiro zoada zuada barulheira barulhao estralando gritos risada silencios voo passeio caminhada corrida
colo ombro peito nariz lingua sangue osso pele unha barba bigode
gato gata passaro passarinho galinha vaca boi cavalo porco peixe cobra rato mosquito formiga leao tigre urso
gravida gestante recem criatura
menininho menininha guria gurizada galera povao rapaziada
antigamente talvez amanhece madrugada natal
azeite alho cebola tomate batata banana maca laranja uva limao abacaxi morango queijo presunto manteiga ovo ovos bife frango linguica pastel coxinha torta doce doces salgado salgados sanduiche marmita bebida bebidas cachaca vinho agua
contas boleto boletos cheque troco compras presente presentes entrega pacote pacotes encomendas correio
tranquilidade urgencia pressa preguica vontade costume mania habito
feliz triste bravo brava nervoso nervosa doente sozinho sozinha junto juntos ocupado ocupada pronta grande grandes pequeno pequena enorme comprido curto grosso fino gordo gorda magro magra bonitinho feio feia velhinho limpo limpa sujo suja seco seca molhado molhada duro dura mole doce amargo abafado abafada vazias caro cara caros sozinhos esquisito estranho estranha absurdo impossivel dificil facil importante diferentes igual iguais
aluguel mercadoria predio predios casas apartamento terreno muro portao telhado tijolo cimento obra reforma pintura
curso matematica portugues caderneta lapis nota notas
aliviado acostumado atrasado atrasada
multa multas multado ultrapassa ultrapassar ultrapassagem acostamento cruzamento trevo viaduto ponte tunel buracos asfalto desvio trovao alagado alagada < multaram multou buzinou
ninguem alguem cada proprio propria tal tais contra entre sob perante ambos cedo pior piores mal meio canto esquina norte leste sul oeste redor alias enfim inclusive conforme porem todavia portanto senao caso realmente certamente
janeiro fevereiro marco abril maio junho julho agosto setembro outubro novembro dezembro verao inverno outono primavera seculo decada futuro
arvores cerca porteira curral boiada bicho bichos pescaria pescar cacar acampar barraca geleia chiclete salgadinho pizza hamburguer macarrao mandioca polenta sopa pipoca talher guardanapo
moeda contrato limpeza balde sabao lencol colchao controle carregador tomada aparelho relogio colar anel vestido vacina exame estagio tosse alergia licao creche enterro cirurgia vassoura senha lampada cabo pilha parafuso ferramenta martelo prego tinta cola fita corda chuveiro banheira espelho fechadura cadeado violao guitarra teclado antena botao plano projeto lembranca aposta
aparece aparecer aparecem trazer traz trago trazem cantam danca dancar dancando ajeita ajeitar conserta consertar costurar puxar jogar chutar corre caindo lendo rindo rir trabalha trabalham amar odeia odiar moderno sossegado terrivel chateado chateada assustado assustada apressado < trouxe trouxeram limpou largou puxou jogou contou contei aprendeu ensinou trabalhou comprou comprei viajou morou casou esperou leu achou achei explicou conheci precisou ajudou sabiam bati
ai credo nossa caramba puxa eita eta vixe poxa opaa ufa`.split(`
`))cl(`comum`,e.split(` `),!1);var ll=new Map;for(let e of`denovo de novo|outra vez|novamente|mais uma vez
@categoria tirar dinheiro|pegar dinheiro|sacar dinheiro|ponto turistico|pontos turisticos|atracao turistica|atracoes turisticas|lava jato|lava rapido|lava car|loja de conveniencia|posto de saude|posto policial|posto da policia|posto fiscal|auto eletrica|loja de pneu|loja de pneus
favor por favor|por gentileza|faz favor|faz o favor|na moral|por caridade|pelo amor de deus|por amor de deus|pelo amor
saudacao bom dia|boa tarde|boa noite
despedida ate mais|ate logo|ate ja|ate depois|ate a proxima|ate breve
parar uma parada|fazer parada|esticar as pernas|esticar a perna|esticar as costas
comum som ambiente|faz tempo|faz muito tempo|tem muito tempo|ha muito tempo
isso essa parada|esse negocio|esse trem|esse troco|esse treco|essa coisa|essa joca
soisso so isso|eh so|era so|era isso|mais nada|nada mais|so isso mesmo
fonte pen drive|cartao de memoria|memoria interna|hd externo
compensar vale a pena|valendo a pena|mais barato
porhora por hora
muito pra caramba|pra caralho|pra burro|pra cacete|pra dedeu|de rachar|de renguear cusco|da peste|da molestia|dos infernos|do cao
amigo meu rei|meu nobre|meu consagrado|meu bem|meu chapa|meu brother|meu camarada|meu velho|meu caro
escuta o ei remi|o oi remi|do ei remi
comum nao vejo a hora|nao via a hora|nao ve a hora|nota baixa|nota alta|segura aqui|segura isso|segura pra mim
porlitro por litro
fora la fora|aqui fora|ai fora|lado de fora
quantotempo quanto tempo|quantos minutos|quantas horas
quehoras que horas|que hora|quantas horas sao|quantas horas ja sao|quantas horas eh|quantas horas esta|quantas horas deu|mostra o relogio|mostrar o relogio|mostre o relogio|abre o relogio|abrir o relogio|ver o relogio|cade o relogio|poe o relogio|bota o relogio|coloca o relogio|exibe o relogio
comum dar uma volta|dar uma voltinha|dar umas voltas|dar um role|dando uma volta|dando umas voltas
recusa deixa pra la|deixa quieto|de jeito nenhum|nem pensar|nada disso|melhor nao|agora nao|outra hora|deixa para la
cabine ar condicionado|teto solar|para brisa|luz interna|vidro eletrico
diagnostico check up
portamalas porta malas|porta mala
metade no meio
nocaminho no meio do caminho|no meio da viagem|no meio da estrada
telefone manda um audio|mandar um audio|manda audio|mandar audio|grava um audio|gravar um audio|envia um audio|enviar um audio|audio do grupo|audio dela|audio dele
quebrado carro deu pau|carro deu pane|carro deu defeito|motor deu pau|carro quebrou|carro nao pega|carro nao liga|carro nao quer pegar|carro nao quer ligar|carro morreu|carro parou|carro pifou|carro enguicou|carro apagou|motor morreu|motor apagou|motor nao pega
desculpa foi mal
temperatura sensacao termica
socorro sofri um acidente|sofremos um acidente|bateram em mim|bateram no meu carro|passando mal|passar mal|preciso de um medico|preciso de medico|precisamos de um medico|preciso de uma ambulancia
modelo ficha tecnica
falha deixar na mao|deixa na mao|deixar a gente na mao|me deixar a pe|deixar a pe|deixar a gente a pe
visual a cara de|cara de
escuta prestar atencao|presta atencao|preste atencao|prestando atencao
comum todo mundo|mundo da lua|fim de mundo|fim do mundo|hora dessas|lista de compras|lista do mercado|lista de presentes
sol ceu limpo|ceu aberto|ceu azul|ceu nublado|ceu fechado
guardachuva guarda chuva
cansar dormindo no volante|dormir no volante|cochilar no volante
cenario papel de parede|plano de fundo
chuva pe d agua|pe dagua|pe de agua
dormir passar a noite|passar essa noite|passar uma noite
musica trilha sonora
depois na volta
oi fala remi|fala reme
calar cala a boca|calar a boca|fica quieto|ficar quieto|fecha a boca
tudobem tudo bem|tudo bom|tudo certo|tudo joia|tudo tranquilo|tudo ok|tudo em ordem|tudo beleza
bordo computador de bordo
painel painel digital|painel de instrumentos|conta giros
radar fiscalizacao eletronica|fiscalizacao de velocidade|controle de velocidade
assunto raiz quadrada|raiz cubica
@genero moda de viola|modas de viola|musica de crianca|musicas de crianca|musica pra crianca|musicas pra criancas|musica de ninar|musica de amor|musicas de amor|musica da igreja|musicas da igreja|musica de igreja
telainicial tela inicial|tela principal|pagina inicial|pagina principal|menu principal|menu inicial|tela de inicio|tela do inicio|tela do comeco|tela de comeco
fabrica segundo a fabrica|segundo o fabricante|segundo o manual|pelo manual
sim com certeza|isso mesmo|isso ai|manda ver|manda bala|esta bom|pode ser|vai la
carro c quatro
indiferente tanto faz|tanto fez
antigo das antigas|de antigamente|da minha epoca|do meu tempo|do tempo do meu pai|do tempo da minha mae|do tempo do meu avo|do tempo da minha avo|do tempo da vovo
qualquer uma musica aleatoria|uma musica aleatorio|uma aleatoria|alguma coisa aleatoria|qualquer musica aleatoria
ultimavez ultima vez|por ultimo
maximo ultimo volume
ontem semana passada|ano passado|mes passado|outro dia|dia desses|outro dia desses|noite passada
agora nesse momento|neste momento|a partir de agora
sera sera que|por acaso
descarte no lugar dessa|no lugar desse|no lugar disso|em vez dessa|em vez disso|na verdade|quer dizer|tipo assim|por enquanto`.split(`
`)){let t=e.indexOf(` `);for(let n of e.slice(t+1).split(`|`)){let r=n.split(` `),i=ll.get(r[0])??[];ll.set(r[0],[...i,{idea:e.slice(0,t),parts:r}].sort((e,t)=>t.parts.length-e.parts.length))}}function ul(e,t){var n;return(n=ll.get(e[t].plain))==null?void 0:n.find(({parts:n})=>n.every((n,r)=>{var i;return((i=e[t+r])==null?void 0:i.plain)===n}))}var P=e=>sl.get(e),F=e=>al.has(e),dl=()=>sl.entries(),fl=`zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezesseis dezessete dezoito dezenove`.split(` `),pl=`_ _ vinte trinta quarenta cinquenta sessenta setenta oitenta noventa`.split(` `),ml=`_ cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos`.split(` `);function hl(e){return e<20?fl[e]:e<100?pl[Math.floor(e/10)]+(e%10?` e ${fl[e%10]}`:``):e===100?`cem`:e<1e3?ml[Math.floor(e/100)]+(e%100?` e ${hl(e%100)}`:``):e<1e4?`${e<2e3?``:`${fl[Math.floor(e/1e3)]} `}mil${e%1e3?` ${e%1e3<=100||e%100==0?`e `:``}${hl(e%1e3)}`:``}`:String(e)}var gl={ii:2,iii:3,iv:4,vii:7,viii:8,ix:9,xii:12,xiii:13,xiv:14,xv:15,xvi:16,xx:20,xxi:21,xxiii:23},_l={a:`a`,b:`bê`,c:`cê`,d:`dê`,e:`é`,f:`efe`,g:`gê`,h:`agá`,i:`i`,j:`jota`,k:`cá`,l:`ele`,m:`eme`,n:`ene`,o:`ó`,p:`pê`,q:`quê`,r:`erre`,s:`esse`,t:`tê`,u:`u`,v:`vê`,w:`dáblio`,x:`xis`,y:`ípsilon`,z:`zê`},vl=e=>/^[A-Z](?:[./]?[A-Z]){1,3}\.?$/.test(e)?[...e.toLowerCase()].flatMap(e=>_l[e]??[]).join(` `):null;function I(e){let{plain:t,said:n}=e;if(t===`e`)return`i`;if(gl[t])return v(hl(gl[t]));let r=/^([a-z]*)(\d{1,4})$/.exec(t);return r?v(r[1])+hl(Number(r[2])).split(` `).map(e=>e===`e`?`i`:v(e)).join(``):v(n)}var yl=e=>{let t=e.replace(/\s*[([{][^)\]}]*[)\]}]?/g,` `).replace(/\s[-–—]\s.*\b(ao vivo|live|remix|remaster|remastered|ac[uú]stic[oa]|vers[aã]o|version|edit|part|feat|ft)\b.*$/i,``).trim();return t===``?e:t},bl={whatsapp:[`whats`,`zap`],instagram:[`insta`],facebook:[`face`],"google maps":[`maps`,`mapa do google`,`mapas do google`]},xl={radio:[`rádio`],tv:[`tv`,`televisão`],camera:[`câmera`]},Sl=e=>bl[r(e)]??xl[r(e).split(` `)[0]]??[],Cl=e=>e.replace(/(^|\s)(\p{L})/gu,(e,t,n)=>t+n.toUpperCase()),wl=e=>e.replace(/^su(a)\s|^seu\s/i,(e,t)=>t?`minha `:`meu `);function Tl(e){let t=k(e),n=t.findIndex(e=>{var t;return!F(e.plain)&&!/^d[aeo]s?$/.test(e.plain)&&!xn(e.plain)&&((t=P(e.plain))==null?void 0:t.idea)!==`local`});return n>0&&t.slice(n).some(e=>e.plain.length>=6&&!P(e.plain))?t.slice(n).map(e=>e.raw).join(` `):null}var El=64;function eu(e,t){return t<=3?.99:t<=5?.88:e.some(e=>e.plain.length>2&&!F(e.plain)&&!P(e.plain))?.77:.9}var tu=({plain:e})=>F(e)||/^(e|em|com|pr[ao]|para|d[aeo]s?|n[ao]s?)$/.test(e)?.05:1,nu=128,ru=(e,t)=>e.charCodeAt(t)*nu+e.charCodeAt(t+1),iu=class{constructor(e){this.entries=[],this.start=new Uint32Array(16385),this.list=new Uint32Array,this.shared=new Uint16Array,this.lexicon=e,this.collect(),this.link()}add(e,t,n,r,i=!1){let a=k(r),o=a.map(I).join(``);o.length>=(i?3:1)&&this.entries.push({kind:e,name:t,index:n,sound:o,pairs:0,partial:i,needed:eu(a,o.length)})}collect(){let{artists:e,tracks:t,albums:n,genres:i,apps:a,places:o,cities:s,themes:c,scenes:l}=this.lexicon,u=new Map,d=e.map(e=>{let t=r(e).split(` `),n=/^(os|as|the|o|a)$/.test(t[0])&&t.length>1?1:0;return u.set(t[n],(u.get(t[n])??0)+1),t.slice(n)});e.forEach((e,t)=>{this.add(`artist`,e,t,e);let n=d[t],i=new Set,a=vl(e);a&&this.add(`artist`,e,t,a),/^(os|as|the|o|a)\s/i.test(e)&&i.add(n.join(` `));let[o]=e.split(/\s+(?:&|e|and|,)\s+/i);o!==e&&r(o).split(` `).length>=2&&i.add(o),n.length>2&&i.add(n.slice(0,2).join(` `).replace(/ (e|do|da|de|dos|das|n)$/,``)),n.length>1&&u.get(n[0])===1&&n[0].length>=4&&i.add(n[0]);for(let n of i)this.add(`artist`,e,t,n,r(n)!==r(e).replace(/^(os|as|the|o|a) /,``));o!==e&&this.add(`artist`,e,t,e.replace(/\s+(?:&|e|and)\s+/i,` `))}),t.forEach((e,t)=>this.add(`title`,e.title,t,yl(e.title))),n.forEach((e,t)=>this.add(`album`,e.name,t,yl(e.name))),i.forEach((e,t)=>this.add(`genre`,e,t,e)),a.forEach((e,t)=>[e.name,...Sl(e.name)].forEach(n=>this.add(`app`,e.name,t,n))),o.forEach((e,t)=>{if(er.has(r(e))||tr.has(r(e)))return;this.add(`place`,e,t,e);let n=Tl(e);n&&this.add(`place`,e,t,n,!0)}),s.forEach((e,t)=>this.add(`city`,e,t,e)),c.forEach((e,t)=>this.add(`theme`,e,t,wl(e))),l.forEach((e,t)=>this.add(`scene`,e,t,wl(e)))}link(){let{entries:e,start:t}=this,n=new Uint32Array(16384),r=t=>{n.fill(0),e.forEach(({sound:e},r)=>{for(let i=0;i+1<e.length;i++){let a=ru(e,i);n[a]!==r+1&&(n[a]=r+1,t(a,r))}})};r((n,r)=>{t[n+1]++,e[r].pairs++});for(let e=1;e<t.length;e++)t[e]+=t[e-1];this.list=new Uint32Array(t[t.length-1]);let i=t.slice();r((e,t)=>{this.list[i[e]++]=t}),this.shared=new Uint16Array(e.length)}search(e,t,n,r){let{entries:i,start:a,list:o,shared:s}=this,c=[],l=``;for(let r=t;r<n;r++)c.push(l.length),l+=I(e[r]);if(c.push(l.length),l===``)return[];let u=[],d=new Set;for(let e=0;e+1<l.length;e++)d.add(ru(l,e));for(let e of d)for(let t=a[e];t<a[e+1];t++)s[o[t]]++===0&&u.push(o[t]);let f=[];for(let e of u){let t=i[e],n=s[e]/t.pairs;s[e]=0,(!r||r.has(t.kind))&&n>=(t.pairs<=4?.7:.4)&&f.push({e,worth:n**3*Math.min(t.pairs+6,18)})}f.sort((e,t)=>t.worth-e.worth);let p=new Map,m=n-t;for(let{e}of f.slice(0,El)){var h;let n=i[e],r=n.sound.length,a=0,o=0,s=0;for(let e=0;e<m;e++)for(let t=e+1;t<=m;t++){let i=c[t]-c[e];if(i<r*.6)continue;if(i>r*1.5+1)break;let u=O(l.slice(c[e],c[t]),n.sound,Math.max(a,n.needed));u>a&&(a=u,o=e,s=t)}if(a<n.needed)continue;let u=`${n.kind}${n.index}${n.partial}`;a>(((h=p.get(u))==null?void 0:h.likeness)??0)&&p.set(u,{kind:n.kind,name:n.name,index:n.index,from:t+o,to:t+s,likeness:a,partial:n.partial})}let g=({from:t,to:n,likeness:r})=>e.slice(t,n).reduce((e,t)=>e+tu(t),0)*r;return[...p.values()].sort((e,t)=>g(t)-g(e)||t.likeness-e.likeness)}},au=new WeakMap;function ou(e){let t=au.get(e);return t||(t=new iu(e),au.set(e,t)),t}var su={domingo:0,segunda:1,terca:2,quarta:3,quinta:4,sexta:5,sabado:6},cu=new Set(`no na pra para ate de proxima nesse nessa esse essa e tempo clima previsao temperatura chover chove chuva frio calor quente sol vento ventar esfria esfriar esquenta esquentar viajar viajo vou vamos`.split(` `)),lu=[`janeiro`,`fevereiro`,`marco`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],uu=864e5,L=(e,t)=>t?{kind:`day`,days:e,part:t}:{kind:`day`,days:e};function du(e,t){var n,r,i,a,o;let s=((n=e[t])==null?void 0:n.plain)===`as`?y(e,t+1):null,c=s?/^horas?$/.test(((r=e[s.to])==null?void 0:r.plain)??``)?s.to+1:s.to:t;for(s&&(t=c);c<e.length&&/^(a|de|da|na|no|pela|pro|pra|bem|logo|mais|fim|final)$/.test(e[c].plain)&&c-t<3;)c++;let l=(i=e[c])==null?void 0:i.plain;return l===`noite`||l===`noitinha`?{part:`night`,to:c+1}:l===`tarde`||l===`tardinha`?((a=e[c-1])==null?void 0:a.plain)===`mais`?null:{part:`afternoon`,to:c+1}:l===`manha`||l===`cedo`||l===`cedinho`||l===`manhazinha`?{part:`morning`,to:((o=e[c+1])==null?void 0:o.plain)===`cedo`?c+2:c+1}:null}function fu(e,t,n){let r=new Date(e.getFullYear(),e.getMonth(),e.getDate()),i=new Date(e.getFullYear(),n??e.getMonth(),t);return i<r&&(i=n===null?new Date(e.getFullYear(),e.getMonth()+1,t):new Date(e.getFullYear()+1,n,t)),i.getDate()===t?Math.round((i.getTime()-r.getTime())/uu):null}function pu(e,t,n){let r=t=>{var n;return((n=e[t])==null?void 0:n.plain)??``},i=(e,t,r)=>({days:fu(n,e,t),to:r}),a=r(t-1)===`de`&&/^(musicas?|cancao|cancoes|modas?)$/.test(r(t-2));return r(t)===`natal`?a||/^(em|pra|para|ate|a)$/.test(r(t-1))?null:i(25,11,t+1):r(t)===`reveillon`?i(31,11,t+1):r(t)===`virada`&&r(t+2)===`ano`?i(31,11,t+3):r(t)===`ano`&&r(t+1)===`novo`?i(1,0,t+2):null}function mu(e,t,n){let r=t=>{var n;return((n=e[t])==null?void 0:n.plain)??``},i=(n,r)=>{let i=du(e,r);return i?{from:t,to:i.to,when:L(n,i.part)}:{from:t,to:r,when:L(n)}},a=r(t)===`vespera`,o=pu(e,a?r(t+1)===`de`||r(t+1)===`do`?t+2:t+1:t,n);if(o)return i(Math.max(0,o.days-+!!a),o.to);switch(r(t)){case`agora`:case`momento`:return{from:t,to:t+1,when:{kind:`now`}};case`hoje`:return i(0,t+1);case`amanha`:return i(1,t+1);case`depois`:return r(t+1)===`de`&&r(t+2)===`amanha`?i(2,t+3):null;case`fds`:return{from:t,to:t+1,when:{kind:`weekend`}};case`feriado`:case`feriadao`:return{from:t,to:t+1,when:{kind:`week`}};case`fim`:case`final`:return r(t+1)===`de`&&r(t+2)===`semana`?{from:t,to:t+3,when:{kind:`weekend`}}:null;case`semana`:return r(t+1)===`que`&&r(t+2)===`vem`?{from:t,to:t+3,when:{kind:`week`}}:r(t+1)===`passada`?null:{from:t,to:t+1,when:{kind:`week`}};case`proxima`:case`proximos`:return r(t+1)===`semana`||r(t+1)===`dias`?{from:t,to:t+2,when:{kind:`week`}}:r(t+2)===`dias`&&y(e,t+1)?{from:t,to:t+3,when:{kind:`week`}}:null;case`daqui`:{if(r(t+1)!==`a`)return null;if(r(t+2)===`pouco`)return{from:t,to:t+3,when:L(0)};let n=y(e,t+2);return n?/^dias?$/.test(r(n.to))?i(n.value,n.to+1):/^semanas?$/.test(r(n.to))?i(n.value*7,n.to+1):null:null}case`mais`:case`logo`:return r(t+1)===`tarde`||r(t)===`logo`&&r(t+1)===`mais`?{from:t,to:t+2,when:L(0)}:null;case`dia`:{let a=y(e,t+1);if(!a||a.value<1||a.value>31||!Number.isInteger(a.value))return null;let o=r(a.to)===`de`?lu.indexOf(r(a.to+1)):-1,s=fu(n,a.value,o<0?null:o);return s===null?null:i(s,o<0?a.to:a.to+2)}}let s=su[r(t)];if(s!==void 0){let a=r(t+1)===`feira`;if(!(a||r(t)===`sabado`||r(t)===`domingo`||r(t)===`terca`||t>0&&(cu.has(r(t-1))||/^(a|de|cedo)$/.test(r(t+1))&&!/^(a|as|uma|opcao)$/.test(r(t-1))&&du(e,t+1)!==null))||/^(passad[ao])$/.test(r(a?t+2:t+1)))return null;let o=a?t+2:t+1,c=(s-n.getDay()+7)%7,l=r(o)===`que`&&r(o+1)===`vem`;return l&&(o+=2),i(c===0&&(l||r(t-1)===`proxima`)?7:c,o)}if(/^(a|de|essa|hoje|da)$/.test(r(t))&&/^(noite|tarde|manha|noitinha|tardinha)$/.test(r(t+1))){let r=du(e,t+1);if(r)return{from:t,to:r.to,when:L(+(r.part===`morning`&&n.getHours()>=12),r.part)}}return null}function hu(e,t){let n=[];for(let r=0;r<e.length;){let i=mu(e,r,t);i?(n.push(i),r=i.to):r++}if(n.length===2){let[e,t]=n;if(e.when.kind===`day`&&e.when.part&&t.when.kind===`day`&&!t.when.part)return[e,{...t,when:L(t.when.days,e.when.part)}]}return n}var gu=e=>e.length>0?e[e.length-1].when:null,_u=new Set([`~`,`~p`,`comum`,`objeto`,`corpo`,`evento`,`parente`]),R=e=>e!==void 0&&_u.has(e),vu=`descarte`,yu=new Set(`azul ciano platina prata ambar vermelho vermelha verde amarelo amarela laranja roxo roxa rosa lilas dourado dourada branco branca turquesa menta lima champanhe ouro coral rose magenta violeta`.split(` `)),bu=e=>yu.has(e),xu=/^(?:deixar?|mudar?|trocar?|pintar?|colocar?|bota|poe) (?:(?:tudo|isso|pra|para|em|de) ){0,2}(\w+)$/,Su=new Set(`sertanejo sertaneja sertanejos sertanejao rock rockzinho rockinho rockzao pagode pagodinho pagodao samba sambinha sambao forro forrozinho forrozao forrobodo funk funkao pop popzinho mpb gospel louvor louvores eletronica eletronico rap trap reggae axe jazz blues country classica classico piseiro arrocha modao sofrencia gauchesca gaucha gauchesco vanerao vaneira vanera bailao xote caipira romantica romanticas romantico romanticos lambada frevo maracatu infantil instrumental bossa brega bregao tecnobrega bachata reggaeton techno trance lofi house soul metal punk indie`.split(` `)),Cu=new Set(`netflix globoplay deezer tiktok tidal disney telegram facebook instagram uber ifood chrome shazam twitch kwai pinterest messenger`.split(` `)),wu={artist:`@artista`,title:`@titulo`,album:`@titulo`,genre:`@genero`,app:`@app`,place:`@lugar`,city:`@lugar`,theme:`@tema`,scene:`@tema`};function z(e){let t=de(e);if(t!==null)return{idea:`@ordem`,value:t};if(er.has(e))return{idea:`@casa`};if(tr.has(e))return{idea:`@trabalho`};let n=xn(e);return n?{idea:`@categoria`,category:n}:yu.has(e)?{idea:`@cor`}:Su.has(e)?{idea:`@genero`}:Cu.has(e)?{idea:`@app`}:En(e)?{idea:`@lugar`}:P(e)??null}var Tu=/^(gps|rota|musica|som|video|viagem|radio|player|moda|lista)$/,Eu=(e,t)=>{var n,r,i;return e[t].plain===`para`&&/^[oa]s?$/.test(((n=e[t+1])==null?void 0:n.plain)??``)&&Tu.test(((r=P(((i=e[t+2])==null?void 0:i.plain)??``))==null?void 0:r.idea)??``)};function ed(e,t,n){var r,i,a,o,s,c;let{plain:l,raw:u}=e[t],[d,f]=[((r=e[t-1])==null?void 0:r.plain)??``,((i=e[t+1])==null?void 0:i.plain)??``];return n&&Eu(e,t)?{idea:`parar`}:u===`saí`?{idea:/^d[ao]$/.test(f)&&/^(rota|estrada|localizacao)$/.test(((a=P(((o=e[t+2])==null?void 0:o.plain)??``))==null?void 0:a.idea)??``)?`errei`:`sair`,past:!0}:l===`mudo`&&/^(|eu|onde|como|se|quando)$/.test(d)&&/^([oa]s?|de|minha|meu|sua|seu)$/.test(f)?{idea:`trocar`}:/^desc(?:e|er|a)$/.test(l)&&/^(volume|som|musica)$/.test(((s=P(((c=e[t+2])==null?void 0:c.plain)??``))==null?void 0:s.idea)??``)?{idea:`abaixar`}:u===`contínua`||u===`contínuo`||l===`parada`&&/^(a|da|na|uma|proxima|minha|nossa|outra)$/.test(d)?{idea:`comum`}:l===`curto`&&d===`eu`?{idea:`gostar`}:l===`seu`&&f!==``&&z(f)===null&&!F(f)?null:z(l)}var td=(e,t)=>{var n;return e[t].plain.length>=4&&/(ou|aram|eram|iram|ava|avam|eu|iu|isse|ouxe)$/.test(e[t].plain)&&!/^(pra|pro|para|em|no|na|ate|de|do|da|ao)$/.test(((n=e[t-1])==null?void 0:n.plain)??``)},nd=null,rd=new Map;function id(){if(!nd){let e=new Map,t=t=>{t.length>=3&&e.set(v(t),t)};for(let[e]of dl())t(e);for(let e of[...Cn(),...Su,...yu,...er,...tr])t(e);nd=[...e].map(([e,t])=>({sound:e,plain:t}))}return nd}function ad(e){let t=rd.get(e.said);if(t)return t;let n=v(e.said),r=new Map,i=(e,t)=>{var n;let i=z(e).idea;t>(((n=r.get(i))==null?void 0:n.likeness)??0)&&r.set(i,{plain:e,idea:i,likeness:t})},a=n.length>=5&&/^[aou]/.test(n)?n.slice(1):``;for(let{sound:e,plain:t}of id()){for(let r of[n,a]){if(r.length<3||Math.abs(e.length-r.length)>2)continue;let a=r.length<=3?.93:r.length<=4?.85:.74,o=O(r,e,a);o>=a&&i(t,r===n?o:o-.02)}e.length>=5&&n.length>e.length&&n.endsWith(e)&&i(t,.8)}let o=[...r.values()].sort((e,t)=>t.likeness-e.likeness).slice(0,4);return rd.size>4e3&&rd.clear(),rd.set(e.said,o),o}var od=e=>e.plain!==`?`&&!F(e.plain),sd=/^(hoje|amanha|ontem|agora|noite|manha|tarde|sabado|domingo|segunda|terca|quarta|quinta|sexta|semana)$/,cd=e=>{var t;return od(e)&&!sd.test(e.plain)&&R(((t=z(e.plain))==null?void 0:t.idea)??`~`)},ld={title:new Set([`tocar`,`ouvir`,`cantar`,`soltar`,`musica`,`aquela`]),artist:new Set([`tocar`,`ouvir`,`soltar`,`artista`]),album:new Set([`album`]),app:new Set([`abrir`,`aplicativo`,`usar`,`ligar`]),theme:new Set([`tema`,`visual`]),scene:new Set([`tema`,`cenario`,`visual`])},ud=new Set([`musica`,`player`,`video`,`mapa`,`gps`,`ajustes`,`painel`,`viagem`,`garagem`,`inicio`]),dd=new Set([`ter`,`cade`,`tocar`,`ouvir`,`cantar`,`soltar`,`por`,`musica`,`aquela`,`artista`,`album`,`chamar`,`querer`,`mandar`,`de`,`com`,`ver`,`outra`]),fd=new Set([`pra`,`para`,`ate`,`em`,`de`,`ir`,`levar`,`vamos`,`navegar`,`cidade`]),pd=/^(ir|levar|vamos|navegar|chegar|viajar|rota|destino|gps)$/,md=new Set([`tema`,`cenario`,`visual`,`cor`,`garagem`,`por`,`trocar`]),hd=new Set([`cor`,`destaque`,`tema`,`visual`,`tela`,`painel`,`todo`,`aplicativo`,`ajustes`,`luz`]),gd=new Set([`tocar`,`ouvir`,`cantar`,`soltar`,`por`,`mandar`,`musica`,`aquela`,`album`,`artista`,`querer`,`pra`,`para`,`ate`,`em`,`com`,`abrir`,`levar`,`ir`,`vamos`,`chamar`,`ser`]),_d=new Set([...gd,`de`,`favor`,`remi`,`me`,`agora`,`aqui`,`so`,`nome`,`e`,`denovo`,`poder`,`voce`,`aplicativo`]);function vd(e,t){var n;let r=t=>{var n;if(e[t]&&!F(e[t].plain)&&e[t].plain!==`?`)return((n=z(e[t].plain))==null?void 0:n.idea)??(y(e,t)?`@num`:`~`)};if(t.likeness<.93&&gd.has(r(t.from)??``)||t.likeness<.93&&t.to-t.from===1&&r(t.from)!==`~`)return!1;let[i,a]=[r(t.from-1),r(t.to)];return t.partial&&(R(i)||R(a)||((n=e[t.from-1])==null?void 0:n.plain)===`seu`)?!1:t.to-t.from>1||cd(e[t.from])?!0:(i===void 0||_d.has(i))&&(a===void 0||_d.has(a))}function yd(e,t){var n;for(let r=t-1;r>=0&&r>=t-3;r--)if(!F(e[r].plain))return(n=z(e[r].plain))==null?void 0:n.idea}var bd=new Set([`musica`,`moda`,`som`,`album`,`artista`,`aquela`,`antigo`,`recente`,`algum`,`qualquer`,`outra`,`todo`,`so`,`mais`,`bom`,`@genero`,`@ordem`,`ultimo`]);function xd(e,t){for(let r=t-1;r>=0;r--){var n;if(F(e[r].plain)||r===t-1&&/^d[aeo]s?$/.test(e[r].plain))continue;let i=((n=z(e[r].plain))==null?void 0:n.idea)??``;if(/^(tocar|ouvir|soltar|por)$/.test(i))return!0;if(!bd.has(i))return!1}return!1}function Sd(e,t){return t.filter(t=>{var n,r,i;if(t.kind!==`city`)return!0;if(/^d[eao]$/.test(((n=e[t.from-1])==null?void 0:n.plain)??``)&&/^(musicas?|modas?|clipes?|cancao|cancoes|hinos?|som)$/.test(((r=e[t.from-2])==null?void 0:r.plain)??``))return!1;let a=/^(pra|pro|para|ate|em|a|de|rumo|sentido)$/.test(((i=e[t.from-1])==null?void 0:i.plain)??``);return cn(t.name)?t.likeness>=.93&&a&&pd.test(yd(e,t.from-1)??``):t.likeness>=.93||a&&t.likeness>=.76&&e.slice(t.from,t.to).some(e=>P(e.plain)===void 0&&!F(e.plain))})}function Cd(e,t){let n=Array(e.length),r=[],i=e.some(e=>{var t;return md.has(((t=z(e.plain))==null?void 0:t.idea)??``)}),a=e=>{for(let t=e.from;t<e.to;t++)if(n[t])return!1;return!0},o=e=>{n.fill(e,e.from,e.to),r.push(e)},s=[];for(let n of t){if(!a(n))continue;let t=e.slice(n.from,n.to),r=t.filter(od).length,l=t.filter(cd).length,u=t.every(e=>!od(e)||z(e.plain)!==null),d=yd(e,n.from),f=!e.some((e,t)=>(t<n.from||t>=n.to)&&od(e)&&!/^(por|favor|remi)$/.test(e.plain)),p;if(!((n.kind===`theme`||n.kind===`scene`)&&!i&&!(f&&l>0)||n.kind===`app`&&d!==`aplicativo`&&r===1&&t.some(e=>{var t;return ud.has(((t=z(e.plain))==null?void 0:t.idea)??``)}))){if(!vd(e,n))p=!1;else if(n.kind===`app`&&r>=2&&!n.partial&&n.likeness>=.95)p=!0;else if(l===0){var c;p=d!==void 0&&((((c=ld[n.kind])==null?void 0:c.has(d))??!1)||n.kind===`artist`&&(d===`de`&&r>=2||xd(e,n.from)))&&n.likeness>=.9||(f&&r>=2&&!n.partial||r>=3||r===2&&d===`por`)&&n.likeness>=.95}else p=r===1&&(n.partial||u||n.kind===`title`||n.kind===`album`)?f&&!u||d!==void 0&&((n.kind===`city`||n.kind===`place`?fd:dd).has(d)||n.kind===`app`&&ld.app.has(d)):l*2>=r||n.likeness>=.85;p?o(n):(n.kind===`title`||n.kind===`artist`)&&n.likeness>=.9&&!n.partial&&s.push(n)}}let l=t=>{var n;return/^(d[aeo]s?|com)$/.test(((n=e[t])==null?void 0:n.plain)??``)};for(let e of s){let t=l(e.from-1)?e.from-1:e.from,n=l(e.to)?e.to+1:e.to,i=r=>r.kind===(e.kind===`title`?`artist`:`title`)&&r.likeness>=.9&&(r.to===t||r.from===n);a(e)&&(r.some(i)||s.some(i))&&o(e)}return r}function wd(e,t,n,r){var i;let a=hu(e,n),o=le(e).filter(e=>!a.some(t=>e.from<t.to&&e.to>t.from)),s=[],c=new Map;for(let{from:e,to:t,when:n}of a)c.set(e,{idea:n.kind===`now`?`agora`:`@quando`,from:e,to:t,past:!1,sure:1});for(let{from:t,to:n,value:r}of o){var l,u,d;let i=((l=e[n])==null?void 0:l.plain)===`por`&&((u=e[n+1])==null?void 0:u.plain)===`cento`?n+2:((d=e[n])==null?void 0:d.plain)===`porcento`?n+1:0;c.set(t,{idea:i?`@pct`:`@num`,from:t,to:i||n,past:!1,sure:1,value:r})}for(let n of t){let t=wu[n.kind];if(n.to-n.from!==1||!a.some(e=>n.from<e.to&&n.to>e.from)||/^@(artista|titulo)$/.test(t)&&/^(tocar|ouvir|cantar|soltar|por|musica)$/.test(yd(e,n.from)??``)){for(let e=n.from;e<n.to;e++)c.delete(e);c.set(n.from,{idea:t,from:n.from,to:n.to,past:!1,sure:n.likeness,name:n})}}let f=e.some(e=>{var t;return hd.has(((t=P(e.plain))==null?void 0:t.idea)??``)})||yu.has(((i=xu.exec(e.map(e=>e.plain).join(` `)))==null?void 0:i[1])??``);for(let t=0;t<e.length;){var p,m;let n=c.get(t),i=!n||n.idea===`@num`?pn(e,t):0;if(i>1||i===1&&(z(e[t].plain)===null||((p=e[t-1])==null?void 0:p.plain)===`em`||pd.test(((m=s[s.length-2])==null?void 0:m.idea)??``))){s.push({idea:`@lugar`,from:t,to:t+i,past:!1,sure:1}),t+=i;continue}if(n){s.push(n),t=n.to;continue}let a=ul(e,t);if(a){s.push({idea:a.idea,category:xn(a.parts.join(` `)),from:t,to:t+a.parts.length,past:!1,sure:1}),t+=a.parts.length;continue}let o=r==null?void 0:r.get(t),l=(o==null?void 0:o.plain)??e[t].plain;if(l===`?`)s.push({idea:`?`,from:t,to:t+1,past:!1,sure:0});else if(!F(l)){let n=o?z(l):ed(e,t,s.every(e=>e.idea===`remi`||e.idea===`favor`)),r=n&&(n.idea!==`@cor`||f)?n:{idea:td(e,t)?`~p`:`~`};s.push({past:o!==void 0&&td(e,t),sure:(o==null?void 0:o.likeness)??1,...r,from:t,to:t+1})}t++}return{words:e,tags:s,whens:a,numbers:o,names:t}}var Td=({words:e,tags:t},n)=>{var r;return t[n].idea===`remi`&&(n===t.length-1||t.slice(0,n).every(e=>/^(favor|oi|agora)$/.test(e.idea)))&&!/^(o|do|ao|pro|no|de|com)$/.test(((r=e[t[n].from-1])==null?void 0:r.plain)??``)};function Ed(e){var t;let n=e.tags.filter((t,n)=>t.idea!==vu&&t.idea!==`favor`&&!Td(e,n)),r=((t=n[n.length-2])==null?void 0:t.idea)===`meu`?2:1;n.length>r&&n[n.length-1].idea===`amigo`&&!/^(eh|ser|ter|querer|como)$/.test(n[n.length-1-r].idea)&&n.splice(-r);let i=new Set,a=n.length,o=0,s=!1;i.add(a<=2?`n${a}`:a<=5?`n3`:a<=9?`n6`:`n10`),a>0&&(i.add(`^${n[0].idea}`),i.add(`${n[a-1].idea}$`));for(let e=0;e<a;e++){let{idea:t}=n[e];i.add(t),(n[e].past||t===`~p`)&&(s=!0),(t===`~`||t===`~p`)&&o++,e+1<a&&i.add(`${t}>${n[e+1].idea}`);for(let r=e+1;r<a;r++){let e=n[r].idea;t!==e&&i.add(t<e?`${t}&${e}`:`${e}&${t}`)}}return s&&i.add(`passado`),o>0&&i.add(o<=2?`s${o}`:o<=4?`s3`:`s5`),[...i]}var B=e=>e.reading.tags.map(e=>e.idea),V=e=>e.reading.words.map(e=>e.plain).filter(e=>e!==`remi`).join(` `),ef=/^(aqui|agora|eh|ser|estar|onde|gente|eu|essa|isso|lugar|sim|poder|salvar|remi|favor|como|@casa|@trabalho)$/;function tf(e){let t=B(e);return t.every(e=>ef.test(e))&&(t.includes(`aqui`)||t.includes(`onde`)&&t.includes(`estar`)||t.includes(`essa`)&&t.includes(`lugar`))}var nf=/^\s*(a\s+)?[\d.,]+\s*(km|m|min)?\s*$/i;function rf(e){let t=new Set;for(let n of[e.label,e.detail??``])if(n!==``){t.add(n);for(let e of n.split(/,|\(|\)|·|•| - | e /))nf.test(e)||t.add(e)}return[...t].map(e=>r(e)).filter(e=>e.length>=3)}var af=e=>e.map(I).join(``);function of(e,t){let{words:n}=e.reading,r=/^(a|o|as|os|do|da|de|dos|das|em|no|na|quero|toca|coloca|poe|bota|escolhe|pode|ser|vai|seja|essa|esse|aquela|aquele|pra|para|eh|remi|musica|ir|me|leva|la|lugar)$/;for(;n.length>0&&r.test(n[0].plain);)n=n.slice(1);for(;n.length>0&&/^(por|favor|remi|ai|mesmo|esse|essa)$/.test(n[n.length-1].plain);)n=n.slice(0,-1);if(n.length===0)return null;let i=t.flatMap((e,t)=>n.length===1&&rf(e).some(e=>e.split(` `).includes(n[0].plain))?[t]:[]);if(i.length===1)return{index:i[0],likeness:.95};let a=af(n);if(a.length<3)return null;let o=t.map(e=>{let t=0;for(let n of rf(e)){let e=k(n);if(t=Math.max(t,O(a,af(e),.6)),!nf.test(n)){for(let n=1;n<e.length;n++)t=Math.max(t,O(a,af(e.slice(0,n)),.6)-.04);for(let n of e.slice(1))n.plain.length>=4&&(t=Math.max(t,O(a,I(n),.6)-.08))}}return t}),s=Math.max(...o),c=o.filter(e=>e>=s-.05).length;return s>=(a.length<=5?.86:.76)&&c===1?{index:o.indexOf(s),likeness:s}:null}function sf({detail:e}){let t=/(\d+(?:[.,]\d+)?)\s*(km|m)\b/.exec(e??``);return t?Number(t[1].replace(`,`,`.`))*(t[2]===`km`?1e3:1):null}function cf({reading:{words:e}},t){for(let r=0;r<e.length;r++){var n;let i=y(e,r);if(i&&t.test(((n=e[i.to])==null?void 0:n.plain)??``))return i.value}return null}var lf=[[/^(musica|tocar|ouvir)$/,`music.`],[/^(rota|levar|ir|navegar|gps|mapa|lugar)$/,`nav.`],[/^(aplicativo|abrir)$/,`app.`]];function uf(e,t){var n,i;let{tags:a,words:o}=e.reading,s=t.length,c=(e,t=.97)=>({intent:{id:`answer.pick`,index:e,text:null},score:t}),l=B(e);if(l.includes(`@ordem`)&&l.length<=5&&!(l[0]===`@ordem`&&/^(eu|gente|ele|voce|parente|amigo)$/.test(l[1]??``))){let e=a.find(e=>e.idea===`@ordem`).value;if(e<=s)return c(e-1)}let u=o.filter(e=>!/^(a|o|numero|opcao|quero|pode|ser|eh|toca|vai|na|no|remi|por|favor)$/.test(e.plain)),d=u.length===1?y(u,0):null;if(d&&d.value>=1&&d.value<=s)return c(d.value-1);let f=V(e);if(/^(?:[ao]s? |ess[ea] )?(?:la )?(?:de|em) (?:cima|baixo)$/.test(f))return c(f.endsWith(`cima`)?0:s-1);if(/^(?:nenhum[ao]? )?(?:(?:quero|nao) )?outr[ao]s?$/.test(f))return{intent:{id:`answer.no`},score:.9};if(/^(?:(?:tem|mostra|quero|nao tem) )?(?:mais(?: opcoes| alguma| algum)?|(?:alguma? )?outr[ao]s?(?: opcoes| opcao)?)$/.test(f))return{intent:{id:`answer.pick`,index:null,text:`outra`},score:.85};if(/^(?:pode )?(?:escolh(?:e|er|a) voce|voce (?:que )?(?:escolhe|decide|sabe)|[ao] que voce (?:quiser|achar|preferir)(?: melhor)?)$/.test(f))return c(0,.9);let p=cf(e,/^(quilometros?|km)$/);if(p!==null&&l.length<=5){let e=t.map(e=>Math.abs((sf(e)??1/0)/1e3-p)),n=e.indexOf(Math.min(...e));if(e[n]<=Math.max(.6,p*.1))return c(n)}let m=(n=lf.find(([e])=>l.length<=3&&l.some(t=>e.test(t))))==null?void 0:n[1],h=m?t.flatMap(({intent:e},t)=>e.id.startsWith(m)?[t]:[]):[];if(h.length===1&&s>1)return c(h[0],.9);let g=tf(e)?t.findIndex(({label:e})=>r(e)===`onde estamos`):-1;if(g>=0)return c(g);let _=of(e,t);if(_&&_.likeness>=.9)return c(_.index,_.likeness);if(l.length<=3&&o.some(e=>e.plain===`meio`))return c(Math.floor((s-1)/2));if(l.length<=5&&!a.some(e=>e.past||e.idea===`~`||e.idea===`~p`)){if(l.some(e=>e===`ultimo`||e===`fim`))return c(s-1);if(l.some(e=>e===`perto`||e===`prox`||e===`distancia`)){let e=t.map(sf);if(e.every(e=>e!==null))return c(e.indexOf(l.includes(`distancia`)?Math.max(...e):Math.min(...e)));if(!l.includes(`nao`)&&t.every(({intent:e})=>e.id.startsWith(`nav.`)))return c(l.includes(`distancia`)?s-1:0,.85)}if(l.includes(`recente`))return{intent:{id:`answer.pick`,index:null,text:`mais recente`},score:.95};if(l.includes(`qualquer`)||l.includes(`indiferente`)||l.includes(`algum`)&&!l.includes(`nao`))return c(0,.9)}if(_)return c(_.index,_.likeness);let v=o.length<=7?(i=/^(?:[ao]s? |ess[ea] |aquel[ea] )(?:de|d[ao]s?) (.+)$/.exec(f))==null?void 0:i[1]:void 0;return v?{intent:{id:`answer.pick`,index:null,text:v},score:.8}:null}function H({words:e,tags:t}){let n=Array(e.length);for(let e of t)n.fill(e,e.from,e.to);return n}var df=/^(?:por|com|sem|sobre)$/;function ff(e,t,n,r,i){let a=H(e),{from:o,to:s}=t,c=(t,n)=>!(i!=null&&i(t))&&(a[t]?n.has(a[t].idea):F(e.words[t].plain)||e.words[t].plain===`?`);for(;o<s&&c(o,n);)o++;for(;s>o&&c(s-1,r);)s--;for(;s>o&&s<t.to&&df.test(e.words[s-1].plain);)s++;return{from:o,to:s}}var U=(e,{from:t,to:n})=>e.slice(t,n).filter(e=>e.plain!==`?`).map(e=>e.raw).join(` `),W=[`descarte`,`favor`,`remi`,`oi`,`saudacao`,`sera`,`voce`,`poder`,`eu`,`me`,`agora`,`sim`,`e`,`entender`,`ja`,`gente`,`amigo`,`obrigado`],pf=new Set([...W,...`levar ir vai vamos lado visitar navegar chegar chega querer quer precisar voltar passar por abrir comecar ligar calcular recalcular trocar destino gps mapa procurar mostrar tocar continuar saber dar fazer nao so logo rota caminho pra para ate em de a que ter estar como onde cade aqui mais qual ser eh ver mandar pegar parar botar perto prox informacao agora mas ficar achar outra deixar lista viagem viajar direcoes depois ja pesquisar soltar sair vir acho se alternativo rapido lugar embora salvar @quando`.split(` `)]),mf=new Set([...W,...`levar rota calcular recalcular gps mapa destino em pra para la aqui perto prox de fazer comecar navegar cansar rapido mais denovo embora como pelo @quando`.split(` `)]),hf=new Set([...pf,...`quanto quantotempo quehoras quando km distancia tempo faltar demorar pedagio radar transito velocidade limite la previsto ainda muito perto cidade todo litro hora dia se dirigir rodar`.split(` `)]),gf={socorro:`hospital`,xixi:`fuel`,quebrado:`mechanic`,comer:`restaurant`,dormir:`hotel`,abastecer:`fuel`,encher:`fuel`,combustivel:`fuel`,alcool:`fuel`,tanque:`fuel`,pneu:`fuel`,descansar:`hotel`};function _f(e){let t=e.tags.find(e=>gf[e.idea]),n=Tf(e);return t?{text:``,category:gf[t.idea],...n?{where:n}:{}}:null}function vf({tags:e}){return e.some(e=>e.category||e.name||gf[e.idea])||!e.some(e=>/^(cansar|parar|corpo)$/.test(e.idea))?null:e.some(e=>e.idea===`carro`)?{place:{text:``,category:`parking`},sure:.9}:{place:{text:``,category:`fuel`},sure:.55}}function yf({tags:e,words:t}){var n;let r=e=>t.some(t=>e.test(t.plain));if(r(/^lav(?:o|a|ar|amos)$/)&&e.some(e=>e.idea===`carro`))return{place:{text:`lava jato`,where:`here`},sure:e.some(e=>/^(onde|lugar|aqui|perto)$/.test(e.idea))?1:.6};if(r(/^(?:conhecer|passear|visitar|fazer)$/)&&e.some(e=>e.idea===`ter`)&&e.some(e=>/^(aqui|perto|cidade|local|lugar)$/.test(e.idea)))return{place:{text:`pontos turísticos`,where:`here`},sure:1};if(!(e.some(e=>e.idea===`onde`)||((n=e[0])==null?void 0:n.idea)===`ter`&&e.some(e=>/^(aqui|perto|prox)$/.test(e.idea)))||e.some(e=>e.category))return null;if(r(/^(?:dorme|durmo|dormimos)$/))return{place:{text:``,category:`hotel`},sure:1};let i=(...t)=>e.some(e=>t.includes(e.idea));return i(`trocar`,`compra`)&&i(`oleo`,`bateria`)?{place:{text:``,category:`mechanic`},sure:1}:i(`trocar`,`compra`)&&i(`pneu`)?{place:{text:``,category:`tyres`},sure:1}:i(`compra`)?{place:{text:``,category:`supermarket`},sure:.9}:null}var bf=/^(onde|ter|cade|achar|procurar|mostrar|qual|ser|eh|de|em|com|mais|perto|prox|aqui|agora|aberto|cidade|bom|~|comum|local|@lugar|@categoria)$/,xf=e=>{var t,n,r;let{tags:i}=e;if(yf(e))return/^(onde|ter)$/.test(i[0].idea);let a=i.some((e,t)=>{var n;return t>0&&e.idea===`mais`&&((n=i[t+1])==null?void 0:n.idea)===`prox`});return(a||(((t=i[0])==null?void 0:t.idea)===`onde`?((n=i[1])==null?void 0:n.idea)===`ter`:/^(achar|procurar|mostrar)$/.test(((r=i[0])==null?void 0:r.idea)??``)&&i.some(e=>/^(perto|prox)$/.test(e.idea))))&&i.some(e=>R(e.idea)||a&&e.idea===`local`)&&i.every(e=>bf.test(e.idea)||W.includes(e.idea))},Sf=/^(levar|ir|vamos|navegar|continuar|gps|rota)$/,Cf=({tags:e})=>e.some((t,n)=>{var r,i,a;return Sf.test(t.idea)&&!t.past&&/^(em|ate|pra|para)$/.test(((r=e[n+1])==null?void 0:r.idea)??``)&&(((i=e[n+2])==null?void 0:i.category)!==void 0||/^@(casa|trabalho|lugar)$/.test(((a=e[n+2])==null?void 0:a.idea)??``))&&!e.slice(0,n).some(e=>e.category!==void 0||/^(ter|onde|procurar|achar|mostrar|cade|qual)$/.test(e.idea))}),wf=({tags:e})=>e.some((t,n)=>{var r;return t.idea===`anterior`&&((r=e[n+1])==null?void 0:r.idea)===`de`});function Tf(e){let{tags:t}=e;if(wf(e))return`route`;if(t.some(e=>e.idea===`nocaminho`))return t.some(e=>e.idea===`quebrado`)?`here`:`route`;for(let e=0;e<t.length;e++){var n,r;let i=(n=t[/^(meu|gente)$/.test(((r=t[e-1])==null?void 0:r.idea)??``)?e-2:e-1])==null?void 0:n.idea;if((t[e].idea===`rota`||t[e].idea===`estrada`||t[e].idea===`viagem`||t[e].idea===`frente`)&&(i===`em`||i===`durante`||i===`pelo`))return`route`;if(t[e].idea===`destino`)return`destination`}}var Ef=.79,ep=new Set([`de`,`em`,`pra`,`para`]),tp=new Set([`vamos`,`ir`,`vai`,`levar`,`chegar`,`navegar`,`voltar`]);function np(e,t){var n;let r=e=>e!==void 0&&!mf.has(e.idea);for(let i=e.length-2;i>t;i--)if(e[i]&&tp.has(e[i].idea)&&!ep.has(((n=e[i-1])==null?void 0:n.idea)??``)&&e.slice(i+1).some(r))return i+1;return t}function rp(e,t){let n=H(e);for(let a=t+1;a+1<e.words.length;a++){var r,i;let t=(r=n[a])==null?void 0:r.idea,o=((i=n[a+1]??n[a+2])==null?void 0:i.idea)??``;if((t===`que`||t===`porque`||t===`mas`)&&/^(eu|gente|estar|ja|precisar|ter|nao|ele|querer)$/.test(o)||t===`com`&&/^(que|essa|tanque|combustivel|alcool|pedagio)$/.test(o)||t===`de`&&/^(combustivel|alcool|pedagio)$/.test(o)||/^(passando|parando)$/.test(e.words[a].plain)&&/^(por|pel[oa]s?|em|n[oa]s?|num|numa)$/.test(e.words[a+1].plain)||/^(antes|depois)$/.test(e.words[a].plain)&&/^d[aeo]$/.test(e.words[a+1].plain)||/^pel[ao]$/.test(e.words[a].plain)&&/^(litoral|interior|serra|br|contorno|marginal|rodovia|estrada|rodoanel|norte|sul|praia)$/.test(e.words[a+1].plain)||/^(tenho|preciso|to|estou|quero|vou)$/.test(e.words[a].plain)||e.words[a].plain===`se`&&/^(sair|eu|ir|gente|agora)$/.test(o))return a}return e.words.length}function ip(e,t){let n=H(e),r=e=>{var t,r;return/^(@lugar|@casa|@trabalho|@categoria|local|rua)$/.test(((t=n[e])==null?void 0:t.idea)??``)||((r=n[e])==null?void 0:r.idea)===`~`};if(!e.words.some((e,t)=>/^(ate|pra|para|pro|em|no|na|ao)$/.test(e.plain)&&(r(t+1)||n[t+1]===void 0&&r(t+2)))){var i;let t=e.tags.find(e=>e.idea===`@lugar`);if(t)return{text:((i=t.name)==null?void 0:i.name)??U(e.words,t)};let r=e.words.findIndex(e=>/^(?:fica|eh|esta|dah)$/.test(e.plain));return r>0&&r<=4&&e.words.slice(0,r).every((e,t)=>{var r,i;return((r=n[t])==null?void 0:r.idea)===`~`||((i=n[t])==null?void 0:i.idea)===`local`||F(e.plain)||t>0&&/^d[aeo]s?$/.test(e.plain)})&&e.tags[0].idea===`~`?{text:U(e.words,{from:0,to:r})}:null}let{place:a,sure:o}=up(e,t,hf);return a&&o>=.8?a:null}function ap(e,t=0){var n,r;let i=H(e),a=e.tags.filter(e=>e.idea===`@casa`||e.idea===`@trabalho`),o=e=>{var t,n;return((t=((n=i[e.from-1])==null?void 0:n.idea)===`meu`?i[e.from-2]:i[e.from-1])==null?void 0:t.idea)===`de`&&i.some((t,n)=>n>=e.to&&/^(ate|pra)$/.test((t==null?void 0:t.idea)??``))},s=a.filter(e=>!o(e)),c=s.find(e=>e.from>=t)??s[0];if(!c)return null;let l=((n=i[c.to])==null?void 0:n.idea)===`de`?(r=i[c.to+1])==null?void 0:r.idea:void 0;return l&&(R(l)||/^(ele|meu|seu|amigo|local|cidade|@artista|@lugar|@categoria)$/.test(l))?null:c.idea===`@casa`?`home`:`work`}var op=new Set([...W.filter(e=>e!==`agora`),`salvar`,`trocar`,`por`,`lugar`,`de`,`meu`,`querer`,`recente`]),sp=/^(rua|@lugar|~|comum|de|em|e|@num|@ordem|numero|local|cidade|estrada|evento|objeto|@cor|@artista|@titulo)$/;function cp(e,t){var n,r,i;let{tags:a,words:o}=e,s=a.findIndex(e=>/^(@casa|@trabalho|morar)$/.test(e.idea)),c=a.findIndex(e=>/^(salvar|trocar|por)$/.test(e.idea));if(s<0||a.some(e=>e.past||e.idea===`aqui`))return null;let l=a.length-1-(a[a.length-1].idea===`favor`),u=c>=0&&s===l&&((n=a[s-1])==null?void 0:n.idea)===`meu`?s-1:s,d=c>=0&&s===l&&((r=a[u-1])==null?void 0:r.idea)===`como`,f=/^(em|como|para|pra|ser|ficar)$/;if(!d&&!a.slice(0,s).every(e=>op.has(e.idea)))return null;let p=d?c+1:s+1;if(!d)for(;f.test(((i=a[p])==null?void 0:i.idea)??``);)p++;let m=a.slice(p,d?u-1:l+1),h=m.some(e=>e.idea===`rua`),g=a.slice(0,s).some(e=>/^(meu|eu|lugar)$/.test(e.idea));if(!d&&p===s+1||!(c>=0?h||m.some(e=>e.idea===`@lugar`):h&&g)||!m.every(e=>sp.test(e.idea)))return null;let{from:_}=m[0];for(;F(o[_].plain);)_++;let v=t.filter(e=>(e.kind===`place`||e.kind===`city`)&&e.likeness>=.85);return{as:a[s].idea===`@trabalho`?`work`:`home`,place:{text:fp(e,{from:_,to:m[m.length-1].to},v)}}}function lp({tags:e,words:t}){var n;let r=e.findIndex(e=>/^(busc|peg|deix|lev|visit)/.test(t[e.from].plain)),i=e[((n=e[r+1])==null?void 0:n.idea)===`meu`?r+2:r+1];return r<0||!i||!(/^(parente|amigo)$/.test(i.idea)||R(i.idea)&&!t[e[r].from].plain.startsWith(`visit`))?null:t.findIndex((e,t)=>t===i.to&&/^(n[ao]s?|em|pr[ao]s?|para|ao)$/.test(e.plain))+1||null}function up(e,t,n=pf){var r,i,a,o;let{words:s}=e,c=H(e),l=t.filter(e=>(e.kind===`place`||e.kind===`city`)&&e.likeness>=.72),u=e.tags.filter(e=>e.idea===`@lugar`),d=Tf(e),f=e=>u.some(t=>e>=t.from&&e<t.to),p=ff(e,{from:0,to:s.length},n,new Set,f),m=np(c,p.from),h=n===hf?e.tags.find(e=>e.from>m&&/^(quanto|quantotempo|quehoras)$/.test(e.idea)&&!f(e.from)):void 0,g=ff(e,{from:m,to:Math.max(m,Math.min(rp(e,m),(h==null?void 0:h.from)??s.length))},m>p.from?n:ep,n===hf?hf:mf,f),_=e=>{var t,n,r;return(((t=s[e])==null?void 0:t.raw)===`são`||((n=s[e])==null?void 0:n.plain)===`sao`||((r=s[e])==null?void 0:r.plain)===`nossa`)&&v(e+1)},v=e=>{var t,n;return R((t=c[e])==null?void 0:t.idea)||/^(@lugar|@artista|@titulo|@cor|@ordem|local)$/.test(((n=c[e])==null?void 0:n.idea)??``)},y=e.tags.find(e=>{var t;return e.category!==void 0&&e.idea===`@categoria`&&!(Sn(s[e.from].plain)&&((t=c[e.from-1])==null?void 0:t.idea)===`rua`)});if(y){let t=y.to,n=e=>(e>y.to?/^(d[aeo]s?|e)$/:/^d[ao]s?$/).test(s[e].plain)&&v(e+1);for(;t<s.length&&(n(t)||!wn.has(s[t].plain)&&(v(t)||_(t)||Sn(s[t].plain)));)t++;let r=l.find(e=>e.kind===`place`&&e.from<=y.from&&e.to>=y.to&&e.likeness>=.8);if(r)return{place:{text:r.name,category:y.category},sure:1};let i=Sn(s[y.from].plain)||t>y.to&&!/^(em|na|no|por|pelo|pela|ate|para|pra)$/.test(s[y.to].plain),a=e.tags.some(e=>e.idea===`perto`||e.idea===`prox`||e.idea===`aqui`),o=i||wf(e)?null:dp(e,l,y.to),c={text:i?U(s,{from:y.from,to:t}):o?`${s[y.from].raw} em ${o}`:``,category:y.category};return d?c.where=d:a&&(c.where=`here`),{place:c,sure:i?.95:1}}if(wf(e)&&_f(e))return{place:_f(e),sure:1};let b=ap(e,m);if(b)return{place:{text:``,saved:b},sure:1};if(g.from>=g.to&&c.some(e=>(e==null?void 0:e.idea)===`embora`))return{place:{text:``,saved:`home`},sure:.6};if(g.from>=g.to)return{place:_f(e),sure:1};let x=l.find(e=>e.likeness>=.8&&e.from<=g.from+1&&e.to>=g.to&&s.slice(g.from,e.from).every(e=>F(e.plain)));if(x)return{place:{text:x.name},sure:x.likeness};let S=l.find(e=>e.likeness>=.85&&e.to>=g.to&&e.from>g.from&&/^(pra|para|pro|ate)$/.test(s[e.from-1].plain));if(S)return{place:{text:S.name},sure:S.likeness};let{from:C}=g;s[C].plain===`la`&&/^(em|no|na|pra|pro|para)$/.test(((r=s[C+1])==null?void 0:r.plain)??``)&&C+2<g.to&&(C+=2);for(let e=C+1;e<g.to-1;e++)((i=c[e])==null?void 0:i.idea)===`rua`&&/^(na|no|em|ate|pra|para)$/.test(s[e-1].plain)&&(C=e);let w=u.filter(e=>e.from>C&&e.to<=g.to&&/^(em|pra|pro|para|ate)$/.test(s[e.from-1].plain)).pop();w&&!c.slice(C,w.from).some(e=>/^(rua|local|estrada|parente|amigo|@casa|@categoria)$/.test((e==null?void 0:e.idea)??``))&&(C=w.from);let T=lp(e);T!==null&&T>C&&T<g.to&&(C=T);for(let e=C+1;e<g.to-1;e++)s[e].plain===`ate`&&(C=e+1);for(;C<g.to-1&&F(s[C].plain);)C++;let E=fp(e,{from:C,to:g.to},l),D=e.tags.filter(e=>e.from>=C&&e.to<=g.to),O=D.some(e=>R(e.idea)||/^(@lugar|@categoria|rua|estrada|cidade|local|@artista|@titulo|@app)$/.test(e.idea));if(!O&&D.some(e=>gf[e.idea]))return{place:_f(e),sure:1};let ee=T!==null&&!s.some(e=>e.plain.startsWith(`visit`))||((a=c[C-1])==null?void 0:a.idea)===`levar`&&/^(seu|meu|ele|parente)$/.test(((o=c[C])==null?void 0:o.idea)??``),te=e.tags.some(e=>/^(ir|vamos|precisar|ter|querer|gente)$/.test(e.idea)),ne=e.tags.some(e=>e.idea===`prox`||e.idea===`perto`);if(ne||d){let e=D.flatMap(e=>e.idea===`~`?ad(s[e.from]):[]).find(e=>e.likeness>=Ef&&xn(e.plain));if(e)return{place:{text:``,category:xn(e.plain),where:d??`here`},sure:e.likeness}}return{place:{text:E,...ne?{where:d??`here`}:{}},sure:ee?te?.58:.4:O?.95:.6}}function dp(e,t,n){let{words:r}=e,i=H(e);for(let e=n;e+1<r.length;e++){var a,o;if(!/^(em|no|na|de|do|da)$/.test(r[e].plain))continue;let n=t.find(t=>t.kind===`city`&&t.from===e+1&&t.likeness>=.85);if(n)return n.name;let s=e+1;for(;((a=i[s])==null?void 0:a.idea)===`~`||((o=i[s])==null?void 0:o.idea)===`@lugar`;)s++;if(r[e].plain===`em`&&s>e+1)return U(r,{from:e+1,to:s})}return null}function fp(e,t,n){let{words:r,numbers:i}=e,a=[],o=/^(rua|avenida|travessa|alameda|rodovia|estrada|br)$/.test(r[t.from].plain);for(let e=t.from;e<t.to;){let l=i.find(t=>t.from===e),u=n.find(n=>n.from===e&&n.to<=t.to&&n.likeness>=.85),d=l!==void 0&&e>t.from+1&&(l.to===t.to||r[e-1].plain===`numero`||/^(em|no|na)$/.test(r[l.to].plain));if(r[e].plain===`numero`&&i.some(t=>t.from===e+1))e++;else if(o&&d)a.push(String(l.value)),e=l.to;else if(u)a.push(u.name),e=u.to;else{var s,c;let n=((s=r[e+1])==null?void 0:s.plain)===`do`?void 0:En(r[e].plain);/^(interior|estado)$/.test(r[e].plain)&&/^d[eo]$/.test(((c=r[e+1])==null?void 0:c.plain)??``)&&e>t.from?e++:r[e].plain!==`?`&&a.push(n??r[e].raw),e++}}return a.join(` `)}function pp(e,t){let{words:n}=e,r=H(e),i=t.find(t=>t.kind===`city`&&t.likeness>=.76&&!e.whens.some(e=>t.from<e.to&&t.to>e.from));if(i)return i.name;for(let e=0;e+1<n.length;e++){var a,o,s,c;if(!/^(em|na|no|de|do|da|pra|para|ate)$/.test(n[e].plain))continue;let t=e+1,i=!1;for(;t<n.length&&(R((a=r[t])==null?void 0:a.idea)||((o=r[t])==null?void 0:o.idea)===`@lugar`||((s=r[t])==null?void 0:s.idea)===`@tema`||t>e+1&&/^(d[aeo]s?)$/.test(n[t].plain)&&R((c=r[t+1])==null?void 0:c.idea));){var l,u;(((l=r[t])==null?void 0:l.idea)===`~`||((u=r[t])==null?void 0:u.idea)===`@lugar`)&&(i=!0),t++}if(i||t>e+2&&n[e].plain===`em`)return t===e+2&&En(n[e+1].plain)||U(n,{from:e+1,to:t})}return null}function mp(e){let t=t=>e.words.some(e=>t.test(e.plain)),n=t(/^(etanol|alcool)$/);if(n&&t(/^gasolina$/))return;let r=t(/^aditivad[ao]$/);return n?r?`etanol-aditivado`:`etanol-comum`:t(/^(premium|podium)$/)?`gasolina-premium`:r?`gasolina-aditivada`:t(/^gasolina$/)?`gasolina-comum`:void 0}var hp=e=>e<15,gp=1e3,_p=80;function vp(e,t){let{words:n}=e,r=e=>{var t;return((t=n[e])==null?void 0:t.plain)??``},i=H(e),a={id:`fuel.log`};i.some((e,t)=>(e==null?void 0:e.idea)===`encher`||r(t)===`tanque`&&(r(t+1)===`cheio`||r(t+2)===`cheio`))&&(a.full=!0);for(let e=0;e<n.length;){if(!y(n,e)||/^uma?$/.test(r(e))&&!/^litros?$/.test(r(e+1))){e++;continue}let t=y(n,e);if(/^(litros?|l)$/.test(r(t.to))){let n=r(t.to+1)===`e`&&r(t.to+2)===`meio`;a.litres=t.value+(n?.5:0),e=t.to+(n?3:1);continue}if(/^(km|quilometros?)$/.test(r(t.to))){t.value>=gp&&(a.odometerKm=t.value),e=t.to+1;continue}let i=p(n,e),{money:o}=i,{to:s}=i,c=/^(o|no|por|cada)$/.test(r(s))&&/^litro$/.test(r(s+1))||r(s)===`cada`;c&&(s+=2),c||hp(i.value)&&(o||!Number.isInteger(i.value)||r(e-1)===`a`)?a.pricePerLitre=i.value:o||i.value>_p||/^(por|deu|paguei|gastei|total)$/.test(r(e-1))?a.total=i.value:a.litres===void 0&&i.value>=3&&(a.litres=i.value),e=Math.max(s,e+1)}let o=mp(e);o&&(a.grade=o);let s=Cp(e,t,i);return s&&(a.station=s),a}function yp(e,t,n){var r;let{words:i}=t;if(e.odometerKm===0){let t=ue(i);return t===null?null:{log:{...e,total:t},sure:.95}}let a=vp(t,n),o=[a.litres,a.total,a.pricePerLitre].filter(e=>e!==void 0);if(a.full||o.length>1)return{log:{...e,...a},sure:.93};let s=i.findIndex(({plain:e},t)=>!/^uma?$/.test(e)&&y(i,t)!==null);if(s<0)return null;let{value:c,money:l}=p(i,s);if(/^litros?$/.test(((r=i[y(i,s).to])==null?void 0:r.plain)??``))return{log:{...e,litres:a.litres},sure:.95};let u=e.litres===void 0&&e.total===void 0;return hp(c)&&e.pricePerLitre===void 0&&!(u&&Number.isInteger(c))?{log:{...e,pricePerLitre:c},sure:.95}:l||e.litres!==void 0||c>_p?{log:{...e,total:c},sure:.93}:{log:{...e,litres:c},sure:.85}}var bp=[`total`,`pricePerLitre`,`litres`];function xp({litres:e=0,pricePerLitre:t=0}){return Number.isInteger(e*2)?/(00|90?)$/.test(String(Math.round(t*1e3)))?`total`:`pricePerLitre`:`litres`}function Sp(e,t,n){let{litres:r,total:i}=e,a=t.tags.some(e=>e.idea===`odometro`),o=ue(t.words);if(o!==null&&(a||o>=gp))return{...e,odometerKm:o};if(a)return r&&i?{...e,pricePerLitre:i/r,total:void 0,odometerKm:0}:null;let s=vp(t,n),c=t.tags.some(e=>e.idea===`nao`),l=bp.filter(e=>s[e]===void 0);if(l.length===bp.length){let n=t.words.map(e=>e.plain).join(` `);return s.full&&(t.words.length<=2||/\btanque\b/.test(n))?{...e,full:!c||void 0}:s.grade&&/^(?:nao )?(?:eh|foi|era) /.test(n)?{...e,grade:s.grade}:s.station&&/^(?:nao )?(?:(?:foi|era|abasteci|coloquei|botei) n[oa]|posto) /.test(n)?{...e,station:s.station}:null}let u=l.length===2&&l.includes(xp(e))?xp(e):l[0];return{...e,...s,...u&&{[u]:void 0}}}function Cp(e,t,n){var r,i;let{words:a}=e,o=a.findIndex(e=>e.plain===`posto`),s=t.find(e=>e.kind===`place`&&e.likeness>=.8&&(o<0||e.from<=o&&e.to>o));if(s)return s.name;let c=o>=0?o:a.findIndex((e,t)=>{var r,i;return/^(no|na)$/.test(e.plain)&&(R((r=n[t+1])==null?void 0:r.idea)||Sn(((i=a[t+1])==null?void 0:i.plain)??``))})+1;if(c<=0&&o<0)return;let l=o>=0?c+1:c,u=e=>{var t,r;return/^(a|e|que|por|com|de|deu|hoje|agora|ontem|litros?)$/.test(a[e].plain)||((t=n[e])==null?void 0:t.past)===!0||((r=n[e])==null?void 0:r.idea)===`encher`};for(;l<a.length&&!u(l)&&!e.numbers.some(e=>e.from===l);)l++;return/^(da|do|dos|das)$/.test(((r=a[l])==null?void 0:r.plain)??``)&&R((i=n[l+1])==null?void 0:i.idea)&&(l+=2),l>c+ +(o>=0)?U(a,{from:c,to:l}):void 0}var wp=new Set([...W.filter(e=>e!==`eu`&&e!==`voce`&&e!==`ja`),...`que de pra para por aqui la em com mais menos recente anterior prox passar passada denovo outra algum qualquer indiferente bom todo so sem ate essa isso aquela favorito alto baixo misturar repetir tocar musica som moda artista album lista video radio logo vai @app @quando @num @pct @ordem`.split(` `)]),Tp=/^(ele|parente|corpo|objeto|cabine)$/,Ep=/^(~|@titulo|@artista)$/,em=new Set([...W,`querer`,`que`,`de`,`ter`,`como`,`se`,`ver`,`dar`,`pra`,`para`,`vontade`]);function tm({tags:e,words:t}){var n;let r=e.length-(/^(ele|favor|remi)$/.test(((n=e[e.length-1])==null?void 0:n.idea)??``)?2:1),i=e.findIndex(e=>/^@(artista|titulo)$/.test(e.idea));return i>=0&&i<r&&t[e[r].from].plain===`toca`&&!e.slice(0,r).some(e=>/^(tocar|ele|parente|nao)$/.test(e.idea))?{by:`before`,from:e[i].from}:null}function nm(e){var t;let{tags:n,words:r}=e,i=tm(e);if(i)return i;let a=n.findIndex((e,t)=>{var r;return/^(tocar|ouvir|por)$/.test(e.idea)||e.idea===`cantar`&&Ep.test(((r=n[t+1])==null?void 0:r.idea)??``)});if(a<0||n[a].past||n.slice(0,a).some(e=>!em.has(e.idea)))return null;let o=e=>n[e]!==void 0&&!n[e].past&&!wp.has(n[e].idea),s=n.findIndex((e,t)=>t>a&&e.idea===`musica`);return s>0&&s<=a+2?o(s+1)&&/^(?:a|aquela)$/.test(r[n[s].from-1].plain)?{by:`title`,from:n[s].to}:null:n[a].idea===`por`?((t=n[a+1])==null?void 0:t.idea)===`~`&&/^(um|uma|uns|umas)$/.test(r[n[a+1].from-1].plain)?{by:`one`,from:n[a].to}:null:o(a+1)&&!Tp.test(n[a+1].idea)?{by:n[a].idea===`ouvir`?`wish`:`verb`,from:n[a].to}:null}var rm=/^(music|volume|screen(?!\/settings)|app\.open|style|display|nav\.(start|stop))/,im=/^(style|screen\/(?!music|video)|nav\.(go|nearby|save))/,am=/^(weather|nav\.voice|remi|voice|chat)/,om=/^(tempo|clima|previsao|como)$/,sm=/^(voce|remi|voz)$/;function cm(e,{by:t,from:n},{tags:r}){var i;let a=r.length<=2&&r.some(e=>/^@(lugar|casa|trabalho|categoria)$/.test(e.idea)),o=om.test(((i=r.find(e=>e.from>=n))==null?void 0:i.idea)??``),s=r.some(e=>e.idea===`assunto`),c=e=>t===`one`?e===`app.open`?.6:0:t===`title`||t===`before`?+!/^(music\.(?!play|previous|next|what|library)|volume)/.test(e):t===`wish`&&im.test(e)?1:rm.test(e)||/^nav\.(go|nearby)/.test(e)&&a||t===`wish`&&am.test(e)&&(e.startsWith(`weather`)?o:e.startsWith(`nav`)||r.some(e=>sm.test(e.idea)))?0:e.startsWith(`off-topic`)?+!s:e===`unknown`?.6:1,l=0,u=e.flatMap(({meaning:e,p:t})=>{let n=e===`music.play/name`?1:c(e);return l+=t*n,n>0?[]:[{meaning:e,p:t}]});return l>0?[...u,{meaning:`music.play/name`,p:l}].sort((e,t)=>t.p-e.p):u}var lm=new Set([...W,`tocar`,`ouvir`,`por`,`soltar`,`mandar`,`querer`,`quer`,`dar`,`vamos`,`ir`,`vai`,`comecar`,`ligar`,`ver`,`pra`,`para`,`play`,`escolher`,`abrir`,`que`,`com`,`de`,`em`,`fazer`,`nao`,`mas`,`aqui`,`procurar`,`mostrar`,`deixar`,`continuar`,`passar`,`saber`]),um=new Set([`tocar`,`ouvir`,`soltar`,`por`]),dm=new Set([...lm,`se`,`ter`,`como`,`@quando`,`meu`,`parente`]),fm=new Set([...W,`tocar`,`pra`,`para`,`ouvir`,`aqui`,`carro`,`so`,`muito`,`gps`,`em`,`de`,`com`,`que`,`ter`,`por`,`denovo`,`fonte`,`telefone`]),pm=new Set(`musica.moda.som.artista.album.aquela.essa.isso.outra.algum.qualquer.indiferente.antigo.pouco.coisa.chamar.nome.so.todo.recente.ultimo.bom.baixei.de.com.que.em.eu.mais.por.lista.meu.cantar.eh.ser.ultimavez.legal.elogio.pra.ter.prox.tocar.agora.falar.fonte`.split(`.`)),mm={pagodinho:`pagode`,pagodao:`pagode`,sambinha:`samba`,sambao:`samba`,forrozinho:`forro`,forrozao:`forro`,forrobodo:`forro`,rockzinho:`rock`,rockinho:`rock`,rockzao:`rock`,popzinho:`pop`,funkao:`funk`,bregao:`brega`,tecnobrega:`brega`,sertaneja:`sertanejo`,sertanejos:`sertanejo`,sertanejao:`sertanejo`,caipira:`sertanejo`,modao:`sertanejo`,"moda de viola":`sertanejo`,"modas de viola":`sertanejo`,"musica de crianca":`infantil`,"musicas de crianca":`infantil`,"musica pra crianca":`infantil`,"musicas pra criancas":`infantil`,"musica de ninar":`infantil`,"musica de amor":`romantica`,"musicas de amor":`romantica`,"musica da igreja":`gospel`,"musicas da igreja":`gospel`,"musica de igreja":`gospel`,louvor:`gospel`,louvores:`gospel`,eletronico:`eletronica`,gaucha:`gauchesca`,gauchesco:`gauchesca`,vanera:`gauchesca`,vaneira:`gauchesca`,vanerao:`gauchesca`,bailao:`gauchesca`,classico:`classica`,romanticas:`romantica`,romantico:`romantica`,romanticos:`romantica`},hm=/^(nacional|internacional|raiz|universitari[oa]|antig[oa]s?|brasileir[oa]|gospel|pop|romantic[oa]|das antigas|brabo|pesado)$/;function gm(e,t,n){for(let i of e.tags){if(i.idea!==`@genero`||n(i.from)||!i.name&&e.tags.some(e=>e.to===i.from&&R(e.idea)))continue;if(i.name)return{name:i.name.name,from:i.from,to:i.to,likeness:i.name.likeness};let a=e.words.slice(i.from,i.to).map(e=>e.plain).join(` `),o=mm[a]??a,{to:s}=i;for(;s<e.words.length&&hm.test(e.words[s].plain);)s++;let c=U(e.words,{from:i.from,to:s}),l=e=>t.genres.find(t=>r(t)===r(e));return{name:l(c)??l(a)??(s>i.to?c:l(o)??c),from:i.from,to:s,likeness:1}}return null}function _m(e,t,n,i,a){let o=n.filter(e=>e.from>=t.from&&e.to<=t.to),s=e.tags.some(e=>e.idea===`album`),c=e.words.filter((e,n)=>n>=t.from&&n<t.to&&!F(e.plain)).length,l=o.filter(t=>t.kind===`artist`&&!(t.partial&&t.to-t.from===1&&c>1&&P(e.words[t.from].plain))).slice(0,6),u=o.filter(e=>e.kind===`title`).slice(0,10),d=o.filter(e=>e.kind===`album`).slice(0,5),f=t=>a[t]?pm.has(a[t].idea)||a[t].idea===`@genero`:F(e.words[t].plain)||e.words[t].plain===`?`,p={artist:void 0,work:void 0,score:0,loose:1/0};for(let n of[void 0,...l])for(let a of[void 0,...u,...d]){if(!n&&!a||n&&a&&n.from<a.to&&a.from<n.to)continue;let o=0,c=0;for(let r=t.from;r<t.to;r++){let t=n&&r>=n.from&&r<n.to?n:a&&r>=a.from&&r<a.to?a:void 0;t?o+=(t.likeness-(t.partial?.08:0))*tu(e.words[r]):f(r)||c++}if(o-=c*.9,(a==null?void 0:a.kind)===`album`&&(o+=s?.3:-.3),a&&a.likeness<.8&&(o-=.3),n&&a){let e=a.kind===`title`?i.tracks[a.index].artist:i.albums[a.index].artist;o+=e!==null&&r(e)===r(n.name)?.5:-.4}o>p.score&&(p={artist:n,work:a,score:o,loose:c})}return p}function vm(e,t,n){let{words:r}=e,i=e=>{var t;return(t=n[e])==null?void 0:t.idea},{from:a}=t,o=null;for(;a<t.to;){var s;let e=i(a);if(e===void 0&&!F(r[a].plain)||e===`so`&&i(a+1)===`pra`&&i(a+2)===`~`)break;if(e===`musica`||e===`moda`||e===`aquela`||e===`chamar`||e===`nome`)o=`title`;else if(e===`artista`)o=`artist`;else if(e===`album`)o=`album`;else if(r[a].plain===`de`&&a+2===t.to&&!R(i(a+1))&&!/^@(?:artista|genero)$/.test(i(a+1)??``))o=null;else if(e===`de`&&((s=r[a-1])==null?void 0:s.plain)!==`tal`||e===`com`)o=`artist`;else if(e!==void 0&&!pm.has(e)&&r[a].plain!==`tal`)break;a++}let c=a+1<t.to&&i(t.to-1)===`cantar`&&r.slice(0,a).some(e=>e.plain===`que`),l=c?t.to-1:t.to;if(c&&(o=`artist`),a>=l)return null;let u=U(r,{from:a,to:l});if(u===``)return null;let d={text:u},f=-1;for(let e=a+1;e<l-1;e++){let t=r[e].plain;if(!/^(do|da|dos|com)$/.test(t))continue;let n=r.slice(e+1,l),a=n.filter((t,n)=>R(i(e+1+n))).length;(a>=2||o!==null&&o!==`artist`&&a===1&&n.length===1)&&(f=e)}return f>0&&o!==`artist`?(d[o??`title`]=U(r,{from:a,to:f}),d.artist=U(r,{from:f+1,to:l})):o&&(d[o]=u),d}var ym=e=>e>=.93?1:.45+(e-.8)*3.5,bm=/^(?:eu|voce(?! (?:escolh|decid|qu[ei]|sabe))|vou|vai|sei|nao|deixa|quero) /,xm=/^(?:do|desde o) (?:inicio|comeco|zero)$/,Sm=/^(?:mas (?:nao|sem) |(?:que|porque|pois) (?:a |o |minha |meu )?(?:eu|gente|nohs|patroa|mulher|marido|mae|pai|filha|filho|esposa|vo|turma|galera|pessoal|ela|ele) (?:gosta|adora|ama|curte|pediu|quer)|(?:que|porque|pois) (?:a )?(?:eu|gente|nohs) (?:quero|queria|vou|estou|esta|gosto|adoro|amo|curto|preciso|mereco|vamos|quer)|(?:pra|para) (?:a )?(?:eu|mim|gente|nohs) \w+[aei]r|que eh? (?:boa|bom|linda|lindo|otima|otimo|top|massa|demais)|e (?:depois|em seguida))\b/;function Cm({words:e},t,n,r){let i=e=>{var n;return r(e)||R((n=t[e])==null?void 0:n.idea)};for(let t=n+1;t<e.length;t++){let n=e.slice(t,t+5).map(e=>e.plain).join(` `);if(!r(t)&&i(t-1)&&(Sm.test(n)||xm.test(n)))return t}return e.length}function wm({words:e},t,n){let r=e.findIndex((e,t)=>n(t));return r>0&&!/^d[aeo]s?$/.test(e[r-1].plain)&&!t.some((e,t)=>!n(t)&&e&&(um.has(e.idea)||R(e.idea)))?r:0}var Tm=/^(bem|muito|meio|que|pra|para|porque|pois|enquanto|hoje)$/,Em=({tags:e,words:t},n)=>/^(minha|meu|eu|to|estou|a|o|ja)$/.test(t[n].plain)&&e.some(e=>e.from>=n&&/^(estar|gostar|amar)$/.test(e.idea)),eh=(e,{from:t,to:n},r)=>{let{words:i}=e;return r!==void 0&&r.likeness>=.93&&!r.partial&&(r.kind===`artist`&&i[r.from].plain.length>=5||r.to-r.from>1)&&i.slice(t,r.from).every(e=>F(e.plain))&&r.to<n&&(Tm.test(i[r.to].plain)||Em(e,r.to))};function th({words:e},t,n){var r;let i=e.findIndex((e,t)=>n(t));for(let e=i-1;e>=0;e--)if(um.has(((r=t[e])==null?void 0:r.idea)??``))return e+1;let a=e.findIndex((e,n)=>{var r;return um.has(((r=t[n])==null?void 0:r.idea)??``)}),o=a>=0&&t.slice(a+1).some(e=>R(e==null?void 0:e.idea))?a+1:0;for(let n=o;n+1<e.length;n++){var s;let e=(s=t[n])==null?void 0:s.idea;if(e!==void 0&&um.has(e))o=n+1;else if(e!==void 0&&!dm.has(e))break}return o}var nh=/^(?:natal|ninar)$/,rh=/^(?:musicas?|modas?|clipes?|cancao|cancoes|hinos?)$/;function ih(e,t,n){var r,i,a,o,s,c,l;let{words:u}=e,d=u.find(({plain:e},t)=>{var n,r;return nh.test(e)&&((n=u[t-1])==null?void 0:n.plain)===`de`&&rh.test(((r=u[t-2])==null?void 0:r.plain)??``)});if(d)return{query:{text:d.raw},sure:1};let f=H(e),p=e.tags.filter(e=>e.name&&/^@(artista|titulo)$/.test(e.idea)),m=t.filter(e=>(e.kind===`artist`||e.kind===`title`||e.kind===`album`)&&(p.some(t=>t.name===e)||vd(u,e))),h=e=>p.some(t=>e>=t.from&&e<t.to),g=th(e,f,h),_=((r=u[g])==null?void 0:r.plain)===`de`&&((i=u[g+1])==null?void 0:i.plain)===`volta`&&/^([oa]s?|aquel[ae]s?|ess[ae]s?|minhas?|meus?)$/.test(((a=u[g+2])==null?void 0:a.plain)??``)?g+2:g,v=um.has(((o=f[u.length-2])==null?void 0:o.idea)??``)&&((s=f[u.length-1])==null?void 0:s.idea)===`ele`?u.length-2:Cm(e,f,_,h),y=ff(e,{from:Math.max(_,wm(e,f,h)),to:Math.max(_,v)},lm,fm,h);y.from>_&&((c=f[y.from-1])==null?void 0:c.idea)===`de`&&(y={...y,from:y.from-1});for(let e of m)e.likeness>=.93&&!e.partial&&e.to>=y.to&&e.from<y.from&&((l=f[e.from])==null?void 0:l.idea)!==`tocar`&&e.to-e.from>=2&&(y={from:e.from,to:e.to});let b=m.find(e=>e.to<=y.from&&e.to-e.from===y.to-y.from&&u.slice(e.from,e.to).every((e,t)=>e.plain===u[y.from+t].plain));b&&m.push({...b,from:y.from,to:y.to});let x=nm(e),S=(x==null?void 0:x.by)===`before`?p.find(e=>e.from===x.from):void 0;S&&(y={from:S.from,to:S.to});let C=_m(e,y,m,n,f);if(C.score<=0||C.loose>0){let t=m.find(t=>eh(e,y,t));t&&(C=_m(e,{from:t.from,to:t.to},m,n,f))}let w=e=>[C.artist,C.work].some(t=>t&&e>=t.from&&e<t.to),T=gm(e,n,w),E=T&&T.to<=_&&e.tags.some(e=>e.from>=_&&R(e.idea))?null:T,D=e=>{var t;return w(e.from)||R((t=f[e.from-1])==null?void 0:t.idea)},O=e.tags.some(e=>!D(e)&&(e.idea===`recente`||e.idea===`baixei`||e.idea===`ultimavez`||e.idea===`ultimo`&&!C.work)),[ee,te]=[Math.min(...[C.artist,C.work].map(e=>(e==null?void 0:e.from)??1/0)),Math.max(...[C.artist,C.work].map(e=>(e==null?void 0:e.to)??0))];if(C.score>0&&(C.loose===0||C.loose===1&&te-ee>=4)){var ne,k,re,ie;let e={text:U(u,{from:ee,to:te})};return C.artist&&(e.artist=C.artist.name),((ne=C.work)==null?void 0:ne.kind)===`title`&&(e.title=C.work.name),((k=C.work)==null?void 0:k.kind)===`album`&&(e.album=C.work.name),E&&(e.genre=E.name),O&&(e.recent=!0),{query:e,sure:ym(Math.min(((re=C.artist)==null?void 0:re.likeness)??1,((ie=C.work)==null?void 0:ie.likeness)??1))-C.loose*.1}}if(E)return{query:{text:U(u,E),genre:E.name,...O?{recent:O}:{}},sure:ym(E.likeness)};let A=vm(e,y,f),ae=((x==null?void 0:x.by)===`verb`||(x==null?void 0:x.by)===`wish`)&&y.from>x.from&&bm.test(u.slice(x.from).map(e=>e.plain).join(` `));if(x&&(x.by===`title`||ae)&&!(A!=null&&A.artist)){let t=U(u,ff(e,{from:x.from,to:Math.max(x.from,v)},new Set,new Set(W)));if(t!==``)return{query:{text:t,title:t},sure:.9}}if(O){let e=A==null?void 0:A.artist;return{query:e?{text:e,artist:e,recent:O}:{text:``,recent:O},sure:1}}if(!A){let t=ff(e,{from:_,to:u.length},new Set(W),new Set(W)),n=t.to-t.from>=2&&e.tags.every(e=>e.from<t.from||!pm.has(e.idea)||e.idea===`eu`||e.idea===`que`)?U(u,t):``;return n!==``&&_>0?{query:{text:n,title:n},sure:.5}:{query:null,sure:1}}if(/^n?el[ea]s?$/.test(A.text))return{query:A,sure:.3};let oe=e.tags.filter(e=>e.from>=y.from&&e.to<=y.to&&R(e.idea)).length,se=A.artist||A.title||A.album||f.some(e=>um.has((e==null?void 0:e.idea)??``));return{query:A,sure:(oe>0?.9:.6)*(se?1:.6)}}var G=e=>e!==`unknown`&&!e.startsWith(`off-topic`),ah=/^(music\.play|music\.library|nav\.go|nav\.nearby|nav\.fact\/(toll|time|distance)|app\.open|trip\.name|fuel\.log|remi\.rename-user|weather|style\.set|off-topic|unknown)/,oh=/^(\?|favor|descarte)$/,sh=e=>e.tags.filter((t,n)=>!oh.test(t.idea)&&!Td(e,n));function ch({tags:e}){var t,n,r;let i=e.findIndex(e=>e.idea===`ligar`),a=((t=e[((n=e[i+2])==null?void 0:n.idea)===`meu`?i+3:i+2])==null?void 0:t.idea)??``;return i>=0&&e.slice(0,i).every(e=>W.includes(e.idea))&&/^(pra|para)$/.test(((r=e[i+1])==null?void 0:r.idea)??``)&&/^(@casa|@trabalho|@categoria|@lugar|parente|ele|amigo|~)$/.test(a)}var K=/^(quanto|quantotempo|quando|quehoras|qual|onde|quem|como|porque)$/,lh=/^(abrir|fechar|pausar|parar|para|ligar|desligar|tirar|aumentar|abaixar|silenciar|soltar|virar|trocar|passar|mostrar)$/;function uh(e,{tags:t,words:n}){var r,i,a,o,s,c;let l=((r=t[0])==null?void 0:r.idea)??``;if(e===`nav.nearby`&&t.some((e,n)=>{var r,i;return e.idea===`comer`&&((r=t[((i=t[n+1])==null?void 0:i.idea)===`em`?n+2:n+1])==null?void 0:r.idea)===`@casa`})||e===`nav.save`&&t.some(e=>/^(tirar|levar|ir|vai|vamos|voltar)$/.test(e.idea))&&!t.some(e=>e.idea===`salvar`)||e.startsWith(`voice`)&&t.some(e=>/^@(artista|titulo|genero)$/.test(e.idea)))return .2;if(e===`nav.go`&&t.some((e,n)=>{var r;return e.idea===`musica`&&/^(tocar|ouvir|soltar|por|mandar)$/.test(((r=t[n-1])==null?void 0:r.idea)??``)}))return .05;if(/^nav\.(go|stop)$/.test(e)&&/^(salv|guard|grav|anot|cadastr|registr)/.test(((i=n[(a=t[0])==null?void 0:a.from])==null?void 0:i.plain)??``)&&!t.some(e=>/^(levar|ir|vai|vamos|navegar|chegar)$/.test(e.idea)))return e===`nav.go`?.5:.1;if(e===`nav.go`&&t.some(e=>e.idea===`chegar`&&e.past)&&!t.some(e=>/^(levar|ir|vai|vamos|voltar)$/.test(e.idea)))return .3;if(e.startsWith(`fuel`)&&t.some(e=>e.idea===`musica`))return .1;if(e===`reading/fuel`&&t.some(e=>/^(abrir|fechar)$/.test(e.idea))&&!t.some(e=>/^(nivel|informacao)$/.test(e.idea))||e===`fuel.log`&&((o=t[0])==null?void 0:o.idea)===`poder`&&!t.some(e=>/^(salvar|@num)$/.test(e.idea)))return .3;if(/^nav\.(go|save)$/.test(e)&&n.some(e=>/^(apag|exclu|delet|remov)/.test(e.plain)))return .2;let u=t.findIndex(e=>e.idea===`ter`);if(e===`nav.nearby`&&u>0&&t.slice(0,u).some(e=>/^(~|comum|curva|depois|la|frente)$/.test(e.idea))&&!t.some(e=>K.test(e.idea)))return .5;if(e.startsWith(`music.play`)&&!t.some(e=>e.name||/^(tocar|ouvir|soltar|cantar|musica|moda|som|artista|album|lista|video|recente|outra|aquela|@genero)$/.test(e.idea))&&(((s=t[0])==null?void 0:s.idea)===`abrir`||t.some(e=>/^(local|rua|@categoria|objeto)$/.test(e.idea)))||/^music\.(previous|next|restart|resume)$/.test(e)&&t.some(e=>/^@(artista|titulo)$/.test(e.idea))||e.startsWith(`music.play`)&&!t.some(e=>q.test(e.idea)||/^(ouvir|cantar|musica|querer)$/.test(e.idea))&&t.some(e=>/^(telefone|bateria|objeto|pessoa)$/.test(e.idea)))return .2;if(ah.test(e))return 1;if(e.startsWith(`volume`)&&l!==`como`&&K.test(l)||e===`chat/praise`&&t.some(e=>!e.past&&/^(tocar|soltar|por|mandar)$/.test(e.idea))||e===`clock.time`&&t.some(e=>/^(chuva|clima|sol|frio|quente|calor|escurecer|evento|parente|assunto|comecar|abrir|fechar|~)$/.test(e.idea)))return .3;if(e===`chat/how-are-you`&&t.some(e=>e.idea===`carro`))return .2;if(e===`nav.fact/next-turn`&&/^(vir[ae]|entr[ae]|dobr[ae]|peg(a|ue)|seg(ue|ura)|encosta)$/.test(n[t[0].from].plain)&&!t.some(e=>e.idea===`?`))return .3;if(e===`reading/oil`&&t.some(e=>e.idea===`trocar`)&&/^(ir|vamos|precisar|ter|poder)$/.test(((c=t[+(t[0].idea===`eu`||t[0].idea===`gente`)])==null?void 0:c.idea)??``)&&!t.some(e=>K.test(e.idea)))return .4;if(e.startsWith(`spec`)&&t.some(e=>/^(abrir|fechar|ligar|desligar)$/.test(e.idea)))return .3;if(/^(reading|spec|car\.)/.test(e)&&n.some(e=>/^del(e|a)s?$/.test(e.plain))&&!K.test(l)&&!/^(que|me|falar|mostrar|ver|verificar|saber)$/.test(l))return .5;if(e===`nav.where`&&t.some(e=>e.idea===`nao`)&&t.some(e=>/^(voltar|ir|passar|parar|entrar)$/.test(e.idea)))return .4;if(t.some((e,n)=>{var r;return/^quer(er)?$/.test(e.idea)&&((r=t[n+1])==null?void 0:r.idea)===`ser`}))return .3;if(e===`remi.call/on`&&t.some(e=>e.idea===`gente`))return .2;let d=t.filter(e=>(e.idea===`~`||e.idea===`~p`)&&!/^(multimidia|central)$/.test(n[e.from].plain)||e.name).length,f=e=>e!==void 0&&/^(corpo|objeto|assunto)$/.test(e.idea);if(t.some((e,n)=>{var r;return f(e)&&lh.test(((r=t[n-1])==null?void 0:r.idea)??``)})||e.startsWith(`music`)&&t.some((e,n)=>e.idea===`essa`&&f(t[n+1])))return .3;let p=t.filter(e=>R(e.idea)).length-t.filter(e=>e.idea===`~`||e.idea===`~p`).length;return .65**d*.8**p}var q=/^(tocar|soltar|por|mandar|abrir|fechar|levar|ir|vai|vamos|sair|parar|para|pausar|pular|passar|trocar|cancelar|encerrar|ligar|desligar|tirar|aumentar|abaixar|silenciar|voltar|continuar|falar|calar|repetir|mostrar|procurar|recalcular|querer|precisar|nao|virar|esperar)$/,dh=/^(volume|nav\.|display\.off|app\.open|style\.set|remi\.(mute|call)|trip\.end|music\.(pause|resume|next|previous|restart))/,fh=({whens:e})=>e.some(({when:e})=>e.kind!==`now`&&(e.kind!==`day`||e.days!==0)),ph=/^(ouvir|escuta|gostar|amar|chegar|chega)$/;function mh({tags:e,words:t}){var n,r;let i=e.some((e,t)=>K.test(e.idea)||e.idea===`que`&&t<=1);if(((n=e[0])==null?void 0:n.idea)===`ele`&&/^~/.test(((r=e[1])==null?void 0:r.idea)??``)&&!i)return!0;let a=e.flatMap((e,t)=>q.test(e.idea)&&!/^(nao|querer|precisar|procurar|para)$/.test(e.idea)||ph.test(e.idea)?[t]:[]);return a.length>0&&a.every(n=>{var r,a;let o=n-1;for(;/^(so|sempre|mais|ja|muito|ainda|nao)$/.test(((r=e[o])==null?void 0:r.idea)??``);)o--;let s=(a=e[o])==null?void 0:a.idea;return s===`parente`?ph.test(e[n].idea)||n===e.length-1:s===`ele`||s===`eu`&&!i&&/o$/.test(t[e[n].from].plain)})}var hh=/^(estava|estavam|era|eram|foi|foram|tinha|tinham)$/;function gh({tags:e,words:t}){return e.some((t,n)=>n>0&&t.idea===`quando`&&e.slice(0,n).some(e=>e.past))&&hh.test(t[e[0].from].plain)||e.some((t,n)=>{var r,i;return t.idea===`falar`&&t.past&&((r=e[n+1])==null?void 0:r.idea)===`que`&&/^(parente|ele|~|pessoa|comum)$/.test(((i=e[n-1])==null?void 0:i.idea)??``)})?!0:!e.some(e=>K.test(e.idea))&&t.some((e,t)=>t>0&&hh.test(e.plain))}var _h=({words:e})=>e.some((t,n)=>{var r,i;return t.plain===`ter`&&/^(pod|dev|quer|ia$)/.test(((r=e[n-1])==null?void 0:r.plain)??``)&&/(ado|ido|eito|isto|osto|erto)$/.test(((i=e[n+1])==null?void 0:i.plain)??``)}),vh=({words:e})=>{var t,n;return((t=e[0])==null?void 0:t.plain)===`nao`&&/^esque(ce|ca|cam)$/.test(((n=e[1])==null?void 0:n.plain)??``)&&!e.some(e=>/^avis/.test(e.plain))},yh=/^(voces|falem|parem|calem|fiquem|desliguem|abaixem|sentem|olhem|deixem|venham|entrem|saiam)$/;function bh({tags:e,words:t}){if(t.some(e=>yh.test(e.plain)))return!0;let{from:n}=e[e.length-1]??{from:0};return n>0&&/^(filh[oa]|mae|pai|menin[oa]|vo|vov[oa]|ti[oa]|crianca|criancas)$/.test(t[n].plain)&&!/^(meu|minha|seu|sua|[oae]|os|as|d[oa]|pr[oa]|com|uma?|n[oa])$/.test(t[n-1].plain)&&!e.some(e=>q.test(e.idea))}function xh(e,t){var n;return G(e)&&(_h(t)||vh(t)||bh(t))?.4:/^(weather|reading|nav\.fact|car\.|music\.library)/.test(e)&&gh(t)?.25:e.startsWith(`weather`)&&t.tags.some(e=>e.idea===`chuva`&&e.past)?.4:e===`nav.go`&&fh(t)?.6:e.startsWith(`clock`)&&t.tags.some(e=>/^(tocar|soltar|ouvir|cantar|abrir|aumentar|abaixar|desligar|ligar|parar|pular|levar|ir)$/.test(e.idea))&&!t.tags.some(e=>K.test(e.idea))?.2:e===`clock.date`&&t.tags.some(e=>e.idea===`como`)&&t.tags.some(e=>e.idea===`estar`)&&!t.tags.some(e=>/^(dia|data|mes)$/.test(e.idea))?.05:e===`screen/settings`&&/^(tocar|cantar|querer)$/.test(((n=t.tags[0])==null?void 0:n.idea)??``)&&t.tags.some(e=>/^(tocar|cantar|ouvir)$/.test(e.idea))?.2:e===`music.restart`&&t.tags.some(e=>e.idea===`@titulo`)||e===`screen.home`&&t.tags.some((e,n)=>{var r;return e.idea===`essa`&&((r=t.tags[n+1])==null?void 0:r.idea)!==`tela`})?.3:e===`weather.alerts`&&t.tags.some(e=>/^(carro|motor|painel)$/.test(e.idea))?.2:e===`off-topic/car`&&t.tags.some(e=>e.past)&&!t.tags.some(e=>!e.past&&q.test(e.idea))?.4:e===`screen/video`&&t.whens.some(({when:e})=>e.kind!==`now`)||(dh.test(e)||e.startsWith(`music.play`))&&mh(t)?.5:dh.test(e)&&t.tags.some(e=>e.past||e.idea===`~p`||e.idea===`ontem`)&&!t.tags.some(e=>!e.past&&q.test(e.idea))?.6:1}var Sh=new Set(`sim.beleza.favor.poder.querer.certo.pronto.vamos.ir.vai.mandar.essa.isso.eh.ser.estar.remi.demorar.tudobem.bom.elogio.eu.la.fazer.que.obrigado.agora.isso.ok.aceitar.com`.split(`.`)),Ch=new Set([`sim`,`beleza`,`favor`,`poder`,`querer`,`certo`,`pronto`,`vamos`,`mandar`,`essa`,`isso`,`estar`,`demorar`,`tudobem`,`elogio`,`ir`,`vai`,`bom`,`fazer`]),wh=new Set(`nao.recusa.cancelar.esquecer.nenhum.nada.precisar.querer.obrigado.deixar.favor.remi.agora.mais.essa.depois.bom.saber.parar.eu.e.poder.sim.algum.de.silencio.gostar.chega.eh.ser.isso.estar.ainda.errar.esperar.lembrar`.split(`.`)),Th=new Set([`nao`,`recusa`,`cancelar`,`esquecer`,`nenhum`,`nada`,`deixar`,`depois`,`chega`,`errar`,`errei`,`esperar`]),Eh=/^(?:(?:ess[ea] )?serve(?: sim)?|(?:acho|creio|claro|logico|obvio) que sim|por ?que nao|fechou|fechado|combinado|correto|afirmativo|pode crer|bora la|por mim (?:tudo bem|pode|sim|ok))$/,eg=/^(?:(?:acho|creio|claro|logico|obvio) que nao|hoje nao|agora nao da|(?:talvez|quem sabe) depois|fica (?:pra|para) (?:a )?(?:proxima|depois)(?: vez)?|(?:deixa |fica )?sem nome|depois eu \S+(?: \S+)?|prefiro nao(?: .+)?|(?:eu )?so (?:queria|quero|estava|tava) (?:saber|ver|perguntando|olhando).*|(?:era )?so (?:(?:por|pra) (?:saber|curiosidade)|curiosidade)|nao quero (?:dizer|falar|responder)|(?:deixa|fica) (?:assim|como (?:ta|esta)|do jeito que ta)|[ao]s? \S+ (?:ta|tao|esta|estao) errad[ao]s?)$/;function tg(e){let{tags:t}=e.reading;return Eh.test(V(e))?!0:t.length>0&&t.length<=6&&t.every(e=>Sh.has(e.idea)&&(e.idea!==`demorar`||e.past))&&t.some(e=>Ch.has(e.idea))}function ng(e){let t=B(e);return eg.test(V(e))?!0:t.length>0&&t.length<=6&&t.every(e=>wh.has(e))&&t.some(e=>Th.has(e))}var rg=new Set(`pra.para.eh.ser.em.de.poder.querer.sim.remi.favor.essa.isso.eu.vai.que.com.e.chamar.me.nome.meu.por.ir.levar.salvar.como`.split(`.`)),ig=new Set([...rg,`gente`,`estar`,`vamos`,`ele`,`trocar`]),ag=e=>new Set(e.split(` `)),og=ag(`acho precisar ter agora @quando embora dia logo fazer mais prox perto aqui la lado passar voltar navegar destino procurar visitar viajar deixar comecar antes nao quase`),sg=ag(`@lugar @casa @trabalho @categoria @artista @titulo @cor @ordem @num local lugar rua cidade estrada numero comer dormir abastecer encher combustivel xixi socorro`),cg={place:sg,city:sg,name:ag(`@lugar @casa @trabalho @categoria @artista @titulo @genero @cor @ordem @num local lugar cidade rua estrada viagem viajar assunto mes voltar passar visitar`),music:ag(`@artista @titulo @genero @album musica artista album tocar ouvir soltar cantar qualquer indiferente algum recente ultimo favorito aquela outra tudobem bom`),number:ag(`@num numero litro porlitro moeda combustivel alcool encher tanque abastecer abasteci abastecimento odometro km @categoria @lugar pagar preco nao mais metade cheio ate`)};function lg({slot:e,intent:t},{reading:{tags:n},candidates:[r]}){return(r==null?void 0:r.intent.id)===t.id&&e!==`city`?!0:e===`place`&&(r==null?void 0:r.intent.id)===`music.play`&&n.some(e=>e.idea===`@artista`&&e.to-e.from>1)?!1:n.every(t=>ig.has(t.idea)||og.has(t.idea)||cg[e].has(t.idea)||R(t.idea))}var ug=RegExp(`^(?:(?:nao|ainda|a gente|gente|eu|so|hoje|agora|acho que|vou|vamos|ir|to|tou|estou|esta|estamos|tamo|pra|por enquanto|ah|eh|que|depois|ja|daqui a pouco|pode deixar que) )*(?:(?:a |em |pra )?(?:lugar nenhum|nenhum lugar|canto nenhum|nenhum canto)|sem (?:destino|rota|rumo|gps)|dar (?:uma |umas |um )?(?:volta|voltas|voltinha|role|rolezinho)|(?:passear|rodar|andar)(?: por ai)?|por ai|(?:nem )?sei lah?|nem sei|(?:bem |logo )?(?:aqui|ali) (?:do lado|perto|pertinho|na esquina)|(?:muito )?longe|perto|pertinho|sei (?:o caminho|ir|chegar|onde (?:eh|fica))|precis[ao] (?:de |do |da )?(?:gps|mapa|rota|navegacao|nada|ajuda)|(?:eu )?te (?:falo|digo|aviso|conto)|(?:testando|estacionando|manobrando|olhando|decidindo|pensando|pensar|decidir|escolhendo|escolher|ver|vendo|esperando|parad[oa]|arrumando|brincando|passeando)|decid\\w+|resolv\\w+|(?:faco|tenho|fazemos) ideia|sabemos)(?: (?:mesmo|so|soh|por enquanto|por ai|ainda|rapidinho|nao|ai|obrigad[oa]|hoje|agora|la|onde|direito|pra onde))*$`),dg=/^(cade|quehoras|quanto|quantotempo|qual|quem|quando|porque|pegar|esperar|esquecer|lembrar|ver|voce|ele|fechar|abrir|ligar|desligar|dar|falar|saber|gostar|amar|entender|frio|calor|quente)$/,fg=/^(?:senta|levanta|segura|anda|corre|sobe|desce|entra|sai|olha|veja|cuidado|come|bebe|dorme|acorda|traz|guarda|arruma|ajeita|calma|vira|puxa|empurra|coloca|poe|bota|tira|fecha|tranca)$/,pg=({reading:{tags:e,words:t}})=>!e.some(e=>/^(@lugar|@casa|@trabalho|@categoria|rua)$/.test(e.idea)||e.idea===`local`)&&(e.some(e=>dg.test(e.idea))||fg.test(t[0].plain)||e.length>1&&/^(parente|amigo)$/.test(e[0].idea)&&!/^(de|e)$/.test(e[1].idea));function mg(e){let{words:t,tags:n}=e.reading,r=e=>{var t;return(t=n.find(t=>e>=t.from&&e<t.to))==null?void 0:t.idea},i=0,a=t.length;for(;i<a&&(F(t[i].plain)||ig.has(r(i)??``)||/^(prefiro|se)$/.test(t[i].plain)||i===0&&r(i)===`nao`);)i++;for(;a>i&&(F(t[a-1].plain)||[`favor`,`remi`,`obrigado`].includes(r(a-1)??``));)a--;return a-i>2&&t[i].plain===`viagem`&&/^(pra|para|pro|ao|a|de|do|da)$/.test(t[i+1].plain)&&(i+=2),U(t,{from:i,to:a})}function hg(e,t,n){let{intent:r,slot:i}=t,{reading:a,hits:o,text:s}=e,c=(e,t)=>({intent:{id:`answer.free`,text:s,intent:e},score:t});switch(i){case`music`:{if(r.id!==`music.play`)return null;let t=B(e),i=r.query;if((t.includes(`qualquer`)||t.includes(`indiferente`))&&t.length<=4)return c(r,.95);let{query:s,sure:l}=ih(a,o,n);if(!s)return null;let u=s.title??(i!=null&&i.artist&&!s.artist&&!s.genre&&!s.album&&!s.recent?s.text:void 0),d={...i,...s,...u?{title:u}:{}};return d.text=[(i==null?void 0:i.text)??``,s.text].filter(e=>e!==``).join(` `),c({id:`music.play`,query:d},.6+.35*l)}case`place`:{if(r.id===`nav.save`&&tf(e))return c({id:`nav.save`,as:r.as},.95);let t=r.id===`nav.save`?cp(a,o):null;if(t)return c({...r,place:t.place},.95);let{place:n,sure:i}=up(a,o);return!n||!(`place`in r)||r.id===`weather`||r.id===`nav.save`&&n.saved?null:c({...r,place:n},(.6+.35*i)*(pg(e)?.5:1))}case`city`:{if(B(e).some(e=>e===`aqui`||e===`cidade`)&&!a.tags.some(e=>e.idea===`@lugar`)&&r.id===`weather`)return c({...r,place:null},.9);let t=gu(a.whens);if(t&&a.tags.every(e=>e.idea===`@quando`||ig.has(e.idea)))return null;let n=pp(a,o)??mg(e);return n===``||!(`place`in r)?null:c(r.id===`weather`?{...r,when:t??r.when,place:n}:{...r,place:{text:n}},.9)}case`name`:{let t=mg(e);return t!==``&&`name`in r?c({...r,name:r.id===`remi.rename-user`?Cl(t):t},a.words.length<=5?.92:.6):null}case`number`:return gg(e,r,c)}}function gg(e,t,n){let{reading:r,hits:i}=e;if(t.id===`fuel.log`){let e=yp(t,r,i);return e&&n(e.log,e.sure)}if(t.id!==`volume.set`)return null;let{words:a,tags:o}=r,s=a.findIndex((e,t)=>y(a,t)!==null),c=o.find(e=>e.idea===`metade`||e.idea===`maximo`||e.idea===`minimo`),l=s>=0?y(a,s).value:c?{metade:50,maximo:100,minimo:10}[c.idea]:null;return l===null?null:n({...t,percent:Math.max(0,Math.min(100,l))},.93)}function _g(e,t,n){if(/^(?:hein|ha|ahn|oi|(?:o )?que(?: (?:foi que )?voce (?:perguntou|disse|falou))?)$/.test(V(t)))return{intent:{id:`remi.repeat`},score:.9};if(e.kind===`confirm`)return Tg(e.yes,t,n);if(e.kind===`choose`)return uf(t,e.options)||(ng(t)?{intent:{id:`answer.no`},score:.95}:/^(?:repete|fala|diz|quais (?:sao|eram)|quais)(?: de novo)?(?: as)? opcoes(?: de novo| ai| mesmo)?$/.test(V(t))||B(t).every(e=>/^(qual|que|eh|ser|e|opcao|ter|remi)$/.test(e))&&B(t).includes(`qual`)?{intent:{id:`remi.repeat`},score:.9}:tg(t)?e.options.length===1?{intent:{id:`answer.pick`,index:0,text:null},score:.9}:{intent:{id:`unknown`},score:.6}:null);if(ng(t)||e.intent.id===`nav.go`&&ug.test(V(t)))return{intent:{id:`answer.no`},score:.95};let r=hg(t,e,n),i=e.slot===`number`&&bg(t)<=1||e.slot===`name`&&vg.test(V(t));return r&&!i&&xg(t)?{...r,score:r.score*.5}:r}var vg=/^(?:(?:a gente|eu|nohs|ela|ele|essa|o nome) )?(?:(?:to|ta|estou|esta|estamos|tamo|pode|quero) )?(?:(?:indo|vou|vai|vamos) (?:pra|para|pro)|(?:colocar?|botar?|poe|por|chamar?|salvar?|se chama|eh)(?: de| como)?)(?: \S+){1,4}$/,yg=/^(nao|sim|mas|e|de|virgula|litros?|reais|real|centavos?|km|quilometros?|n[oa]|deu|eh|foi|foram|era|eram|custou|paguei|gastei|coloquei|botei|abasteci|marca|preco|valor|total|certo|verdade|gasolina|etanol|alcool|comum|aditivad[ao])$/;function bg({reading:{words:e,numbers:t}}){return e.filter((e,n)=>!t.some(e=>n>=e.from&&n<e.to)&&!F(e.plain)&&!yg.test(e.plain)).length}function xg({candidates:e,reading:{tags:t,words:n}}){if(n.length<3)return!1;let r=e.reduce((e,t)=>t.intent.id===`unknown`||t.intent.id===`off-topic`?e+t.score:e,0),i=t.some(e=>e.past||/^(eu|ele|voce|nao|estar|ter|que|esquecer)$/.test(e.idea)||q.test(e.idea)),a=n.length<7&&t.some(e=>/^(@casa|@lugar|@categoria|perto|lugar|local|rua)$/.test(e.idea));return n.length>=5?r>.6&&(i||!a):i&&r>.8}var Sg=[`falar`,`mostrar`,`ver`,`saber`],Cg={"trip.end":[`encerrar`,`fechar`],"trip.name":[`chamar`,`salvar`,`por`,`trocar`],"nav.stop":[`cancelar`,`encerrar`,`fechar`,`parar`,`para`,`desligar`,`tirar`],"nav.go":[`ir`,`levar`,`vamos`,`navegar`,`comecar`,`vai`,`calcular`,`rota`],"nav.start":[`comecar`,`ir`,`vamos`,`navegar`,`rota`],"nav.reroute":[`recalcular`,`trocar`,`calcular`,`rota`],"nav.save":[`salvar`],"nav.nearby":[`procurar`,`mostrar`,`ver`],"fuel.log":[`salvar`,`abastecimento`],"fuel.compare":[`verificar`,`mostrar`],"display.off":[`desligar`],"music.play":[`tocar`,`por`,`soltar`],"app.open":[`abrir`],"screen.open":[`abrir`,`mostrar`,`ver`,`escolher`],"remi.call":[`desligar`,`ligar`],"remi.rename-user":[`chamar`,`trocar`],"remi.help":Sg},J=(e,t)=>({intent:{id:e?`answer.yes`:`answer.no`},score:t}),wg=/^(trip\.end|nav\.stop|display\.off|remi\.(mute|call)|music\.pause)$/;function Tg(e,t,n){let i=B(t).includes(`nao`);if(function(e,t){let n=Cg[t.id]??(Et.test(t.id)?Sg:[]),r=B(e).filter(e=>!/^(poder|favor|remi|sim|nao|e|eu|voce|agora|querer|precisar|essa|me|isso|ja|sera|ainda|logo|ele)$/.test(e));return r.length>0&&r.length<=2&&r.every(e=>n.includes(e))}(t,e))return J(!i,.95);if(e.id===`weather`&&t.reading.whens.length>0&&t.reading.words.length<=5){let{when:n}=t.reading.whens[0];return n.kind===`day`&&e.when.kind===`day`&&n.days===e.when.days?J(!i,.93):{intent:{...e,when:n},score:.9}}if(e.id===`weather`&&!xg(t)&&B(t).every(e=>/^(em|de|nao|la|sim|@lugar|cidade)$/.test(e))){let n=pp(t.reading,t.hits);if(n)return{intent:{...e,place:n},score:.9}}if(t.reading.whens.length>0&&t.reading.words.length<=2)return J(!1,.85);if(wg.test(e.id)&&/^(?:nao )?(?:continua|deixa (?:lig|toc|rol|assim|a )|mantem|segue)/.test(V(t)))return J(!1,.9);if(tg(t))return J(!0,.97);let a=t.candidates[0];if(e.id===`fuel.log`&&e.litres!==void 0&&!((a==null?void 0:a.intent.id)===`fuel.log`&&e_(a.intent,e))){let n=t.reading.numbers.length===0||bg(t)===0||B(t).includes(`odometro`)?Sp(e,t.reading,t.hits):null;if(n)return{intent:n,score:.9}}if(ng(t)||B(t).includes(`outra`)&&B(t).every(e=>/^(nao|querer|outra)$/.test(e)))return J(!1,.97);if((a==null?void 0:a.intent.id)===`chat`&&a.intent.topic===`complaint`&&a.score>=.6)return J(!1,.9);if(/^(trip\.end|nav\.stop)$/.test(e.id)&&/\b(?:cheguei|chegamos|ja chegou)\b/.test(V(t)))return J(!i,.88);if(a&&a.score>=.4&&a.intent.id===e.id){if(e_(a.intent,e))return J(!i,.9);if(a.score>=.6)return{intent:a.intent,score:Math.max(.88,a.score)}}let o=t_(e,t,n);return o?(`name`in o&&`name`in e?r(o.name??``)===r(e.name??``):e_(o,e))?J(!i,.88):{intent:o,score:`name`in o&&!i?.75:.88}:null}var Eg=e=>typeof e==`object`&&e?Object.entries(e).flatMap(([e,t])=>e===`id`||e===`where`?[]:Eg(t)):typeof e==`string`?e===``?[]:[r(e)]:typeof e==`number`||typeof e==`boolean`?[e]:[];function e_(e,t){let n=Eg(t);return Eg(e).every(e=>n.some(t=>t===e||typeof t==`string`&&typeof e==`string`&&(t.includes(e)||e.includes(t))))}function t_(e,t,n){let{reading:r,hits:i}=t,a=B(t);if(e.id===`trip.name`||e.id===`remi.rename-user`){let n=a[0]===`nao`&&a.every((e,t)=>t===0||ig.has(e)||R(e)||/^(?:@.*|local|lugar|cidade|rua|viagem|assunto)$/.test(e)),i=a[0]===`trocar`&&/^(pra|para|por|de)$/.test(a[1]??``);if(r.words.length>(n?6:4)||!n&&!i&&(a[0]===`nao`||xg(t)))return null;let o=mg(t);return o===``?null:{...e,name:e.id===`trip.name`?o:Cl(o)}}let o=e.id===`music.play`?/^@(artista|titulo|genero)$/:a.includes(`rua`)?/^(rua|@num|numero|comum|@lugar)$/:/^@(casa|trabalho|categoria|lugar)$/;if(!a.every(e=>o.test(e)||e===`~`||rg.has(e)||/^(nao|musica|artista|album|aquela|algum|qualquer|indiferente|outra|mais|perto|prox)$/.test(e)))return null;let s=a[0]===`nao`||a.some(e=>/^(pra|para|ate|em|de)$/.test(e)),c=a.includes(`~`);if(c&&!(s&&r.words.length<=5))return null;if(e.id===`nav.go`||e.id===`nav.save`&&e.place){let{place:t,sure:n}=up(r,i);return t&&n>=.9&&!(c&&(t.saved||t.category))?{...e,place:t}:null}if(e.id===`music.play`){if(a.includes(`qualquer`)||a.includes(`indiferente`))return{id:`music.play`,query:null};let{query:e,sure:t}=ih(r,i,n);return e&&t>=.9?{id:`music.play`,query:e}:null}return null}var n_={kind:`now`},r_={kind:`day`,days:0},Y=(e,...t)=>e.tags.some(e=>t.includes(e.idea)),i_=(e,...t)=>e.tags.find(e=>e.name&&t.includes(e.idea));function a_(e){let t=e.tags.find(e=>e.idea===`@pct`)??e.tags.find(e=>e.idea===`@num`);if((t==null?void 0:t.value)!==void 0)return{value:Math.max(0,Math.min(100,Math.round(t.value))),from:t.from};let n=e.tags.find(t=>t.idea===`metade`||t.idea===`maximo`||t.idea===`minimo`||t.idea===`todo`&&(Y(e,`aumentar`)||e.words[t.from].plain===`total`&&!Y(e,`abaixar`)));return n?{value:n.idea===`metade`?50:n.idea===`minimo`?10:100,from:n.from}:null}function o_(e,t){var n;let r=((n=e.words[t.from-1])==null?void 0:n.plain)??``;return/^(em|mais|uns|menos)$/.test(r)?Y(e,`aumentar`,`abaixar`,`mais`,`menos`):t.value>0&&t.value<=30&&Y(e,`aumentar`,`abaixar`)&&!/^(pra|para|pro|ate|no|na)$/.test(r)}function s_(e,t){let n=a_(e);if(n)return!o_(e,n)||Y(e,`maximo`,`metade`,`minimo`,`todo`)?{id:`volume.set`,percent:n.value}:{id:`volume.step`,direction:t,amount:n.value/10};let r=e.words.some(e=>/^(pouquinho|tiquinho|tico|pouquinha|tantinho)$/.test(e.plain)),i=Y(e,`muito`)&&!Y(e,`estar`)&&!e.words.some(e=>e.plain===`demais`);return{id:`volume.step`,direction:t,amount:r?.5:i?2:1}}function c_(e,t,n){let r=gu(e.whens),i=Y(e,`vai`,`chance`,`sera`,`maximo`,`minimo`,`ir`)||e.words.some(e=>/^previs(ao|oes)$/.test(e.plain)),a=Y(e,`estar`)&&!e.words.some(e=>e.plain===`estar`);return{intent:{id:`weather`,when:r??(a?n_:n===`rain`||i?r_:n_),aspect:n,place:pp(e,t)},fit:1}}var l_=({words:e})=>/\bate agora\b|\bja (?:rodei|andei|fiz|fizemos|rodamos|andamos|dirigi)\b/.test(e.map(e=>e.plain).join(` `));function u_(e,t){let n=e.words.map(e=>e.plain).join(` `),r=t.exec(n);if(!(r!=null&&r[1]))return null;let i=n.indexOf(r[1],r.index+r[0].indexOf(r[1])),a=i===0?0:n.slice(0,i).trim().split(` `).length,o=a+r[1].trim().split(` `).length,s=a;for(;o>s&&/^(por|favor|remi|ai|agora|ta|esta|mim|pra|gentileza|obrigado)$/.test(e.words[o-1].plain);)o--;for(;s<o&&F(e.words[s].plain);)s++;return s<o?U(e.words,{from:s,to:o}):null}var d_=[/^(?:remi )?(?:poe|coloca|bota|salva|grava|deixa) (.+?) como (?:o )?nome d(?:a|essa|esta) viagem/,/viagem (?:de |como |com o nome (?:de |da )?|(?:vai )?(?:ser|se chamar|chamar) |(?:se )?chama |eh (?:pra|para|ate|a|o) |pra |para )(.+)$/,/destino (?:dessa|desta|da|de essa) viagem (?:eh|vai ser) (?:pra |para )?(.+)$/,/nome (?:de |da |do |como )?(.+?) (?:pra|para|nessa|nesta|na|em) (?:essa |esta |a |minha )?viagem/,/nome (?:dessa|desta|da|pra essa|para essa) viagem (?:eh |de |como |pra |para |vai ser )?(.+)$/,/(?:indo|viajando|vamos) (?:pra|para|ate) (.+?) (?:anota|marca|salva)/,/viagem (.+)$/,/nome (?:de |da |do |como )(.+)$/],f_=[/(?:chama|chame|chamar|chamado) (?:so )?(?:de|por) (.+)$/,/nome (?:agora )?(?:pra|para|eh|de|como) (.+)$/,/(?:chamo|apelido eh|apelido agora eh) (.+)$/,/(?:eu )?sou (?:o |a )?(.+)$/,/(?:chama|chame|chamar) (.+)$/];function p_(e,t){for(let n of t){let t=u_(e,n);if(t)return t}return null}var m_=e=>Y(e,`nome`)?.8:.2;function h_(e){let t=e.tags.find(e=>e.idea===`@app`&&!e.name);if(t)return{name:U(e.words,t),known:!0};let n=i_(e,`@app`),r=H(e);if(n){var i;let t=n.to;for(;((i=r[t])==null?void 0:i.idea)===`~`;)t++;return t>n.to?{name:U(e.words,{from:n.from,to:t}),known:!1}:{name:n.name.name,known:!0}}let a=/^(abrir|querer|precisar|usar|por|ligar|comecar|mostrar|aplicativo|favor|remi|em|de|pra|para|me|voce|poder|sera|ir|vai|eu|sair|mandar)$/,o=0,s=e.words.length,c=t=>r[t]?a.test(r[t].idea):F(e.words[t].plain);for(;o<s&&c(o);)o++;for(;s>o&&c(s-1);)s--;return o<s?{name:U(e.words,{from:o,to:s}),known:!1}:null}var g_=e=>{let{tags:t,words:n}=e;return t.some((e,r)=>{var i,a;return e.idea===`artista`?((i=t[r-1])==null?void 0:i.idea)===`essa`||((a=n[e.from-1])==null?void 0:a.plain)===`mesmo`:e.idea===`ele`&&/^del[ae]s?$/.test(n[e.from].plain)})&&!t.some(e=>e.name)};function __(e,{artist:t,title:n,album:r,genre:i,recent:a}){let o=nm(e),s=i_(e,`@artista`);return(o==null?void 0:o.by)===`wish`&&s!==void 0&&t!==void 0&&!n&&!r&&!i&&!a&&e.words.slice(o.from,s.from).every(e=>/^[oa]s?$/.test(e.plain))}var v_=e=>e.words.some(e=>e.plain===`ultimas`)&&Y(e,`tocar`,`por`,`soltar`,`ouvir`,`mandar`),y_=({tags:e})=>e.some((t,n)=>{var r,i,a;return t.idea.startsWith(`@`)&&(((r=e[n-1])==null?void 0:r.idea)===`menos`||((i=e[n-1])==null?void 0:i.idea)===`ser`&&((a=e[n-2])==null?void 0:a.idea)===`nao`)});function b_(e){if(Y(e,`visual`,`tema`,`cenario`,`cor`,`brilho`,`tela`)||e.words.some(e=>/^(clar|escur)[oa]$/.test(e.plain)))return`appearance`;if(Y(e,`voz`,`microfone`)||e.tags.some((t,n)=>t.idea===`remi`&&!Td(e,n)))return`jarvis`;if(Y(e,`combustivel`,`abastecer`,`abastecimento`))return`fuel`;if(Y(e,`carro`,`motor`))return`vehicle`;if(Y(e,`informacao`,`historico`))return`data`;if(Y(e,`demonstracao`)||e.words.some((e,t)=>t>0&&/^(grav|escut|ouv|sab)/.test(e.plain)))return`system`;if(Y(e,`versao`,`sobre`))return`about`;if(Y(e,`som`))return`system`}function x_(e){return Y(e,`diagnostico`,`falha`)?`diagnostics`:Y(e,`consumo`,`media`,`instantaneo`)?`consumption`:Y(e,`combustivel`,`tanque`,`autonomia`,`nivel`)?`fuel`:Y(e,`informacao`,`motor`)?`readings`:void 0}var S_={vermelha:`vermelho`,amarela:`amarelo`,roxa:`roxo`,branca:`branco`,dourada:`dourado`},C_=new Set([...W,...`em de pra para com que tela painel garagem carro tema cenario visual cor aplicativo todo gostar mais bom so denovo aqui la hoje @tema @cor @quando`.split(` `)]);function w_(e,t,n){var i;let a=((i=i_(e,`@tema`))==null?void 0:i.name)??t.find(e=>(e.kind===n||n===`any`&&(e.kind===`theme`||e.kind===`scene`))&&e.likeness>=.9);if(a)return{intent:{id:`style.set`,what:a.kind===`scene`?`scene`:`theme`,name:a.name},fit:e.tags.some(e=>e.from>=a.to&&!C_.has(e.idea))?.6:1};let o=e.words.filter(e=>bu(e.plain)).pop();if(n===`accent`)return{intent:{id:`style.set`,what:`accent`,name:o?S_[o.plain]??o.raw:null},fit:1};if(n===`any`)return{intent:{id:`style.set`,what:`any`,name:null},fit:1};let s=u_(e,n===`theme`?/(?:tema|modo) (?:de |do |da |pra |para |pro )?(.+)$/:/(?:cenario|ambiente|fundo) (?:de |do |da |na |no |pra |para |pro )?(.+)$/),c=s&&!/^(d[aoe]s?|pra|para|novo|outro|carro|garagem|tela|aplicativo|atual|ativo|por favor)\b/.test(r(s))?/^(antes|antigo|velho|que (tava|estava)( antes)?)$/.test(r(s))?`anterior`:s:null;return{intent:{id:`style.set`,what:n,name:c},fit:c?.9:1}}function T_(e){if(Y(e,`musica`,`tocar`,`som`,`album`,`artista`))return`music`;if(Y(e,`gps`,`rota`,`navegar`,`lugar`,`destino`,`mapa`,`@casa`,`@trabalho`))return`nav`;if(Y(e,`clima`,`chuva`)||Y(e,`tempo`)&&Y(e,`sobre`,`ver`,`saber`,`com`,`de`))return`weather`;if(Y(e,`carro`,`motor`,`combustivel`,`abastecer`,`abastecimento`,`viagem`,`conectar`))return`car`;if(Y(e,`sistema`,`tela`,`aplicativo`,`tema`,`ajustes`))return`system`}var E_=/^(?:e |mas |ei |oi |remi )*(?:como|de que jeito) (?:(?:eh? )?(?:que )?(?:eu|a gente|se|faz|faco|fazer|posso)|coloco|boto|ponho|troco|mudo|aumento|abaixo|diminuo|ligo|desligo|salvo|guardo|cancelo|encerro|paro|pauso|repito|registro|anoto|ativo|desativo|apago|tiro) /,e1=/^(?:telefon|disc|cham|avis|respond|mand|envi|escrev|atend|retorn|convid)/,t1=/^(?:music\.(?!what|library)|volume|nav\.(?:stop|save|voice|start|reroute)|fuel\.log|trip\.(?:end|name)|style|display|remi\.(?:voice|mute|call|rename))/;function n1(e,t){let{id:n}=t;return!t1.test(n)||n===`music.play`&&t.query||!E_.test(e.words.map(e=>e.plain).join(` `))?null:{id:`remi.help`,about:/^(?:music|volume)/.test(n)?`music`:n.startsWith(`nav`)?`nav`:/^(?:fuel|trip)/.test(n)?`car`:`system`}}function X(e,t,n,i){let a=e=>({intent:e,fit:1}),o=e.indexOf(`/`),s=o<0?e:e.slice(0,o),c=e.slice(o+1);if(/^(trip\.status|nav\.start)$/.test(e)&&t.words.some(e=>e.plain===`viagens`)&&Y(t,`vai`,`vamos`,`ir`))return a({id:`screen.open`,screen:`trips`});switch(s){case`music.play`:{if(g_(t)){let e=t.tags.some(e=>e.past)&&!Y(t,`tocar`,`ouvir`,`por`,`querer`);return{intent:{id:`music.play`,query:{text:``,sameArtist:!0,...Y(t,`recente`)?{recent:!0}:{}}},fit:e?.3:1}}if(y_(t))return{intent:{id:`music.play`,query:null},fit:.55};let{query:e,sure:r}=ih(t,n,i);return c===`any`?a({id:`music.play`,query:e!==null&&(e.artist!==void 0||e.genre!==void 0||e.album!==void 0||e.recent||e.title!==void 0)&&r>=.9?e:null}):{intent:{id:`music.play`,query:e&&__(t,e)?{...e,ask:`which`}:e},fit:e?r:.8}}case`music.what`:{let e=t.tags.find(e=>!/^(remi|favor|poder|eu|querer)$/.test(e.idea));return/^(tocar|por|soltar|ouvir)$/.test((e==null?void 0:e.idea)??``)&&i_(t,`@artista`)?X(`music.play/name`,t,n,i):a({id:`music.what`})}case`music.pause`:return{intent:{id:`music.pause`},fit:t.words.some(e=>/^segurar?$/.test(e.plain))&&t.tags.some(e=>R(e.idea))?.3:1};case`music.next`:return{intent:{id:`music.next`},fit:Y(t,`qual`)?.5:1};case`music.previous`:return v_(t)?X(`music.play/any`,t,n,i):a({id:`music.previous`});case`music.resume`:return Cf(t)?X(`nav.go`,t,n,i):v_(t)?X(`music.play/any`,t,n,i):Y(t,`tocar`,`soltar`,`por`)&&!Y(t,`continuar`,`voltar`)&&(i_(t,`@titulo`,`@artista`)||Y(t,`chamar`))?X(`music.play/name`,t,n,i):a(t.words.some((e,n)=>{var r;return/^(?:mus|som$)/.test(e.plain)&&/^(?:umas?|um|uns)$/.test(((r=t.words[n-1])==null?void 0:r.plain)??``)})?{id:`music.play`,query:null}:{id:`music.resume`});case`music.shuffle`:return a({id:`music.shuffle`,on:c===`on`});case`music.repeat`:return a({id:`music.repeat`,mode:c});case`music.library`:{let e=i_(t,`@artista`),n=(e==null?void 0:e.name.name)??u_(t,/(?:musicas?|tem|albuns|discos|coisa|alguma) (?:do|da|dos|das|de) (.+?)(?: (?:eu tenho|tem|voce tem|tem ai|temos))?$/),i=n&&!/^(biblioteca|carro|celular|album|musica|tocar|lista|playlist|fila|novo|pen|cartao|usb)/.test(r(n))?n:void 0;return a({id:`music.library`,about:c===`all`&&Y(t,`album`)&&!Y(t,`musica`)?`albums`:c,...i?{artist:i}:{}})}case`volume.set`:{let e=a_(t),n=Y(t,`abaixar`,`menos`);return e?o_(t,e)?a(s_(t,n?-1:1)):a(e.value===0?{id:`volume.mute`,on:!0}:{id:`volume.set`,percent:e.value}):{intent:s_(t,n?-1:1),fit:.5}}case`volume`:return a(s_(t,c===`up`?1:-1));case`volume.mute`:return{intent:{id:`volume.mute`,on:c===`on`},fit:Y(t,`sem`)&&!Y(t,`som`)?.3:1};case`nav.start`:return Cf(t)?X(`nav.go`,t,n,i):a({id:`nav.start`});case`nav.go`:case`nav.nearby`:{if(s===`nav.nearby`&&Cf(t))return X(`nav.go`,t,n,i);let{place:e,sure:r}=s===`nav.nearby`&&(vf(t)??yf(t))||up(t,n);if(!e)return{intent:{id:s,place:{text:``}},fit:Y(t,`destino`)&&Y(t,`trocar`,`outra`)?1:.45};if(/^pel[oa]s? /.test(e.text))return{intent:{id:`nav.reroute`},fit:.7};if(s===`nav.nearby`&&!e.category){let n=_f(t);return n?{intent:{id:`nav.nearby`,place:n},fit:r}:e.where!==void 0||Y(t,`perto`,`prox`,`aqui`,`@categoria`)||Y(t,`ter`)&&!e.saved?{intent:{id:`nav.nearby`,place:{...e,where:e.where??Tf(t)??`here`}},fit:r*.9}:{intent:{id:`nav.go`,place:e},fit:r*.7}}return{intent:{id:s,place:e},fit:r}}case`nav.fact`:{if(/^(time|distance)$/.test(c)&&l_(t))return a({id:`trip.status`});if(c===`speed-limit`&&Y(t,`dar`)&&Y(t,`rodar`)&&!Y(t,`limite`,`velocidade`,`aqui`,`rua`,`estrada`)&&!/\ba quanto/.test(t.words.map(e=>e.plain).join(` `)))return{intent:{id:`car.reading`,reading:`range`},fit:1};let e=/^(time|distance|arrival|toll|traffic|radar)$/.test(c)?ip(t,n):null;return a({id:`nav.fact`,fact:c===`time`&&t.words.some(e=>e.plain===`chao`)?`distance`:c,...e?{place:e}:{}})}case`nav.voice`:return a(c===`on`&&Y(t,`radar`)&&t.tags.some((e,n)=>{var r;return e.idea===`se`&&((r=t.tags[n+1])==null?void 0:r.idea)===`ter`})?{id:`nav.fact`,fact:`radar`}:{id:`nav.voice`,on:c===`on`});case`nav.save`:{let e=ap(t)??(Y(t,`morar`)?`home`:null),n=e&&(Y(t,`trocar`)&&!Y(t,`aqui`)||Y(t,`por`)&&!Y(t,`aqui`,`essa`,`como`,`salvar`));return{intent:{id:`nav.save`,as:e??`home`},fit:n?.6:e?1:Y(t,`@casa`,`@trabalho`)?.1:.5}}case`reading`:return c===`odometer`&&l_(t)?a({id:`trip.status`}):c===`fuel`&&t.numbers.length>0&&!Y(t,`litro`,`km`)?{intent:{id:`car.reading`,reading:`fuel`},fit:.3}:c===`range`&&Y(t,`km`)&&Y(t,`chegar`)&&!Y(t,`dar`,`poder`,`rodar`,`combustivel`,`tanque`,`autonomia`,`sobrar`)?X(`nav.fact/distance`,t,n,i):c===`average`&&Y(t,`agora`)&&!Y(t,`media`)?a({id:`car.reading`,reading:`instant`}):a({id:`car.reading`,reading:c});case`spec`:return c===`tank`&&t.tags.some((e,n)=>{var r;return e.idea===`ter`&&((r=t.tags[n+1])==null?void 0:r.idea)===`em`})?a({id:`car.reading`,reading:`fuel`}):c===`engine`&&Y(t,`giro`)?a({id:`car.reading`,reading:`rpm`}):a({id:`car.spec`,about:c});case`car.faults`:return a(t.tags.some(e=>e.idea===`abrir`&&!e.past)&&Y(t,`painel`)?{id:`screen.open`,screen:`cockpit`}:{id:`car.faults`});case`trip.name`:{let e=p_(t,d_),n=e&&!/^(?:(?:a|essa|minha) )?viagem$/.test(r(e))?e:``,i=Y(t,`salvar`)||t.words.some(e=>/^(?:renome|nome|batiz)i?a?r?$/.test(e.plain));return{intent:{id:`trip.name`,name:n},fit:n?1:i?.8:m_(t)}}case`fuel.log`:return{intent:vp(t,n),fit:Y(t,`encher`)&&!Y(t,`salvar`)&&!t.tags.some(e=>e.past)&&t.numbers.length===0?.6:1};case`weather`:return c_(t,n,c);case`weather.alerts`:return Y(t,`chance`)&&!Y(t,`alerta`,`perigo`)?c_(t,n,`rain`):a({id:`weather.alerts`});case`weather.route`:{let e=ap(t),r=e?null:pp(t,n);return a({id:`weather.route`,...e?{place:{text:``,saved:e}}:r?{place:{text:r}}:{}})}case`screen`:{if(c===`video`)return{intent:{id:`screen.open`,screen:`music`,part:`video`},fit:Y(t,`trocar`,`pular`,`pausar`,`parar`,`desligar`)&&!Y(t,`pra`,`para`)?.3:1};if(c===`apps`&&t.words.some(e=>e.plain===`carmotion`))return a({id:`screen.home`});let e=c===`settings`?b_(t):c===`cockpit`?x_(t):void 0;return a({id:`screen.open`,screen:c,...e?{part:e}:{}})}case`app.open`:{let e=h_(t);if(e&&Y(t,`fechar`,`sair`,`desligar`,`encerrar`)&&!Y(t,`abrir`))return{intent:{id:`screen.home`},fit:.8};let n=Y(t,`abrir`,`aplicativo`,`usar`,`ligar`,`comecar`,`chamar`);return e?{intent:{id:`app.open`,name:e.name},fit:e.known?1:n?.85:.3}:{intent:{id:`screen.open`,screen:`apps`},fit:.5}}case`style.set`:return w_(t,n,c);case`remi.help`:{let e=T_(t);return a({id:`remi.help`,...e?{about:e}:{}})}case`voice`:return a({id:`remi.voice`,...c===`louder`?{volume:1}:c===`softer`?{volume:-1}:{speed:c===`faster`?1:-1}});case`remi.mute`:return c===`off`&&Y(t,`silenciar`)&&!Y(t,`remi`,`voz`,`falar`,`voce`,`nao`)?a({id:`volume.mute`,on:!1}):c===`off`&&Y(t,`denovo`)&&t.tags.every(e=>/^(poder|falar|denovo|voce|remi|favor)$/.test(e.idea))?a({id:`remi.repeat`}):{intent:{id:`remi.mute`,on:c===`on`},fit:c===`on`&&Y(t,`menos`,`pouco`)?.7:1};case`remi.bye`:return{intent:{id:`remi.bye`},fit:Y(t,`logo`)&&Y(t,`vai`,`ir`,`vir`,`rodar`)?.3:1};case`remi.call`:return a({id:`remi.call`,on:c===`on`});case`remi.rename-user`:{if(Y(t,`nao`)||t.words.some((e,n)=>{var r;return/^(para|pare|parar)$/.test(e.plain)&&((r=t.words[n+1])==null?void 0:r.plain)===`de`}))return{intent:{id:`remi.rename-user`,name:``},fit:.2};let e=p_(t,f_);return{intent:{id:`remi.rename-user`,name:e?Cl(e):``},fit:e?1:m_(t)}}case`chat`:return a({id:`chat`,topic:c});case`trip.end`:return Y(t,`falar`,`mostrar`,`ver`,`saber`)&&!Y(t,`encerrar`,`fechar`,`parar`,`para`,`cancelar`,`silenciar`,`chegar`)?a({id:`trip.status`}):{intent:{id:`trip.end`},fit:Y(t,`silenciar`)?.75:1};case`off-topic`:{let e=t.tags.every(e=>e.idea===`~`||/^(?:pra|para|de|e|em|com|remi|favor)$/.test(e.idea)),n=Y(t,`rota`)&&Y(t,`salvar`)||c===`phone`&&e&&!t.words.some(e=>e1.test(e.plain));return a(o<0||n?{id:`off-topic`}:{id:`off-topic`,about:c===`car`?`car-control`:`phone`})}default:return a({id:e})}}var r1=12e4,i1=({last:e},t)=>e&&t-e.at<=r1?e.intent:null,a1=[/^music\.(?!what|library)/,/^volume\./,/^nav\.(go|nearby|start|stop|reroute)$/,/^(screen|app)\./,/^style\./];function o1(e,t,n,r){let i=i1(t,n),a=i!==null&&a1.some(t=>t.test(i.id)&&t.test(e.id))&&JSON.stringify(i)!==JSON.stringify(e);return t.expecting||a?en(e)?{intent:e,score:.75}:null:(e.id===`nav.go`||e.id===`nav.start`)&&t.guiding?{intent:{id:`nav.stop`},score:.6}:t.playing&&(e.id===`music.play`||e.id===`music.resume`)?{intent:{id:e.id===`music.play`&&e.query?`music.next`:`music.pause`},score:.55}:r?{intent:{id:`remi.stop`},score:.7}:{intent:{id:`unknown`},score:1}}function s1(e){switch(e.id){case`volume.step`:return{...e,direction:e.direction===1?-1:1};case`volume.mute`:case`music.shuffle`:case`nav.voice`:case`remi.mute`:case`remi.call`:return{...e,on:!e.on};case`music.repeat`:return e.mode===`off`?null:{...e,mode:`off`};case`music.next`:case`music.play`:return{id:`music.previous`};case`music.pause`:return{id:`music.resume`};case`display.off`:return{id:`display.on`};default:return null}}var c1={motor:`coolant`,agua:`coolant`,bateria:`voltage`,combustivel:`fuel`,alcool:`fuel`,tanque:`fuel`,nivel:`fuel`,media:`average`,consumo:`average`,instantaneo:`instant`,autonomia:`range`,oleo:`oil`,pneu:`tyres`,marcha:`gear`,giro:`rpm`,turbo:`boost`,velocidade:`speed`,odometro:`odometer`,admissao:`intake`,exigir:`load`,fora:`outside`},l1={modelo:`model`,ano:`model`,motor:`engine`,cilindrada:`engine`,potencia:`power`,torque:`torque`,marcha:`gearbox`,tanque:`tank`,portamalas:`trunk`,medida:`size`,pneu:`tyres`,aro:`tyres`,consumo:`consumption`},u1={distancia:`distance`,km:`distance`,tempo:`time`,quantotempo:`time`,quehoras:`arrival`,chegar:`arrival`,pedagio:`toll`,radar:`radar`,transito:`traffic`,limite:`speed-limit`,curva:`next-turn`,rua:`street`},d1=/^(tocar|ouvir|por|soltar|abrir|levar|ir|vamos|navegar|cancelar|encerrar|fechar|ligar|desligar|procurar|mostrar|salvar|trocar|chamar|falar|abastecer|abasteci|recalcular|misturar|repetir|pausar|continuar|silenciar|querer)$/,f1=new Set([`music.next`,`music.previous`,`volume.step`,`nav.reroute`]),p1=/^(?:remi )?(?:nao (?:eh|era|foi) (?:essa|esta|isso)(?: (?:musica|nao|ai|que eu (?:pedi|quero|queria|falei)))*|(?:eh )?(?:a )?musica errada|errou(?: (?:a|de) musica)?)$/,m1=[/^(?:salva|salvar|guarda|registra|chama|chamar|nomeia|bota|poe|coloca)(?: ela| essa| essa viagem)? (?:como|de|por) (.+)$/],h1=new Set(`e.em.de.pra.para.que.qual.quanto.como.ter.estar.eh.ser.eu.gente.remi.favor.algum.agora.ja.ficar.vai.com.sobre.nivel.temperatura.pressao.carro.aqui.la.ate.muito.saber`.split(`.`)),g1=/^(estar|certo|beleza|sim|ok|bom|entender|elogio|aceitar|tudobem|obrigado)$/;function _1(e,t,n,r){let i=i1(t,n),{tags:a,words:o,whens:s}=e.reading,c=a.map(e=>e.idea),l=c.indexOf(`e`),u=l>0&&c.slice(0,l).every(e=>g1.test(e))?c.slice(l):c;if(u.length===0)return null;let d=(...e)=>u.some(t=>e.includes(t)),f=u[0]===`e`,p=u.filter(e=>!h1.has(e)),m=(u.length<=6||f&&p.length===1&&u.length<=9)&&!u.some(e=>d1.test(e)),h=w1(a,i,t,o.some(e=>e.plain===`uma`));if(h)return h;if(!i)return null;let g=C1(a,i)??i0(u,s,i)??x1(u,o,i);if(g)return g;let _=v1.test(i.id)?s1(i):null;if(_&&p.every(e=>/^(nao|querer|isso|essa|mais|deixar|normal)$/.test(e))&&(d(`normal`)||d(`nao`)&&d(`querer`)))return{intent:_,score:.85};switch(i.id){case`weather`:{if(f&&i.place&&u.length===2&&u[1]===`aqui`)return{intent:{...i,place:null},score:.92};let t=gu(s),n=(t==null?void 0:t.kind)===`day`&&t.days===0&&t.part!==void 0&&!o.some(e=>e.plain===`hoje`)&&i.when.kind===`day`?{...t,days:i.when.days}:t,r=m||f?t0(e,p,f):null,a=n0(u);if(f&&m&&d(`estrada`,`rota`,`viagem`))return{intent:{id:`weather.route`,...i.place?{place:{text:i.place}}:{}},score:.9};let c=p.some(e=>!R(e)&&!/^(@quando|@lugar|chuva|vento|temperatura|frio|quente|maximo|minimo|sol|clima|tempo|dia|noite|@ordem|cidade|semana|depois|@tema|forte)$/.test(e)),l=!f&&u.some(e=>e===`vai`||e===`estar`||e===`ter`||e===`quanto`);if(c||!m||!n&&!r&&!a||l&&(n||r))break;return{intent:{...i,when:n??i.when,place:r??i.place,aspect:a??i.aspect},score:f||!l?.93:.8}}case`weather.route`:{var v;if(!m)break;let t=gu(s);if(t&&f)return{intent:{id:`weather`,when:t,aspect:`general`,place:((v=i.place)==null?void 0:v.text)||null},score:.9};let n=f?t0(e,p,f):null;if(n)return{intent:{...i,place:{text:n}},score:.93};break}case`car.reading`:case`car.status`:case`car.available`:{if(!m&&!d(`dar`))break;let e=p.map(e=>c1[e]).filter(Boolean);if(d(`falha`,`luz`,`injecao`)&&e.length===0)return{intent:{id:`car.faults`},score:.9};let n=e.find(e=>e!==`coolant`)??e[0];if(n&&p.length<=2)return{intent:{id:`car.reading`,reading:n},score:.92};if(i.id===`car.reading`&&(i.reading===`fuel`||i.reading===`range`)&&d(`dar`,`km`,`rodar`,`chegar`)&&!d(`radar`,`pedagio`))return{intent:{id:`car.reading`,reading:`range`},score:.88};let r=p.filter(e=>!/^(isso|essa|valor|assim)$/.test(e));if((r.length===0?d(`muito`):r.length===1&&(/^(normal|bom|burro|certo|pouco)$/.test(r[0])||/^(alto|baixo)$/.test(r[0])&&(!t.playing||d(`isso`))))||o.some(e=>/^(perigoso|grave|preocupar|preocupante)$/.test(e.plain)))return{intent:{id:`car.status`},score:.88};break}case`car.spec`:{let e=l1[p[0]];if(m&&f&&e&&!d(`temperatura`,`pressao`,`nivel`)&&p.every(e=>l1[e]))return{intent:{id:`car.spec`,about:e},score:.92};break}case`nav.fact`:case`nav.go`:case`nav.start`:case`nav.reroute`:{let t=(i.id===`nav.go`?T1(e,i,f):null)??E1(e,i);if(t)return t;if(!m||!(f||u.length<=3))break;let n=u.map(e=>u1[e]).find(Boolean),r=i.id===`nav.fact`&&n&&y1.test(n)?i.place:void 0;if(n&&p.length<=3)return{intent:{id:`nav.fact`,fact:n,...r?{place:r}:{}},score:.9};break}case`nav.nearby`:{let t=T1(e,i,f);return t||!m?t:!f&&d(`mais`)&&d(`perto`,`prox`)&&p.every(e=>/^(mais|perto|prox|nao)$/.test(e))?{intent:d(`ter`)?i:{id:`nav.go`,place:{...i.place,where:`here`}},score:.88}:p.length>0&&p.every(e=>/^(mais|outra|algum|opcao|compensar)$/.test(e))?{intent:i,score:.9}:null}case`volume.step`:case`volume.set`:{var y;if(!m)break;let t=o.some(e=>/^(pouquinho|tiquinho|tico|pouquinha|tantinho)$/.test(e.plain))?.5:d(`muito`)?2:1,n=i.id===`volume.step`?i.direction:1,r=p.every(e=>/^(mais|menos|pouco|muito|so|ainda|aumentar|abaixar|depois)$/.test(e)),a=n===1?-1:1;if(u.length<=2&&!d(`mais`)&&o.some(e=>/^(demais|exagerou|exagero)$/.test(e.plain)))return{intent:{id:`volume.step`,direction:a,amount:1},score:.85};let s=u.length===2&&d(`@num`)?(y=e.reading.numbers[0])==null?void 0:y.value:void 0;if(s&&(d(`mais`)||d(`menos`)))return{intent:{id:`volume.step`,direction:d(`menos`)?-1:n,amount:s>5?s/10:s},score:.88};if(u[0]===`nao`&&u.length===2&&d(`muito`))return{intent:{id:`volume.step`,direction:a,amount:.5},score:.88};if(r&&d(`abaixar`)!==d(`aumentar`))return{intent:{id:`volume.step`,direction:d(`abaixar`)?-1:1,amount:t},score:.93};if(r&&d(`menos`))return{intent:{id:`volume.step`,direction:-1,amount:t},score:.9};if(r&&d(`mais`,`pouco`))return{intent:{id:`volume.step`,direction:n,amount:t},score:.93};break}case`style.set`:{if(m&&d(`outra`,`prox`))return{intent:{...i,name:null},score:.88};if(d(`anterior`)&&p.every(e=>/^(voltar|anterior|tema|cenario|cor|essa)$/.test(e)))return{intent:{...i,name:`anterior`},score:.88};let t=u.length<=3?e.hits.find(e=>(e.kind===`theme`||e.kind===`scene`)&&e.likeness>=.9):void 0,n=u.length<=2?o.find(e=>/^(escuro|claro|escura|clara)$/.test(e.plain)):void 0;if(t)return{intent:{id:`style.set`,what:t.kind===`scene`?`scene`:`theme`,name:t.name},score:.88};if(n&&i.what===`theme`)return{intent:{...i,name:n.raw},score:.85};break}case`fuel.log`:{let e=o.map(e=>e.plain).join(` `);if(/^(?:e )?(?:quanto (?:deu|foi|ficou)|qual (?:foi )?o total|o (?:total|anterior))$/.test(e))return{intent:{id:`fuel.last`},score:.85};if(/^(?:(?:apaga|corrige|edita|exclui|tira)r?|(?:ta|esta) errado)(?: (?:isso|ess[ea]|ele|o|ultimo|abastecimento|preco|valor|registro|ai))*$/.test(e))return{intent:{id:`screen.open`,screen:`refuel`},score:.85};break}case`fuel.last`:if(d(`salvar`)&&d(`outra`,`prox`))return{intent:{id:`fuel.log`},score:.85};if(m&&d(`pagar`,`preco`,`real`,`litro`,`km`,`onde`,`quando`,`quanto`,`total`,`local`,`todo`))return{intent:i,score:.88};break;case`fuel.compare`:if(m&&d(`preco`,`pagar`))return{intent:{id:`fuel.last`},score:.85};break;case`trip.end`:case`trip.name`:case`trip.status`:{let t=d(`@casa`,`@trabalho`)?null:p_(e.reading,m1);if(t)return{intent:{id:`trip.name`,name:t},score:.88};if(i.id===`trip.status`&&m&&d(`velocidade`,`km`,`distancia`,`tempo`,`quantotempo`,`maximo`,`gastar`,`custar`))return{intent:i,score:.88};break}case`remi.help`:{let t=T_(e.reading);if(m&&t&&(f||u.length<=2))return{intent:{id:`remi.help`,about:t},score:.88};if(m&&d(`mais`)&&p.every(e=>/^(mais|que|so|fazer|voce)$/.test(e)))return{intent:{id:`remi.help`},score:.85};break}case`remi.mute`:if(i.on&&d(`falar`)&&d(`denovo`)&&!d(`nao`))return{intent:{id:`remi.mute`,on:!1},score:.93};break;case`clock.time`:if(m&&d(`dia`,`data`))return{intent:{id:`clock.date`},score:.88};break;case`nav.where`:if(m&&d(`rua`))return{intent:{id:`nav.fact`,fact:`street`},score:.88};if(m&&d(`cidade`))return{intent:i,score:.85};break;case`music.play`:case`music.next`:case`music.previous`:if(p1.test(o.map(e=>e.plain).join(` `))){let e=i.id===`music.play`?i.query:null;return{intent:e?{id:`music.play`,query:{text:``,...e.artist?{artist:e.artist}:{},ask:`wrong`}}:{id:`music.next`},score:.92}}if(m&&d(`ele`)&&d(`outra`,`mais`))return{intent:{id:`music.play`,query:{text:``,sameArtist:!0,...d(`recente`)?{recent:!0}:{}}},score:.93};if(m&&d(`mais`)&&p.length===1&&o.some(e=>e.plain===`uma`))return{intent:{id:`music.next`},score:.9};if(m&&d(`essa`)&&p.every(e=>/^(essa|deixar|bom|gostar|ficar|querer|legal|elogio)$/.test(e)))return{intent:{id:`remi.stop`},score:.85};if(f&&d(`@artista`,`@titulo`,`@genero`)){let{query:t,sure:n}=ih(e.reading,e.hits,r);if(t&&n>=.8)return{intent:{id:`music.play`,query:t},score:.9}}if(m&&d(`outra`,`prox`)&&p.length<=2)return{intent:{id:`music.next`},score:.95};if(m&&d(`anterior`))return{intent:{id:`music.previous`},score:.95}}return null}var v1=/^(music\.(shuffle|repeat)|volume\.mute|nav\.voice)$/,y1=/^(time|distance|arrival|toll|traffic|radar)$/,b1=/^(car\.(reading|status)|nav\.(fact|where)|trip\.status|weather|clock\.time|music\.what)$/;function x1(e,t,n){let r=t.map(e=>e.plain).join(` `);return b1.test(n.id)&&e.join(` `)===`e agora`?{intent:n,score:.88}:/^(?:assim |agora )?(?:ta|esta|ficou) (?:bom|otimo|perfeito|certo)(?: assim)?$|^agora sim$/.test(r)?{intent:{id:`remi.stop`},score:.75}:/^(?:car|fuel|weather|trip)\b/.test(n.id)&&/^(?:e |mas |ue )?por ?que$/.test(r)?{intent:{id:`remi.repeat`},score:.75}:null}var S1=/^(levar|ir|vamos|vai|querer|poder|navegar|comecar|me|gente|eu|la|pra|para|ate|em|e|agora|remi|favor|@ordem)$/;function C1(e,t){var n;let r=t.id===`nav.go`?t.place:e0(t),i=e.map(e=>e.idea),a=(...e)=>i.some(t=>e.includes(t));if(!r||!i.every(e=>S1.test(e)))return null;let o=(n=e.find(e=>e.idea===`@ordem`))==null?void 0:n.value;if(o!==void 0&&(o!==1||t.id!==`nav.nearby`))return null;let s=a(`levar`)||o===1||a(`la`)&&a(`pra`,`para`,`ate`)||t.id===`nav.nearby`&&a(`la`,`vamos`,`comecar`,`ir`);return s||a(`la`)&&a(`vamos`,`ir`)?{intent:{id:`nav.go`,place:r},score:s?.9:.55}:null}function w1(e,t,n,r){let i=e.filter((t,n)=>{var r;return t.idea!==((r=e[n-1])==null?void 0:r.idea)});if(i.length===2&&i[0].idea===`nao`&&i[1].idea===`cancelar`)return{intent:{id:n.guiding?`nav.stop`:`remi.stop`},score:.6};if(!n.playing&&i.length===2&&i[0].idea===`voltar`&&!i[0].past&&i[1].idea===`musica`&&!r)return{intent:{id:`music.resume`},score:.85};let a=i.filter(e=>!/^(e|remi|favor|poder|agora|que|como|estar|la|eu|gente|sim|tudo|para|pra|ele)$/.test(e.idea)||i.length===1),o=a.length===2&&/^(ligar|voltar|por)$/.test(a[0].idea)?a.filter(e=>e.idea!==`denovo`&&!(r&&e.idea===`musica`)):a;if(o.length!==1||o[0].past)return null;let s=(e,t=.9)=>({intent:e,score:t}),c=t&&s1(t);switch(o[0].idea){case`voltar`:return r?s({id:`music.previous`}):c?s(c):s({id:`screen.back`},t?.9:.75);case`desfazer`:return c?s(c):null;case`ligar`:return c&&(c.id===`display.on`||`on`in c&&(c.id===`volume.mute`?!c.on:c.on))?s(c):null;case`desligar`:case`tirar`:return c&&(c.id===`music.repeat`||c.id===`music.shuffle`&&!c.on)?s(c):null;case`soltar`:case`tocar`:return(t==null?void 0:t.id)===`music.pause`?s({id:`music.resume`}):null;case`encerrar`:return t!=null&&t.id.startsWith(`trip.`)?s({id:`trip.end`},.85):null;case`fechar`:case`sair`:return(t==null?void 0:t.id)===`app.open`?s({id:`screen.home`}):t!=null&&t.id.startsWith(`screen.`)||(t==null?void 0:t.id)===`nav.nearby`?s({id:`screen.back`}):null;case`denovo`:return t&&f1.has(t.id)?s(t):s((t==null?void 0:t.id)===`music.play`?{id:`music.restart`}:{id:`remi.repeat`},t?.9:.7);case`para`:case`parar`:return s(n.playing?{id:`music.pause`}:{id:`remi.stop`},.88);case`cancelar`:return s(n.guiding?{id:`nav.stop`}:{id:`remi.stop`},n.guiding?.8:.85);case`continuar`:return n.playing?null:s({id:`music.resume`});case`comecar`:return(t==null?void 0:t.id)===`nav.go`?s({id:`nav.start`}):null;case`trocar`:return n.playing&&!(t!=null&&t.id.startsWith(`style`))?s({id:`music.next`},t!=null&&t.id.startsWith(`music`)?.9:.75):null}return null}function T1(e,t,n){var r;let{tags:i}=e.reading,a=i.map(e=>e.idea),o=(r=i.find(e=>e.idea===`@categoria`))==null?void 0:r.category,s=e=>a[e-1],c=a.some((e,t)=>/^(rota|estrada|viagem|frente)$/.test(e)&&/^(em|durante|pelo)$/.test(s(t)??``)||e===`frente`&&s(t)===`pra`)?`route`:a.includes(`destino`)?`destination`:void 0,l=a.length<=6&&!a.some(e=>d1.test(e));return t.place.category&&l&&(n||a.length<=4)&&(o||c)&&!i.some(t=>R(t.idea)&&!wn.has(e.reading.words[t.from].plain))?{intent:{id:t.id,place:{...t.place,text:``,...o?{category:o}:{},...c?{where:c}:{}}},score:.92}:null}function E1(e,t){let n=e.reading.tags.map(e=>e.idea);if(!(n[0]===`trocar`&&/^(pra|para)$/.test(n[1]??``)||n[0]===`nao`&&t.id===`nav.go`)||n.length>6||n.slice(1).some(e=>d1.test(e)||/^(isso|@(tema|genero|artista|titulo|cor))$/.test(e)))return null;let{place:r,sure:i}=up(e.reading,e.hits);return r&&i>=.9?{intent:{id:`nav.go`,place:r},score:.88}:null}function e0(e){return e.id===`weather`?e.place?{text:e.place}:null:e.id===`nav.fact`||e.id===`weather.route`?e.place??null:e.id===`nav.nearby`?{...e.place,where:e.place.where??`here`}:null}function t0({reading:e,hits:t},n,r){let i=pp(e,t);if(i||!r||n.length!==1||n[0]!==`~`)return i;let a=e.tags.find(e=>e.idea===`~`);return U(e.words,a)}function n0(e){let t=(...t)=>e.some(e=>t.includes(e));return t(`chuva`)?`rain`:t(`vento`)?`wind`:t(`temperatura`,`frio`,`calor`,`quente`,`maximo`,`minimo`)?`temperature`:t(`sol`,`clima`)?`general`:null}var r0=/^(e|como|que|vai|estar|ter|fazer|eh|ser|ja|agora|muito|algum|@quando|la|chuva|vento|temperatura|frio|calor|quente|sol|clima|tempo)$/;function i0(e,t,n){var r;let i=(r=n.id===`nav.go`?n.place:e0(n))==null?void 0:r.text;if(!i||!e.includes(`la`)||e.length>6||!e.every(e=>r0.test(e)))return null;let a=n0(e)??(e.includes(`estar`)&&e.includes(`como`)?`general`:null);return a?{intent:{id:`weather`,when:gu(t)??(a===`rain`&&e.includes(`vai`)?{kind:`day`,days:0}:{kind:`now`}),aspect:a,place:i},score:.9}:null}function a0(e,t,n,r){let i=i1(n,r),{tags:a}=t.reading;if(e.id===`remi.mute`&&n.guiding&&a.some(e=>e.idea===`voz`)&&!t.reading.words.some(e=>/^(?:remi|voce|sua|tua)$/.test(e.plain)))return{id:`nav.voice`,on:!e.on};if(e.id===`weather.route`&&!e.place&&!n.guiding&&(i==null?void 0:i.id)!==`nav.go`){var o;let n=i&&a.some(e=>e.idea===`la`)?(o=e0(i))==null?void 0:o.text:null,r=a.some(e=>e.idea===`chuva`);return n?{id:`weather`,when:gu(t.reading.whens)??(r?{kind:`day`,days:0}:{kind:`now`}),aspect:r?`rain`:`general`,place:n}:e}if(e.id===`weather`&&(i==null?void 0:i.id)===`weather`&&i.when.kind!==`now`&&e.when.kind===`day`&&e.when.days===0&&t.reading.whens.length===0)return{...e,when:i.when,place:e.place??i.place};if(!i||!a.some(e=>e.idea===`la`))return e;if(e.id===`weather`&&e.place===null){var s;let t=(s=i.id===`nav.go`?i.place:e0(i))==null?void 0:s.text;return t?{...e,place:t}:e}let c=e.id===`nav.fact`&&!e.place?e0(i):null;return c?{...e,place:c}:e}var o0=e=>{var t;return((t=P((e==null?void 0:e.plain)??``))==null?void 0:t.idea)??``},s0=e=>e.map(e=>e.plain).join(` `);function c0(e){let t=t=>{var n,r;return q.test(((n=P(((r=e[t])==null?void 0:r.plain)??``))==null?void 0:n.idea)??``)},n=e.findIndex(({plain:n},r)=>{var i,a,o;return(n===`pra`||n===`para`)&&(t(r-1)||F(((i=e[r-1])==null?void 0:i.plain)??``)&&t(r-2))&&/^(mim|gente|nohs)$/.test(((a=e[r+1])==null?void 0:a.plain)??``)&&/^([oa]s?|uma?|ess[ea]|se|quant[oa]s?|qual|onde|que)$/.test(((o=e[r+2])==null?void 0:o.plain)??``)&&r+3<e.length});return n<0?e:[...e.slice(0,n),...e.slice(n+2)]}var l0=/^(tocar|soltar|por|mandar|abrir|fechar|levar|ir|vamos|parar|para|pausar|pular|passar|trocar|cancelar|encerrar|comecar|ligar|desligar|tirar|aumentar|abaixar|silenciar|voltar|continuar|navegar|falar|calar)$/,u0=/ (?:(?:se|quando) (?:puder|der)|se (?:for )?possivel|por gentileza|faz (?:o )?favor|(?:so )?por curiosidade|eh verdade|(?:me )?confirma(?: (?:isso|pra mim))?|viu)$/,d0=/ (?:agora|(?:pra|para) (?:mim|gente|nohs)|esta bom|pode ser|beleza|combinado|homem|rapaz|moco|patrao|meu (?:rei|filho|velho|amigo)|(?:so )?(?:um |uns )(?:minutinho|segundinho|instantinho|instante)s?|rapid(?:ao|inho))$/,f0=/(?:^| )(?:so|por|de|ate|e|ja|eh) agora$|(?:^| )(?:toca|volta|liga|canta|olha|fala|sorri) (?:pra|para) (?:mim|gente|nohs)$/,p0=/^(?=.* (?:transito|pedagios?|radar|radares) ).* ate la$/;function m0(e){let t=t=>{var n,r;return((n=P(((r=e[t])==null?void 0:r.plain)??``))==null?void 0:n.idea)??``},n=e.findIndex((e,n)=>!F(e.plain)&&!W.includes(t(n))&&!/^(querer|precisar|dar|pra|que|escuta|meu)$/.test(t(n))),r=e.map(e=>e.plain).join(` `),i=e.length;for(;;){let e=r.replace(/(?: ai| por favor)+$/,``),[a]=u0.exec(e)??[``],[o]=a?[a]:l0.test(t(n))&&!f0.test(e)?d0.exec(e)??[``]:p0.test(e)?[` ate la`]:[``],s=e.slice(0,e.length-o.length);if(!o||s.split(` `).length<n+(a?1:2))break;r=s,i=s.split(` `).length}return e.slice(0,i)}var h0=/^(?:(?:deixa|posso|queria|quero|vou|preciso) (?:eu )?(?:te |lhe )?(?:perguntar|fazer|falar|pedir|dizer) uma (?:coisa|coisinha|pergunta)|me (?:tira|responde|fala|diz) (?:so )?uma (?:coisa|coisinha|duvida|pergunta)|(?:(?:tenho|estou com) )?(?:so )?uma (?:duvida|pergunta)|muda(?:ndo)? de assunto|(?:agora )?(?:me )?faz (?:um favor|uma gentileza)|(?:oh|olha|escuta) (?:so|aqui)|(?:remi )?(?:eu )?(?:estava|estou) pensando em) (?:aqui |ai |remi )?(?:e )?(?:(?:eu )?(?:estava|estou) pensando em )?(?=\S)/,g0=/^(?:(?:remi|por favor|agora|entao) )*(?:(?:eu )?(?:quero|queria|preciso|gostaria|peco) que (?:voce )?|(?:sera que )?(?:eh|seria) possivel (?:voce )?|(?:sera que )?tem (?:jeito de|como) (?:voce )?|(?:ok|beleza|certo|esta bom|esta certo) (?:entao )?|(?:eu )?(?:preciso|quero|queria) (?=(?:procur|ach|encontr|busc|localiz)))/;function _0(e){var t,n;let[r]=g0.exec(e.map(e=>e.plain).join(` `))??[``];if(!r)return e;let i=e.slice(r.trim().split(` `).length),a=i[+(((t=i[0])==null?void 0:t.plain)===`me`)];return i.length>1&&a&&q.test(((n=P(a.plain))==null?void 0:n.idea)??``)?i:e}function v0(e){var t,n,r;if(((t=e[0])==null?void 0:t.plain)!==`nao`||!/^(eh|era)$/.test(((n=e[1])==null?void 0:n.plain)??``)||/^(isso|assim|verdade)$/.test(((r=e[2])==null?void 0:r.plain)??``))return e;let i=e.findIndex(({plain:e},t)=>t>2&&/^(eh|era)$/.test(e));return i<0||i+1>=e.length?e:[e[0],...e.slice(i+1)]}var y0=/^(?:muito|tao) (?:alto|baixo)\b/,b0=e=>y0.test(e.map(e=>e.plain).join(` `))?[...k(`tá`),...e]:e,x0=/^(?:(?:(?:ih|ops?|opa|ah|ai) )?(?:nao (?:nao )?)?(?:pera|perai|espera|calma)(?: ai)?(?: nao)?|ou melhor|melhor dizendo|alias|quer dizer|digo|me enganei|errei|nao(?: nao)?(?= (?:pr[ao]s?|para|d[ao]) )) /,S0=[/^(?:pr[ao]s?|para|ate|ao?)$/,/^(?:em|n[ao]s?)$/,/^d[aeo]s?$/,/^com$/,/^(?:[oa]s?|uma?)$/];function C0(e){let t=e=>/^(?!nao$|para$)/.test(o0(e))&&q.test(o0(e));for(let n=e.length-2;n>0;n--){let[r]=x0.exec(`${s0(e.slice(n))} `)??[``];if(!r)continue;let i=e.slice(0,n),a=e.slice(n+r.trim().split(` `).length);if(a.length===0||!i.some(e=>t(e)||S0[0].test(e.plain)))continue;if(t(a[0])||a[0].plain===`me`&&t(a[1]))return a;let o=S0.find(e=>e.test(a[0].plain)),s=i.length;for(;s>0&&!(o?o.test(i[s-1].plain):t(i[s-1])||S0.some(e=>e.test(i[s-1].plain)));)s--;return s===0?e:[...i.slice(0,o?s-1:s),...a]}let[,n,r,i]=/^(.*\b(?:pr[ao]|para|ate|em) )(\S+) (?:viu |ta )?mas eh (\2 .+)$/.exec(s0(e))??[];return r?[...e.slice(0,n.trim().split(` `).length),...e.slice(e.length-i.split(` `).length)]:e}function w0(e){let t=e.length-1;return t>2&&e[t].plain===`nao`&&!e[t].pause&&e.slice(0,t-1).some(e=>/^(nao|nunca|nem)$/.test(e.plain))?e.slice(0,t):e}var T0=e=>b0(m0(w0(function(e){let[t]=/^(?:coloca|coloque|bota|bote|poe|ponha) (?=de volta (?:[oa]s?|aquel[ae]s?) (?:musicas?|som|modas?) d[aeo]s? )/.exec(s0(e))??[``];return t?[e[0],...e.slice(3)]:e}(c0(v0(_0(C0(function(e){let t=e.map(e=>e.plain).join(` `),[n]=h0.exec(t)??[``];return n?e.slice(n.trim().split(` `).length):e}(e))))))))),E0=/^(meu|parente|gente|ele|amigo)$/,ev={quer:`quero`,querem:`quero`,queria:`queria`,queriam:`queria`,precisa:`preciso`,precisam:`preciso`,esta:`estou`,estao:`estou`,estamos:`estou`},tv=/^(music|volume|nav\.|screen|app|weather|reading|spec|car\.|fuel\.(compare|last)|clock)/;function nv({tags:e,words:t}){let n=e.findIndex(e=>!E0.test(e.idea));if(n<1)return null;let r=ev[t[e[n].from].plain];if(!r)return null;let i=e.slice(0,n).some(e=>e.idea!==`gente`&&e.idea!==`meu`),a=r===`estou`?/^nav\.nearby/:tv;return{words:[...k(r),...t.slice(e[n].from+1)],worth:e=>a.test(e)?i?e===`nav.go`?.6:.85:1:0}}var rv=/^(querer|quer|precisar|gostar|ouvir|ver|chega)$/,iv=/^(tocar|por|mandar|soltar|abrir|fechar|levar|navegar|ir|vai|vamos|sair|parar|para|pausar|pular|passar|trocar|cancelar|encerrar|ligar|desligar|tirar|aumentar|abaixar|silenciar|voltar|continuar|comecar|falar|calar|repetir|misturar|mostrar|procurar|recalcular|salvar|deixar)$/,av=/^(querer|quer|precisar|gostar|ver|vai|ir)$/,ov=/^(eu|me|gente|voce|mais|ja|agora|pra|que|de|eh|ser|favor|remi)$/,sv=/^(?:aleatori[oa]|aleatoriamente|shuffle|repeat|misturad[oa]s?|embaralhad[oa]s?|sortead[oa]s?)$/,cv=/^(que|porque|se|mas|enquanto)$/,lv=/^(video|musica|som|gps|mapa|tela|aplicativo|voz|radio|@app)$/;function uv({tags:e,words:t}){let n=e.map(e=>e.idea),r=e=>iv.test(e)||rv.test(e),i=n=>sv.test(t[e[n].from].plain);if(n.includes(`quebrado`))return null;let a=t.map(e=>e.plain).join(` `);if(/\b(odeio|detesto)\b/.test(a))return{verb:`gostar`,then:null};if(/\btempo que (eu |a gente )?nao\b/.test(a)||/\b(chega|par[ae]r?) de (ficar )?(mudo|calado|quieto)\b/.test(a)||/\bpar[ae]r? de (gravar|registrar|contar|anotar) ((a|essa|minha) )?viagem\b/.test(a)||/^(?!nao ).*\bnao\b.* (?:nao )?neh?$|^(?:sera que )?(?:tem|dah|sabe|consegue) .* nao$/.test(a))return null;let o=n.findIndex((e,t)=>e===`nao`||/^(chega|para|parar)$/.test(e)&&n[t+1]===`de`);if(o<0)return null;let s=n.slice(0,o).find(r);if(s)return o===n.length-1&&n[o]===`nao`?{verb:s,then:null}:null;if(/^(essa|isso)$/.test(n[o-1]??``))return null;if(n[o]===`nao`&&lv.test(n[o-1]??``)&&r(n[o+1]??``))return{verb:n[o+1],then:null,stuck:!0};let c=n[o]===`chega`?`chega`:null,l=o+1;for(;l<n.length;l++){if(c===null&&t[e[l].from].pause)return null;if(ov.test(n[l]))continue;let a=c===null||/r$/.test(t[e[l].from].plain)||n.slice(o,l).includes(`que`);if(!r(n[l])||!a||i(l))break;if(c=n[l]===`passar`&&n[o]!==`nao`?`tocar`:n[l],!av.test(c)){l++;break}}if(c===null)return null;if(e.some(e=>t[e.from].plain===`mudo`))return{verb:`silenciar`,then:null};for(;l<n.length&&c!==`deixar`&&!cv.test(n[l]);l++)if(iv.test(n[l])&&!/^(para|vai|ir)$/.test(n[l])&&!i(l)||n[l]===`querer`)return{verb:c,then:e[l].from};return{verb:c,then:null}}var dv=/^(music\.(play|next|previous|pause|resume|restart|shuffle|repeat)|volume|nav\.(go|nearby|start|stop|save|voice|reroute)|trip\.(end|name)|fuel\.log|screen|app\.open|display|style|remi\.(mute|call)|chat\/greeting)/,fv=/^(music\.(next|pause|shuffle\/off|repeat\/off)|nav\.(stop|reroute|voice\/off)|remi\.(mute\/on|call\/off)|screen\.back)$/,pv=/^(pular|passar|trocar|pausar|parar|para|cancelar|encerrar|fechar|desligar|tirar|calar|silenciar|sair|recalcular)$/,mv=/^(music\.play|nav\.(go|nearby|start|voice\/on)|app\.open|screen\/)/,hv=({tags:e},t,n)=>/^music\.(shuffle\/on|repeat\/(all|one))$/.test(n)&&(t!==null&&!t.stuck&&rv.test(t.verb)||e.some((t,n)=>t.idea===`sem`&&e.slice(n+1,n+4).some(e=>/^(misturar|repetir)$/.test(e.idea))));function gv({verb:e,stuck:t},n,r){return t||!dv.test(n)?!1:rv.test(e)?mv.test(n)||r.id===`style.set`&&r.name!==null:!fv.test(n)||pv.test(e)}var _v=`music.play/any music.play/name music.next music.previous music.pause music.resume music.restart music.shuffle/on music.shuffle/off music.repeat/one music.repeat/all music.repeat/off music.what music.library/all music.library/artists music.library/albums volume.set volume/up volume/down volume.mute/on volume.mute/off nav.go nav.nearby nav.start nav.stop nav.fact/time nav.fact/distance nav.fact/arrival nav.fact/next-turn nav.fact/speed-limit nav.fact/radar nav.fact/toll nav.fact/traffic nav.fact/street nav.where nav.voice/off nav.voice/on nav.reroute nav.save reading/speed reading/rpm reading/gear reading/coolant reading/outside reading/voltage reading/instant reading/average reading/range reading/fuel reading/odometer reading/boost reading/intake reading/load reading/oil reading/tyres car.status car.faults car.available spec/model spec/engine spec/power spec/torque spec/gearbox spec/tank spec/trunk spec/size spec/tyres spec/consumption trip.status trip.end trip.name fuel.compare fuel.last fuel.log weather/general weather/rain weather/temperature weather/wind weather.route weather.alerts screen/navigation screen/music screen/video screen/cockpit screen/trips screen/refuel screen/apps screen/settings screen/garage screen.home screen.back app.open display.off display.on style.set/theme style.set/scene style.set/accent style.set/any clock.time clock.date remi.stop remi.bye remi.repeat remi.help voice/louder voice/softer voice/faster voice/slower remi.mute/on remi.mute/off remi.call/off remi.call/on remi.rename-user chat/how-are-you chat/thanks chat/praise chat/greeting chat/who-am-i chat/who chat/complaint chat/love off-topic off-topic/car off-topic/phone unknown`,vv=`de ~ estar que em comum pra essa ser me falar voce agora ter quanto querer poder musica carro eu por qual como meu dar ate parente ver muito @quando fazer para nao saber mais com @artista vai ficar gente trocar precisar @categoria tela abrir som viagem @num voltar tocar e rota aqui ele combustivel ouvir ir ligar pelo @lugar onde rodar chegar todo ? mostrar compensar local video tempo isso voz desligar passar motor ja gps salvar parar deixar tirar obrigado velocidade estrada assunto coisa beleza se objeto bom rua prox tanque repetir nome sera aplicativo lista temperatura escuta km abaixar @casa sim encerrar sem quem chamar silenciar seu denovo amigo volume sair la quehoras quando chuva clima alto marcha pouco pneu artista oi procurar dia @titulo @trabalho levar lugar aumentar alerta consumo album comecar vamos hora algum quantotempo transito baixo destino cade outra cidade cabine alcool maximo anterior corpo medida rapido misturar faltar devagar gastar gostar fechar ultimo aquela mapa comer chega telefone amar preco litro burro modo silencio recente abastecer ano vento elogio exigir distancia usar lado verificar frente caber ajustes frio oleo cor ainda cantar continuar informacao portamalas nada radar media abastecimento pedagio inicio so ou avisar entender potencia fora @app evento mandar radio direcoes luz remi perto forte certo bateria garagem pedir virar sintoma pegar @cor @genero real limite pausar torque quente agua admissao soltar ordem pressao beber normal ar giro curva tema falha bonito tudobem @ordem ~p sistema calor comeco lembrar encher turbo painel ontem compra abasteci enjoar fabrica porlitro cheio cenario historico resposta funcionar aro dentro pronto porhora vir player calcular calar dormir soisso autonomia ajudar preta previsto depois demorar conectar resumo correr fonte qualquer sobre metros defesa escolher visual modelo passada menos pagar viajar diagnostico play cansar acontecer versao vez metade cilindrada @pct nivel fim neblina automatico favorito odometro esquecer noite @tema minimo sol saberes mexer foto gritar socorro perdido policia ultimavez instantaneo acho destaque chance cancelar pular bordo velocimetro escrever quer reiniciar guardachuva recalcular perigo data mes morar aberto visitar criador mistura segundos telainicial tchau errar logo errei esperar equalizador escurecer desculpa demonstracao embora navegar alternativo despedida descansar volante numero saudacao travar baixei brilho internet robo antigo microfone porque tomar recusa quase sempre desmutar aguentar xixi quebrado tutorial moda nenhum estacionei pesquisar mas indiferente carregar injecao durante apresentar nocaminho`,yv=`
!# IRyR¬TÈRÉ]
!% ÆWÉX
!' HUMW°U¾WÁY
!( 1TGU³YÃSÉf
!) 5V8RQTuNxT¤RÉh
!* ¿UÁVÆZÉ[
!+ 5S7K?TxRySÈUÉV
!, '[.T1XBTcRÀW
!- 1S¯U°Y³]ÂUÃTÉV
!. ÅS
!/ KA±W²Z³WºZÁUÈY
!0 ±S´S»S¾YÁ_ÃYÅ[
!2 2X4W´SÉT
!3 ?T@UCVM[NUTVUS]NkUuS°TÆS
!4 #V%R'L(UAN±SÄVÉ]
!5 <WCVnS±L´R»SÉ_
!6 #_'S)T*R8RzVÆR
!7 _S¤SÇT
!8 %N3RGVHSMXORÂbÉU
!9 %R]Zp_Æc
!: BWCWGTNRORkXpZrLvRÆNÉV
!; ³kÃVÉY
!< 3S4ScZzS¢V¤N»RÈ[
!> 'U?U@WUTbT¯[ÉV
!? ÉR
!@ :RVF®SÅVÆWÈYÉ_
!A FRXR£_±LÄaÆWÉa
!B 7RTS¾W¿RÀYÉR
!C ¾RÆUÉS
!D MST]XRlRsS}R´UÉR
!E )YBItRyR±fÉU
!F 'Z>ROWbM±bÉc
!G %R±Y´SÉm
!H 6R±V²[³[¹RÇRÉV
!J %a2U
!K 'fBV¾WÉR
!L OS±VÃ[
!M ÉU
!N 'T;N£b¬VÈIÉY
!P (M;UqR£HÆUÇYÉX
!Q ¦Y©V
!R sUyZzX¢X£RÉU
!S #Z)T6U7R8W9WzVÈR
!T 'I<Wm[nX}T
!U 5Z;IdRÆZÈTÉT
!V (b8N9X¦lÁc
!W #Z'V(R)T*_1Y<EÈJ
!X ÁZÆTÉd
!Y <[>ZFSISJTwS¦HÈV
!Z #R6H;RBULR¦VÉU
![ #a1T4JWR_VcRªSÀZÈW
!] ;UVVdTqSrR~X
!_ )R2S6VºS»S¼UÁZ
!a :L<e>UBRKRMR²d
!b 8L9RVSaRyR¼XÁYÈYÉV
!c JRMRsWtT¾gÆT
!d :X
!e 1MBeDUHSUTÆVÉY
!f MSU[mUÇUÉR
!g >R?Y@SJLÁbÉT
!h #W)T/U5]WTtMyS±T»SÇT
!i ÆR
!j aTb[jIySzV¯VÉM
!k pR
!l :VsT«RÆWÉW
!m 'V)T*T{[¦VÈW
!n #R)RAYsdxR¦NÉZ
!o 'S8R¦V±U²SÀWÉU
!p JT£R¶U·S¹WºU
!q >R¨]©Y»f
!r 'f(Tb[jJtYÆRÉW
!s _TaTbReSfTxK|TÇU
!t ?JB[mWtHvM±]Éd
!u 8L<X>[ya¦K´S
!v *N2SWV{S~U£SÁmÈM
!w )R*U.T;XHU]NtW±Z
!x %U±q
!z ±R¿U
!{ 6M7NMbSVmSÇb
!| ;R@TwR¦N
!} )I*G7N³T¾TÆ]ÈSÉ[
!~ #Y'X;S_SqL£S³U¹G¾YÉZ
!¢ _R¾_¿Y
!¤ 7J¦L«MÄTÆYÇSÉb
!¥ KR«N¾RÀVÉX
!¦ CRGTJXKW¦KÅMÉS
!§ 'iBT²Y
!¨ ;TV_qS¦JÇW
!© .S/W0W>BKL³bÉJ
!ª 1UÀLÂeÃ_ÆM
!¬ +H7G¢Z£S¦VÃTÆX
!® #X,U/RzX¦SÆX
!¯ %KPWbTukÇZÉM
!° »f¼_ÁVÄaÈMÉW
!± @fM]UX
!² 7]PRVRµ]
!³ :YLR¤I¦HÆUÉU
!´ 6S7UHR_RªR±UÀV
!µ >R?BRVUWV[nc²SÉS
!· %[1SbNÆJÉc
!¸ 1U»]¼cÂ_ÃRÈW
!¹ 8V9ZªK¹TºV
!º %U6H7G£S¦NµX¶Y¹]ºYÆL
!» *R+V9RVJ{M§R³UºRÄRÉS
!¼ oW½]ÀS
!½ 6X7V8Y9U»N
!¾ ?Imc²dÉ[
!¿ ?TBK]RtFvHyRÇTÉZ
!À tT¨J¯fÆX
!Á ANtbÆIÉc
!Â %R<Mt]xY
!Ã sexX¦X´VÈM
!Ä 6[aI¶SÇU
!Å KNO[gWÇZ
!Æ )S8U;S?RTWuS±W¹Y
!Ç ;R]Z
!È #X%M'J1Z3XRKÈXÉV
!É ·S¸RÁkÇN
!Ê <IHd¯NÉj
!Ë ª[¯T°W¾UÀLÁVÉV
!Ì %]4U5Y>SAUÉT
!Í :bLS´RÀY
!Î <h>f?VJTÉS
!Ï #IBMH_KY´SÀJÆWÉY
!Ð 6cqLµVÉY
!Ñ ALxaÇ[ÉR
!Ò 8ETc|cªJÇc
!Ó ']-S/Y4Z
!Ô <eÂNÃLÉU
!Õ #K%Y<Y¾iÉN
!Ö )R;RKM¯a±YÉW
!Ø 1[?W¯TÉS
!Ù )T?IFVKZmWÆNÉU
!Ú 7_µW¶U
!Û 'J)K:W;U<L>Z@UwS¦M±N
!Ý 'd(V+X/N³XºKÉ[
!Þ #G:R;RKVWM«VÆZ
!ß 'I)MaS¦U§N±GÅNÇ_ÉV
!à #N;RVSdWpWqRrR~V
!á %R5]7MCRmY
!â (c:R¦VªSÇT
!ã 6L7X¦J±T¼TÆZÉU
!ä jV¹MÉc
!å ;RKRMS·TÀTÉR
!æ ,U-Y>H¦L
!ç ?[@RVU
!è #SKR¦G¸TÄTÇIÉR
!é Tema~c
!ê #T%R'_ÀZÄ]
!ë ALF_n[sLthÉV
!ì %Z(Y+M5[6L7L
!í (_aR{TÆNÉ_
!î %M8K9N:THRIRJSLRyY¦V
!ï 'I;Y¯JÉX
!ð ?WAVUR±e²_
!ñ #T7R:L;R¬LÆ_ÇNÈc
!ò HJsMÅ_Éb
!ó ;_pRvKÉb
!ô T[hTiUqUrTÇK
!õ FRvMÄaÉX
!÷ 8[IV±Y¹SºVÉS
!ø %W+W9S³UÆTÈX
!ù ;_U[VUrV~T
!ú /M3NnN}W³IÆSÉg
!û v[
!ü #Z±ZÀUÆYÉU
!ý R[aW¾Y¿W
!þ @UDSETKTÆMÉ]
!ÿ OX]XgMpM¬X±L´Z
!Ā .XKXxS²HÇSÉZ
!Ă 'S@RDSFTwS¦SÉR
!ă hTiZ
!Ą £c¦Z
!ą 'N7LPUuYÃKÇTÉ_
!Ć ;S[V
!ć ¬a
!Ĉ ?R@WPRRUUWVU
!ĉ #[1]:N<N
!Ċ #N%S*a<XtY
!ċ 8I|d£f
!Č 7NiT¦JÇ_
!č *U6TJR±]²V¸M
!Ď %RDUxNÇ[
!ď 8ETVlUmT|aÇX
!Đ <JqVrY~Z¦V´T
!đ ;R?JEWK[
!Ē %U+]HNPM¥dºN
!Ė 'S±[³V´W¸S
!ė ec
!Ę ;MKVQXsV¦NµWÉS
!ę ¢N§]½NÆRÈW
!Ě %S*M6J7K;S>N¯KÆTÈWÉa
!ě #L%NbdjKÀSÈ_
!Ĝ #c%V6V7V8YÆV
!ĝ <b>UBaIW³L
!Ğ #G%R?HMLaZ¬TÆ[ÉY
!ğ #R£Y´R¹RºR»XÃTÇK
!Ġ :T;X?W@TJT
!ġ RVaTvR£UµRÇS
!Ģ -UKSPTRR]X¯ZÉS
!ģ ;SR[aS®N
!Ĥ #L8N¤b¦Y
!ĥ ±S³[´[ÄVÈN
!Ħ BaGMITJYsT
!ħ aXÇIÈGÉY
!Ĩ BdDHGJHYJKpNwRÆMÉS
!ĩ aRªU¬a
!Ī #b%X*N2RDSoR§R½S
!ī SVbXÆYÉ]
!Ĭ C]JSMX
!ĭ )a*bÇXÉM
!Į fZ¢L§[ÈN
!į :KPa[TuWÆVÉT
!İ #M:T;U?LPTtUÉ]
!ı Y]
!ĳ ,Y-Y8NIS¾V
!ĵ #N)L6NHMTZÆ[É]
!Ķ -VPRªVºT
!ķ %W6L]UsVÇV
!ĸ N_|W
!Ĺ *HBTIXJUK[±MÉS
!ĺ ªZ®W´V
!Ļ aa¬N´M¿WÆX
!ļ 'NFMKS£T®[½NÀWÆYÈNÉb
!Ľ #M-a/R¾bÉV
!ľ :UVJaIsW°Y±YÈXÉT
!Ŀ :U;W]E©Y±VÆU
!ŀ +L7JaU£R¥SÆ]ÇJÉW
!Ł uXÇZÉU
!ł %U+c/R{M
!ń ;SXT]XrSyYÈM
!Ņ XUdW
!ņ HNWUaTxK|b¦V¨U¬T
!Ň qTrI}V²VÆVÉZ
!ň ÆYÈ]ÉU
!ŉ qerS
!ŋ lY
!Ō Tb
!ō FSKWVUhUxNÉY
!Ŏ #U%UPKQ[uL«[¾NÀI
!ŏ 8HoT}b£g
!Ő )HnI±_²W³a»UÀWÄRÈHÉR
!ő HTRRXRbW´ZÄSÆNÉZ
!Œ kX
!œ #RKWaKÇWÉR
!Ŕ <Y?N_SÉY
!ŕ M]ÉW
!Ŗ [Lt<vJxUÃbÆ_ÉT
!ŗ )Zzb¦Y»K
!ř IT±[¹SÉX
!Ś #S%R;W¯M²cÆTÉW
!ś ±V²Z¿KÄXÉN
!Ŝ Ua
!ŝ HT´Z¿XÄXÈS
!Ş %S£R¦L¨X©UªYÉZ
!ş ?X¯bÈW
!Š #L:RDT²_´MÉ_
!š ?UtVÃMÄRÉa
!Ţ bf´W
!Ť )MJR¸eÉ[
!ť #W*M0N>GzK{SÆTÉV
!ū £S®_ÄNÇN
!ŭ (WRMUNtMuK}[¦aÉU
!Ů 7X¹XÉ[
!Ű #[>VsX¯NÉR
!ű ab§X
!Ų #X*b
!ų :S;YÉc
!ŵ £f
!Ŷ +X.SqV³VÉX
!ŷ 5e6L7MVX
!Ź 5]CMpU£L
!ż ;NFNs[wZ
!Ž galTÇY
!ž #jÆ_ÉL
!ſ 8MWRÇe
!Ɓ :RtR¦KªZ¯U²VÀHÁUÉ[
!Ƃ §YªZ«V
!ƃ 5e6LMLÆaÉL
!Ƅ #M%VPNQNsauKÆ[
!ƅ ©NÆ]ÉV
!Ƈ 7N«UÈZÉd
!ƈ >M¶bÉX
!Ɖ :Z;[ÈY
!Ɗ %VH_ÈL
!Ƌ ´MÆYÈY
!ƌ %Uqb
!ƍ SW
!Ƒ >U¦JÇc
!ƒ 'e)NÉR
!Ɠ +J;L|c¦WÃUÆX
!Ɣ |b¦W¬X
!ƕ #L%T¹bÆV
!Ƙ tZÃJÉ_
!ƚ x_
!ƛ °e
!Ɯ VN}Z~W
!Ɲ Ã_ÆRÉT
!ƞ sSyU¬NÆYÉW
!ƣ ¥Z
!Ƥ mV¦L²a¿HÉW
!ƥ 2LKW_MaYÄbÉ[
!Ʀ 'T;XpN²c¿NÇUÉW
!ƨ ;L±]ÉX
!Ʃ _XÆe
!ƫ 'M¿m
!Ƭ b_£h
!ƭ :T²_ÃNÉc
!Ư #SKhsH¾MÉV
!ư ²b¹U¿I
!Ʊ :N²fÉR
!Ʋ )G;XuNÆVÇaÉS
!ƴ Á]
!Ƶ *bF[ÉZ
!ƶ %X2_£X
!Ʒ £e
!Ƹ bM£LÆaÇNÈTÉX
!ƹ ÃbÆ[
!ƺ #d%XªU
!ƻ »c¼d
!ƾ ±e²ZÄRÉL
!ǀ #Z%N.TzN¼YÁLÉN
!ǁ 9b
!ǃ ;hÉZ
!ǅ ´l
## 2R3M9NCNDRJSPMYR¤RºNÉT
#% %W2T:SdHeKfGÆSÉR
#' 8METFTHRISPLQVRSVRZMqNvS¨S¶R¾K
#( #L1U2M4L5RVRaMcReTjNzSºUÄT
#) .N/R2L5R?MVXhMtNuUwRÆNÉY
#* %V:U[L]LbSÃSÆR
#, #V'N+L>ZFRKRoRuWyNÆM
#- -M/R@NGUISXN[ScNdS§R¯M°R½U
#. 9S>VKT[RgRzR¤T³R»ZÅW
#/ GNIXJNnU£X±b·S¸R¹]ÃN
#0 ÀYÃWÄWÅV
#1 #RGWQWShkRsMwR«S¯[
#2 %W;SeXjM
#3 CRMThXiWmM}S~R·MÇL
#4 %R8R;UpN¬N®S¼RÁN
#5 'M)R*T6R7R;R<R{N§TªM³U
#6 )T1V7Nz]¦K´TÆY
#7 TRjSxM
#9 #T.T/MISySªS¯N
#: 3W4JVNpRsRuR¢SÆR
#; GRPMQXuN³W´R¾SÂUÉM
#< #V:SRMVNcTgSsJ§NÉR
#> -H6T>[BLI]
#? %T-R0TQSXU[TySzU~RÆS
#@ #W%U*T2T:T;I<NVL]LjN£ZÇZ
#A BRFRMTOTVR[SuR
#C :SmR°a½T
#G 1R3N>N?R@TORZS]SwR
#H #W%L-X;M>[yM²T
#J %U2S
#L 0S¹MºX»S¾X
#M %[1M2SdS°N»RÆMÈZÉL
#N [R}R¤MªS«T¬]ÄMÈT
#P 'J(N*MJLaMrTÈUÉU
#Q >RaM£W¥T¦V¬T®W
#S #S%U)Z9L±MÆ]ÉW
#T #S+M>T?V@LTJmS|K¦S
#U (F*N+[?NATjR¯UÆ[
#V +L9Y:]ºV
#W )[*S
#X FNKRMSºS¾LÁSÉX
#Y 8J?WDTIUJWxMÈN
#] 6NTTqRxL~S§M
#_ #U'UnN²XºT»T
#a %M:_>XKXnNÈRÉN
#d 4R;S>R?N@SERsYwR¾MÆTÉR
#e %N*Y1JpN£SÃWÆWÉH
#f %N)Xk[mR{L¾Z
#g :N;VAWKRÉX
#i %R+SYRyT¯N
#k [SÅTÇN
#l *MFNRN«TÆSÉZ
#m 'S1M7M{W¦SÅNÉS
#n %JxVÆN
#p 7NI_JYxN·R¸S¹LºLÄR
#s NTPRXTZR[RaTxN|T
#u HUxM¦K
#v n]tTÁN
#{ C[DVMJSNTLmXÇG
#| %R?V@SCVDS¦JÄNÉS
#} 2T4R7N¾MÈTÉS
#¤ %R2S:M;U[J]LaL¤N«N¬KÀUÆRÇJ
#¥ ¾Y¿i
#¦ CTQU¦KÅLÉT
#§ 'M;NDRÆZÉH
#¨ 2NaNhVxL¦N§NÇU
#© 0_¦L
#¬ £U¥U§MªR«R¬R®T
#® 'X2UjMkNzIÉ[
#³ @TJNLUjNmTtNwT¤I¦I´KÆUÉS
#· 1Z3Y±MÃNÉV
#¹ #N9WJYºZ
#º %RRLzN|N¶S¸SÀMÄV
#½ %J5bÉL
#Â #N%RxW«R
#Å É]
#Ç aSkX
#È #U%S'K2U4SRJ¾NÆIÉT
#Ì 1K7N¬NÉW
#Í *M@TFNLTwT
#Ï :UHLLZ²KÉL
#Ò SNlV|WÃN
#Ù Kf¦L
#Þ %T2R4N:SKT®N
#à %N?NVSq[rS
#â %M;N]RªWÇV
#ã ¼]ÆRÇ_ÉM
#ä %RjWÆM
#æ -W
#î #N8N9K>UHNIVJWxL¦T
#ï /N;VATÆM
#ñ #_:L;W¬NÈEÉT
#÷ #Tº]
#ù VTrS~_©M
#û vT
#ā 3NBRMROSVRWSYRsR
#Ă *L]UaR¦SÉW
#Ć ;XaV¼N
#Č iW
#đ ;TmN±NÉU
#Ē %T+c:L{N¥I
#Ě %S7NFMKNsL«LÉV
#Ğ %UaM¬TÆ]ÉW
#ğ %S1N¹YºW¾S
#ģ RVaU²N
#Ĥ #L¦U«T
#Ī #N2SRM§TÆTÉV
#Ĭ 2MJSM[ÆV
#İ +MPV¥M¿NÆV
#ı ¾N
#ķ ]WsW
#ŀ £Y¥W¬T®U´T
#ł %U+WaN¬N
#ņ )NaVxL¦V¬XÉS
#ŋ lR
#Ŏ #M%W2S4T¤N
#Ő ±VÀXÄV
#ř IL±Gºc
#ť #Z*M2VzM{V
#ũ MNSNxTÈN
#Ə ¬[
%# MR|UÀWÆS
%% %]2T:W§VÆVÉR
%' 7EHUORPK_RaM¬U¶RÆTÉX
%( #M3_@RFJ¬M±_ÆNÈVÉU
%) #J%T2T:SF_VVxRyDÆR
%* %TaR£UÆXÇXÈS
%+ §S´VÆWÇUÈW
%, .R1RBVKSnWÀcÆV
%- 2R:NHYaRbb£I¯R°RÉX
%. %UÁUÅkÇS
%/ ³R¸T¹XºS¾MÆEÈSÉU
%0 2L¸VºR¾SÆNÉd
%1 %U:RBUFRHTORS[§T¬U½NÆJÈV
%2 3];SZS§NÆVÉM
%3 @UMSTVjSÆMÉN
%4 'W,M-T:A>S¹TºJ»SÉ]
%5 (R2_CRURnS¨L³S¸S»R¼LÉN
%6 #R%L'W(S)R*R+T0R7SzR§ZÉJ
%7 ;SgR¤TÇ]ÉY
%8 %R2K3Y4R:NHUMNNT[RmNxM}T±L»S¼SÂRÆHÈN
%9 #V'N(R+S.M/S5R:NHNoSpRsNyT¬i
%; 1N?NGTPNTRVTdRuTwRºTÆK
%< 1N3R4R7T;JeSgSzR{R}R¢T£S¤RÂRÇVÈUÉN
%> 1R2[?S@TsS
%? ?SHRUSZRcRwR¢NÀSÈRÉI
%@ 6J:N®TÅTÆUÉT
%B %S7_TXZYÀWÉW
%C :W;RFRtRuVÆTÉU
%D %R'M6RQRRRxR¦R§TªT¶RÆSÉM
%E ;H>RtT¦R²N½RÆRÈ_ÉJ
%F >]´M½TÆNÉS
%H 'K6M:J;XFR¸S¹UÆTÇRÉR
%I #Y.M0RDUpY¦[§L¸RÀN
%J cSeR§N©TÅSÆUÉW
%K 'S:I?RRSÉ[
%L 1S7R@TDRWSjN{SªU±N»UÉU
%M (L1N;SCRHXtKwTxM£R²L¼SÆKÈNÉT
%N :L;TLKOS®T
%P *N;NrRÆSÇa
%Q (L¢R¨R©g®S¹S
%S #M9RJSÈXÉa
%U %U:TÆKÈ[ÉV
%X %Z2S±NÁJÆT
%Y :M>M?RIXsNyRÈaÉM
%Z /L2T3SBWxT£V½MÆJÉW
%[ *GKTOSÀfÉV
%_ )S+N.S6[³NºR¼TÁT
%a 7S:M>UETMTSNwT
%b JSaS|MÁUÇNÉ[
%c JTKS¬[´N¿RÈR
%d %]1N:MÆUÈR
%h #U.N/U0S1M3S8R;LISWSyS£X±NÁMÄLÆLÉ[
%i 7SRNVRnR©VÆXÇMÈT
%m %L'R)N{M§aÈZ
%n 1S:HmRsEwYxUÉU
%o £XÀZÄKÆUÉU
%z (M:RaS¦N¬R¿b
%{ MKme·SÆJ
%~ #T%U,L;L£XÄRÆK
%¢ :XZS_RaRdTªR«R±RµS
%¤ )Nt[±LÆbÉI
%¥ #L%T;MTS¿SÀRÉS
%» %VVM§R©TÉZ
%¿ 6K:N;SERÉc
%ĭ )I{NÇa
%Ŀ :Z>S@RªNÆNÉL
%ű %La@§c
&#( 2TbT
&#) §R
&#+ ERÉN
&#, +W0T1REUbUnRyL|MÇT
&#. ¹R
&#/ ÃS
&#2 HR[LtLxSyM¢M
&#3 ÆR
&#4 ¬T
&#5 bR½R
&#6 3R
&#8 DNmR§NÈV
&#9 %V:VJXoUyN
&#: ¬N°VÆU
&#< sM©N
&#@ vR©M
&#A 2SRR
&#B %S'T6L?RGR[SvS¿KÅW
&#D 7NaT¶R
&#E 'JIVJK¶R¸L
&#F :NAHIXaUoN«R¬T®T¯M²TÅG
&#G ÆH
&#H %U+N-R4R>V?RmL
&#K DRGLJSVMmLwS{S|R}U~S¤S¥V
&#L ;RERGSYSaSsMvSºT¼X
&#M %R2SCMKR»RÆNÈU
&#N EJLU«RÉS
&#O ¬S
&#Q yR
&#S %R)SISJRyMÈSÉU
&#T +M?S@LTJnS|L¦T
&#V :UJU{S}R¤S¥S
&#W %W'U)U+WPNtM§S«LºM
&#X ?RGS
&#Y *N8K:S?SDRITJT
&#[ %L+YDL]NaHcTfUjTlT{NÆT
&#_ %T'T4L9SJSsS²U»XÀMÅL
&#a >VKU]MnN¤S
&#b #T/TJ[RMVV©SºRÆN
&#c )U+RDSMReRxU~R¯N
&#e *W1J[NpN|T~S¢RÃSÆTÇM
&#f %R)T4L?RQSTRkT~M¾TÈM
&#h %T0RIVWT_RzM|M»R
&#j 1RqL|S}R~T£SÆN
&#l ;R?RRNvN
&#m 1N7N
&#n #U%J?VxT
&#o 0T6RbW¦T³T
&#p JRyM¦N¸RÃNÄTÆT
&#q %NIaxNyJzN|M¦M¨R©U¼NÆRÇT
&#r (S)VCSaUpS}T¤S¯S
&#s XRxN
&#t 0T?GmZ±M²S¾SÆU
&#u HSJTxN¦K
&#v 2ULUnSrWtTyL}X~M
&#w *T0R>S]L¯L¶J¹S»RÈNÉX
&#x /R5R{R|S~S¬T®T±X
&#y *SIY©UÈS
&#z 0R@NDRORPRQRyR¦R¶T·SºTÅLÇL
&#{ CRDS_NvR·R¸S
&#| ;T?V@SCTDS¦JÄNÉT
&#£ 'R-R2TGNJSLRnStN|R¦S°N¶R
&#¤ %U;R[K]MiS¤M«R¬MÀSÈS
&#¦ :SIUQRyN¦KÅMÆM
&#§ #G%M'T4N;V[U
&#¨ PSaLhWxL¦N§N
&#© 0X¦N
&#ª 6MGSJSTMoR
&#« 2S9R:S[R_UÆNÉM
&#® ,R-L¢S
&#¯ ONQRYS[RsJÇR
&#° (R;RISTRYRaS
&#± %N@]lRvS
&#´ 8S?NHU[RwS¦Y±RÀN
&#µ %R+N;GRJ[M]LqLr[|NÉ]
&#¶ )R.R0M9R:MHUUT
&#· 1S3W§R±MÆR
&#¹ %T+M9UIUTFxMªMº[¼MÇT
&#º %RRMzN|N£SÀMÄS
&#» %R(U*S+L0M:SELJRqM©TºTÅNÆNÉV
&#½ #N5TµT¶VÆNÉW
&#¾ ,M0S9R>UFKQNtHxTzK~L¤N¨L©TÉT
&#¿ :W@LFRURmV«SÉM
&#À m_tV
&#Á +N/R[TtS
&#Å gTÉZ
&#Æ %R)S6V
&#Ç ÉR
&#É 2RCRLRZRfRjRxR·R¼T
&#Ê GNTM]I§SÈT
&#Ë %WAS¯RÆTÈK
&#Î >VDHmMuS}R~R¤SÉR
&#Ï :VLT«T²JÃN
&#Õ #X%U;TKS{R¦M
&#Ö %W;SASIW[T]R²LÆS
&#Ø :M?SmSÆX
&#Ù KbsN¦L
&#Û ;U>TINoXyL¦F¨L©MÉH
&#Ý #T%_1L3M;L£U©N®SÉU
&#á mSuT
&#ä ;MiRjVkS
&#æ -_¦M
&#ç 'MDSURVUqMÆW
&#é ERMN_K
&#ê aNvN|L¬S®T¹NºT¼MÅT
&#ë iNtM{M}N~N£M¦UÇZÉS
&#î #N8N9K>TIVJVxL¦T
&#ñ #Z+M8M:LxS
&#ó 6NqR
&#ô qS·NÇL
&#ö -U/W0M8RKRyU£W©L
&#÷ #Xº]
&#ø *U+T2S©SºVÄRÅN
&#û ÉR
&#ü 1TENRH}J±NÀWÉV
&#ý +LRRZVvS
&#ā GTPSRRTSWS[SÄKÉN
&#Ă *L]T¦RÉX
&#Ć ¯N¼N
&#ċ HNmUnM|U
&#Č (NiT¦M
&#Ď ;NDU
&#ď TRlXmSÇS
&#đ ;TmN±NÉT
&#Ē %U+Y:MPM¢H
&#ė eR
&#Ę ,XKRQS¿N
&#Ě %T7N;TFMoSsL«L´N½VÆS
&#ě %T4MBLI_¦N«NÀL
&#Ĝ FLKIÆYÇLÉZ
&#ĝ >TIYyM¦M
&#Ğ 7NRLVV[L¨T©T¬RÆTÉT
&#ğ %S9N¶W¹VºXÀSÉK
&#Ġ 'M;R?L@SDU
&#ġ RJtJuTvMxWzN|MÆRÉZ
&#Ĥ #N:N¦RÇcÉL
&#ĥ uT´aÉL
&#ħ PJ[K]Na_tNuN¦NÇN
&#Ĭ 2NJRMVpR¾MÆT
&#Į %M
&#Ĳ %U+T4M<R>MÇXÉJ
&#ĳ ,Y4MIb
&#Ĵ MNXU[U
&#Ķ ETQT[RqN
&#ĺ ªS
&#Ļ %S+L_NaT¬NÆRÉU
&#Ŀ %N;NDLEKV[[M}RÉ[
&#ŀ *LFM£V¥U¬S®SÃRÉR
&#Ń %N;NÆNÈY
&#ń :L;J]LrTÆNÉW
&#ņ )NaUxL¦V¬WÉR
&#Ň %V:NuMvL|NÈSÉT
&#Ŋ ©L¬R®U±U
&#ŋ lVÃN
&#ŏ VL}S~W
&#Ő »RÀXÄV
&#œ :NCWKRMNPJVNaLÇ[
&#Ŗ dTsRÆJÉT
&#Ş #M%S2T¦K©h
&#Š #N;TEKwYÁM
&#ţ _XmU{N}LÆSÈL
&#ť *M2RzJ{TÆW
&#Ũ jZ
&#ũ MNSNxTÈN
&#Ū |K¤KªS«Y¬T®VÇMÉS
&#ū £R®V
&#Ŭ cRÆL
&#ű %Lab§S
&#ź VV[S
&#Ż #T%R:RnXsRÆNÉR
&#Ə ¬_
&#ƙ >LEV¦MÆS
&%Ŀ %W2S:V>RUUVTªNÆK
&'% #S
&'( OS°V
&'+ :RxR¦S
&'- MSOMaSgS
&'. XR
&'/ ÆM
&'0 µW¶S¾SÁW
&'2 2R:Y;R@RAUHNJRmXnNsNzM¨M±R¾MÆMÇNÈNÉN
&'3 M_
&'4 yR±TÆN
&'5 <R±U¹N
&'6 #T6Y7UHNzWÇN
&'8 HSOR
&'9 #R%R(V1LVL{T§NªV¬S
&': @RGVHTMVO[QTgN§NÉN
&'< _T¤RÄN
&'@ ÁJ
&'A yR
&'B MS£R©N¾S¿D
&'D SRTUXRÆH
&'E %S>THMoS¦_±W¶R
&'F *W7UJS©SµV¾LÄM
&'G FRÂR
&'H %R'N)N*Y:R;RFUmNpUÉN
&'K sXuSvRwSzR¥SªR¾G
&'L 6S7Z;UVN±_ÄJÉL
&'M ?RGS
&'N %TFLKR[R¢L¬Y®R
&'O 6R7TATORPRVVkR
&'Q 1S6NHNVL£V¨V
&'S 6X9SMN
&'T 'N>R@MHLmatKwV
&'V (V*J1M9S¦]ÉR
&'W %R(X*T1W6U_N¹NÇNÈJ
&'Y )N?W@LDRFXKTaTtMwR
&'_ %R6W£TµR¹N
&'a :U;MMVmUoS¯MÈJÉS
&'b 7R9RHTRNbWmSÁX
&'c 5NFZJWTUVSsTxS~R·RÆK
&'e 7LHfTMfMpKyRzR{R¦S§TÇM
&'f :S;RMUQR_WoRsNÈT
&'h *L-IFWKRSNaM£U¾S
&'j 1T3TzS~T¤S¥U«T
&'l FWsWvM{M§KÅN
&'m %N*R7M{TÆR
&'n KGQEmRsUtR£S
&'o #S6V7a;E£Y
&'p 6LJUµX¶S·T¸S
&'s 7MFIMJNSPRZU_RaTbU±M
&'t ;N?VmRÈKÉU
&'u 9JHZJTLSyR
&'v :MHNLYWToWrSyM|N£S
&'w %V+N:R>SHM±SÉK
&'z @SHSMSQSVRaR±T¿I
&'{ 6J7KCYvSÇG
&'| ?MFTGVmRwTÄM
&'£ %S;RHNJSZ]yS¾LÉS
&'¤ %UHJ]NÇXÉW
&'¦ GWQT
&'§ *N6L7N;R<MBX«S²MÆU
&'¨ 6K7M;_V[xN
&'ª 6M7MGV±I¾LÄNÉZ
&'« 6T7RVV[RaWoRtN¾MÉU
&'® %S1M3SFUÃNÆJÉ]
&'¯ OLPTQSuR«IÉS
&'± HUSLW]vR
&'´ HSPS£c¨TÉN
&'¶ 9Z;]JVZGaXpN¹LÉR
&'· 1SÁMÃSÉV
&'¹ 9_JV£I¦MÉa
&'º RJµU¶R¾T
&'½ 6UML£NÉW
&'¾ 0S1S9R:WASaZÆN
&'¿ ?YATQXsWuRwR¯K·KÇW
&'À A_¯S
&'Á ?NURVNaWqTrNwY¾MÆLÉS
&'Å 6N7LOa
&'Æ )R6RTXVapN¶R¹SÈN
&'Ç 7L]YaS
&'É ?RIMJSPUQSRRVRXS[R_SsSuR±NµSÁNÉN
&'Ö ATMTWLÆTÉS
&'Ø m[ÉK
&'Ù FSZXÈSÉS
&'å MasL¸Y
&'ç #b?UVYpMÇK
&'é SUTVVJ
&'ë QMsWtVÇRÉR
&'ñ 7TRM¾MÉV
&'ó 6LESPNVNvL
&'ô TSVGqc
&'÷ #SJ[_NÉd
&'û QKvX
&'ý ZRaVvS
&'ÿ %N;NOVpX§R
&'Ă 'JFWaRwWÆZÉN
&'ą PYQRuWÇZÉN
&'Ć 7NPM[UaT
&'č *T9M;K©VÉY
&'Ď 6MDX
&'ď TcVN
&'đ 6M7N@LEX±N
&'Ĕ pR°RÁMÆNÉW
&'Ę 6NQasUtXvW
&'Ğ RM[MaT|L¨V
&'Ġ ?a@T
&'ġ 6YPMRUaVtM|M£T¨N
&'ħ [M]MaXÇMÈIÉS
&'Ĭ 6NCTGNMYpU
&'į PUQVuV
&'Ĵ MN]R_LÉW
&'Ķ ?RESPU_UqNÉR
&'ĸ 6MNW¾N
&'Ľ _U¾UÉU
&'Ō MLSWT[
&'ő %S*MHVXR_ZÉN
&'Ŕ ;M<a_SÉX
&'Ş FN£d¨H©U
&'Ż #U%Z:UVYÉJ
&'ſ WX
&'Ƅ scwT
&'Ɗ H_´K
&(% ÆR
&(- ÃR
&(0 bR
&(2 2S3W[L
&(A aRbT
&(G bW°S´R
&(K #VBSkW¯N°N±M
&(N LROURJ]K¬S¯M´SÄMÉS
&(Q 1TaN~R¢R¨R
&(S )S*S1Z6S9RÀMÆNÉK
&(T @LAR~K
&(V (U/R¤R¦UªT°KÉS
&(W (V1[QM¾M
&(Y <R>RKSaTsM¦NÉL
&(f @RCSk[sNÈ]
&(h #U)T/SvT£T¨S
&(m )R¥N§MÆ[
&(n %R)RMNsR
&(p 7M£RµR¶R¾NÃWÄVÆL
&(v %RHMWRpNqM{U|N~R£W´S
&(y -R8RBNuL~L£K¦U©S»RÆJÈS
&({ 6N7MbWvR¶N·RÆV
&(£ *R;S³SÆUÉN
&(¦ BVG[uN¦N
&(¨ aMp]qR
&(« %UaRsVºRÆN
&(¯ #M%TGMYU[SbX
&(´ 8T<RHR¨V³ZÉW
&(¶ 9UHNKRZNaR¬R±IÈRÉR
&(· %R1R:N|N£R½SÃVÆM
&(¹ 8S9VIRLM~M£U´SÉK
&(º %N8N°MµU¶TºL¾RÃSÄNÆN
&(¾ ,L-T1RmTxNzM¤N¦RºNÄN
&(À AWmU
&(Õ #S*M:T;M<WASKRnT¦MÉJ
&(Ù ÀLÈWÉT
&(å KR·RÀcÃM
&(ñ 7X¾MÆTÉF
&(ø (R/W©R¼UÆR
&(ÿ gXkTpM¬T±L´UÉN
&(Ĝ 5SÆYÉV
&(ğ ±R´TÀSÁRÄbÆN
&(Ħ ;NBSGKÉS
&(ħ aXÄMÉT
&(ī ;MÆY
&(ŀ BL¥R´UÃgÆI
&(Ŗ RNdWvKÉZ
&(ŧ b_sL´S
&(ƌ %Z°N
&)' GWbT
&)( BT
&)+ 8RbS¬RÉM
&), 5X6G7JHVcNhWiNlRoS¬U°V
&)- .M/RBTHR]SlR
&). 7M:R;S
&)/ 2RGRuT¹Y
&)0 2TÆ]
&)2 2RhK¢N
&)3 ?RERQRhRlRqS°SÆR
&)4 5W8R«X¬W¹R
&)5 /R«RºR
&)6 'N5S7MzU§Z«NÇNÈM
&)8 ATGTqR¤R§T
&)9 5RfLÇS
&): BWDSQRTKgMkTlV§MÉL
&)< ~RÉR
&)@ ´M¹RÅNÈR
&)A 2L_RiR¯SÉN
&)B 1UFTHNVS_RuSvRÆU
&)D uR°R
&)E ;]BKzNªR´N¹U
&)F ,]-F>RKVOSbT©X´WÆNÇI
&)G :R°SÆK
&)H 2S3L6R;T
&)K (RVMfLhS§T
&)L 1S6M8TFTINuTyR±S¹T
&)M GToRÆN
&)N 5SOTySzR{R}S¢R¤SªR
&)O +R:[ASJRUSuR¬L²NÅNÉI
&)Q TNyS|S¤R¯T¹W
&)S %Y5R6T8W
&)T ERoTwX}R
&)V +S-L:UzR{R¤UªW
&)W .R§WÉU
&)Y ;TDRESFSwVÇL
&)_ %R-S:K«LÁNÆNÉY
&)a 'N:U?RBSERoRÆK
&)b *X,S5N<NaTbVyX§TªRÆS
&)c (S-L.N/S6S:UBNETFRJSKJbSqU{RªN¾VÁNÆN
&)e :S;XHMLTyS{T¤XÆI
&)f MTTUWRoT§VÆJ
&)h WR~TÁY
&)j FSwR£T¯RÉU
&)l yJ±NÉR
&)m %K*S5N;MzM§X
&)n )RS[wU
&)o *M5Z6K7J¦U©N±NÉU
&)p ITºUÉS
&)r %R(L:XERjR§R
&)s -LNXYS_TbTxM¾NÆM
&)t ?NV_WSÆN
&)u :T<RIRLTyR
&)v #L:U;UFLWSoRyJ|N}NÆ]ÉD
&)w %S:T;RFSUS¹V
&)y @IIViN¦RÆNÉb
&)z )R.S/L5U7J;SHROScNyR|S¬T¿JÆN
&)| ?LlRmRwS
&)£ #N%W)S2G5U;SFN¹SÈMÉJ
&)¤ 5H:R;R@KiNÄNÆU
&)¦ %N{N¦NÅN
&)§ 'LBTURÉT
&)¨ 5N;TpRrT
&)© .X/S
&)ª :M¦MÉZ
&)« )R2R5R[SaNbLuVÅNÆN
&)® %R2U4RFU«M
&)¯ QUYSÇT
&)° %R.M/R8NVRuR§R¬S¹S¼RÇMÉN
&)± ;LHTTWUTaL|L
&)´ %aFRwS¦V«L
&)¶ IXKSU_ÉR
&)¹ 8SIU¹V
&)º %VHKÉ]
&)½ 6RÉW
&)¾ %T0R1REUqWxSÆJÉS
&)¿ 6VBMaN«L¹N
&)À A]¯U
&)Á ;[sMtIwXÆHÉS
&)Å OX
&)É .M/S5U8N?RHSJSSUuS¯R¹T
&)Ê #N%THUwUyJ|N§T
&)Î ;S_NaT¤R
&)Ï #L;W>M§JÃXÇZÈV
&)Õ :S;SARwR
&)Ö ÆUÉU
&)Ø ?YmRÆS
&)Ù #N)V8NsN«MÈX
&)á %T5T7NHNÇUÉN
&)æ ,_
&)é 5MESrT}R
&)ì 5_6N7N}T~KÆVÉM
&)î %M:THULR
&)ô VSlT
&)÷ 8TJR¹T
&)ā FS_XuSwSÉL
&)Ă %LFR]TsM¦RÉR
&)Č iRtMÇNÉW
&)Ĕ ;JBUUUaYÁMÆN
&)Ě ?WENÉT
&)Ĝ #S%W5UHM
&)Ĥ %N:NjT«d¬N
&)Ĩ :V;TBNDI
&)ī SarT~MÆR
&)ĳ -V_V
&)ņ WVaYbRÆLÇN
&)ť #U2M¬NÆ]
&)ŭ :];MtLuK}SÉR
&)ů :WESqXrSÉI
&)ŷ 5R7NVS
&)ż sSwZÉM
&*' aVsR¨S¿S
&*( ÆR
&*) 6U9LBK©N
&*, URbRnS
&*- bT½T
&*. _RÄSÈU
&*/ XRaR£S·UÆV
&*0 ¿RÂWÃXÄRÅS
&*2 FSKS´UÁ[ÅU
&*3 STUYXSeRgJ}RÆY
&*4 %V®R¯S´L¹RÈV
&*5 CR_WtSÆIÉN
&*6 %T'T0R7RzVÆYÉN
&*8 )RDI½SÅN
&*9 #S%V,R.R:Y«T¯XÉM
&*: 3S4T;F@MHRVNeIhRpRxS|MÂSÆb
&*< ÇL
&*> tRµUÆSÈT
&*@ %T7S¢SºRÁLÇR
&*A AT]R¯U
&*B AUFRQT©M·U¿ZÁRÃMÇMÉT
&*D +NXRaVªR¯R¹RÆW
&*E :RÉV
&*F -S0R®T²S³U½TÇK
&*G 3RFSORSRaRbRsStUuSvRÂM
&*H +S0S:U;JCRKT¶I·R»UÆR
&*K ATsVtY
&*L .NPNsYuT£V©U¹R»R
&*M %T-R7SAWDKzR¦NÃM
&*N >SRMzU}S¤T®[½SÆM
&*O _]~R´J¹RÈU
&*Q §T¨[©Y®a¯R
&*S #R*S6Y7U9Y
&*T nRo[}Y
&*V *S+RzT}R~T¤TºcÆM
&*W %Z{K§S
&*X %RARDR¯R
&*Y >UFatNÆMÉS
&*[ 1R?NDNPL]MeRjRkRxK«KÆRÈTÉT
&*_ #S%X3S6VµVÁC
&*a A_KUÆNÈT
&*b MMaU©VªNÆUÈZÉN
&*c %T-M9RFTVLbS´N½N¾RÆWÈR
&*e ;[DSyRzR{R~WÆNÉV
&*f #TFRMTSMTSUMoRxS}R¾[ÇRÈM
&*h #N,T2S8TWSzM¨T»T¾SÁNÉU
&*j ySzS|W¯XÆW
&*l @RoR½T
&*m %N{]§U
&*n 1T>N?TASQLsSwSÆN
&*o 0R7RAMbT£U®TÆRÉS
&*q IR¨W©S¹SÉR
&*r OMjUzS{S}R¢R¤RªTÆU
&*s NRZWaReR|Y¾KÉS
&*t ?LnZ¯UÆS
&*u HdyZ
&*v oUyM£d
&*w 0R;YPL±NÉU
&*x .T/N5SzRªT±T
&*y )N0T8R9M>RJT}N£R¦KÉR
&*z %SoTyU{S|S§S©R¿S
&*| @SDKFXÉT
&*£ %Y9S;TANpRtM½R
&*¤ %XiV{N¤N«SÄM
&*¦ :X@SFUyMÆK
&*§ :VERÃNÆTÉU
&*¨ ;N@JPTUZVLqSrT
&*ª oZ½XÃR
&*« %R6R[SaUiVsStVÆNÉM
&*® ,VFXKWzYÆLÈLÉH
&*¯ P]YUbWnNÇMÉR
&*° %TKR£[ÃMÆL
&*± HRMMWRmWvT|MÆM
&*´ %RHV£_©NªS«N®N±N²RÉS
&*µ ;MRL[NnZ¢MÉW
&*¶ #S;RHXINyM¬U±M¹SÇHÈNÉX
&*· tL{K½TÃNÆWÈR
&*º %S6L7NHMtMuKzN£X¨NµV¶SÈR
&*» %U*R9[DKUNpN©RºM
&*½ 5S6X9cÉM
&*¾ ERyM{N£TÈSÉZ
&*¿ AKQWiSsXuSwRyVÃM
&*À :NAV¯CÆ]
&*Á ;XrN¼XÀNÅNÆ[
&*Æ )R7TVT¹MÉc
&*Ç ;FkSÉ[
&*É *T9MVRsR§T©SÈYÉK
&*Ê %VHNtRÆS
&*Ë ;IASsT¯[°N½N¿LÁSÆS
&*Î DGMLyTzS{R|R}T¢R¤VÉZ
&*Ï %L:R;UKNÃUÉW
&*Ò bVlU|V¾MÉM
&*Õ %XAZÆU
&*Ö ?TAUVK[T±MÆ]ÉN
&*Ø 'M1a:NÄN
&*Ù FNKWZLsN¾NÉZ
&*Û ?TsLwRÉZ
&*Ý #T+SKU¢N©N®X³SÆM
&*ã %Z7V;L|M±SÇWÈSÉM
&*ä b[¿MÃGÆR
&*å KY·R¸SÆMÉV
&*ë nYt[¦M¯N
&*î :TAMyZ£MÉM
&*ñ 7SxTÉS
&*ó 6M;TETPLbVÆRÉR
&*ö -NbLyS£HªRÆeÇHÉN
&*ø 9VRL©TÉb
&*Č i]ÇW
&*Ě %T;UoTsM«N´N½Y
&*ě ;NbRxS¦NÈX
&*Ğ ¨W©M¬VÆI
&*ħ ;VaItNÉW
&*Ĩ >NANBTFUÈT
&*ī ETmSÆXÈEÉS
&*Ŀ %U:K;L>UDLMMUM[N©Z
&+( 2R´V
&+- ?RlRoS
&+0 ´SÉM
&+2 4R;U@RES³S
&+3 :ICRESlT
&+: ;NBTbRtRuR
&+A 1R
&+G 1S:LÆN
&+K yTzU§SªT
&+N %V5RzRªU¬S½U
&+O :RVS|R
&+Q ¥U¦R
&+S 5TzaÉL
&+T ?R_SoUwT
&+V +R:RKRªT
&+W (T+S2U:VHNsMvMÇT
&+Y >RaSÆL
&+f #W%S4NCSÇRÉK
&+h #R/T2R5S;N
&+m (V+SzM{R¥I§R
&+n :G?RsUwS
&+v 1MMNyN±NÉU
&+y 8T9S:TyN|L£U¤J¦W»SÈS
&+£ 'R)R:U>S¬S³R´S
&+¦ <N@RFUyN
&+§ BS«R
&+¨ ?J@MUWV]
&+© >N
&+« (LsTzR¢R¦R§S«R
&+´ 8SPS_RsRª_±V
&+¶ UTpMtVÉZ
&+· %R:N£S½RÆIÉS
&+¹ %S8W9RJSnRxMÈL
&+º ;NHKµS¶SÈVÉY
&+¾ ,N-S9S:RETtRxS~N¦SªNºL
&+Á /WJRqS¼VÆM
&+Ê %V'L:M;VaR«MÆK
&+Õ 'UESzMÈD
&+Ø :G;R?VUW
&+Ù FUKSZSÈTÉK
&+ñ #L%SxUÈR
&+ā DRMSYRsT
&+Ħ ;NBUJX
&+ī bSmTrSÆIÈYÉM
&+Ű #R:X>TERRNsS
&,% KRÀT
&,' 6U@MKUOLmR~S¬UÉR
&,( 1THTcSgR£S°R
&,+ CSvR°NÀMÇRÈK
&,. mR
&,/ 1SCRGR´NÆT
&,0 'R+R,T.R>RgSkRÂNÄI
&,2 1VeUjSÆN
&,3 CRSTuK
&,4 %M'V+V.S
&,5 'S0R7RCSoR¦TÄN
&,6 'R+R1W?KÆT
&,8 %R'S)S,R6RBW}TÀJ
&,9 +V.XdSuM¥MªVÆR
&,: 1[CTHTTMaRcTjXkRÂM
&,< +R,S7U>MLT¦R®N
&,@ +R,S6RBRIVcSjRuN°R
&,A ,R8RBRDSHRSRcSvRzN£L
&,B 'U.RFJTV¬S¿LÀSÉU
&,D 'RXLlToN¦R¨N
&,E )S.N0T>VnUtVÆSÇW
&,F '_0S«R´UÄTÇM
&,G BTCTGTdSgRuS|NÆJ
&,H #S%NÉ]
&,K %R.Z7VETFSUSkUmMoRtS¾NÉM
&,L 0S6[CSDTLRsRª[
&,M *R1R7UbScNtM}SªS¬TÆNÉU
&,N 'YKR«R¬W®R
&,O ,S0VGRdS¹VÄN
&,Q ¦Z¨WÉV
&,S 1_5S8T
&,T #R+M>SARmSoU~JÀM
&,V (T+THKLM¦SªTÉV
&,W 'X.c1W6R
&,Y )N>X@JERFSKUÄNÅN
&,_ 'R+V.W0U3N
&,a .S:NB]UR
&,b *X.b/JaY
&,c 5R>SFXKLaSoNqM¨N¬V¿NÃWÆM
&,e )M*S;RDWGNILLTUS£X¯NÆT
&,f TRWSkU}U¾N
&,h .U/TvRÉU
&,j CTcVmXzN|MÆRÉS
&,l oTÆ_ÉS
&,m 'R)R*V+T{M¦UÀN
&,n 'L.T1TmUÉV
&,o 0T¬Y®MÀNÉL
&,p )N1MIa±NÃb
&,r 'U.VERtT{M
&,s dVeR
&,t %K'f0SWStM±M¿KÉR
&,v LToWÆTÈ<
&,w )Y0VnUoJ
&,y '].K0W8SIT
&,z +R0UBRGRTSnRªR¿N
&,{ CWGLMKSaÆR
&,| 'KCRDTETGYÉR
&,£ ,T.R7R8S>SGRyN
&,¤ 'MiS²NÈTÉX
&,¦ *KCVDRGUKS¦NÉS
&,¨ @NUZhSÆNÇN
&,© .d
&,ª 1_GUÃR
&,« KRsW}RªR´R
&,® /Y>MF_KW¦N
&,± HWlSmS}V
&,´ <b>KdUªW±NÆM
&,¶ #R(W)M.U9N¬WÉG
&,· .I1_ÃV
&,¹ nX£WÉ[
&,½ 6W7R8TÀMÉJ
&,¾ KYÆNÉT
&,É )T.THSoStR±R
&,Ï BML[¬R
&,Ù FJKbPW_L
&,Ý #Z'A*K+]1JBLKVÉY
&,ä jSÉZ
&,ê 1S9MKRªR«R¬RÀTÂNÄMÆS
&,ë nXÇKÈT
&,ñ #I%N»NÈLÉg
&,ó b_mVuM£JÆS
&,Ē +a<N¥H
&,ē .a
&,Ĝ 6V7XÆf
&,Ğ a]¨T
&,Ħ B[HLLLÉW
&,ŀ 'N7MÀNÃXÉM
&,Ő 'G(L±G³HÉh
&,Ŷ 'V+R.U¬WÆN
&,ž #LÆWÉY
&-0 |KÀVÃV
&-2 %R3_UVsM¯TÄNÆM
&-A bR£N¥R°S
&-K %R'LCN]TsTuR{N§SÅN
&-N #NKU[S¬X¯M´R
&-S 1fÉW
&-T :K@NoS~NÉU
&-W %T+T1YQMÉU
&-h #V%L8RWTvR£VÉS
&-m ¦RÆYÉY
&-n #R?RwR¯N±NÉR
&-p 1M6M7N£UµS¶RÃc
&-{ aNmU
&-« )R*N<SANUSVNsS|R£R³SÃM
&-¯ 7LsNuR«JÉS
&-´ [RªR±L²a³]ÀLÃNÉS
&-¹ JSLM~M£Z´UÉY
&-º %V£R¾WÃUÄJÉV
&-ì VMqT}S~N³SÃNÉR
&-Ņ dd
&.% HUÆS
&.( GS¼R
&.- gR¯R
&.0 ÂSÄRÅV
&.2 3UvR
&.3 OM
&.4 %U,T8R¼V½RÁC
&.5 -RdR¼T
&.6 #R)R1TzS±N
&.9 %S/S:S§R¬RÆW
&.: ~N
&.< MR{R~R¢SÈM
&.@ 8RÁHÇI
&.A #U
&.B vR·U¹R¿TÁ_
&.E (R0R<J>RHL¥R¶[¹X»V½RÆR
&.F -S<L>R¶S¹R»X½V
&.K %RHMRVaKiStSuSvR|R¯M¾NÆN
&.N #NLVoR«X®V½S
&.O >RCS]R_T£T¶U
&.Q ¤R¨X©UªR®R¯T
&.S #W1R6R8T9S
&.T ?RASmUoT}R
&.V #N%S(RJY¢R¥SºT¼W
&.W %S(S*T,YsNÆR
&.Y <V?SFT
&._ ¼UÁZ
&.c -N5TJR±N´M¾K¿SÉR
&.e BTDTHSzR¢R¦S
&.f TR¾]ÇT
&.h ,U/R2S8RWS£U¬S¾U
&.j ¥S§I
&.m )RHMzN¦TÆ[
&.n ?UsRwR£S
&.p 7NJR¹SºWÃR
&.r (U:RJSbRpRuNÈNÉ[
&.s FMZS[RfRxNÆL
&.v WRÈIÉU
&.w %N/L;R<LHM¹YºN»[¼NÁL
&.y )S0S9S:S>RKW£S¤N¦RÈV
&.z -R§R±R´R»R¿V
&.{ CVMTvRÆJ
&.£ 'R>RDLJV¨R³S¹S»U¼RÁMÆM
&.¤ )K6N:N;SiU«NÆTÈRÉR
&.¦ %R'N+N;SBRDSFRGWÅNÆN
&.¨ 2NVRhV
&.© 0T<MBVJKÉZ
&.ª GXHLJKÆXÈLÉN
&.« %M2R<RJRrRsWtRuR³T
&.¯ YRuT
&.´ PRTRVU[S_TdR¦T
&.¶ 9UEMJSKRpNÉV
&.· ;NÂTÆRÈ[ÉB
&.¾ -R>RmTrSsNtKxR£S©SªM
&.À HNnNtS¯WÉT
&.Á /SASDKJYaRnNxN¼S
&.Æ 7S;RTRVRuV¹VÈR
&.Ç ]ZkR
&.É #V%S2SHRVT{N§R±M³NºR
&.Ê #SH]yKÆU
&.Õ %S<SwTÆ]ÉN
&.Ø %N:L<N?VmR¯S
&.Ù FTZR³IÆEÉ]
&.ä VM]HbThWjSÃNÉM
&.ì #L%VVLqX}S~MÆS
&.ñ :N;RÆ]ÈR
&.ÿ ]LdRkU§M¬S´V
&.ā ?RFRQRTRYRsR
&.č 6SbRtN²S³S¼MÄLÉV
&.Ď É[
&.Ĕ %N:NgRpRÁMÆNÉV
&.ė eWÆM
&.Ĵ XT[R]SÉM
&.Ɩ %SBLÅ_ÉN
&/% ±R·RÉR
&/( ³R´T
&/+ 'M1RÆR
&/- GR
&/0 ³V·SÃS
&/2 )S2WARsRtMvRÆM
&/3 ONÉV
&/4 IUJR³N¹VºW
&/5 'K³S´SºZ
&/6 #L)R1Y2X´U
&/9 %R+L7RdTpTqR¯S
&/: ;SPRcRpTÆJÉN
&/< 2T3UMRWSXR¦MºS
&/@ WRXR¦N²L
&/A 2N4RGRMR[SaS³R
&/B 6G7HµS¶R·T¸R¹U
&/D IUlR´NÈZ
&/E HMIRJJnT¢N±W¹_ÆN
&/F IW¹bÄRÆL
&/G ´RÃN
&/H ³XµU¶V·V
&/K %NGLJ[RTtRvS¯LÆM
&/L CROSQRRRVRYR[RsS£[±MºU
&/M mR£U°SÉX
&/N £eªM®N´T
&/O ?R]SwN±R¹Y
&/S )U1R7RÈZÉI
&/T ERmUnYwV|M±E
&/V JUºfÉT
&/W 1Y´Y
&/Y ERFSIWJZwR±N´RºN
&/_ 2S3SIZµW¹M¼N
&/a BSHNÈV
&/b <MHRJYVTxM¹MÉM
&/c ARDRERJRNRgNsRtS¯R¸S¹UÆK
&/e ;UHUJZÃLÉR
&/f QSTRaRkRÈZÉN
&/h %S'M2UWU£S¬M±S³XÁXÉN
&/j 2R3RASFS]RaTbRwR~N´R
&/n sV¾N
&/o 'L_S³aÃMÄSÆMÈS
&/p JT²NµN¶M¹RºS
&/s NSPRbRxNÆM
&/t ?MPR[TpRtT¯RÆJÈSÉT
&/u <NHRJc
&/v £bÆJÈJÉS
&/w IVnW±W¹X
&/z JSWS¯R²a¿;
&/{ MS_N·Y¸WÆM
&/£ JS¦KÈRÉU
&/¦ BRIXJg±KÆN
&/¨ 2MVW
&/« IRsS¹VÉN
&/¶ JW¹i
&/· 3R:N;N½YÃf
&/¹ IJJW¹KºW
&/¿ ?R@SQT]RvRwSÃN
&/À ATnNtT¯T
&/Á qR³M´N¼VÆNÉY
&/Æ 6M7M¸Z¹a¾L
&/É WRkRvR±S·T¹UºR
&/Ö ARIRtT¯V¾M
&/å ·d¸YºLÆM
&/ñ 7T¾NÆ[ÉI
&/÷ 8LJX±KºUÉM
&/ø ³dºWÉM
&/č JWsNtN±I¹SÆNÈRÉU
&/Ď DV
&/ē ¹VºNÉZ
&/ė eXÆL
&/Ę µc
&/ğ µU·SºV
&/ġ sNtNvTxRµd
&/ś ;L±R²I¹WÈIÉ[
&/ŧ _XsS³SÃ[
&/Ů 7N¹]Éa
&/ů :SÈYÉY
&0% µSÀX
&0V ¦TÉT
&0p IR
&1# qR
&1% %S:RÆL
&1' FSSTuT
&1( BTpV³T
&1) :SBITRrSwR
&1* %S9S;USRaNÆJ
&1+ BSÁUÈT
&1, 'V8SBHCS´RÇVÉR
&1- BW
&1. HT
&1/ BRXR¯UºSÆM
&10 )RrS§S±SÃNÈM
&12 2T]SaSsT
&13 Sf
&14 %T@R
&15 <S±S²XºS¼S
&16 %R)R*R1U7S8UÀN
&17 )N;RPRSTUSZRdRÇSÈS
&18 %WBSHSpRÉN
&19 %RpUrV§S¬V
&1: 9JHRMR[SqR¯UÉS
&1; FS_VuR
&1< 7RnS¦M½RÉS
&1> %T;T¯TÁTÉS
&1? <UmXuM
&1@ %RBRÉR
&1A FRWR
&1B %Y'RvVÉK
&1D *LBWSWrRuTÆNÈV
&1E %N)U:T>WBUCMuSÇVÈU
&1F -U6RITbR´SÉV
&1G @SHRSSXR¯S
&1H %R'U)N-R6R9N;TCR±R
&1I *R9V;R>RVLWSpU~T¨R
&1K :T_TsV²[
&1L @RMT¹W
&1M %SHSMSsR
&1N FMKRLVªR«V¬R®R
&1O ¼R
&1Q |R¦U©T
&1S )U6S7R8S9U
&1T #R?TmRnSsNwR
&1V *U9TJRºRÉX
&1W #R%V1SÉL
&1X 9R;S@SBRKUQRVRWRXR
&1Y )L<U>]?R¦J
&1Z ;RQTtN¨SÉZ
&1[ #SHJORSV_R
&1] ;RVWhRqRxL
&1_ 'UBNIR¼VÁW
&1a ;R<]BTmR²N
&1b 9Y<WVSfN§W©V
&1c @NBUSS¯N±G²_¼RÉN
&1e BcHYÉW
&1f %UCRMT§V
&1g AWURpNtMwT
&1h #X)T0R8USNWV¬U±RÉN
&1j 3N;RRRsS
&1k ;S<TMRrSuRÆN
&1m )V*V+R{T¦RÉN
&1n ?VAR¯N
&1o 8ZbR²U³Z
&1q )T0S8Y>X
&1s PSZRÇT
&1t mU¯R±S¼V
&1u )N>YHU¦L´R
&1v %SoUpNrW}S
&1w /L0T;W
&1x ,R/R;RTN|R¢R¥R¬TÆLÉT
&1y )V8Z>T£R
&1z BRDTHSNSOTmMrT©S¯S¿LÇM
&1{ %MCRMU·S
&1| %NCRDRFS
&1~ #UXRkRmRzN
&1¢ @RBRuT¬S
&1£ 1M8RGSVMrRtNxS¹S¼RÁN
&1¥ %MATVRtT³SÀM
&1¦ %N*L:R;MBLCRQRrSyNºN
&1§ :R;RBTÆN
&1¨ *MVVpSrS~N
&1ª GWSN½Y
&1« )R*S6RnNtNuSwR¤R¦R¬S²NµM
&1¯ QTSMuS
&1° 8T;R<S>R@SVM¬S¯R
&1± S]TRmS
&1´ 8S>N?RHUMRPR±R
&1µ ;[>TVKnT
&1· 1R½XÃJÆLÉc
&1¸ 1M;JGS§W»UÈT
&1¼ ;NCRJMxR´L½SÉW
&1½ 8R9WÉZ
&1¾ KRrXyN{N¦S²X
&1¿ %L<SANQVwT
&1Â tZ
&1Ã sYtT
&1Ä BSMSPSSSÉN
&1Å OZ
&1Æ (U)S;SANuR¹UÉS
&1Ç ]Z
&1È 1]
&1É ZRaTrTsSyS~R£S¶R
&1Î #M%U:R<S>R±NÉU
&1Ñ VTx_
&1Ò Sg
&1Ô %L<YaMfN§Y
&1Õ :R;X<ZÉM
&1Ö %R;S¯Y
&1Ù FaKS¦N
&1Ú %N7SPRSSmN¶W
&1Û )L8N>V?S@TnNÉN
&1à ;UqWrW
&1á CVMNuW
&1é SZVMmU
&1û v]
&1Ā BT²M¹MÉ_
&1ā VRXSuR
&1Ć [[
&1Ď DXFN
&1ď Ta¾N
&1đ EZ
&1Ģ -S@RVR
&1ģ R_
&1Ħ BYÉT
&1ĵ S_¦L
&1Ķ %M-S?S@RQS
&1ĸ NU
&1Ĺ *MISKTÉS
&1Ŝ U_
&2% 2WxTÅR
&20 2RgRpNÁHÅVÆKÉR
&2A %SDRsRyTÆL
&2K #T%K:MsRvS¦R±KÆRÈR
&2N 'R;TFMRJVN[D]K{R¢NªR¬R®RÉ]
&2T <V?WmIsMwU}R
&2V :TKTwR¥R¦TºTÉL
&2W #T%V2VdNÇM
&2h #U5RFLKTWW
&2m (T;N{dÆWÉR
&2Ù FRKR
&2û ;MvRÉT
&3% @UERSWdMiSmRÆ[
&3( ?T@RMUTReRmR
&3- CSkRlRmR°R
&30 5N}TÃZÉZ
&32 4RVRjSÆU
&34 #N?SÆL
&3A _N°R
&3G ~N
&3K ?SANET]XhRiVu[vRÆSÈN
&3T ?ZmZ}RÆK
&3f MTU[WSmV}S
&3h SLWX~U
&3v Wi|JÁM
&3{ MIS[mY
&3£ CRhV~S
&3¦ :N?R@UCREVQSÆJ
&3¨ @LURh]
&3¯ MNQUSMuW«KÇS
&3¾ EWVNq_ÆYÈK
&3ì ?NVNqc}Y~L
&3Ď DW
&3Į fY
&3Ŀ @SCMUXV[}WÉG
&3Ņ XX
&3Ű :NEfÆJÉN
&3ƌ MNqa~N
&4% %U:S§U¬SÆK
&4- %ROS_R±SÆJ
&40 *REL¹SºU
&42 2R8RtNyRÆN
&4A yR|R}R§R
&4G ÆN
&4K #R;LRS_RÉ]
&4N :S£V¬S
&4S 5T8WÀM
&4T %R.S?SwS}X
&4V 9X:S¢R¿NÃN
&4W #T*V-R2R¾MÆV
&4Y FRy]¦N
&4f #TMR}V§SÀNÉV
&4h #R,V.U1M3SWRyW¨W
&4m +W{X
&4n %LtR}L±N
&4p JS£S®Iº[
&4v %RLSpNrYtR}S
&4y )R0R8U>S£LÆL
&4£ #S1M:SGSKS
&4¦ 6N;M>U@RCR
&4¨ ;NVTrU
&4« #N%S(R*N9SARzS³N
&4¯ BNYR±L
&4´ 6R8U¦RÉ]
&4¶ 'K(Z8YANEN±]ÈN
&4¹ %S8WIT£VÈM
&4º %N+N¹Rºa
&4ì #J(Z+K;N~X
&4ø #N(S+Z{L©SºR¼RÉT
&4ÿ fMgRpR§]
&4ā 3NFSGRWR|N
&4ē .S4R8L;W¹Y½S
&4ĺ ªU¬H®WÄN
&5% %U
&5( 2S3R5RCTbT´W
&5+ #R§SÁM
&5- 'S(R;R<RjR¹M½UÃMÄL
&50 2N
&52 %S2N;TDSFLURZS[MsRwM£SºV
&53 <MC_UVfRlV
&54 -T
&59 #R%UdV¾N
&5: 2V3V¢T¬TÆM
&5A FR
&5G 3T>RCSPRUSbSlSrNtR¼M
&5K 'T;RRSVNoRySzR
&5N 'U;S|L¢M¬S
&5O :R;TNTPSVM§SºR¼RÁN
&5Q §R¨T®R
&5S 6R7SzSÆN
&5T <V?NoRwR}R
&5V 9TJS
&5W #S%R*bVN{NÅNÉN
&5Y *I8L:T<UIRºM
&5f CVPUURÉN
&5h #V,U5T¨R²N»S
&5m )V*X§R
&5p £R®N·SºT
&5v %T*MoStSwNÁN
&5y )S-R8TIR~L£N¤N¦T
&5{ <JC]·S
&5£ *R+N9UºRÉT
&5¦ ;SJSKTQRºM
&5¨ #M%T*MUTrU
&5© /S³X
&5« 2MÀN
&5´ 7T?LwR£R¨NªR±X³RÉV
&5¶ )S8W;MJRUXtTºL
&5½ %R*N5T9T
&5¾ ,M-R/N0S9UtRyL~N¦S²XºKÆN
&5Á ]YnM´MÉV
&5Æ %R)R6V7T;R¶T
&5å C_·VºL
&5ø *T>M³X¼WÁN
&5ÿ dYpM§S«R¬Y
&5Ĳ #R*]4N5L{U
&5ŕ CaMK
&6% %T,U0S2T7RzSÀV
&6( *R1U2UÀY
&6+ 'R+S7M8SzV¢NÀNÈM
&6- 1aÉZ
&60 %SÀMÆV
&62 %R2YDL
&63 #K1R2a
&64 #U%R/KzV«NÀM
&65 #R)R6S´R¼NÉN
&69 #U%R,TDL§SÈI
&6: 1i2]
&6@ #V'S5R
&6A .N/T1S2XFNz[
&6E )X+T-W0T5W6M;NzX¯MÆM
&6F 'Y)U*W-T6ZÉH
&6G #L1_2Z3R
&6K )Jzc
&6N 'qzRÆN
&6O 8R9SzVÆN
&6Q zr
&6V (e*e+T¥M
&6W .S¥K§R
&6_ #U'J0X2T6T¢N«M
&6c #R*a5S¼NÆN
&6e %SHMzn
&6h /T2[zL
&6r 'g(S
&6v %S2SÆg
&6w %N(N)a*Y-VzR
&6y 'X)a.N0V8UÆR
&6z #T'R(R0S2R6R¿N
&6£ 'R(S)R.N/U1S2XFM
&6§ 'e*L
&6© .[/W
&6ª 1p6L7M
&6« #V(L/R6S8TzS
&6¶ (W)c.T8MÇMÉM
&6· #H%R1a3dÆN
&6Æ )T6R7V8W±H
&6Ê #e%V¹M
&6Õ #X%X'R
&6Ý %S'W+V1M3M
&6ø #N%d(L*R+U2S
&6ĭ )d2M¯N
&6Ĳ #R*_ÀN
&6ŭ #N(e
&6ƒ '_ÆT
&6Ɨ +i
&7# xN
&7% TWaWbU«VÉR
&7' -J<I_UaSbR
&7( CMbYcWgVkR
&7) VRxK«S
&7* ;WFSaStS|S¤XÆR
&7+ tW|S¤U
&7, #ScVgTkR¬N
&7- 8NTSXEdSgRlR
&7. PRTRZRdSfRgTkR|R«R
&7/ PRWSZR_aaR´RÃN
&70 #R8SbSkRrR¤S
&72 FXaReRjVxEÆW
&73 WWeSjV
&74 2R;XcR¤_«T
&75 aRbVdSfRlTtZ¨S
&76 #[%W2dzG
&78 ;RFRHNRRSSjR´VÆR
&79 #TpVrT|T«Y
&7: PRcUjTÈL
&7; ZS]R_i¤R
&7< XNcR¤V«R
&7> :M?T_UbUtV
&7@ aShR|R®R
&7A PRRTWS_V¤V
&7B FYTWZR_V
&7D HNQSTR_RlV
&7E )I|R¤X´RÃSÇbÉI
&7G <MWRZRbU
&7H UR·KÆb
&7I #NaWdSÈN
&7K _VkWtM¤Y¾JÆY
&7L PUSNTSUTWRZU¤V
&7M #N3TPTcTjNrN¤TÄNÉW
&7N ¤Y¦N«a®TÉT
&7O OL_U|R¤RÆTÉN
&7Q ¤p«L
&7S #_%R9Mz[ÉM
&7X PSTUUSWSZS¨S
&7[ RN]NdNrMÆNÉd
&7] dbrS
&7a :N;ZAJMTURtM¤VÉN
&7b #]VLaKbZdLmVsN§VÁMÇ[
&7c MSZRlRqM´RÆK
&7e ;VAN|R¤UÃMÆf
&7f WY_VkV§S
&7g :K;[ANFSUWÆJÉK
&7h WS_g
&7j MSTSZSbUcTjK|T£R¤e
&7k eS¦N§RÆYÇT
&7l ;f?T«[ÉM
&7s dkÇU
&7t PXWZ¯KÆV
&7v MNWW´XÆU
&7x ;R¤]«XÆV
&7z 6N?RPRTVWR¤R«R¿K
&7{ 6NMgSU_M·H¸NÆUÇZ
&7| @NTWWM_W±N
&7~ SNTRZR_SaR
&7£ 8S;RVXZX¤SÉL
&7¤ aUiR¦NÆLÇ_
&7¨ VThXjNrLÉT
&7« #S2S8R_TbMdM
&7¯ Ps_M
&7° #T2MUR_WaTjS¦NÆNÇM
&7± HNSNW[lR
&7´ MRSNZR_ad]
&7¹ 8Y9KÉc
&7¿ ;_US«RÆH
&7Å ga
&7Ç k]
&7É 8SPRTSZR_TfTjS|R¾M
&7Ï ;WdR«cÉJ
&7Ò TalU
&7Þ ?RHLTVWM«X
&7ä jj
&7é STTb
&7ó Æo
&7ý RVZbaT
&7ÿ dRgRkT«RÉN
&7ā PTRTTS_f
&7ą PbuBÇVÉL
&7Ć ;SPN[[aS
&7ċ |Z
&7ė ea
&7ħ ;SPN[Ma_ÉL
&7Į fa
&7į PaÇ[
&7Ļ ;Ra[
&7Ľ _h¾I
&7ŋ lX
&7Ō WN
&7Ţ bf
&7ţ ;N_g
&7ŧ _XbUÃL
&7Ũ jY
&7Ŭ cX
&7ŵ ci
&7Ÿ dd
&8% HR±S
&8+ LRdS
&8- <NMRpR½UÂTÄT
&8. <NFNTRÂR
&8/ )RFNMRsI¢J£R¦NªN±R´UÃMÄR
&80 6R:RÅR
&82 2T3S4RÆL
&83 3R4SMRmT
&85 ;SMMUSsMxL²LºNÃL
&86 /L´T
&89 %UKMmNyR{R
&8: 3UBWÆS
&8< *N7SGRTRjSqU{R|R¢SÃM
&8@ %R:M?NMRqSrRwRyR|R¥R±RºN½R¾NÅNÈM
&8A 4RTNsMyRÉR
&8B #N%R'W7M;RCSJVVSpNµR
&8D ;EBRCMMNTRmR}UÂNÉR
&8E )U:R?SIVbN|R¢M¥T´R¶NÃM
&8F ENKR´M½S
&8H #U%M2R3NKL
&8K BR_RwTxRzN|R
&8L FJIRm[{S£V»SÆR
&8M BRLRrNÉW
&8N KR£T¤RªM´V
&8O ?SBSTSVT±M³NÈWÉT
&8Q ANaN£R©R®R¯T¿M
&8T ER_R}U´R½S
&8V #N*R:ZBNJR¥S¦TÃMÈM
&8W %U-TKN´X¾MÅKÉL
&8_ %U,S:LBM¸S»R
&8a %R'N)RÈR
&8b :N;N<TyNªS´TÈNÉ]
&8c )R:R@NTSnR}W¦N
&8e ;RHRLR
&8f mV}SÈU
&8j 1T3L|T}Z
&8l KR«R±N½SÉR
&8o )U8SALHK£U¨N³NÆNÉW
&8r %W6M:T;SJT{SÉV
&8t ;M?R@MtS}R~R±M
&8v %SHJLUpNqMyN{U~R£S
&8w HVtT»UÆT
&8y )S*RBMIRºN»R¼NÆW
&8z ,S8RBSCNJRmRrRtR~R©S´M»S¿N
&8£ JTKTVS¥R¾N
&8¤ :V;TaT¯R±KÉS
&8¨ :NÉV
&8± HVSNTS
&8´ %N6U<R@SCTHSuN±TÉH
&8· 3RÂa
&8¾ %S9RmSxLºKÉT
&8¿ :S;]<S?V@RyYÆI
&8À AUmWÆM
&8Á ;TARBRURVKqStNwRxL±M¼SÆMÉS
&8É ;R@RANMRPRURmR~RªN±T
&8Î %R:VDJMM_NaUÉS
&8Ö #NAVCRIRTN
&8Ø %NFLmYqV
&8ê #V%RvN|LÅSÉS
&8ô MLSNTRqVÆT
&8Ā )NBYQTÃNÉL
&8ě %TBKIXÈR
&8ĥ ?NbIsM¢MªL±W´RÄWÈS
&8Ħ BRGNIV
&8Ń HNxNÆTÉb
&8Ň %Y:N;NaLqR{N}W
&9% %X,S:U§Y¬YÇV
&9( #R%RKNp_
&9+ #T'R+R5RÆL
&9- #S%R1MpVqUªUÅK
&90 TKrS|T§R½RÂNÅJÆN
&92 #V%W(R2N7R:M;XDLVJpIqR{M£R
&93 ]cqU
&94 #R,S-S8N;]IR¬T
&9A #S5RLNpUyU£S´S
&9G %ZpVqS¯RÆN
&9O #R+R/S;dTNÆN
&9Q THyRzV|Y}R~V£V¤S¥V®S
&9S #U(N5XJRºM
&9T #Y%LmN}T¬N´TÉN
&9W #J%R'L(Y+Y,R1LHM
&9Y :YJ]xLyU
&9h #W,V/R8V¬SÉS
&9m 'T5NzK{Z§V«NÆN
&9p %M'NJZyN£_®K
&9£ #S5R£R´SÆV
&9¨ VKp_rUÉV
&9© .[/f
&9« %RTNoR|SÅM
&9¶ ,Z-H:N;JIWJMUZrNÇL
&9¹ 8[IR
&9½ 5Z
&9ì %V(]+K5T
&9÷ 8cIWÉL
&9ø %a+W
&9Ĝ #ZHMÆV
&9ī rYÆYÉJ
&9ĺ #Iª[
&9Ŧ #W%KdV
&:% 3THSeEfNkSÆ]
&:( 1R3TBTERFRVTYS]SgN
&:0 3VaSbWgR´XÉU
&:2 3W4UdV§N¬S´XÉU
&:4 ASHSVNcRhSÂN
&:A gRhRpS
&:G kRÆL
&:K BYCM]Lk[uTÉK
&:T @HTGmbqNwR}U
&:Y :VDTESsNwS
&:f CRkd
&:m {M§MÆk
&:n ?UmTwSxR¯G
&:{ MRaMmUuLÆS
&:¦ @SBUCVGXQUuN
&:¨ hYpVrI
&:¯ OMQRgJsLuU«H
&:å :TÆZ
&:ì ;Mqa}U³WÆL
&:ÿ OU]KkY¬T¿N
&:Į fcÆR
&:Ņ XVdM
&:ŵ cc¢L
&;# 2LERQRTTtSÆR
&;% FU´RÆ]
&;' _R±R¾R
&;( _SrL´T¾RÂRÆN
&;) %R:RBNdSyR¢L£R¹RÉN
&;* %SsW¾ZÆU
&;+ /NFRuS|S³T´V½TÂMÆH
&;, )SGTKSLRmTsR£R
&;- sT³Y
&;. ?RORVRWSÂT
&;/ OR³W´S
&;0 ´S¾XÂT
&;2 'R6R7S³RÆH
&;4 7N8R:MwRyR
&;5 LS_R±X³T´WºVÆJ
&;6 'R1Y2H8RzR£L´U
&;8 :TINdU~K£R´XÂVÆT
&;9 ;NL_dVmN{N¢N´V½TÂN
&;< #MMYmR´VÉN
&;> )S6R@RMTPS]R³SÆK
&;@ 1RGRIRvRwRÆSÉM
&;A 'RVMyT|R~S¤R
&;B FX¶S¾MÆMÉU
&;D 1R:TPSdRrKªI´TÆW
&;E 'N(R)T0SBNVNªM±R½WÆSÉN
&;F %R,R>RªR®R³L´WµS
&;G *M:TWTYR
&;H #T1N6R:T}R³LµS·R¸S¹R
&;K _RsTuRwR¾Z
&;L 1S8NsUxR±R
&;M #R2MNR±N´UÆMÉT
&;N 'VmL{R¢N¬S®S´V½X
&;O %S'S1RWRyN§T®T³NÉN
&;Q VNyR{R¨S©R¬RÉN
&;T mdsKwW¦R´U
&;W #U%TÇMÉM
&;X 1SNRVR
&;Y >R?UwSyR
&;[ 1SK[_]ÀLÆLÉM
&;a :W;S<RmVwUÆM
&;c %R5SINJSsY~R´R¾I
&;f FRTR_SsR~L
&;k LUMRQSRVSSTMVS[SsRÃR
&;l :T>NFUoSsZwM´NÉN
&;n KLQLmMsSwR
&;o 7R8TFJ®S±S´WÆIÉX
&;r %S'V:MKUªSÆW
&;s _d¾N
&;v LVoUrK´_
&;w )W0R>U{M±RÆYÉI
&;y 'R)L8T|L¤L¦TÆ[
&;z 'N(S+SMSmSuT{R£R²N´S
&;{ CTMVmNvU
&;| 1HFW
&;£ 1T{NÃSÆS
&;¦ (M1MCSGWQT¦N
&;§ :RBT{N«S²L
&;¨ Vd
&;ª 1TGSÀJ
&;¯ OKPRQUuS«I
&;° (R<RMRTSVLYR~R¢N¦S©SºR
&;º £X¾b
&;Å O]ÉT
&;Ç ]_
&;É 1TGRQRZR_SsS³N¾X
&;Ë QNs_¾W
&;Ò SS_N
&;Ù FXKTÉR
&;Û LXwZ
&;ý ¾X
&;ÿ VKdU«R´c
&;Ć [U
&;Ę ;RsW
&;Ĵ [R]T_M¾N
&;Ņ XV
&;ő aL´hÆU
&;Ţ bC´jÆJ
&<% ÈR
&<( _ScSgRÄN
&<+ )K
&<- ÉS
&<0 *LMRµSÂRÆJ
&<2 :SdRsRuRxR£R
&<3 QRgRjSvRÆT
&<4 zR}R«SÆN
&<5 *M+NHR~R
&<6 (R2T5R7T8SzU«M´S
&<9 #R+RHNLRdM{S¬U
&<: cT}UÂX
&<A :RHRRRzSÉN
&<B %SQSRRTSµSÀMÁW
&<E )S>R¤R¥SªR½VÉK
&<F ;N>RJS»WÈN
&<G ?RHTMTÂVÆMÉN
&<K %S:RARVRnNtRyR¤S
&<N 'UKS|RªR¬S½YÈK
&<O 9N:S<SUR]R¢R¤S
&<Q ¢R¥RÉT
&<S 5R6S7S8SzLÆNÈVÉN
&<T }S
&<V (R*N-N9S~R«S
&<W #]6RHM
&<_ 'S+R£R»W¼SÉM
&<e ~T¢R¤Z
&<f #T%RMUWRÇKÉS
&<j 2R3S4UcSqJ~S¤UÈV
&<m %R'S{T
&<s FMKMPSZS[SdSÆK
&<v oRrT£ZÁN
&<y 'M8S}K£a¨N©RÈU
&<z %R4R7SxRzT¢T±S¿LÈMÉL
&<{ MUmU
&<£ +R;RJNpRxT£S¬RÄNÉM
&<¤ iT{NÄLÈNÉT
&<¦ CRGT{NÆMÉU
&<ª ±K½XÂU
&<« #S*L+R6S:UiRsS£S±N´NÉN
&<· 3R£]ÉK
&<¾ 1NaSrRtSyN|N¦RºTÉV
&<Õ :T<RKSnUÉN
&># 'SITÉM
&>% 6X7T_W¸RÇT
&>' 'R7RJSNS£S
&>( 2SbVÇN
&>) 7T:W¬T
&>, 'R(M*R,R.SCWKTmS£T³MÇL
&>- )T-M2SIRORaRgM³T½VÇR
&>. %SÁVÉT
&>/ 'J[R³S´S¸R
&>0 µSÄNÉL
&>2 %S)R4S:M;RATUS«T
&>3 CSNSUXjSuT
&>4 :U¯S¹T
&>5 )S*R>RCLUSVRuS{N®RµR¼TÁJ
&>6 #W%R'R)S*R/MFN¢M¯KÉN
&>8 4SZRdV³NÉR
&>9 %U'RdXoRtL«R³N
&>: 2SbRqR¢S¯R°S´UÆN
&>< (N¬SÆN
&>@ )R6L7S;TCR]RjNÇMÈU
&>B 7S_N£S¾NÀNÁX
&>D NSUR£R±S´UµRÆK
&>E %M5R>SIU~S§R¯MÆN
&>F 'T6UKR³K¸XÇKÉV
&>G :MARCR_SdR¯S
&>H 6VCVJR
&>K URmMsXtRuTyRzU
&>L 8MHRJRMS©R³M¹T¼VÁL
&>M 1R6S7RER£R«S®S³R¸T
&>N %M:UzR£RÉR
&>O 6N7S;S<SFRdT
&>Q ySzR£R§R¨S´N¹SÄMÈN
&>S )T6T7WFLÀM
&>T <X?TÇF
&>V (S*R9S_M¦TÁNÉU
&>W #W*T.R{N
&>X #N%T)R*S6N;S<SARFNbRjNrS}R¯R½SÇS
&>Y <W¦NÇI
&>[ 9N:MKTTRUYaSjUzMÇV
&>_ +R3R6RµYÁR
&>a CWUXyS
&>b /S<MJRaSbNyS©S³L¼U
&>c )S1S2N9NJSVRaR}RÉN
&>e *R;[LSUU£SÃNÆN
&>f %T)R4LCVUY[R_N
&>h IU_[aNÄHÆMÉZ
&>j TNzS|S}T~T¤T
&>l 6M@UseÃN
&>m *U+S5NzM
&>n )aAUÉY
&>o 1R8R¦T¨R®T
&>q ISxMyM£R¨T©R¬MÆNÇM
&>s _XuNÇV
&>t 'T9R:TmS¯V±R
&>u <a>SHSJRxN¹NÇF
&>w )_;X>XIG
&>x }S¢R¨S®S»M
&>z <UKRRS|R±R³TµR·T¿N
&>| 7N;SCU
&>¤ tZ¯W
&>¨ ;RUUqY
&>© ³i
&>ª oc
&>« A]UXoR¨R´RÉM
&>± <NUU}R
&>¶ (RUUaRtU
&>º 6NuNµX¶TÈWÉJ
&>É 'R)N,RVN]RrN±SÈ[ÉN
&>Ø ;R?[
&>Ē <[
&>ĭ )W>R
&>Ų #Z*Z
&?# XR[RzR|M
&?% ?R¬R
&?' SRtKwWµR¶S
&?( GROR
&?) GRtV
&?* #RaSbRsM¦N²L¿UÃMÉR
&?+ USoSÈS
&?, )R+R.R¨S
&?- [RcT°U²LÂRÄRÆR
&?. ÅT
&?/ lS³RµR¶R·V¸RÆW
&?0 <S¶RºS»S¿RÅTÉS
&?2 2RDTVNtKwR«WÉM
&?3 2S?R@VEUMMmX²H
&?4 -R:R
&?5 3TCS¬R³RºR¼R
&?6 )V*T.U0R1VzT²LÀSÆJ
&?7 ?WSSTSWRcRfRgRlR¤RÇT
&?8 2RqTrR§TÂTÉR
&?9 %S+S,R5S:R|R~R¬V
&?: 3R@RcRgRjUkRmRÂS
&?; :SLRTRmTwU
&?< HS{R}R¤UÂTÈR
&?> )U?R@TFMURtRxS®R½S
&?@ ESHT_SªU¹RÇNÈT
&?A 1RETNSVR[RtMzR{V~RÉK
&?B %T6RARESMVTT¶S·U¿NÀRÄW
&?D #R%R@NSTXSqSsMuU}S~M§S²N
&?E 'R0S:VtTyR¢S¦S²NÈTÉL
&?F *R>U?NKR©R±K³SµR¸T¹V»TÉS
&?G ESMRTNZSfRpRwS¯R
&?H 0R7S²R³S·R¸U
&?I @NDSWS_T¦S³N´R¾RÇS
&?K %TDSETwVyR¦RªS
&?L )R.R8UOS¨U±L¼V¾R
&?M ;N<RCNESFLHSUSÃSÅSÆMÉS
&?N :R[V{R¢MªZ«V®X¯NÆK
&?O .S7RMRTLmR}N~R¢RªS²N¹WÄM
&?Q yUzW}R~S¤M¥U¦R
&?S %M5Y9SIS²M
&?T <S?VoY}R²N
&?V (S9UzS¢T¥SºT¼RÉT
&?X 1R?SAROSPSTSXStL²S
&?Y :Y>R?SFM
&?[ %S:NOSSUUUWRcSmMÉU
&?] UbmS
&?_ %V-S3UµRºU»W¼S
&?a :S;M<LCUETUU
&?b #U,T.S/L9S:R<NJSaT©TªRÆLÇM
&?c *S:T<M>SDRJRSSTRmNwR±S´N¿SÀM
&?e HRU]qW}R~N¦UÁRÉS
&?f :S?RUXWU_R¦NÉR
&?g ;LUVmVnSÈR
&?j 1R3RMRRT}W£R¤U
&?l *N:T?S@REU«R
&?n ?TQMw[
&?t 9R>S[SnT~SÉN
&?z #R)R5U8S?NBRDRJRMRaSwS|R¯S³SÅM
&?| *N:R;S@RDSTTUMÆNÉR
&?¦ >R?R@RCSERGRKNQRuNÆN
&?§ 'L?M@LBTDT[SªR²V¾N
&?¨ @JUahS
&?« 8N;RISURiVuR´N¹R
&?° %R,S5SDRVS©R¯N»N¼RÆL
&?± ;S@XSR²N
&?¸ ;SoT§S¹S½RÂRÃTÈHÉN
&?¿ 6R<Z@UESUSVNtNwX
&?Ã >Nwa
&?Î %N<R?T@NANJT
&?Ð %N(M5dµS
&?Õ :T<UASwRÉK
&?Ø ;W?]qS¯SÄN
&?Û ?[@V
&?é EYTKmUqS
&?ó :KEd~TÆIÉN
&?þ ;S@RDV
&@% %S¿MÁNÈS
&@( :SvR¦LÀM
&@+ )JÆVÈU
&@- EKPRÁLÃTÆT
&@0 ERÁJÃT
&@2 2RxRÅb
&@3 #N2R<MMRÆaÉE
&@4 %T8N:T¢R£R©N
&@5 'N+M-RURnS®R±S·S
&@9 %TTM§TÇF
&@: 3RfR¬M·NÆ]ÉH
&@A %R1R:VRS]ScRsR¢R©MÅM
&@G 2R?REUFRHSOTVR_R¤NÉN
&@K %SHLVRtSuS¤R
&@N KS[R¬R®cÆN
&@O :S<RISUS
&@Q zS¢R¥T¦S©V¹RÉJ
&@S 8SzMÆMÈY
&@V ¢SÉa
&@W %X)T+N-R.S6R´RÉN
&@Y ;U<R>VINÉN
&@f %UCRTRsSÇNÉW
&@p 9N£bµR·RÉL
&@r 'R(S:K{T¯RÉU
&@y 'J8V9TIRyM¦R¨NÆX
&@£ %U+RVRxSÅLÈTÉI
&@¦ GSKR{NÅJ
&@· #M%M1R3T·NÆaÉG
&@¹ 8TIX}N¹RºRÉJ
&@º ´K¶RÄMÈT
&@¾ ESaSrRxRyN|N¦SºTÀNÄMÉS
&A% %S_S~R§TÄU
&A0 YRyS£SÉS
&AT ATwS}]ÉN
&Am +R{Y§NÆT
&B% %T7WZR£TÀTÉU
&B( %S1M6RGMHNpNxL|M}N¨SÆRÈR
&B+ %R6R7S|NÁT
&B- %SHNZSuN¬RÀVÃJÄTÆN
&B0 ¶R¾T¿UÅU
&B2 FVLLVYvV¶SÆT
&B4 %R.N7T?RCRFRMSTRZRpN¿NÉN
&B5 6V7R;UFSGR£R¼KÁV
&B6 %U.S6U7U¿MÀI
&B@ %R6N7RQRZRuS
&BA %RFTGSMRSRtT
&BG 6M7N?UCSMUVRZRpN
&BK %[?ctRvTÄKÆN
&BN %MFLKT¬YÉH
&BO 7V¹h
&BS 6T7R£NÉL
&BW 'T.T7NÉ[
&Bz 6RERMUuR¶R¿a
&B£ %X7RJSPNZSpN
&B¦ 6KCSFSQUÆRÉS
&B´ CRNRVRxS£a©M
&Bº %U¸R
&B½ 6V7S²NÉH
&BÙ 7MZX£MÉW
&Bå MX¸]ÀT
&B÷ #WÉY
&Bû 7NvU
&Bį PWQVuR
&C# qUuTxR
&C% %VtTuTÉV
&C' FRTVaSsSuT¾S
&C( pW°U
&C) *M
&C* sVtRÃNÆUÈRÉR
&C+ 3N:RuRxR«RÇY
&C, 'RBJsVtRuV}U~S
&C- gNÆR
&C. °R½TÈ[
&C/ ZRsTuU°T²T¹S
&C0 tSxM¾XÃKÉb
&C1 BMuS¯N°R½TÆN
&C2 %RWWsWxU{MÈRÉS
&C3 m_uS}U°VÉM
&C4 .R:V;UASsSÈNÉM
&C5 %T)RFRaSqRtV¤M¹R½SÉN
&C6 #J%_'U)T+N.N:NÈMÉM
&C7 ;TMSPRTRWW_UaVpR«S
&C8 ;SrR½XÉR
&C9 %SpSrW¬MÆTÈX
&C: FSORVSgJpV°RÆR
&C; FS_UsU
&C< 7KMTgN«R±N½SÈHÉT
&C> 6N;RsWtUuRÉN
&C? :RBRWUaRtRuS}S²[
&C@ %UARÆLÉR
&CA 3MFRaRtSuS}T¤N°R
&CB %X'T.LFU¾X¿LÉR
&CD 1R;RORWMmRsRuT}S²N
&CE :VoRsSuZ°J½RÆZÉN
&CF ALoN²U¹[½VÉZ
&CG ATsStVuS°WÆK
&CI pXsUtNwMxUªU®MÉW
&CK sZtVÉT
&CL 1SURWSsWuTwUªSÉN
&CM ;T}RÆMÉZ
&CN #NRJ½RÇ_ÉY
&CO ;TtUuR¹YÈJ
&CR sWÆb
&CT 1N:RsJwR½Y
&CX %SORtSuTÆRÇU
&C[ AMUNWTaXªV¯LÆJÉY
&C] mZÉU
&C_ .VsT¹SÆS
&Ca :S;TKR[LtY²NÉS
&Cc )T<NKS±N²_¹RÉN
&Cf FTYR}SÆN
&Ch .UWRrLtIuLÉb
&Cj sWtTuTvS}W
&Ck %R'RARmRpStTuRvS}R²S¾SÆSÈM
&Cl %T+NsS¯MÆVÉR
&Cn s]xTÉM
&Cr 'M.TONtTªS²MÆWÇX
&Cz %S:ROSVRtR²X¿F
&C{ _Mm[uFÆJ
&C} ¾WÆU
&C¥ pUsWtT¾Y¿MÀMÁSÆJÈM
&C« s_tRuUÉM
&C¯ [SnNuc
&C· Æ[ÉT
&Cº %NrN¹R¾VÉU
&C¼ :RTRtR°U±M²NÆJÈMÉX
&CÂ t[
&CÃ sbvS
&CË %TÆU
&CÑ tLx[
&CÕ ¾dÉa
&Cá mTue
&Cû vY
&Cą ud²N
&Cē %_.R²TÉJ
&CĚ ;MÆMÇNÈZÉW
&Cį PJugÉN
&Cň %XÆMÈ[
&Cƃ uh
&D( BWCMmRsV´T
&D+ #RÆRÈU
&D- :RHNOSlT´RÂK
&D. ¯SÆR
&D0 5R´_ÃS
&D2 ;TFRRRTJVSgSlV{U£RÆU
&D3 TTlS}R
&D4 %H+R5R|R¤RÈSÉV
&D5 %N'R*T,R;RQRSLUTlW¢R«R´U
&D6 #T)W.R/NÇN
&D9 /S8RdRpSqV{R|T«TÆL
&D: ;NOTTRWR]TcReSfSkNmVqSÉH
&D< #N*S8RSR_RqR¯S´UÉN
&D@ +MMT_RjNsS§NÆS
&DA CN_VsRySzR
&DB 6R:NFRVRuH±NÆWÉU
&DE 'S)R>T?S@NnSoMªN¶RÆRÈS
&DF 'T6L9RJSaSqR«R±R´EµR¶T½RÄNÆMÉX
&DG ORPS[R]S¯U´TÉT
&DH 6T7R:R;NCRISJS³T´T¹M
&DK %S'RmRsWuVyR
&DL 7R8L9SHRITsS{R¢R¥S±SÆI
&DM #S)T;GCL}TÉU
&DO #R;RPS]R¯S±R¶TÆX
&DQ :N{S|S¢R¹RÆN
&DS #h%N5R
&DT <U}V¥M¦S
&DW #U%R(T*V-T1SÆKÉM
&DY :[?RK_sL
&D_ #S'M+U,R6LµR¸MÆM
&Db #R,R/U9T<SmY¼RÆL
&Dc )N+S?RTVaRyS}N±T¹SÆMÇN
&De qS~N¥RÃKÆTÉT
&Df CRmYsMtR}R
&Dh )T_auLySÉR
&Dn FNMNmSs]tS
&Dp 6N·T¹RºTÆY
&Ds ;R_UmSÇR
&Dt WV[RsN}V±KÆNÉR
&Dw )]:L;UIX¢S
&D« 9R;SKRuZ¬R´M
&D¯ QTSKYRÉN
&D± MZSHTTUTmU
&D· ÂKÃ]ÆR
&DØ _MmUqU
&Dô T_cNlV
&DŌ lV
&E% (N:TIU§RªRÆRÈU
&E( >StR´UÆZ
&E+ (R)R-S>R¦T¯NÈN
&E- :R?RBSCLHMmNoXuV|S}M¥SªN´VÃK
&E0 ,N¥S§R¯M±R´X½SÃNÆG
&E2 'N(S)S0S;TVN¯N±S´T
&E4 )V:R>V~R¤S¥RÃN
&E5 )T;S<N>S{S¥RºS
&E9 (T5YoMªR«S½Z
&E: ;J@VBYCNuSÆWÉM
&E@ >S¤RªRÈW
&EK 'R:VBRyVzT|S~T¤T¥S§TªS
&EN %Z{S¤RªV½W
&EQ (M{S}R¥U
&ES )a5V7LÈU
&ET n[oR¹MÉN
&EV +S:UKUyT¢R¤R¥SªU
&EW %L(S)d:Y;K´T
&EY :S<N>]IY
&Eh )b/J0W»SÉN
&Em (V)[§SÈN
&Ep )NIYJN´R¶N¹X
&Er %V(R)W{N}S§UªS
&Ev :Ln_´VÁN
&E¦ *N:V@TIWJMÆMÈN
&E© 0l
&E« ,N>S|R±S»R¼M
&E´ 'N)bªX±TÉM
&E¹ 8K9Lºc
&E½ 5Z7I
&EÆ )d±Z
&E÷ )N8M±Hºe
&Eŀ ¥XÃWÆFÉN
&F% >T¶R¸[½W
&F( ;MbTqTxM»W
&F+ 6U:M>S¸WÄLÈR
&F- %K'N7T±V½XÄZ
&F0 ±XµX¹UÄZ
&F2 %R9Y;MbSxN²UµRÉT
&F4 'U-R;LEAIVKV¹S»T
&F5 #M0S6W¸_
&F@ )M-S;NIR¬R¸RÄMÇN
&FA AJJTOR©U¯M¸RÉ[
&FG ±K´aÄRÉV
&FN >SOUªR®R±[²H
&FO 7RIVJJ±]²S¶T
&FQ bR©V¬R®SÈM
&FS 'W6R9fÄNÈR
&FW *f±NÉT
&FY )N>XIXÉT
&F_ )U,S6]ISµU»Z
&Fc MMaUb]¨M¹R½N
&Fh %M±U»ZÉN
&Fp ISµS¹XºKÄW
&Fr 'RKUÉT
&Fz OR±W²[¿H
&F© 0[³T
&Fª 1LGNoN½RÄIÉX
&Fº %LµR¹]ºIÄR
&F¾ 9bÉS
&FÊ 'EKabN§T±MÆM
&FØ ?KqYÄNÉ_
&Fĳ %N,f-C
&FĿ (M±dÈS
&FŐ ³J»ZÀMÄaÉR
&Fś ±S²U´N¹RÄTÉN
&G% BRHRaRÆR
&G- GR¯R
&G0 ÂT
&G2 2VgRsVtNxSÆN
&GA FTGTNTVSqS
&GK ARRU_SmRtWÉG
&GT ?TATTNmVwT|N}IÆN
&Gn ?RARwR
&G{ %NCUMR
&G¨ URVUhS
&G¯ BN±L
&H% %W-S;T>V£R·S¹R
&H( #RpS´RÆT
&H+ :R>SCUFRpR»R¼N
&H- 2R3L;RpStS´R»RÉR
&H. 6RKVªR¯N·S
&H0 -SUR´T¹S»R
&H2 3NDUKbªSÉY
&H3 :N;Y?N@UU]
&H4 )S,N£S³M
&H5 6SCU±UºM
&H6 %S'W)V*KÉK
&H9 #U+S6VKMPN£RÇZ
&H: ;ZKLpUªRÆS
&H< 7R;R>RJS}]ÉM
&H@ )NµR¶R¹RÆW
&HA 'R2M@T
&HE :U;F<N>YKN»U
&HF -R>[¹UÉR
&HO -R0V>T±S»R
&HQ %N£a¨K©N
&HS %N6c7S¸L
&HT ?VmM}]
&HW #W*V+T:U;M
&HY %M:W;I>W
&H_ )ZIT»S
&Hc :X@UKFÆVÉL
&Hf %SCWUZ·NÇV
&Hz -S6UKN²[¿DÄNÈN
&H§ ;VpN
&H© /L0b
&H« %R7SKRiM³N¹SÉV
&H½ 6j¸NÈN
&HÆ 6U·U
&Hå CUKWªM·ZÆS
&Hø %]ÉN
&I# %R*SHRIUVVaMtKxU
&I% #V%RpS¦TªZÈS
&I' #S;RVTbTtMuHwR´SÂSÇW
&I( >SUUWN_RaRpYrN¦S³N´TÆT
&I) *MUVaRsWvT¦S
&I* %V9UDSHS_RaT´TÇLÉS
&I+ %T9SFK_RdRwU®S´VÉH
&I, *S.M0R7U>TCNUS{N´LÉV
&I- %U>SoM}M¦M±U´RÄKÇS
&I. #W0R9R;S<M>VDT_SwR¸RÆT
&I/ %JpR¸SÂSÄU
&I0 %TbT±U´R¾RÂSÄS
&I2 %R0UJRUXVNWN_SdRrR»NÆM
&I3 TVUSWS]S~Y
&I4 DS~R¨UªU®SÈXÉK
&I5 )S9R>RCNUS_Y{NªS´TÉN
&I6 #T)S*X2VHN´TÀJÈK
&I8 >RSNUR´R¾NÆW
&I9 #M]V¢Nªa«N®R
&I: aTp]rNÆM
&I; 0UJR_VdTªR´T¾LÂT
&I< ;SJSWRdT{NªTÈTÉM
&I> dRÄNÈUÉR
&I@ *W;RJR_SªS®Z
&IA 2S>SrRwR~T
&IB %MFTsNuLvRÇW
&ID %S*R;ITWbS³SÉR
&IE 0T;R>VIVJM£N±T»X
&IF %S'N±_³NµL¹LÄU
&IG DUHRdSpRtNwTÂVÆN
&IK %e7]ÆFÈMÉT
&IM *R;RUS~TÆJÇVÉS
&IO *S;S_W±M³M´RÈSÉM
&IS 7W9VJXÀI
&IV *U9W_N{KºTÉS
&I[ WR_VdYÉT
&I] :MdT¾N
&I_ #S%TÉI
&Ia :SCNUUwVÉR
&Ib %S9XbXÈN
&If %TTSWMdY¿N
&Ij %IÆNÈIÉ_
&Ik *S0RDSFMIRTTwR~R³N¸R¾S
&Io *L_S¦T®S±Z´SÉT
&Ip JTºU
&Is ;U_UaRbVÉN
&Iu HRJ[´VÈK
&Iw #M)R<N>R±X
&Iz %T:S;V_T¸R¿MÉI
&I¨ UTpS
&I© %M0b@NÉU
&I« *T7SJRaV{LªRÉM
&I´ %b)I¦XªU®K±UÉJ
&I· ÂTÃHÆYÉT
&I½ 7Y9W
&IÔ %_tLÆNÉL
&Iè #M6M7a9N¸TÇL
&IĽ _UaRÉK
&J% %S¸RÆRÉR
&J' ORRTTRXRvS
&J( 4SAS¢RÉR
&J) AR|R¢R§S«R¬TÈU
&J* %R2TiR¿MÈT
&J+ :S¤T
&J, %J)N+U.R1RcRoR¦SÆSÇN
&J- BTTL[R¾N
&J. %S½UÅSÈU
&J/ %HTR¯S³R·W¸WºSÉN
&J0 µR·S
&J1 %W>R¯R
&J2 2[3RsN
&J3 %JPNQU]RgRiSjRmSvS
&J4 %R4SMN¥R¶N½S
&J5 :R¸W
&J6 (R)R+S2S§R
&J7 #T%I*NQRSN_RdTfW¤T¨RÉR
&J8 4R;S?RGLMTÂSÈNÉR
&J9 %T,S1M:T|R§R
&J: %H3RBRSSqS
&J; 2L:S?RFSLRRSTRVRsSwSÂVÆRÉN
&J< 1N3R8NHRLSMRzT}W~R£RÂSÉV
&J> %T7R:T<SXS¢S
&J? 2U5R:W@SET
&J@ #R%R:Z;LJNuSwR®R
&JA 4SERORWRZSzM{TÄT
&JB %R1RMRPRTRvS¶R¿U
&JC %UARGRaRmRtRvRªT«R¾RÆW
&JD 8RPLQUmTÆT
&JE (T+RBRoRtS¥MºSÆUÇR
&JF -T6MIT³N´NµT¸T¹TÄS
&JG %M?SCRHTNRQR]NÆR
&JH %V7RKT±R³K¶S¸UºLÆT
&JI #N9XCN_RdS~RªT¸TÇR
&JK BSJTkRvVzS¢M¤T
&JL %K1S;SDSsRyR¨SªS»T
&JM %R2RMS}S~RºK»RÅS
&JN %S'T:R¢N«T¬U®XÉT
&JO NUVTXRtU©R®R¹TÆR
&JP %N2N:YrYÆS
&JQ %GzS|U~S¢R¥T¦T©V¬R
&JR %K4SVRyRzT}U~M¢V£S¤R¥SÆRÉN
&JS %R5S7U8S9TIR
&JT #R%L?RoX}S¦S
&JU 6L:UeSiSrU£M¤T¯SÇLÈN
&JV %E(U*U-S9SyT{N¢T¥SºT
&JW %X)T,S-T.S2M§SÆR
&JX 2S:NQSUSVNrR§R¾RÆU
&JZ #R%N2U;S@RBRCRDRaRxS£R½RÆMÉR
&J_ %RJS¹R
&Jb #N%I,V.S/SyN£T©VªMºU
&Jc 9UTRVSoNrSzR~R¬R´N¾R¿UÈR
&Je %M;SBRDSHRyS¦SÃVÆSÉN
&Jh #M%L,U.N/U5N8V_T£T¾T
&Jj %H1S2ScSqSsTyR}T~U¥V
&Jv %M2VLUWSoXtV|MÈJ
&Jx .XrU¤RªU«R¬R±SÉN
&J~ 'T2TÄV
&J£ JMaTtMxT¯N
&J« %N-S0S2R8T:S<RKRrR|T¤R¦M
&J° 'R.R>RQRSS_RnT¼UÉN
&JÁ %L/V?MANBRJR[TaSqSÆMÉT
&JÌ %SrU¯MÉS
&JÓ /SÉW
&K% %TRTtU§XªT
&K0 %TzR|R¾UÅKÆNÈMÉW
&KA BRRStVuRÈN
&KT mhwW
&Kû vX
&L% 6U:RFRLR»S
&L( 9U:RJRsVwL£T©RªSÆN
&L+ 'M6R@RJRLR±R³NÁNÉU
&L- %S+N@SCRINJUKNmSuS¢S©R±S
&L. .RDSLRWRzR¢R¼R¾U
&L0 7S|R¹RÃR
&L3 1UDSMRORmSvRxRÆN
&L4 %M.TDRHR©S¹U
&L5 7R8NGSLSORvR±R¼T
&L6 )U0X6[7Tz[ÉM
&L< LWMT£a¹TÁN
&L@ 8M:RBRCRGRVS}M©R¹S¼RÆNÉR
&LB 1U6R@SBSDRGTNSOTQRWRXS[R]SxS
&LE 0SªS±M¹KºW»T¼M
&LF 7T±M»g¼M
&LG 6N:NCRDTERHSOSRRaRjNsR¶N
&LH :M;V»RÉf
&LK +N.NsUuW²M
&LM 8S@RFKSNTRmZ¢R
&LO .R7SCRJSmS»Y
&LS 6Y7X8S9VÉH
&LT .R?RsKwT}XÉW
&LV (N9Y¦LªX¹IÉM
&LY :KDRsLwUyUÉT
&L_ %N£R»V¼Z
&Lb 9UaV|N¼eÉN
&Lc 9W;RJT¢R¹NÆK
&Le :WDVyTzR{R|T~T¢UÃS
&Lh WR£V¨b
&Ln ?WFNmT£Y
&Lo .[6U7THa³K
&Lw .N0Y±K¹KºX»R
&Lz )SHRQRTS~S©S»S¿K
&L§ 'G6NBTDREUÉX
&L© .S0S³N
&L´ MRNUVS]RªV±N
&L¶ )X8U9V;SIIJS±K
&L¹ 9SIKJW¹d
&L÷ IKJU±W¹Y
&LĶ BRMSOSQRRRURVSYR
&M% :R;SCLHSMR
&M( °SÉT
&M+ #RÈN
&M- :VMTOScSgMmSÃSÆN
&M. %S'LHRMSbR¢RªR
&M0 *L:REMVN«R¶T¼SÃWÅZ
&M2 %N)R4SBRbRtMxRÆMÈRÉS
&M3 MW]SmRsR}S
&M4 #S;M}R³M¼RÉT
&M5 *L+R;SKRVM¼U
&M6 #U'R(M.R1R7V8S?NmNÆM
&M9 #R%U(R.S/N6S:M;R|R
&M: 4RESGSHUMUbRÆL
&M< 6N:T}U¢T±RÈK
&M@ 6NmRyR}R±R
&MA )R;NORUMVTgM³RÉR
&MB #N7N?VAVMWORTR¶R¸N¿NÄJ
&ME -S?SBSHMoR¤R¥R»WÉR
&MF ISqV¶R»]
&MG 1S;NATESHS]RbRmT°RÉN
&MH :R;KpT¸SÆU
&MK :RAXESFUwS
&MO 1M:NGRVU]SrJ|SÉV
&MS #S)U*L6R7R8SÈN
&MT 8N@NmT±M
&MV #L%R*U¼TÉU
&M_ %RIS»V¼X
&Ma ;NAVUSoTtS¯N
&Mb #W*N<U£RÉX
&Mc %U'N6NBNERKRUNqSwR~RÀNÆTÉL
&Me ;WHXUS¢N£RÉG
&Mf #R%RmXoR}T
&Mr :]ESKTtSÉI
&Mt >R?SmW~N¯S
&Mw HYnS»TÉZ
&M£ )SHNKTVUxLÆNÈSÉY
&M± HWmR}R
&M¾ 9R>RmXºL
&MÀ AWmVÉN
&MÎ :W;TJS¥RÉL
&MØ #NALFKmYnN
&Mě #R%Z;NvMÈJÉW
&N% %WOTRM«S¬Y®VÆKÇSÉV
&N0 LSzRªS¬R½VÂNÄN
&NT o[´W
&Nm 'd
&Np £t
&Nū ®_
&O% #S:U§T¶R»TÈT
&O- 7YTRUUsR±N½RÃM
&O0 %RGNÆN
&O2 'SFTlRnNyN§T®TÉN
&O3 3RURVT]WrK
&O4 %T,R3RFTORXT]SbN®R¶R
&O: 2SOT[S]NdSkS
&OA ARFSTNVTyTzR|R£R§R©T¯L
&ON RI[S]G£XªSÉW
&OQ ¨S©T
&OT <R}V¦R¹X
&OV +R9S:UJSÉN
&OY :L;S?SFRIZ
&O£ 1R;NV]hS¤R
&O« ULVV_W»S
&OÊ :W]MaTÆKÉV
&Oā CSNTVR_LsR
&P# #M'KEMJLRL[K£LÈSÉT
&P% :XÇUÉR
&P' ;U<NPMÉW
&P( @M£NÆU
&P) #S(NrTvN|N²FÉU
&P* :V[LtMÉU
&P+ :U?M]L±NÆX
&P, USÆW
&P- @H[MaRÆSÉS
&P. :V;RqWÆSÈR
&P/ 6NqZÉV
&P0 #R:SrV}MÉR
&P1 ;WqRr[ÈR
&P2 ;WvM{N|M¯NÈN
&P4 :W;ZENÈN
&P5 %S:W;SqR
&P8 #R:U@N_NaUqT±NÈN
&P9 :JaMrRÆNÉd
&P: ;W@NjNqY§MÈbÉL
&P< PNUTrRÇUÉT
&P> #S(M:X?N]NÉK
&P? :SqS²MÆR
&P@ :]ESUTVL]MrT£KÇV
&PB PNaNÆUÈMÉU
&PC KN}M²HÆaÉV
&PD ;UaMÆVÈN
&PE :TÆZÉK
&PH (H:T?M@HÉV
&PO :R;[UVVNaT
&PR ÆbÉY
&PS #e%Y5M:N;MÆNÉL
&PU jXr_ÆN
&PY :Y;TÉL
&PZ 2N:T;RÆR
&P[ aTjUÆNÉR
&P] :SUVÉH
&Pa :a>KERÈN
&Pc %R;S<NrTÉL
&Pe ;b}K¯N
&Pj ;[qZ
&Pr :];MJMÆUÉU
&Pv FMrVÆg
&Pw ;ZUUÆNÉI
&Px ;JrXvN¬JÉ]
&Py ;KaMÆNÈMÉe
&P¥ ;RaTÆR
&P§ :U;X?LURÆM
&Pµ /IAKr[ÆYÉJ
&PÀ Æe
&PÇ ;b]E
&PÊ ;WaK
&PÎ :X;G_La]
&PÕ :Y
&P× %T;X
&PÜ ;_EN}NÇN
&Pâ (I;WENÉU
&Pë ;LÆdÉ_
&Pą ;KuCÇa
&PĔ :M;JUUa_ÉM
&Pį ;NPLÇbÉ]
&Pŉ ;LrV
&Q% zS{S}R£V¦T¨T©Z
&Q0 aN¢R®R
&Q2 VNyR{S¨S¬R
&QA ©]
&QK ¦W
&QN yR{T|R~R¬R®R
&QT }l
&QV ~R£R¥[¦Y
&Qm zM{d§L
&Qy >Y|L}M~M£L¦]¨E©TÆL
&QƔ |X
&R# 2S4RqKyR~S£S
&R% |R¤S§dÈV
&R' 2S;SBSHNQKVIYThUsW§R
&R( +NBSYT~R¤R¦R¯T´R
&R) #RBMVRfNyR£S§UÆM
&R* hR|S}S¢R¯SÆTÉT
&R+ :RBTfM|S¤R¥R
&R, BHKLzLÆVÇTÉ_
&R- 1N4RBTGNHN{S|R}R~R¢TÈR
&R. {R|S¢R£T¥TÉS
&R0 VRfMzS|R~T¤S§R
&R1 TKVMfNhS|U¥T§UÉV
&R2 #R2RBUhWyR§R
&R3 h]
&R4 :R|T~R¥T§U
&R5 BUfNyRzR~S¢S¤U
&R6 %Y2Uzi§N
&R7 2TyU|W¤eÇT
&R8 #M:RBWTMfM|T¥T´U
&R: BSYU¢VÆN
&R; 2NVNYSySzT~S§V
&R< TNVMzR{R}U~R¢S¤R¯RÈTÉN
&R> fL¢T§UÆM
&R@ 4R;SVL|R§SÈT
&RA BRUNhTsTzR¢R§R
&RE :U~S¤S´SÉT
&RI ~R¦S§JÇIÉ_
&RO VNhRyU|T£U§S
&RQ ;L~S£W§LÉM
&RS zh§LÈT
&RT #X}g
&R] VMhVqI|X~Z§M
&Rk #N2S:TyR|R~K¢S£U¤U§VÉR
&Rl yN¯FÆaÉ]
&Rm zM{]§R
&Rs YW|_§J
&Ru :Uya
&Rz yS¢T£T¤V¥U
&R¢ %T{R¢V£R¤T¥R
&R£ hU¢S¥R
&R¨ ;RhRÇk
&R¬ fM¢Y´S
&R® #_zZ
&RÒ |gÇM
&RÓ 4[
&Rî y[ÆN
&RĄ £U
&RĤ :N¤XÇU
&Rŏ }]£L
&Rŗ zR{U
&S% #S%T6W7SÈW
&S0 #S7TÀKÈK
&SV )L*T9cyL
&SW #X6U7MÉL
&Sh 5f8W
&Sp #M7M9LJVµW¶Z
&Sy %N8eIWÆU
&T% ?TnboX
&T0 >R}S¦S
&U# 'N(L+U7KjSrT¯S
&U% %RAR¤TÈVÉU
&U' 7LA_WS_NpSqNvS¤T¯NÆLÈKÉN
&U( %R7KAUdTeRÆV
&U) 5T6R7R?LARjU£L«N
&U* 9N:SARiSjT¤SÈRÉS
&U+ 'S(S+R.N5[<N@UCVrTuR¤SªM
&U, 'V+V.M6L7ICWWRcRdVjS³N
&U- @S]McSdVjSkXrR
&U. 'R6N7NVNjR£N½FÇNÈcÉX
&U/ :N?RWSdSjRpRqNtRÆa
&U0 +S5R7M:RDRiR¶NÆLÉX
&U2 AVWVeRvR¯MÆW
&U3 :N@RBNETWZeUÆd
&U4 %W+L5Y@RpNrT¤R
&U5 %T'R(T*N6S7L<NC]rR
&U6 #M+Z.N5X6I7M£MÇNÈN
&U7 WW_Idc¤Z«MÉL
&U8 'NWRdR¤SÉY
&U9 %R5W:TrTÆTÇT
&U; (R5T:R;R@RVNrRvS¤R¯MÆL
&U< (R5RcRdWjS£NÆKÈM
&U> +RCVrW¯UÆV
&U? %R(S5TAS£N¯L
&U@ (R5S6N:TARMNrU£N
&UC %W'U+NÈ[ÉH
&UD (K+R:TATCR]McRkT¯S±NÈUÉN
&UE 5d7FKM£M¶NÆMÉY
&UG ?R@RCNdUiRjRrNuTvSÆNÉN
&UH 6R7RÆV
&UI :NURWRdSrXÆSÉN
&UO %N(NAYdR¤R
&UR ;M¤VÆHÉ[
&US 5]7N
&UV (]+a
&UW %U'V+X.M4M5NÆM
&UX rW
&U[ WUd[jS¦NÆNÉU
&U] UTpRrb
&Uc %R6TpRqNrT¬NÆR
&Uf CUWSdSkS
&Ur jYtS¯_ÆJÉM
&Ut WStS£N¯]ÆI
&Uv WSrU
&Ux 5WrW¤R¬MÇUÉK
&U| *M:d@UESÆM
&U¤ %NiUÆLÈU
&U¦ :a?R@TURÉG
&U« %N;SARiX
&U½ %U*M5W
&UÖ ;ZÈZ
&Uô ra
&Uú %bcTÉN
&Uī (LrXÆLÉS
&UŶ 'TÆZ
&UƢ 'L(JÆi
&V% (X:SJ[ªbÉR
&Vp JYyHºe
&V½ 9n
&W% %]+R,V4KÉT
&W0 #T%U{T¾NÀLÅM
&WA 1W2S
&WV (S*_+M1M
&Wh #X,U
&Wm {f§W
&Wì %R(a*M
&X' NR
&X( ARBTGSnM
&X) #N*RBSWRÁS
&X+ sS½R
&X, ,R7RCSGT¿L
&X- ÉT
&X. %R
&X/ NRORºR¾M
&X0 (R;SnR³S¾_
&X2 #M2T@NFRHRWS_RlRyN
&X3 PRWR°RÉN
&X4 %RERtR®X±L²TÈR
&X5 (R8M:S¬N®R±R²S³R¼R
&X6 (R1V2U5R8TÉN
&X8 :M]RpS~RªN¹S»R¾NÉR
&X9 %RpR¯SÆVÈRÉN
&X: 4RGSTRbRqR¢R¬N³S´RÃR
&X< #R,RRRVRgR£R
&X@ %R;TFSbSrW
&XA %R1R3NORRSYR_RpUÄR
&XB %U?SARFNKRORTS_RsN£R¿S
&XD ?R@NMR_SlRuR§R±S
&XE 0R:S¥RªR¹RºRÉY
&XF *R,S>M«R²S¸R½R
&XG WTXSÉT
&XK ;UmT§R¾V
&XL 8SCROSTR]S¹R
&XM 7R;UORTS¯RÆR
&XN #N%RFMKR[S]MyS¬K®YÆT
&XO :SARIRVRZT±S·R
&X[ %N+RPTRRUMWRZVcRdSuM
&Xa <RATBSMRmR
&Xc #S(R.M/S1R5SEScRgLlRmRxSºR¾T
&Xe BYJSURzR|RÆR
&Xf 1TERxR
&Xh #RHNWS_RÁX
&Xj %N2VRSsS¢R§L¯TÆMÈSÉN
&Xl KUÉT
&Xr %SBMESHNKVONaSjSySÇS
&Xs FNZTaRdR¾N
&Xz )S1TRRaTlRyR~R¦SºS
&X{ 7MCUMVvR
&X| @RFSKRsNwR¾MÄN
&X§ BT«S²SÆS
&Xğ %M¨R©NºR¾bÁT
&Y% :[;RIRsNyV¦MÆNÈT
&Y- 'N*NJRKRaRwR¦MÉX
&Y0 8L:RwR¦NÉN
&Y2 FUKRsGwT®N
&YA DRFRwRy[
&YG >U?UERFWwS±N
&YK sKwRÆTÉU
&YN :MFNKiÉU
&YV JdKh
&Yh FJyb
&Yn ?Zwb
&Yy >cITJN
&Y´ <i?RwU
&Y¾ >g
&Z# ;SDZ[MuSxWºMÆL
&Z% /N2T3S@VBRaT£R½UÆK
&Z' #U7TPNaTtSuS£Z·KÃRÆMÇW
&Z( #R2M3S;SBTFVGZUS´SÇN
&Z) %M1V4M?XBKCSLRtNxTyL½RÆN
&Z* 7T;VDTFT£V½U
&Z+ ;TCTxS¦U
&Z, 'U)M7TaRnV¦LÃRÆN
&Z- 7N@XBTGRHSMNuR½R
&Z. DTHRÃVÆI
&Z/ 2NBTDRHUUR´SÃW
&Z0 2V7RLS¦XÃMÅL
&Z2 2W3T;RCNDVFWURxRÆRÉJ
&Z3 ;M@[ANCaaLuSÆ[ÉJ
&Z4 ;TaT
&Z5 #R7RC[nT¦S´TÉN
&Z8 3S?RBTLbaRÉN
&Z: 3X;YCWGZHUuXÇV
&Z; mUsUwT½T
&Z< FSLUmR±L
&Z> ;U@RCV´TÉ[
&Z? BRDTHRmVtR£U±NÃUÇTÉN
&Z@ 6N;R¦R®U½RÉU
&ZA ;SKSmR½RÉR
&ZB 8M9N@TKNLNuU£U·KÆRÇRÉS
&ZD ;TB_FRQSuLÃS
&ZG ?TANFTaWuSÉL
&ZK DSUSVNsStVwJÉS
&ZL @UDRHVLWsS
&ZM ;S?RGSHJaRsSÇU
&ZN ;RLS[M®R
&ZX CRPNaSuTxS£S±NÉR
&Za :R;NB]CVK[mRÉI
&Zc *N;YDRFWnXtMxR¦L
&Ze ;TDSHb
&Zf CYFSWNmVsW
&Zk :S;TBUGTQSpMuM®TÉU
&Zl :L;X@T
&Zo #YHRLN®V½MÀKÉU
&Zv ;NLeyMÆU
&Z{ CcDVMK
&Z| @SCNFZGU¦J
&Z¦ ;R@TCMFWGTHM
&Zµ ;TUUVLnaÉK
&Zá Cc
&ZĠ :U@R[N´M
&ZĦ B]
&ZĬ 6NCZ
&Zœ #U»RÇV
&[% *J+RRWSRTSZXÀVÆU
&[' 6N7KFLHLPRRWVHZV]L_]uIÆR
&[( +R1R4LOWaUcWkUlTxN¥NÈT
&[) #J+V1J3MALPUWSjSlT¥KÆU
&[+ +TKTRRURlU¥JÇVÈTÉS
&[, 'N1TSTlNª[ÀL
&[- 4NCMHLOITVXIaTcVdTgV~NªU
&[. #SHKKSPSRT]K_SaRdRgRkS¯N´MÆM
&[/ RRlSÆGÈRÉR
&[0 #S%R+STRWR¥MªR
&[2 1SKSWSeRfSjTlRÁJÈS
&[3 TTWXeVjVlR~KÆI
&[4 +R>NPRRRaRdS¥NÆS
&[5 +T1R4NZS_YlWxM¥MªR
&[6 #W%RzM
&[8 PTdRxL¦M±NÉU
&[9 #T+U¥IÆY
&[: 1]4HCK]IgWkWmLpNÀMÉU
&[A 1S4NRRTSUMZR]NÆW
&[B %SFNPRTUZY_XÉR
&[D TRlU
&[F #IOV³IÉY
&[G %Z1R4NPSTTZS_RaRdR
&[H #gUR
&[K ANR[VNÉU
&[M +RRSSRURZMxMÉR
&[W +Z¥MÇWÉV
&[f TSURWX_WkRÇM
&[t #M%SWX£N¯NÈR
&[{ CKSTmKÆc
&[± SNTRWY
&[´ _bdfªRÀJÉN
&[Ù FJZ]sNÈVÉN
&[Ý #l'I
&[ê 1TaM{NÀZÈN
&]# 6NTSxL~S§M
&]% 6N;RUUdThTpSxM|Y~S
&]' 5L6L;RVYqUxM
&]( UXmSpSqW|S¿N
&]) hRrR~V
&]* UU|T~dªNÉT
&]+ USdR|R~TªN
&], UXdR
&]- ;RTRd[mR
&]. VRdRpRrS
&]/ 6K:RTUVWqR´MÉS
&]0 ;TTRrS|S~U
&]2 :RVbdRpL~R´K
&]3 UVqW
&]4 ;UrI~T
&]5 dc
&]8 dU|R~R´LÄLÉT
&]9 ;UdVpRraÉU
&]: TXpXqV
&]; TZV[dX´M
&]> #NBNU[dW©N
&]A VX~T
&]B TYVXpNÉN
&]G VWpRqT
&]H %N:RURÉZ
&]K ;NVShU~V
&]O UTqR|N~R
&]Q VN~l¦N
&]X VVdRpTrR
&][ VMdaÉS
&]a ;RURrM~VÉL
&]e ;aBNUUVMpLqM~ZÉH
&]h rN~UÉb
&]j qI|V~]£R
&]k VMpl
&]¨ UMhU
&]« AKU]pM±I
&]µ ;a?NUX
&]¶ ;fUVVKpNrN
&]Á /JUcVNÉW
&]ç URVc
&]é mT~Z
&]ó 6MVNq_~VÉX
&]Ĕ ;KUTVLp]
&]ź VW
&_% %X0W2Z«N»R
&_( 2[»T¼X
&_+ 2RµVÁS
&_- %R(R2Z³M»R¾NÀNÄN
&_0 µVºXÁSÉU
&_4 #S%TºR
&_5 2R3R¼[ÁT
&_: 2X3X¼N
&_@ )M+SIRÁGÉT
&_E »l
&_O %T)N³M¹X»c
&_S #Y6V
&_V #M7N9S¼i
&_h #T.U£[»XÁL
&_p +NµS
&_r (W._{M
&_w ²c»b
&_º %M+NµR¹T
&_Õ #[%Y4N«NÉL
&_ø #N(S+Y¼Z
&_ē #R%L.VÉM
&_Ő ²N»d
&a% :TERwRÆG
&a( )RCSHMrMsNÈV
&a+ CR~S
&a- ?SAWtRyR¯LÉN
&a. %RBSMS·N
&a0 )R:SUNVM~T´RÉV
&a2 ?VKVUTVNdNsMwU
&a3 :K;N?RCWEaMYUTsNÆJ
&a4 'N:UHMKRVNÆM
&a5 <[CXUS²T
&a< BU¬N
&a@ :TBRCNUSÈRÉN
&aA ARBRwSyV²N
&aB A[Me
&aE 'V>SBRoSzR~U¥S²MÉL
&aF :N;N>]HMLNÉS
&aG :RARMRURVNwS
&aH 'N>ZCU
&aK :IEUSMsNwRÆNÉW
&aN >SRH[I]IÉe
&aO :YARERuS
&ac ETKYwR
&ae %XB[UR²N
&al :RUT´M
&an :G?RsLwaÉK
&ar %N.TESwTÉR
&a¨ ;WUVVJqMrK
&a¿ :V>RERUSyVÉM
&aå CVMaÉJ
&aĀ BgÉF
&aĨ :U;MFXtSwTÆM
&b% #TaR§UÆYÇWÈY
&b( /R7U9SaW´T¼UÉN
&b+ £S§R¼RÈX
&b- )NHSaTyR´TÈS
&b. /S:R§UÈTÉR
&b0 bT§SÈMÉ[
&b2 %S9R:L;NJSaVmYsM©TÆLÉR
&b4 9S<WBNHRyM©UªRÆNÈU
&b5 9U<VfM}M§S©U¼RÆN
&b6 *h
&b< <RÇNÉV
&b@ /SªRÈ_
&bE ªSÆNÈc
&bO <MHTyT©U¼RÁMÆLÈV
&bQ VNaI©m
&bS #U9aJTyK
&bY 9N<_JY
&bc /R9SJU
&bp J[ºaÆN
&bs aVbTmRÁNÇg
&b¤ aKÇ]ÉW
&b© .S/c
&b· ÈbÉa
&bº ºb
&b½ 9n
&bæ ,]
&bö ,U/STM£UªRÆS
&bĞ 6MRLVW[LaZ±K
&bğ #Rº[¼[ÇN
&c% ¬R¿U
&c( *R9SFRÃSÆT
&c+ 9N;TJR[RaSnRqS~R¢R¥RÀNÇNÈR
&c- *R]SrR¦SÃS
&c0 %R5T7NJSnR±MÃR
&c2 DRLMbWgN´RÆT
&c3 @TCSMSTReRqT~TÆV
&c4 %S5S7LFRJSKUnRwR}T¹S
&c5 )S5T9RCRUNnT«R³S¹SÆW
&c9 #R+R.T/N5W:MqU|S¬L¯NÆMÉV
&c: FRMUOR[R]TfRlRwRÆI
&cA #N1R;SCRKSSSvS}S
&cG %R1T2N:M@RFUKMbScRwRÉK
&cK %ZK[QL¢RÅNÆN
&cO 7N;SERbR±R¹SÉL
&cS )U5T7N9S
&cV %V(N7LJU~S¦R
&cp Jb²NµN·R
&c¹ 8L9XINJV¹MºRÉM
&cÕ ESKcQKnYwS¦N
&d# uX¾N
&d% sRwSÈTÉR
&d' @RARFUPMuSvR
&d( 4T:RAUFTÈTÉG
&d) sUuT
&d* %T1M?S@UARsUzNÈS
&d+ *L:T<KyJ±M
&d, 1N:LCNUVoS
&d- ?RPLoRuR½YÈRÉU
&d. %M½VÈM
&d/ @SsRuT½SÆMÈU
&d0 2T:RtSwM½SÈR
&d1 sR½SÃN
&d2 %S1N;R?V@SARDRjLsRÉH
&d3 ?S@]E[jMuSÆU
&d4 %R:T>R
&d5 :T<L«S¾N
&d7 2R?XFR«SÉV
&d8 @RAWvRwS½RÀNÆLÈT
&d9 :WUSoTyG«RÉ]
&d: ;R@TKMdTpNÆS
&d; FXLNÆS
&d< @TwRÉW
&d> ?R@UoS
&d? #N*JESwU
&d@ ESwRÉX
&dA sRuR½RÈM
&dB :L;NPNuSvSÆSÇM
&dC :RsR
&dD u[ÆR
&dE *K:V<N@TsV
&dF :K>Z½UÈTÉN
&dI %X2R4RsUvTwLÈRÉH
&dK UStSÈS
&dM %R:R@TML
&dO AU
&dT ?W@NoXÉN
&dU %S@RA_tS¯NÀNÆMÉJ
&dX <NARURsSuT½S¾N
&dY :V<KwWÉM
&dZ 2R:K?U@[tTÅN
&d[ :LUVÉe
&da :R>T?SET
&dg FYUStS´N
&dl >T?SDSES
&dn sUwT
&d| %R@RsHwXÉN
&dª :LoY½T
&d« 2R;RaNsNtTuUwK
&d¯ ub
&d± @a
&dÂ tUwS
&dÃ :NsVtSÉM
&dÍ :H;RoT½ZÉM
&dÎ :S?U
&dþ @VÉS
&e% :U;W£W§RÆW
&e( %R;THRpMqS{S£UÉK
&e+ ;TBZUTqS£R¥R¦U
&e- 1M;RBRDTERHRpN£RÃNÆTÈL
&e0 fNtNÁbÃYÉX
&e2 ;ZB]FNVJ}NÆJ
&e4 (MDSqRyT}V£T
&e5 ;XBWfMÆR
&e9 qX{UÃNÆZÉT
&e@ :TANHVTL|TÆVÉN
&eA :NRLTMyUzV|V}S¤S¥R
&eG (MBUDSHXqS
&eN ;[[G£U
&eT HN}g
&eV JU¦e
&ec *K:UBWDSqS}V
&em )N*T{e
&ev HNLVyMÆV
&ew *SHXÆX
&eÇ ;l]A
&eĦ BXJ[
&f% %TCTaWkW§RÇMÉV
&f- MVTRaRkW{S}TÆLÉY
&f0 #S%R4N{S}U§SÀNÈN
&f2 @VMNWYmY§SÆM
&fA #R@MUNWT_UaR}T¤N
&fG CRMSaTkU
&fK kVÉk
&fT mUwS
&fm )S{b§N
&g# ATnRÀN
&g% :XASxSÆJÉT
&g' :G?aFUxLÈU
&g( ;RUR¦NÈXÉR
&g) :VFRUSÅN
&g* :TwRÁMÉZ
&g+ ?RUUxS´M
&g, UUtMwNÉW
&g- @NARmSxVÃL
&g. :V?RASJT
&g/ @LUSÈSÉT
&g0 :R>TnUtN¦L°N´N»NÃNÉV
&g2 :M;S?NDSKXUTVMnStNxU
&g3 @WURm_uY
&g4 :XFRnS¦N´N»N
&g5 >X@LUT»N
&g8 ;TmRxL
&g; :_FXnRwUÆI
&g> UbnRÉN
&gA ?RARnSuRÉS
&gB %N6L:M?RAVFT
&gD 7N:U?SnRwRÆKÉN
&gG :Z?UATmRÉM
&gK :NuVwT
&gM >U?U@MÈL
&g[ @MACUZWMxL¯LÈRÉV
&g] ;NU_
&ga :J;U>NAWUN
&gn AZsFwU
&gt >b?RsNtNwMÉR
&gw >XÆN
&g£ >UnS¾NÉX
&g« KRnSuVwV¦N
&gµ %NUMnU
&g¿ ?S@MUVvKwS
&gÀ Ah¯KÉS
&gÁ ;SAYwUxHÉY
&gÂ w_xV
&gÃ Ah
&gÖ :LAeCN
&gÛ :GAUUV
&gş Ad
&h% #R,U/U8SFK£SÁ_ÉR
&h0 ,R£T¾ZÁK
&hA #V1K3V4RWT_TyW§N
&h½ 5d8T
&i# 'M
&i% oS¬TÆR
&i' XRvWwRµS¶S
&i( 1S7R
&i) FR£T
&i* ÆSÉR
&i+ 5R¥SÈSÉS
&i, ARÆR
&i- GRuR°S²NÂRÆS
&i. ARTRsT¨S¯M»T¼RÅTÇN
&i/ ¯M±RµT¶T·R¸V¹V
&i0 2RbR|N£S¶R·U¸RÃSÄRÆNÉV
&i1 ASBTSV[SvS²S³TÉR
&i2 3TFRKRaRdTeRgTxV
&i3 ?SCRQRSRUSZSdTfVgTiV}R
&i4 #S8R:S¢R¤R§R¹SÉL
&i5 /R2N8SCR£RºS
&i6 %S'R(S+S,S0R2R6R7TzTÆR
&i7 _TcSdReSgUjR|S«R®S
&i8 qT}T¢S²M³K½RÂRÄUÅR
&i9 %T,R6ToR{S«T
&i: 3TTNcSmSpRuRÂRÈN
&i; GULTMRTRVR[RoRuTvSwT´T
&i< 4TcRuN{T}R¢T»S
&i> 'R,R<SIR_SoU{R~R¨R¶R¹RÈRÉL
&i@ 6N9R:MESQRSRxRzR¢R±R·N
&iA 1N2M@RFSMRPSXS[RyR{R|R¢R¯R
&iB 6R?NTRvVµR·S¸WÄV
&iC %S;RmSsNuU}S°R½RÇRÉS
&iD #TQUSSlRrM}S´RÃSÆR
&iE (K+RHMIRJM{R~T¦W»S½RÆU
&iF 'T)N.N0S6R>R²RµR¶R¹R»T
&iG BUCRERtR¯SÉK
&iH 'R)M6T7U;SISpR¸T
&iI 9UTR_RdRsKvSwTªS³N¸R¹N
&iL )R.K0VBRJSMSORwR¨U©R±S¼S
&iM #T7U:T;NBSmT¸S¼RÉS
&iN 'X>R{RªV®XÉM
&iO .M0R:R;RBRFRMSTSVN[U]NdR±M²U¶R
&iQ yS~S£U¥V¦T¨W©T®U
&iR zT|R}S¢U£T§V¯RÇRÉR
&iS #M%R)R5V9YJRzU
&iT %M?UAVnSoTwT}S
&iU %S'I5U7MWSiRrUÆTÈLÉM
&iV -R9W¤UºR¼UÉV
&i_ %S)M+R.N3R6RIS£RµS»R¼TÁM
&ih ,T-N/U2SyR£T¨U¬V
&ij ?RaSsSyV|U~R£R¥V¯RÆNÈM
&i¢ )RBSMRkRsNwRzS©RºS»S¼S
&i¼ %N+R7S9SvR¥SªR±R´RµRÆN
&iÉ #N'S.TKRjSsSªS±RµR
&j% zT|UÈaÉR
&j( 1UbXqRÈX
&j+ |R§HÉT
&j- bTqTxSyRzT|R}S~LÈS
&j0 2KTJyR|R£RÉT
&j4 1R3L?SOT]RySzS|S¥R«R
&j5 >NTLyTzR|U¢R£S¤R¥RÉT
&j6 2dzc¢N
&j@ TNsR|R¥S¯SÆJÈS
&jA ?RDROSXRbRcTjNsRxR¤M
&jG ?SOTYSaTcR}MÆN
&jQ TJ|R~S£U¥V
&jT ?SwS}i
&jY :S?Sy[
&jc DSFUURbW}W¹N
&jh 1M2T3[4YWRyZ
&jm {j
&jz 3RbSzS{U|R¤T¿LÈM
&k# uNÅS
&k% ÉT
&k' FSMSQRRRSUZS
&k( pXÀS
&k) /N8T;RAUiNuRzU§U
&k* #NnS{R½RÆSÉU
&k+ /R9SoS~RÈT
&k, .TeRoRÆR
&k- ;RHSgRÆU
&k. sR¤RºRÂSÅT
&k/ JRMMlRµV·S¸TºRÆR
&k0 ·SºR¾RÃSÅU
&k2 4U;TVTeUpHvR{TªRÅR
&k3 @SCRSRTNeUfTlSÆW
&k4 {S|S¹R
&k5 )R0S8S<USM¤S³R´NºS
&k6 (R,S.R2XÀUÉR
&k8 ASMSXR_RpMqS°RÆN
&k9 ,T.R/S5VpU«V¬UÆSÈN
&k: 3R;UHRQSaMcRjTkSpY
&k< 4SHRMTzS¢S£TÆT
&k> #R+R9TmNsRuS{M}RÄN
&k@ 7N<SARESMShR¦N©S®T³S¶RºSÇNÈR
&kA 4RNRRRpTtRyV{R|V}R~S¢R¤R¥S
&kB %R.SCRVRpNvTµR·T¿RÀTÄRÉS
&kD 'RITKSSNXSlVrRuU}SÃR
&kF )S-UOS¬R¶S¸V»RÉR
&kG 1R2RASCSHR_RpSÆN
&kH #R)R-T6NDRpSªR®RµT¶U
&kL 9RISVSwN|S£V¨S¼UÃT
&kO -S:RVNtSyV©S±L¶U¹RÈS
&kQ zR{S£T¥U¨U©T¬S
&k[ 1SOSWR_SeVgTlR§MÆMÈV
&ke *S;UHJJRpK{S|S£RÁSÃU
&kÉ @RIMJSUSiSpRyNzT¦R©S¬S¯R·S»R¾NÁK
&kÿ %NON]NgSpX¬T´N
&l% %N;XERÉS
&l( sT¦N§MÆY
&l+ *M:S?R@SET¦M«S
&l- ½W
&l. ;V¯M½UÆR
&l0 ;R?R«S½TÃNÉR
&l2 ;WES§NÉT
&l3 :L@_EYÉM
&l4 %M:R«SÉS
&l5 %S:T;RyN
&l9 %R:X;NyL«Y½R
&l: @S§KÆ_
&l< @R¤N«S±M½SÉR
&lE *L:W@UoR«V½RÂMÉM
&lF BM½UÉV
&lH ;c>SKIÉR
&lK :RsYuMwRÆIÉT
&lN Æh
&lY :Z;UKM
&lc BNKdwU
&lª oY½VÉI
&lÊ :V;TwW§GÈMÉM
&lÕ #N%N:T;VwV
&lĠ :I;bDRÆM
&m% %K'S{S§ZÈU
&m0 'R{V
&mV *e+T¥IÉJ
&n% 1R:J?SFNsUtMwSxS}MÉW
&nA ?R}N¯N
&nK )NBKtVwUÉJ
&nT ?bwY}K
&nh .W/I£]ÉS
&o% _X£S¦U®TÀX
&o( )R1U¦S¨U³VÅN
&o+ )N5S_W¦RÆT
&o- 1THT_XbT²X³SÀUÄUÆK
&o. _S¨S±S³SÀNÉW
&o0 #R+S0T7T8THN£R¬R®UºNÀNÃKÆLÉR
&o2 )N.R7S8U®T±UÆMÈR
&o4 'Z+[;N¬R®T±S»N
&o5 +R0R6R7S8S£R¬R®S±R
&o9 %L+X5Y6R7R®V
&o< 'N+T6R7X£R±W´NÉK
&o@ ®[³R´NÉT
&oB 6T?G£S¬SÄH
&oE )W0S5R7MtZ±YÆT
&oF 'U³N´T»NÄcÈSÉ[
&oH 'S)N6T7RpN®S³c
&oN ¬_®X
&oW %N'L)T+S1[ÉX
&oe Hf£bÃNÉR
&oy 0T8X¦X¿N
&oz )R1R8SHS²b¿KÉN
&o© +N.R0R³Z
&o· 1[_NbK²NÃNÉV
&oÆ )T8ZLN¦IÈNÉS
&p% £YµWÆU
&q% -SxN¨W©KªMÆUÇXÈKÉS
&q' -RaN©Z¬T¹R»RÇN
&q( 0R>RITyM{N}N¨Z©TÉM
&q+ 8T9RIRxNyN£R¨R¹S
&q, )W>SIS¨W¬V
&q. )R-T9V¨R©S¹T¿N
&q0 )R0SzM£R¦R©S»_¿M
&q4 >SITyL{M¨U»S¼G
&q5 -U0R8U>SzM¨R
&q6 )d8Y
&q< 8S}L£b¹T
&q@ yM¢N¦S©T¹T»RÇM
&qQ ¤L¨f©TÇN
&qS 8gIV
&qY >dIVJNxNyL
&qm )k{K
&qo 8d¨S
&qp IX¹m
&qs aV¨NÇd
&qu >YIZ
&q© 0h
&q° )M8U©S»VÉS
&q¹ 8G9k
&qæ -i
&qö -Y8N9YTN¨XªNÆT
&qğ ¹Z»X
&r% %U:RaV§VªUÉS
&r( %R(XbW{RÆWÉR
&r+ %V'S§RªWÈN
&r0 KTb[§UªUÉM
&r2 'W(S:UKR{MªRÉN
&r4 %R(Y.S:T[RaRwS
&r5 'W*Y:R;RpR{K¿MÉS
&rO 'S:X;IBNESKT§TÉM
&rQ zR}U~R¤S
&rV ([*RKT{N¦NÉJ
&rc :N;U<NEUwWÉN
&rm (S*U{X¯NÆW
&rn :NwSÉc
&r¶ 'M(YÈM
&rÀ {JÆ]ÉN
&s% ZcaUdSfR|Z§N
&s( YTaUbWdX
&s+ FMVNXR_RfT|RÆN
&s- VMmRuN
&s0 ZR[RbYÁL
&s2 aWdVeXmSxIÆM
&s3 MIN[ZUdTeVfW
&s4 XR[R|U
&s5 PT_RbT
&s: NSZRdX
&sA NR[R|T
&sB %N7NPRXRZU
&sG PTZTbS
&s¯ PmYS[R
&sĆ PJ[W
&sė ea
&sħ ;TPMaYÉL
&sĮ fX
&sĽ _f¾H
&t% ?RWT¯S±e
&t( 0S?NWS~S¯SÈW
&t+ 9S?NPR±R
&t- mT¯WÁN
&t. %M:RtS¯R¼Y¾UÆM
&t0 9RVS¯S±RÉX
&t3 ?MWXmY~J
&t4 #M%T0S;L[RnRrNtS~R»MÅNÉW
&t5 0U9UPU¦N¼_
&t@ ?MWS[RnS¯TÉS
&tA >SPS~S¤N¯TÆN
&tG #M%T>VPRVRtR±YÉN
&tT >K?LnV¦N
&tY >c±M
&tf PVWVmT¾R
&tr [RpStS¯SÆVÉI
&t± UKWRmU
&u% :_<V>T´TÆM
&u( 9L>TIR£N¦N´UÉM
&u+ :S>SxLy[´R
&u. <XHSyV
&u0 <RJR¦N¹L
&u2 Ha
&u4 HNJ[xKyR¦N
&u5 <RJRnL´U
&u9 %H:_JTxK
&u@ <SHUJT´SÉL
&uF >TI]yM
&uQ yi
&uS 8M9LIVJZ
&uV 9LJZya
&ub <ZHRJZyT
&ul :_<KyM
&up IWJ[
&uw >cIX±NÈM
&uy >SI_yL
&u¶ Ig¼N
&u¹ 8MIkJY¹I
&u÷ 8GIfJ]¹M
&v% :RLVoVtR£XÆNÈM
&v- _NnTrL´X
&v0 LRWRnRoS£Y
&vT od´S
&w% *S.T0U;N>SHcRMUV¢RÈM
&w( *VFY
&w+ URnSyM±S²L
&w- *S;K±N¹SÆR
&w0 0R:R»UÁN
&w2 )U0R;W>T{M
&w4 :U;a>R²K
&w5 )R-R.L0T<N>T±S²V»NÆL
&wO :R;]UT
&wS )j*_9M¦KÈM
&wW #N%N)J*Z,N.U
&wY :N>fÉV
&wc )L*]FSKNnN
&wm (R)j{K
&wv ;XncoK
&w© /I0d
&w¶ )M.Z;NUT±N
&x% ,Uª]¬]ÇT
&x( -S~S±W¾MÉR
&x) /RyS|R§S«WÇS
&x+ /Z5S¥R¬V³K¿N
&x, .fªY¬NÉK
&x- ,R.N/T5T;KrTªXÆS
&x. #R%V,T5TIS¥S±J
&x0 8RaL£R´T»LÉR
&x2 #L%T-R:W£S±R
&x4 ,R.R5RITªRÉL
&x5 )R,R5R£RªR±XÉM
&x6 )W/R6RzW
&x8 ~R§VÉZ
&x< 6R8N:SIRzS¤S«T¬R
&x@ 6R:SªS¬R®XÆN
&xA zU|T}R~T£R¤R¥R©NÉR
&xH 6[7TPNuL£W¨NÇX
&xQ yRzT{S|R~R¢R£S¤V¥W¨R®V
&xS 5W8_¬M
&xW #T%Y.RÉN
&xh #T,T/T8V¨X¬S»M
&x© .W/a
&x¶ )Y,V-K8WIT
&x÷ 8dIY
&y% 0T8U£T©RÆS
&y0 )R}N~L£K¤N¦S©RºZ»TÆN
&yh 8U£Y
&ym 'J)m{F
&yp If¹iºN
&y½ 8h
&z% GNORaR¶R¿Z
&z( *SHRORbRlRpR¿JÆN
&z+ ;S<TBRyR¥S§R¬S·S¿G
&z- 1RTRgR±R²W
&z0 *R-R.R/M8SbR}S¦RºS»R¼R¿ZÀNÅN
&z2 4SWSlS{S£R±R´N
&z3 4SQUVSlR
&z4 uR¿L
&z5 -R.R/M<SsR}S²J³TºS¼R¿JÉR
&z9 #T(T.R/MTL|UªS«S¬T¿KÆM
&z: :NBRPSfSsSuRvS«R°T
&z@ 'L?RHRnRxR²K¿GÉ[
&zA ?RDRzR|S
&zE )R+NnR¥S¶W¹L¿N
&zG HSMRQSTRVSgRsR±U
&zO *S?SyR{S±R»R
&zc 2N;S>RJTPR¹R¿[
&z´ DRRR±X²X
&{% C]STm[±N¿M
&{p %NMMµN·_¸]
&|% 7NFbsM¦MÆMÉZ
&|( G[TTÄMÆK
&|+ %R'N;R<MCS_TwR
&|- ;R?NCVTSwRÅMÉV
&|. ESKV¸M
&|/ DRFSTSwSÆM
&|2 ?V@NDRF]mRwTÆR
&|3 ?U@ZCRERTTcNlV
&|4 FRKY¸L
&|5 'N;T<NCVDSsS¸N
&|: ;RCYG[
&|@ ?TCRlRwSÉM
&|A 7NDUuN
&|D @NlTmTsN
&|G DTwUºNÆN
&|K ESKUsJwXÆT
&|M %TGTmS
&|c ERKgÄN
&|f CRFXTUWMsS
&|n wc
&|{ CdDSÆM
&|ª Gb
&|± @UTXWK
&|Ø ma
&}# %R+MaNvNÃS
&}% %SvM¬T±J¿[ÈR
&}' 1NMKÆT
&}( #N%RaT±M´V¾TÃVÈU
&}) :M;N@JWVvN¬W±N
&}* %VaM{N¬X¾DÆR
&}+ )IaR±N´SÈTÉR
&}, 'L7LWTaR³MÃ[ÉS
&}- ¯L°NÄJ
&}. )JFH³W´RÃUÆV
&}/ WR±NÆT
&}0 ´S¿]
&}2 WT±N¿MÃYÆU
&}3 MKWWÆW
&}4 2R:J´RÆ]
&}9 %S@J¬V±NÆUÉR
&}: 2T4RÆX
&}; ´S¾b
&}< #N%S:NaR¬W´RÉW
&}@ 2RaS¬S´SÆTÉN
&}D ;K´VÆTÈU
&}t WTÆKÉX
&}¥ ³bÃM
&}· Æ[
&}Ê %TÃNÆX
&}Ë #M%U°NÆVÉN
&~# 2W?SqS¯R
&~% ,MaT£TÆS
&~' GSaSÉJ
&~( #R´TÄYÆN
&~) ;RFRGS{M
&~* 'THRUSVMaUtSÆJÉR
&~+ #UMR]RbSdRwS
&~, #U1RBSMNORSRbR°RÉN
&~- #S;MNRTRbSjSpRqNtS£T°S³VÆJÉM
&~. fR
&~/ #I¹NÀMÆ]ÉU
&~0 ´_ºMÆMÉc
&~2 %K2Ra[{N´]ÄLÆI
&~3 ?RONUR]SjS°RÆMÉL
&~4 #T%R;SmRºKÈNÉT
&~5 #VbR¼MÆJÉW
&~8 %TARGSdS£T°N´SÆM
&~9 #d%V'Y,M
&~: qJ³Y´a
&~; 1R2N_TdS¾_
&~> 'S:MURaVbUtRÆJÈN
&~A MTXRbS
&~D ;SBRUR_RuR£S´WÆKÉI
&~G #M%W?R@RFSÀN
&~I #Ma_pRÆKÉN
&~M #S%L;MMRVSbRdRqR£S¦M¸N
&~O %R]S_[³T
&~W #]'[,KÉJ
&~[ #M:MRSTSUSWS_MaXÆIÉJ
&~Ŧ %J¦M½NÉb
&¢# %T;RqR¦R
&¢% %R*R¬UµSÆL
&¢' FVHSVR
&¢( %T4RTSzR¢R±R¶N¾K
&¢) (R5R:SBSERNRPRdMiRrR©M¯S
&¢* %U*R+N6T9N:RASHRsS{R§R©M¯V
&¢+ UR_SqR£S¥S±R
&¢, ,S8S>TBSHRnR¦R
&¢- 6NTT³S
&¢. -R<RKS¤R
&¢/ JU·S¾Y
&¢0 #RµR¾T
&¢2 %R4S:R;RTNrRsRtRvT|RÆM
&¢3 2RWS}RÉN
&¢4 KR{R¾N
&¢5 _b¾K
&¢6 #S'R)V,S.N/S1S8T§M
&¢7 ;RMSONTVZRaRrS
&¢8 'S2M3S9RBTTSUR_RrR¼RÄM
&¢9 #S%R:RªS¯S²N
&¢: HROR]RhRuSxT¾N
&¢; +N:T?LMSNRPSVSrRuNwS|T³X¾D
&¢< %R2STV~R§S¹RÈN
&¢> #U6R_Z£S¾N
&¢A %TXReRsS{S|S©S
&¢B %S7R@SFRMRTRXR]RxR
&¢D #R%LKRaSbSsSxR¢R§N¬TÈN
&¢E )U5S;T~S¤S¥R±T¶S
&¢F >SJW³R
&¢G 2N3S:R@RMRNRORRS[StSvR¯T
&¢H HNKc¾M
&¢K sUzR~R
&¢L MSVRuS³N¹V¼S
&¢O 'R;TMT¯S±T²KµRÉN
&¢Q nN{R|R¦T©S¯S
&¢T >RmRnWwS
&¢V 9S:TJSzR¦T¾N
&¢X CL¾_
&£% #R6SKR¬RÄ]
&£- 1R;THNKR«R´R½TÃLÉR
&£0 %R;RDNJR»R¾NÃVÆM
&£2 #R%U;RDKEN{NÁMÅM
&£A %S8R¦RÄR
&£W %R*R-T{R¾LÃL
&£ā %LVT_NaS
&¤% %R)M6NaXiWtX«R¿MÆU
&¤( ÄaÆVÇRÉL
&¤+ %T)M6NtSÇT
&¤- 5M7NPKiS¯VÄMÆYÉR
&¤0 #L2TÄLÉZ
&¤2 2T:S;SaMiRÇLÉR
&¤3 ib
&¤4 #L%[;VaT
&¤5 #M%R;StbÆCÉJ
&¤9 %W+L@M«KÉX
&¤: 4RPMiWuNÆ[ÉG
&¤@ iU¯SÄNÆZ
&¤« ;SaNi_ÉL
&¥# :NvR¾T¿b
&¥% %R1IWRÀTÆTÉT
&¥' FVKIPUsR±R¾YÆRÉR
&¥( %UFLpW«LÀYÆUÉS
&¥) ;TFVaUtR«NÆ[
&¥* #U%R:VK_ÀKÉV
&¥+ %R*KKSPSsS±RÁZÆVÉK
&¥, #]CSFMKHpSÀHÉZ
&¥- %RQNtS«LÃHÆSÉR
&¥. #TTSpS}M±S³SÁS
&¥0 «L¾Y¿NÀWÁVÃK
&¥2 ;RKesRÁIÆU
&¥4 #W%T;SPSRSXR]RkN«L³RÆM
&¥6 *LÉX
&¥7 #XPTZUpUÀMÆV
&¥9 #k%V
&¥: 1S;MKZpZÆbÈF
&¥@ CRGRTTVStTÀZÉM
&¥B MRYRZNvSxR³NÀRÁUÆNÇM
&¥L MRVRxR±[ÇM
&¥M #UPTTRsT³RÉT
&¥T #[?SÉV
&¥W #_%S*N1MQM
&¥Y FTKfyLÆNÉT
&¥] ;Rpf
&¥k %SPSTSpVsR«LÀIÁSÆUÉL
&¦% :YKRQRÉT
&¦- ;N@RCTuN
&¦0 :TDRIRJRKSÀN
&¦2 (NBRF[GK¦LÅKÆTÉ[
&¦A %N:SCRGRKRQR
&¦G 6N?RQR
&¦V 'M(K:TJUKX¦NÉL
&¦¯ 6LQn
&§% :V;SDVÆRÉS
&§( BUDRFN{N«RÆL
&§- :RDR[RÆUÉU
&§3 ;ZBR
&§4 'U;TDTHNjM{NÆN
&§: :L;T@NFJHKÆYÉ[
&§G ;NBVDTHNjNÆM
&§K '_:RÆL
&§m 'a
&§Ù :aFMÆNÉV
&§Ď 6NDR
&¨% @NVUxN¦IÇZ
&¨2 ANVT
&¨A VYpRrR
&¨K UTVKh_
&©% ¬M³SÉ_
&©0 .R/U0R4N
&©W #L.d/L0M³K
&©h 'N)N/[
&©y .L0j
&ª% 1SGRoZ½X
&ª( %NGRJRoS½RÃ[ÆL
&ª+ 1R:MzN½[ÈM
&ª- ÀMÄH
&ª0 %LoS}NÂX
&ª9 %Nob½U
&ª: GSÀKÂZÃUÆM
&ªA 1SGVzK
&ªE ½WÉV
&ªG GTÂW
&ªN oT½Y
&ªT od
&ª¦ GaJU
&ªº ÀNÃb
&«% *NiRtSwS¹S
&«0 2LÀN
&«2 2RDNJRKVaNsXwM³T´M
&«A 2RUR£S¤R©R±NÉK
&«K VWtT
&«N [S~RÁNÆLÉM
&¬# £R¥S§S®S
&¬% £U§YÆY
&¬' #M%S¢[¬M®T
&¬( /N£T´SÃZ
&¬) %N¢]£R
&¬* nM¢Z§R®T
&¬+ %N¢U¥R¬R
&¬, 'N7LnN¢L£S¦Y´SÃUÆV
&¬- £X´RÃbÆJ
&¬. #M¢T¦S¬S®T
&¬0 nL¦UÃR
&¬2 ¢Y£V®R
&¬4 #M¢U¬S®X
&¬9 ¢V£R§N®X
&¬: cN¢[£X
&¬< ¢S§T
&¬> zR¥S§N®T
&¬@ #N¦R®aÆN
&¬A ¢c£T§NÉL
&¬E ¢[¥S´S
&¬K %N¢Y
&¬N «S®SÆ[
&¬Q ¢b
&¬V (N¢Y¥W
&¬e ¢]£X
&¬j ¢d
&¬q ¢B¦j»NÆNÉY
&¬® ¢a
&¬¾ ¢N¦b
&¬Ü ¢g£V
&®% %U/X2UKU}R«MÆVÉJ
&®( ,R2V;R¦T
&®+ 'S,U/S4RKSxR´RÆR
&®- 'L,S3NzR¦TÉZ
&®. /V3X4TKU
&®0 ,W3UzU¦RÉS
&®2 2X4R;NFV´RÆCÉN
&®4 %M,R2R3SpNzT¦S¬N´RÆK
&®5 %S*N,T2M;UKRzT
&®6 2bÆS
&®9 #[%NÆX
&®< #S,T2U4TzT}SÉS
&®A #N%Y,RzS¢TÆN
&®T #_;RÆV
&®W #]'_ÆN
&®h 2S4TÆM
&®j 2Szd
&®y KS¦UÆ]
&®© /c
&¯% YTuT¿NÆEÇaÉR
&¯A PTQS
&°% %S)SVNnN£TÆMÉN
&°' 6R:S;RNRTRYSqR¶R»NÁW
&°( #S%R6RMR[RpS£V¯M¼R
&°+ 1S3L:SJRVT£R¦S»R
&°, 'R8R>RdS¦R¨S°RÉS
&°- MSQNYT[R°S³R´S½V
&°. 1R3L@R}RÁZ
&°/ ;SISJRNR£X¶S¸R½R¾N
&°0 6R£UÁ_
&°2 %N(RjRyR~R¢N¦S©SºR
&°3 2LNTjRqRuT°T
&°4 DRYRyR£N¯N»S
&°5 5MzR£R¨R³NºR¼U
&°8 #R:RARCN£XÉN
&°9 %V7U:RpS§M¬TÉK
&°: >N@SQReSpS«N³RÇN
&°D )R*R6S;SKRPReRmSpR¤RÆM
&°F 6T¸S»c
&°G ASDSFRMSORTRVRYS[RdR
&°L 8M:SINJSzR©R¹R¼i
&°V +R¤SºS¼d
&°b #RVMaR©S¼a
&±% :N@ZCRUS}TÆJÉJ
&±( 2L@WHeWK}R
&±+ :N;S@TMR[S
&±- %N@RHTLLlRmV
&±. 2NTSmS
&±2 ;M@SW]lS
&±3 @UURWU|J
&±5 UX
&±f TSUW}UÉM
&±ô SZT[lR
&±Ō SWTSWM
&±ŕ CSMSUJWMvT
&²# £U¶S¸WÆUÉU
&²% ER¶TÇcÉT
&²' ETPVRRVSµY
&²( 5T7[¶RÆMÇRÈJ
&²* 5S7TµT¶TÈK
&²+ 5a¶SÇRÉT
&², 7WiNuN¦KÃMÉU
&²/ PU¸]ÈL
&²0 µb¶UÆN
&²5 5R7TVT¶R
&²6 5U7WÉX
&²7 ZR¸JÇ_
&²> 7aRR¶S
&²? 5dµR
&²B 7UNTWR]RxTµW
&²H 7e
&²L 1RNTOTVR]SÉN
&²S 5R7WÆRÈN
&²o 5T7]
&²p µS¶f¸X
&²{ %N¸aÇZ
&²º µU¶U
&²½ 7U¶S
&²Æ 7V¶TÇS
&²ã 7FÉe
&³# @UJNjNmRtN¤I¦I´L
&³% %WHNLUaMÅNÆR
&³' ?VAYaN¯LÉV
&³( %R@NASmTsSÀJ
&³) %T(N?RiM«N´NÉS
&³* ?R´JÆZ
&³+ :S<M?UUTtNwT
&³, LY¬KÆJÉU
&³- %R@RARL]´RÂMÅM
&³. %N:T¯M´MÅdÆS
&³0 :TÂNÅX
&³2 %R:N@VWKaMmTwT¯N´LÆRÉS
&³3 ?[@TaNiNmUÆ]ÉI
&³4 %W:VwRÉK
&³8 %T?RASmSÅN
&³9 %S:V;MUU
&³; %SLTsT´R
&³< :RHMLS´T
&³> U]yNÉM
&³? ?UUUVMÅU
&³@ @TETFRyN´K
&³E :b´R
&³G %R:JAWURwR¯MÂMÆSÉN
&³N Lf´R
&³Y :]ÉK
&³Z ?SLe
&³[ ALUUÉY
&³a %T;SESwUÉJ
&³g :T?R@NUTpNÁK
&³v LW
&³À AZmV¯IÆN
&´% %[FRRR¦T±LÀ]
&´0 ±V¾_É_
&´A 7T?LFSHTMRPVYS_MdRwTyN
&µ% +N?R@NRM¿NÆVÉZ
&µ' ;URVV_
&µ( +N/_>RASxL¢N¦SÆR
&µ+ +K/W>RRRUXVNrU
&µ, ?RAUnU¦V
&µ. ATRTmNnT¦T
&µ0 ;S>TdMnSrS}N¢M¦V
&µ3 ?VU[VK
&µ5 ;TdNnZ¢N±M²U³L
&µ< nXrRtS|N}M
&µK RXVYÉN
&µT /I?TA[n_rM
&µY >d
&µt nTtW²]ÉH
&µu >c
&µÀ A[nJ¯KÆZÉN
&µÁ /_;NAVUVVNnH
&µç UbVN
&¶% 'M(R-M.T:M;NJSUT±KÉW
&¶- (KAM±XÈRÉV
&¶K :N;NEKK[aMÉX
&¶S 8Z9V
&¶W ,[-I.S9N
&·% 3M{N£T½SÆc
&·- 1SÂU
&·0 3R<KÃ[
&·2 %T1N3baN£SÃMÆM
&·G ÂVÃLÆRÈKÉ_
&·ƅ ]JaN|NÃUÆTÈM
&¸# »R½Z
&¸% GR§]½XÉU
&¸( #J%R(LGL§U±N½RÅN
&¸) %RfM}N§]«MÂMÈGÉR
&¸* ±R½XÈW
&¸+ ;V§R»R¼WÂN
&¸, 1SGWoU
&¸- 1UÂYÃN
&¸. ;R½]ÂT
&¸/ GR±M¹T¼[
&¸0 §S±[Ã[
&¸4 (I1NGR±X½WÉH
&¸5 8NoU§U»R¼T½ZÈL
&¸8 ±T¹RÂTÉI
&¸9 %V:M§M¬N½X¾NÂL
&¸; 1cFMGWÂ[
&¸< :NGRo[}I§S¼R½RÈLÉR
&¸@ GR±S½TÈCÉX
&¸F oN±h¹R½UÉK
&¸O 1S;T±K¹T»RÈT
&¸T 1Mon
&¸V Èe
&¸£ 1SGR§RÃZ
&¸Á ¼]
&¹% 9UISnRªM¬MºRÇR
&¹0 8VnTyNºW
&¹S 8aIVyM
&¹T 8Inh´U
&¹h 8Y}N£W
&¹p 8BIS£X´N¹c
&¹y 8>9eJ[
&¹½ 8d
&º% (M7MHNRMµ[¶S¹T
&ºV HMºaÉ_
&ºp ¹TºS
&º{ µM·S¸WÉN
&»% %S9SVM©S³Z¼T
&»' *S9NVG£N©R³VºSÉV
&»( %R(V*T/TKS³M¼VÄSÉN
&»+ #N+S9S:RJR³T
&», 'R+a
&». :WDK©S³XºVÆK
&»/ JU³dºY
&»0 JS{N³LºV¼S
&»4 (U+]{J©SºV
&»5 *U©U³W¼X
&»6 %K*_+V
&»8 *T³]ÉD
&»9 %_(Y+kÉL
&»< #N;U©RºRÉV
&»A *S+_9N{J©T±KÄY
&»F 'd+G
&»Q ©g
&»S )L*]
&»V *T9V
&»W (Y*R+ZÉV
&»_ +U¼W
&»b *W9V©U¼V
&¼# oT¢R¦R³RÆM
&¼% :V±R
&¼' ?RFSGRVRvS±S
&¼( #M%R:RFS|R´RÆRÉK
&¼) /R:Z@MdNrRtRxSyR{L
&¼* %R:S¨RªS¯SÀNÁUÉS
&¼+ 'R(N8L?SQSSRoStT®R±S½SÉK
&¼, )R,SARSRoTÉV
&¼- °R½VÄLÉV
&¼. 2R³R½TÉT
&¼/ 2R?R@RIRRSwRºRÉM
&¼0 2R5SpR½S
&¼2 2S:UVSlRqR´T
&¼3 ERQRSRvTxS
&¼4 %S:S©RªRÉN
&¼5 %S6RdNrR³R
&¼7 ?RPSpRrRuN¨R
&¼8 #M%TBRGS|R¢S½V
&¼9 'N(R+S/R5SdNoRrS
&¼: BSpUxRÆV
&¼; ?RLROSVRoTxR
&¼< ±RÆN
&¼> #R(M*R.R7NBSoR¨N¯T¶N
&¼A %N7N:UBSORaR¢S
&¼B %R7NFTRSµSÀMÁXÉH
&¼D #M*R8SIRMNQRSRwR|R¦R¯S´RÆMÉM
&½% %T5T6T7R8T¶RÆN
&½p 6KµU¶U
&¾% ERsNtL~N¦NÆ]ÉT
&¾0 ,L-W0U9SxNyMzN{N~L¤M¦X¨NÉS
&¾Q ¦V¨H©U
&¾m {N¦d
&¾¹ 8J9Z¦Fº[
&¿% :V>V@SUSVKiRsSuWwTªLÆIÈS
&¿( 'N;R<R@MBG]SiRsRÈS
&¿+ +M6R:T?R@NFMKYUU]RwR¥TªN
&¿- ?RBJQT]UÆNÉT
&¿. %K7S<UBNQVyT
&¿2 FRKUUSVLsLwTÅHÉV
&¿3 ?X@TQR]b
&¿4 %S@NmRwRyUÉK
&¿9 6S7W]U«SÆL
&¿@ ?RARQSiSwSÅGÈS
&¿G KTÉS
&¿K ]WwUÆN
&¿n wWÉL
&¿À A]mS¯K
&À% :MAXmSÆY
&À- ;M¯XÉT
&À0 AL¦MÉb
&ÀK ¯E²NÆ]ÉU
&ÀT <LA]mYnK¯K
&À¾ mc¯K
&Á% +N/SaSnNxM~M¼SÆVÈN
&Á( (N?NBVUZqTwR
&Á- ;NBRwRÃL
&Á0 xM³M¼VÀMÆIÉZ
&ÁK USVLwUÈM
&ÁN []
&Á¨ VNqdrM
&Â# #N%RAMxV
&Â% wTxa¦N¯L
&Â' QHtW
&Â( #N%RaLtS¯N°NÀNÉY
&Â) «RÆN
&Â* %UsMtNxR«VÉT
&Â+ %R:GwV
&Â, 'K*Mt]¯LÃNÉV
&Â. ANtUxS¯L
&Â/ AMtS¯L
&Â2 xc
&ÂK tWwR
&ÂT tIwb
&ÂY tNwc
&Âa :KtGwi
&Â| tNw_
&ÂÀ tf¯L
&ÂÃ tb
&ÂĨ tLw_
&Ã# AUFNaMtVuSvT{L|L
&Ã% ASsZvTwSÆMÉR
&Ã' ARFLQLsTÉS
&Ã( sT´T
&Ã) FNwTÉV
&Ã+ %R:MwU¦R
&Ã- tRxRÆNÇMÉT
&Ã. %RASsRvR
&Ã/ sU´S
&Ã2 aMsHuXvK{L|L¦SÉ]
&Ã4 nMsTwR}NÉN
&Ã: ASsZxT
&Ã; ARQLsVtR
&ÃA sRtR´S
&ÃG nMsTtS
&ÃT sItNwh}N
&ÃY :LsKwk
&Ä# ?SMSZS[M¹ZÉY
&Ä% PS[MµS¶S¹LÆRÉ[
&Ä' %K6K7cNSµD¶a
&Ä( 3M7U[RµRÆR
&Ä) 6RFSNTµLºUÉT
&Ä* 7WRM[K]MµRÄNÆRÉS
&Ä- #N%H7SNLPSÉ_
&Ä/ µi¶Z
&Ä0 ¶gÉN
&Ä4 6ZNKPXVS¾NÄN
&Ä5 6SORTRºV
&Ä9 6j7I
&ÄB 6T7Y
&ÄH 6Xµ[ÆTÉM
&ÄL 1S3N6F7]BRFROS]R»JÉL
&ÄS 7WÉR
&Äp ¶a
&Äs 7LNc
&Ä¯ 7MPTVN[RÉY
&Äº ¶hºN
&Å% #N6M§NÇS
&Å( OT§M
&Å- OSgT
&Å. OXgS
&Å2 gWÆR
&Å3 gbÆT
&Å: g_uN
&ÅN Çk
&Å¯ OFgNÇNÉj
&Æ% 6RTYÆLÉ[
&Æ( (U;T²N¸R¹TÉR
&Æ+ )S7R;T?WVR·SÇN
&Æ0 ¶T·SÇN
&Æ2 (T)N6U7V;RVVrR
&Æ4 #S;]uR²K
&ÆS 6U7R8RÉM
&Æp 6L7JµU¶Y·R
&Ç% ]RkXÆN
&Ç( kYÆNÉS
&Ç- kSÉR
&Ç2 ]VkMÉY
&Ç3 ]UkR
&Ç: ]RkY
&ÇA ]YÉJ
&ÇO ]V£MÉZ
&È# #T%S'LRJ¾NÉU
&È% %]3X¿MÆLÈV
&È' 1_6LRJÉU
&È( 1T3V
&È) 1KÆLÈXÉY
&È* %TÆdÈUÉK
&È, #Y3KÆW
&È- #M%S1W2SÉS
&È2 3bÃN
&È4 %T1U3XÂNÆN
&È6 #Y%L'J1K2R3R
&È: 3T
&ÈA 1U3Y
&ÈH #[%W1L2U3K4R®NÉL
&È_ #S3d
&Èj 3g
&Èª 1_¾NÆL
&È® 3j
&É% %S§TÆNÈTÉ[
&É( )S0S8RHRRRTRsR|N¦S±R³S
&É+ 2R;RwR±SÈaÉI
&É- %NHRdRuU¯U½W
&É0 %R;UIRJNUNVM§RªR±S³VµRÁMÉN
&É3 2U:NERMSTTURÆN
&É4 1S3N>R@RKTOSUR~R
&É5 0S7R9R:R<RISJNRRªS±T¼R½S
&É9 #R'R+S5TTM|T
&É: QTjTqSuSwR
&ÉA %S8N;SOSRM]SnS©R±TµRÉN
&Ê% %W:_aMtNwT
&Ê( ]LtT±N¾LÄMÉR
&Ê0 %S;RKRtT±N²N¸NÄNÆR
&ÊY ;TKW
&Êm ;MHN{G§ZÆc
&Ë% %UsUvR°M¾RÆW
&Ë' PL_Ws]tNuSÄMÅNÉM
&Ë( (MtR¦I°XÅMÆR
&Ë) %T:N_ZªV°T
&Ë, %U.VTMÉT
&Ë- ¾TÅM
&Ë. HLQL_TsStR°U¾MÈM
&Ë/ °RÆVÈJ
&Ë0 (M¦JªR¯RÀNÁXÉ_
&Ë3 °XÆ_
&Ë4 .WPMqSuR~N¯SÆTÉK
&Ë8 %X'N~NÆTÉN
&ËG CKPM_RqRuTvR¯R°SÉW
&ËK BMsX°LÆU
&Ì# +NELcSrR¤N«LÆRÉS
&Ì% #N%R2T>RbNrXÉM
&Ì' 7M;XpTsX¤SÆNÉU
&Ì( #H3N4_6S
&Ì) %M2R5U6U7W£M¤R§VÆL
&Ì+ %U5]6G7H>TrR£LÆM
&Ì0 5TrS¶T¹RÉT
&Ì2 2UÆdÉY
&Ì3 %K4fBLÆZ
&Ì4 %_+N5ScT¤N
&Ì5 ARCTrR¶T·S¹RÉL
&Ì6 1S6L7KzN§TÉT
&Ì9 %S+L5VuK§S®SÇT
&Ì: 4_pTqL¬NÉN
&ÌF :N>WIRwN±N²N¹WÉM
&ÌN %G5S>dÉS
&ÌW %X'V4M§T
&Ìa %IAgÉM
&Í# *M?R@XFNwS
&Í% @RÉS
&Í' 7K:K<NAWwWÉX
&Í( AVÃc
&Í) ?RFNoRyN«K½VÉR
&Í+ :Y<K?VtLwS}N
&Í, LZÉV
&Í- :NARLU«M´VÆR
&Í. ?SARLT½TÃR
&Í0 :R´J½RÃ]
&Í8 ASmT£N´UÉU
&Í; L[sNwV´Y
&Í< ?S@RLYyM½SÆN
&Í? ?XÀTÉR
&Í@ :L?T@TÆMÉV
&ÍE :Z<NÈUÉN
&ÍN LfÉJ
&ÍZ LhÉF
&Ív %MLZ´S
&Î% :X;Y
&Î( <S?S
&Î+ QK¤RÇM
&Î. :U<WJR
&Î0 }R¥U
&Î3 :M?h@N
&Î5 <U>StR}R¥T
&ÎE <J>[yR¥U
&ÎO %N>baTuV
&ÎV :[<KJ[¦N
&Î¤ ;SÇMÈSÉZ
&Ï% (N:V;R§LÇ]ÈVÉN
&Ï( >MHU´UÃTÅM
&Ï+ %R;b«R´UÉX
&Ï- HUKSLSdR
&Ï. :UHX«RÅLÉS
&Ï0 ;T>MHILSÃ[
&Ï4 'M:RHTKYLSÃLÉN
&Ï9 #I:XÆWÇ]
&Ï: Hh
&Ï< %SHRLRyNÃNÈR
&ÏE :K;_LT²L´S
&ÏN L]«W
&Ïv ;NLdÈLÉS
&ÏÊ :X;R²L
&Ð# (MEGMNqJ£TµS·SÆTÉV
&Ð* 6L|MµS·SÉ[
&Ð, 5R6bÆM
&Ð/ 6NVN·_ÉX
&Ð6 %M5V6ZÆV
&Ð> 5T6]
&ÐB 6c
&ÐE 5d6I
&ÐH 5F6h
&ÐS 6TÆW
&Ðh 5k6G
&Ðo 5W6d
&Ðp µl·W
&Ð{ MI·cÇZ
&Ðº %Nµc·V
&Ð½ %N6TµS
&ÐÆ 6XµR·S
&Ðá 5Y6JÇTÉN
&Ñ# %L6N8NIWJVVUaUyN|K¦M
&Ñ% %SISVSÇMÈUÉV
&Ñ' IRVRx[
&Ñ( tLxTyNÈUÉS
&Ñ) a]|NÉL
&Ñ+ %N8M>MIUxUyMÆM
&Ñ. 8MJRxTÈS
&Ñ/ VRxVÈRÉN
&Ñ0 JSsNtNyJÈUÉY
&Ñ2 aYxSÉN
&Ñ4 %LJZxUÉN
&Ñ8 ALxGÈUÉ]
&ÑZ xYÉG
&Ñb JTVYxFÇV
&Ñn x_
&ÑÃ sDxb¦N
&Ñ× aWxU|L
&Ò# VNmR
&Ò% lV|WÆMÇT
&Ò' 6MSRTYVK
&Ò( STbXlRªM
&Ò. SRTRlR
&Ò/ VNlX
&Ò: TTlV
&ÒA 6NSTTY
&Òď ÇV
&Òŋ lbÃN
&Òƍ 6M7NS]
&Ó# 'R-U1R
&Ó% %X/T4U
&Ó( 1Y
&Ó) -T/U1V
&Ó, 1_
&Ó- 1c
&Ó2 %M4ZÉX
&Ó4 -V4Y
&Ó9 %[5L:N«N
&Ó: 1Y4V
&ÓA 4Y
&ÓN 'j4E
&Ój 4a
&Ó© /g4H
&Ó® 4a
&Ô# %[aW«N
&Ô% %Xa]§X¿NÆUÉL
&Ô( %R/X§SÆTÉS
&Ô5 #T*L+R<UtR§S
&Ô6 #T%I'J+b
&ÔT <X?MmTÆL
&ÔY :S<X
&Ôm +i{N¯NÅNÆS
&Ôu :V<]
&Ô» +T/_²M
&ÔÀ +L<LmUtVÆ]ÉN
&ÔÁ /atSÆTÉI
&ÔĒ %_+L<L¥JÉM
&Õ% :Y;WwS{TÆUÉM
&ÕA #N%NAV{X
&Ö( #N+L?RAXCN[SnJÆR
&Ö- CR[S¯Z
&Ö. )S?SATHIJRnL¨M¯T
&Ö2 %U:RAS¯c
&Ö3 ?SCZMaTKUJWK¯J
&Ö5 %S*N<NATCYISUI±R
&ÖA AR¯WÆMÉR
&ÖG :NAV¯Y
&×# %S2VtWxL«N°N
&×% %V2TDRaSsNxU
&×' #RFS]VaR´RÉL
&×) DTEUaV
&×* Æ_
&×+ %R2M:N;TKUyKªN´WÉK
&×. DS_TzNÆTÈT
&×0 2V;SKStRxN«N¿NÆMÉN
&×2 2RsM
&×4 #W2MER{V´S
&×6 #_´U
&×7 aRxKÆX
&×> %S2L:NaXxRÆM
&×A %SDRFM{W°N
&×Z DTFX¦NÉN
&×~ #V;SÆU
&Ø% :M?_FMmTÀN
&Ø( %NpMqZrNÉN
&Ø2 1ZqTÉR
&ØT <ImV
&Øf _Lmf
&Ù% :W?JK]mW
&Ú# 1RARETPRZRpWxR«V´N¶R
&Ú' 6gVR]Rµc¶:
&Ú( 6VARÉZ
&Ú* 6XETpS
&Ú+ 5N7YUR¶U
&Ú/ RRpSµZ¶j
&Ú0 µaÉU
&Ú4 %T6M7aWR«R
&Ú9 6F7l«W
&ÚB 6[7S¶J
&ÚH 6G7Y¶W
&ÚL 6Y7IORQR]TxR
&Úx 6J7g
&Û% )M:[>T?TAToR¿NÇNÉI
&Û) %L;X?UATUTwW
&Û+ 'N:T;R>S@RUR¦N
&Û, >VLUoW¿NÉV
&Û- :To[±MÉW
&Û3 @fsNwKÉN
&Û4 :U?S@SINoRsMÉL
&ÛN :f
&Ûn 6N?aAN
&Û¿ :I;YsNwU
&Ü# ;UCNDVINJ_|S£TÇK
&Ü% ;S{R|T¢V§_
&Ü( 9W>NyWzR{V|S~R
&Ü* ;SCMDUzK~W©M¯S½NÆ[
&Ü0 Ál
&Ü5 yUzR~S£R¤T¥R©R
&Ü6 ziÆS
&Ü7 |S¤j
&Ü< tMuJzT{S}R~V¢V¤U«MÉS
&ÜQ £S©o¯S
&ÜT ;R}o
&Üm {h
&Üp J[¹Nºk
&Ý% #X%W'M+R£VªR«U®R²R
&Ý+ (V+R>N«R®R³Y
&Ý2 'J£RªS«WÆVÉ_
&Ý4 'R(V3NHJKS£W®UÉN
&Ý9 'X+W1L{M¢N£U®T
&Ý@ (R:R<V>N{N}L£T®cÉF
&ÝV 'F(i
&ÝW #N'b+W.N1M{G
&ÝY :NKaÉR
&Þ# %T2R4N:T@RKT®N
&Þ% %X2V4M:V@RERÉK
&Þ' HaTTÉS
&Þ( ;UHVTTÅM
&Þ) #MHUTRWMlT«RÆSÉL
&Þ* :W@STSÆKÉS
&Þ+ :V;V?RÇM
&Þ, ;XHYTVWM
&Þ- ;RHSTRÅKÆNÉT
&Þ2 2T4R;WHNÉN
&Þ3 :N@RESHNWMlVÆN
&Þ: 'LHYÆIÉ[
&ÞD ;TlSÉM
&ß# aShMiVqN·X
&ß% %R(MhLiR¦S±L²NÉW
&ß) %S<WhNiWuM§NÅM
&ß* (MiWnN¦NÇ[
&ß, )K6N7LiT¦S
&ß/ ·qÇ@
&ß2 %SiUÅMÇEÉZ
&ß7 Ç]
&ß> <[xMyN¦S·TÇS
&ß@ ¦IÇU
&ßp ·hÇK
&ßÆ 6K7K¦N·[ÇR
&ßë ±NÉZ
&à# %N?NCNqUrR
&à% VVdZqR~SÆJ
&à' 6M;YCNHN_MpRqU
&à( ;YVTpLqTrT²NÆNÉL
&à) HNqTrU~S
&à2 VddT
&à3 ?JVbqR~d
&à5 5NddnL
&à7 VTdbqM´N
&à8 dSrR~U´N
&à9 dRr]²N
&à] VGdMpirI
&àk pc§N
&àĔ #Np_
&á% %V5N7LCYmNuRÇU
&á- CVeSfSmU
&á9 5b
&á: eWfVmTuX
&áG %MCTHNeRuY
&á{ CYMJmYÆU
&á½ %Z5W
&â# %M:MARENªUÇT
&â' :M;R¦NªR
&â( ;UªR
&â* #N;IAT]UwS¦SÉS
&â+ #N¦Z
&â4 (R¦TªS
&â6 (f
&â9 (YªT
&âQ ¦jÈN
&âV ¦UªV¼L
&âW (a
&â_ (_¼K
&âg :K;YwdÉN
&âm (a
&âr :bÉK
&ã# %S|J¼[
&ã% %X7SRS³RÆUÉM
&ã' 7_HLPK³R
&ã( µRÆ]ÈR
&ã) %X7H<NRSiNzL¥LÉT
&ã2 ±SµTÆGÉW
&ã8 ³WµTÆbÉI
&ã< %M7WPNÉS
&ãS 7aÉB
&ãy ÈTÉX
&ä% 'MkSÆY
&ä3 jeÆKÉN
&ä: ;MhRÆR
&ä< ]NjXkS
&äG VN]NiRjTkR
&äf kg
&ä¨ VNhm
&äÇ ]Kko
&äČ ib
&å% :RCSMSsK·T¸T¹NÀK
&å- :R³NÀXÃLÆU
&å0 ;R¸j
&åY K_
&åº ¸h
&æ6 ,T
&æ9 ,Y
&æE ,M-g
&æF ,N-n
&æW ,]
&æw ,N-c
&æy ,J-h
&ç% #L?R@TUR[RnKÆMÉX
&ç+ [SrN°MÆU
&ç3 ?T@]°KÆW
&çB 6N?]DSEU
&çT ?_nM
&çn ?f
&ç§ ;TDWÆRÉN
&ç± ?K@U[V
&è% ;M·S¸TÃMÄRÉT
&è' EN·]ÄTÉS
&è( #V%M7SpM¸V¼N
&è- ENÄh
&è/ ·[¸c¹L
&è0 KR·d¸L¿NÄY
&è5 #V*M¸W
&è8 #R%NÆN
&èB £N·[¿MÄR
&èF KRÆN
&èH 6L7UKY¸]
&èº ·h
&é( mYoNrR
&é0 5N:M;MqNrV}S~VÉN
&é3 EUSUmW}S~R
&éB T[ÉR
&éj TI~d
&ê% #K%W'RªVÀKÄRÅU
&ê( #Z%R(R@N«R®R³IºY½UÅL
&ê+ %S(X:NKR«RÀJÄMÅNÉR
&ê. ®R½SÅS
&ê0 ³IºV½SÄSÅd
&ê6 %J'TÄKÆ]ÉX
&êF 'ZªR«R¬R®R¹MºKÄZ
&êN ªU«T®U
&ê_ ºd¼MÀJÅI
&ë% >SFRVJsK~M¦SÇW
&ë( >VGNnSzN|M£M¤M¦WÆNÈU
&ë0 >XKNzN{N|L£N¦ZÇLÉN
&ë5 nZtNyN~N¤N¦UÇM
&ëT ng}N
&ël ¯KÆ]Éc
&ë¤ ¦GÇbÈT
&ì% qVÆKÈ[ÉS
&ì0 #N%R(S*M}S~S³UºN¼NÃNÉS
&ìT }[
&í# %V)S}M¬N
&í% %V)T@LªU«LÆMÉT
&í' (S1N@LHNaK{YÇJÉX
&í( #V%R1NaYsM¬NÅMÆG
&í* %X¾NÆS
&í4 %e¬L±MÉF
&í7 #R*IjN¬MÉk
&í9 #S%S(VªT¬NÉH
&íV #N(d7N;N
&íW (XsKÉL
&í[ %XªbÉF
&î% :XHWyU£NªN¿N
&î( >TIRyRÆNÉN
&î+ LSyX
&î4 ISyU
&î9 %K:[IMJWxN
&îA <MLRyW¦TÉI
&îQ yW
&îV 9LIMJYxNyV
&îy >XITJNxMyC¦V
&ï# /N;UÉR
&ï' ;]uM
&ï( HNÆ]ÉR
&ï* ;]ÆVÉJ
&ï+ HN±LÆZÈR
&ï- ¯JÃLÉa
&ï4 ;f>N
&ï> ;dÉB
&ïw ;MÉb
&ïÕ ;a
&ïŔ ;HÉ_
&ð# %R)V;JIUºR
&ð% ,M-R0]:R±SºTÉU
&ð( >SAVCMURÆYÉU
&ð) :U?WUYpN
&ð, 'j)M0U>VCKÆV
&ð. %V'M0R<I>WASISUR¯K²SÉN
&ð/ IUJG¯M±TÉX
&ð6 %S)f0X
&ðL )K0W±MºV
&ðM %T'R0R;L?WAYsMÉM
&ð© 0h
&ð¹ 8Nºe
&ðÀ Aj¯H±N
&ð÷ #X±Fº]
&ñW ÈBÉd
&ò% #M%RªU¬TÆV
&ò( #VHN°NÀWÅSÉV
&ò, KMªUÀcÉT
&ò- ÃNÆS
&ò. ¬TÅ]
&ò0 %WÅe
&ò6 ÀaÅNÉT
&ò8 #X¬SÅT
&ò9 #V%SªTÃNÅGÉI
&ò@ #RÅ@ÆTÉf
&òí #V%MªXÅN
&ó% E[~RÆT
&ó- HNbXqVvM£M
&ó3 VNaLmTqTuMÆ[ÈJ
&ó: qXÆU
&ô% hXiTÆNÈMÉM
&ô( WNlTqSrU
&ô2 VUWNiWlSÉN
&ô3 SRTSqUÇNÉN
&ô5 %T*KlUrSÆV
&ôv r]
&ô¨ hZ
&õ# ;UsMxV«MµRÃNÉV
&õ% #R'TxT¬NÉW
&õ' 7ZFTÄRÉS
&õ( 'TµUÄYÇL
&õ, #T'_FGKWÄM
&õ- 'YµS
&õ0 'RRUÄg
&õ6 'fÄK
&õS #RÉ_
&õY 'MFTKU
&õn :LwbxWÄKÉD
&ö% ,R-VyR¨Sª]
&ö+ ,R-T0NKSyR£U¦KªV³M
&ö4 ,_£R
&ö9 ,VTKyTªUÇ[
&öF ,M-]>NªL
&ö´ ª_
&ø% :RHNnNrR§R³SÈRÉU
&ø2 %L(R<SaMmN}NÈ[É[
&øW %[(S*U+S
&ù# AMVRrU~_©M
&ù' VarL~N
&ù( USpcqV
&ù) UXpSrW~N
&ù+ :MUWdUrU~R
&ù2 ;VUVdWqR
&ù5 :N;THNUTVKdY
&ù8 ;LUSVRdSpV
&ùI dWpV
&ùO AMUTV]²M
&ù] ;NVJdUÉY
&ú# #L:NcWnM~R
&ú% cTÆZ
&ú( cS°X
&ú, 1T}W~T°X
&ú- 1VcTÆS
&ú2 1N3MÃZÆXÉM
&ú3 1N3M}U~TÃYÆY
&ú7 cg
&ú: 1RcZÀN
&ü% #M;UÆ]ÉS
&ü' ENPU_S±]¾]ÉS
&ü( %U*KÀZÉV
&ü+ #V%S;V_SÀJÆN
&ü- ½NÀRÃNÉU
&ü0 #S%U¾[À]
&ü6 #X*KzMÉY
&ü9 #bÀLÆZ
&üM #[ÉU
&ý% RSZMa_ÆJ
&ý- ZR³L¾S
&ý3 ZcvT
&ýB ZTvT
&ýD RNZb
&ýs Zb
&þ% :M@ZDU³RÆJ
&þ' @YESKT³X
&þ( @VÉV
&þ+ ;R@UDTKR
&þ- @RDRERKR
&þ: ;SmV}NÆT
&þl :M@ZÆH
&ÿ% dWgRkR§X¬T
&Ā% :cÃNÉW
&Ā( :WBWaRÉM
&Ā+ 'N:YBRaUxWÇYÉM
&Ā- :YBSÃNÉS
&Ār K]ÉI
&ĀĦ ÉT
&ā% FR_btRuR
&Ă% %N@RDTFU¦U«S
&Ă( %NFY]S¦RÉM
&Ă+ #M'[FV
&Ă2 DVFTsIwWÆN
&Ă3 @]]b
&Ăc @VDSFUÆN
&Ă¾ aS¦DÉc
&ă# hYjS
&ă) jVÆT
&ă3 hYÆWÉI
&ă7 hWiRÆJ
&ă] hY
&ă¤ i[ÄNÉK
&ă¨ hb
&ă« iXÉT
&ăČ iX
&Ą# £R¦T®NÉN
&Ą% ¢N¦R©MÆZÇU
&Ą( :N;N¦S´W¾LÆMÇUÉN
&Ą) 5W£W
&Ą+ 5X£Z
&Ą4 ¢N£V´R
&ĄQ £X
&Ąe ¢K£a
&Ą¾ £C¦aÆM
&ą( 'NuEÇXÉa
&ą9 @NÇTÉc
&ąB PTuS¿NÆK
&ąK udÉK
&ąO QRue
&Ć( 7NÉW
&ĆA PN[T
&ĆN ;X
&Će ;d[G
&ć# aMvNªJ¬UÆS
&ć+ #LªK¬Z´NÄN
&ć, ¬RÉY
&ć2 ¬g®R
&ć4 |N¢NªL¬R®W
&ć9 ¢MªI¬[
&ć: aLvNÆYÈK
&ćN |MªL¬U
&ćĺ ªG®_
&Ĉ# %W?UVWÆTÉI
&Ĉ% ?W@URSUSVV¿NÆJÉM
&Ĉ' ?N@SPXRWVW¿MÉV
&Ĉ. @RARRSURVSZN]MmN
&Ĉ2 ?T@TFNVU
&Ĉ3 ?U@RFNUX
&Ĉ> @JARUX¯U
&ĈB %Y<N?VPRVSÆN
&Ĉn A[sJ¯U
&Ĉ± @UMNUT
&ĉ% #N%_:M«NÆMÉT
&ĉ' #M%U1_ÆM
&ĉ( #N1X3MÉT
&ĉ* #V%Z3MÆG
&ĉ+ #S%S*N«NÆV
&ĉ. #N%WÉY
&ĉ4 #a%VÆNÉK
&ĉ8 #H%XÉU
&ĉ· 1e
&Ċ( #J%U+LBTvR{M³R
&Ċ+ :[BX
&Ċ/ tS³j
&Ċ5 *S<V³S
&Ċ6 'T*[
&Ċm *_
&ĊĀ *HBaÉS
&ċ( bW
&ċ2 bZ
&ċ4 mS|Y}N
&ċ: bb¿N
&ċ< 8L£d
&ċQ |c¤I
&Č- ib
&Č3 ic
&Č: iUjJ
&č( %S6S>NbVtN²SÈR
&č0 JR¹UÄV
&čF )R*T6RJTbR©V±W²X¸N
&čO JS±B²[¹U
&č_ )V6[¼N
&Ď2 DVJWxN
&ď: TWmZ
&ďA T]|R}N
&ďG T]mR
&ď{ TMmg
&Đ# %N¦U
&Đ4 qN~Y
&Đ8 qW~R´WÉL
&ĐQ ~[
&ĐR ~Y
&Đj ~a
&Đv rd´U
&Đì q_
&đ- @LETÉW
&đ2 ;SEXÅM
&đ3 EVmL
&đ§ EUÆM
&đ¶ EGKg
&Ē+ %NHL¥X
&Ē6 #N(N*M+b¥M
&ĒQ +L¥c
&ĒV +_¢K
&ē% %[©MÄ[ÉS
&ē0 8N©L¹S½VÄ_ÉI
&Ĕ- BTdT°YÃSÉL
&ĕ# ;M>NCMDTGKIWJSÈRÉI
&ĕ% tLxYÈWÉX
&ĕ( ¦N¾MÈaÉR
&ĕ+ ;SDSIRJT¦MÈNÉT
&ĕ. CNJRtNxS¯NÈW
&ĕ2 3NDHGMJRtNxWÆNÈR
&ĕ£ ;UDKJRxXÉN
&ĕÁ ;WAJDKJTÉR
&Ė( ´V¸U
&Ė, '[(M±K¿LÉU
&Ė0 ´Z¸XÄW
&Ė8 ¸R¿MÄLÉU
&ĖF 'N³_¸Y¿N
&Ėt ±Z
&Ėč ±L³WÄS
&ė( 2MeYÆJ
&ė3 eSÁMÆR
&ė: e[ÆU
&Ę+ µZÉZ
&Ę¯ #M%T6NQ[¿N
&Ęą Qe
&ę# %NÆMÈX
&ę% 2S§NÆSÈZ
&ę) §UÆX
&ę+ §YÆMÈX
&ę/ §F¾MÆNÈcÉL
&ę9 §b
&ęR ¢K§S
&Ě% %R5N?SENoSÈ[ÉM
&Ě- 5LuM«M¯K°J½TÉX
&Ě9 %SoR¯MÆMÈcÉE
&ě% %[ÀTÉT
&ě( %W;NBNbYtN¾MÀIÈS
&ě+ %RvM¦N±MÈT
&ě6 #Z'WÈJÉU
&ě@ #S;NBNIRjN¦N§M¾MÈRÉS
&ěB %KÀo
&Ĝ% #L%YHKKM§]ÆR
&ĝ/ ITJ_±N³NºL
&ĝ4 +NJZ
&ĝF IjJJ
&ĝ_ +NITJ[
&ĝ§ 6MBaÆN
&Ğ( a[¨S©V´N
&ğ% %R8N±S¶U¹R»S¼R¿NÀUÁTÄRÆNÉJ
&ğp ¹WºU¾M
&Ġ% ;Y@WDR±NÆNÉL
&Ġ- @aÆMÉL
&ġ2 ;MtHuTwMxWÉT
&ġH £TµZÇW
&ġK :NRSuTvSwMxW
&ġû ;MÆVÉS
&Ģ# ?TAUETQT
&Ģ' PWVR±W²MÉU
&Ģ) %M-XPW¬NÉL
&ĢB 1SFSGRVRxR
&ĢL RRVSYRxR
&ģ# 1N3NaT²NÀMÉX
&ģ' 1K6KaS±M
&ģ3 RY
&ģ7 Ra
&ģ; RZ
&Ĥ+ ¤Y
&ĤQ ¤[
&ĤV ¤Z
&ĥ% %]uT±Z´LÄJÉI
&ĥ( ?NHNbKsL¢MªL±W³_ÄW
&ĥ0 uR³cÉL
&ĥ2 ³Y´[
&ĥ4 ´UÈc
&Ĩ% :XBSKRÈUÉN
&Ĩ( :S;RBdGKÈU
&ĨY :X>NFXÉD
&ĩ# ªN¬V
&ĩ) ¬T¼N
&ĩ4 %S¢NªS¬S
&ĩ9 ¬a
&ĩh %U¬V
&ĩx ¬[
&Ī# 2TRM§SÆZ
&Ī% #T%T2T4R§R±NÉL
&Ī' %T7I¶MÉW
&Ī- #U6LoS½RÄMÅNÉ[
&Ī6 *M2S§TÉM
&Īl %HRNoU½WÈN
&ī% VNbVrXÆSÈTÉI
&ī- _NbdrS
&Ĭ: CZGN
&Ĭ{ CY
&ĭ% )T2M¿NÇ[
&ĭm )b
&ĭy );*o
&įK PJsNuf
&İ# +MPW¥M¿NÆU
&İ' %T+MP[aVuN¥M
&İ; PY
&İ¯ Pa¿N
&ı# YS¾N
&ı' PMSNYZuN
&ı1 Yb
&ı; YX
&ı¯ ¾N
&ıķ YUuN
&Ĳ% #T%b*I§MÆNÈNÉU
&ĲS #V*[
&ĳ4 ,U-W4M
&ĳ9 ,S-Z
&ĳW ,U-W
&ĳh #L-S8M¾[
&Ĵ3 MNTNXVÆMÉK
&Ĵ: ]fÆM
&ĵ' PNSSÉX
&ĵ, #L%USUTVÆMÉM
&ĵ3 MNS]ÆTÉL
&ĵ7 T[ÉK
&ĵB T_
&ĶV -_ª[ºV
&ķ# Y_]VsUÇL
&ķ' YSsS
&ķ3 YXsRuNÇI
&ķ¯ YTuNÇS
&ĸ3 NRÆN
&ĸs NX
&Ĺ/ BRIUJb±K³L¹NºKÆH
&Ĺ: BgÆM
&Ĺ§ 6L7MB]¿N
&ĺN 'E´U
&Ļ2 aV|NÉU
&Ļj aZ
&Ļ¶ aK¿e
&ļ' :LFMQNa]s_ÉT
&ļ( GIcNpNÀaÉZ
&ļ4 'N£V®b
&ļ9 'K£VªZ®]ÉJ
&ļH %U4R£M®Z
&ļx ªW®eÉK
&Ľ0 #N-T¾XÉT
&ľ% %L:WBNOKaLªLÁKÆZÇV
&ľ) :V;HBNTKlVÆX
&ľ- °UÇL
&ľC °a
&ľr :ZOKÇ[ÉH
&ľÅ OVÇU
&ŀN LN®WÆ]
&Ł' QUuUµMÇ[
&Ł( sMÇTÉ_
&ŁB QXuY¾NÉL
&ŁD QUuVÆL
&ł# %T+SaN¢K¥W
&ł+ %N+S/R¢M¥U
&ł6 +c¥K
&łV +W/W¢L¥VÃMÆL
&Ń. HNÂZÆSÈUÉN
&Ń0 %MaL|MÂZÆKÉW
&ń% :L;KqRrWySÆMÉU
&ń( ;TVMqVyRÉS
&ń8 ;SVNqSÄNÉX
&ń¨ ;UpSqRrY
&ńÁ qbrM
&ņ( WTbU¨V¬SÆM
&ņQ |_
&Ň% :NRMvNÆTÉW
&Ň- qRxL|MÆTÈT
&Ň3 }n
&Ň· ÆdÉG
&ň% %V:R]J¢NÆIÉW
&ň) :Y?UÈT
&ň2 ;U?U]MÆNÈX
&ň8 :U;RÆYÈGÉR
&ňe ;iRK¯NÉK
&ŉ( BNqS
&ŉ- qX
&ŉ8 qVÉK
&ŉv qEre
&Ŋ% 'I0]ªT«V
&Ŋ, ']0TªS«R
&ŊN 'NªV«V
&ŋ3 lRÃN
&ŋD l[
&Ō3 SSTVlU
&ō# ;SFR±MÉU
&ō' FSV[XRxM
&ō3 h_
&ō¨ hUrY
&Ŏ# %T2S4S«S
&ŎN 'G«X
&ŏj }a£F
&ő( %NRSaMbRvN´UÆZÉM
&ő0 %T*M´[¿NÄXÆL
&Œ# %T+LjLkT
&Œ- kd
&Œ: jLkY
&œ' ;ICWMNPKÇWÉR
&ŔƉ 'M:Y;VJN¯NÈN
&ŕ3 CWM[WMvRÆN
&Ŗ% %XdW
&ŗ+ #L%Tz]
&ŗQ zd{S
&Ř# @TvN{M|LÆW
&Ř% :Z@UaM«MÆV
&Ř» Km
&ř# ;MyN±Hºb
&řu Il
&řã ±iÉ?
&Ś+ #[ÆWÉN
&Ś4 ;g²IÉH
&Ś5 #S;SHN²_ÉK
&Ŝ# @KU[
&Ŝ' 6MUaVM
&ŝ. :VHRKTpTsM´VÈR
&ŝ0 yN´XÄY
&ŝI :M±M´XÆ]
&ŞQ £S¨X©W
&ş( Ab¯N±N
&ş: ?XsL¯U
&Š2 ;VDWENÁL
&Š8 rMwSÆMÈTÉX
&š0 ÃMÄi
&š3 ?l
&šB ?VsLÄ[ÉS
&ţT me}K
&Ť' MXµM¶M¸UÁL
&ŤB JUMa
&Ũ3 jWÆW
&Ū. #epU®V
&Ū0 #d¤L«SÇN
&Ů- #L%Y1N2V3LÆZÉJ
&ů3 qbÉW
&ű% %MaU§]¿N
&Ų% #R§aÉN
&ų' :X;f
&ų[ ;HÉ[
&Ŵ( FYxMÆU
&Ŵ) FSÆYÉG
&ŷ9 5Z
&Ÿ3 dUÆW
&Ź# CMp]ÆX
&Ź) %N6W7V
&ż2 s[wT
&Ž- gX
&Ž7 gXlR
&ž6 ÆVÉY
&ſ¹ 8LWGÇe
&ƀF ÉZ
&Ɓ¤ %V¯aÉD
&Ƃ9 4N§W«[
&ƃ: 5CnNufÆR
&ƄK FNsXwWÉN
&ƆF 'J±Y²I´_ÇNÉS
&Ƈ< «aÈR
&ƈE 5N¶VÉ[
&ƈF ¶Z
&Ƌ2 DUFNÆb
&Ǝ( ?MVU¾MÉY
&Ɛ# sNtVuS¦LÆMÉL
&ƑY >[
&Ɠ# RJVN|WÆRÉW
&ƕ/ ¹]ÆM
&ƘO ta
&ƚ2 x[
&ƛ: °[
&Ɯ( RN°cÉR
&Ɲe ÃUÆSÉZ
&Ɵ% :c¿N
&Ơ· ;NÃUÆVÈLÉJ
&ơ9 re
'# (S:KCTQVVYuI¦L¾[¿JÉX
'% #W;TFWRSZXaT±SµUÉU
'' 6Z7ZF]¬SÉb
'( FTGRLSWR_RsRxR±T¾UÆK
') -KARQS_RqS¯MÉV
'* FRsV£T¨V©K¿YÁ[ÉU
'+ HRLRMUVS°U
', FXKKm[uJ¾MÈNÉY
'- ?NMUTSYSZX[R]NwRÀM
'. 2RMKPRSNTRXRqMsSvRwT¨Y©LÁXÈUÉT
'/ 6IJT±SµT¶W¸RÂYÃWÆN
'0 HJµX¾WÁX
'1 HTMbSNsRuT¯RÉR
'3 MgNYPKXSZLÆR
'7 5NHN_b¤TÆW
'; DTNSTRUR_NwR
'< #NHNMSURVN_[zT{S~S¤TÆL
'> %NNUaV
'? 6RMTPTTSVRZS_KwN¶R¿SÉX
'B MR_Y£Z©K¾_
'C sU¾_
'D SWTXXSaWuTÆJÉJ
'I #U;XaRtMuGwT´UÇZ
'J %K;MFTHRRRTVaRvW~R°N´MµU·R¾MÁLÄRÈNÉT
'O %RV[_RÉM
'W (Z1X6W±MÈJÉS
'[ _fÉF
'_ %M6e£RµV¹I
'a :R;DMXmVoS²NÈIÉ[
'b 7SHXJIRNbYmUÁ]ÉU
'e DTHi
'f :TM[_YoSsNÈT
'g %N:G?_FYxLÈVÉT
'h *K,N-IFXKS_TaL¾WÉS
'i 1RVS[RsMuSvUwR¶WÉW
'k ?SVL_SpZsRvS¶S¾S
'n QMmKsRwVÉH
'q ¨@©b¬U
'{ _NmJvS
'| ?NFgmR
'¢ F[MS¾]
'¥ FWKHPV]RsS¾U
'¯ OJPWQTsN«IÇX
'² ?RETFRPWRRVSµXÇIÉV
'´ ?SHTNRPWVS_TuN
'µ ;TRVV_nI
'¶ #R8K9];TJXZGaX¹LÉT
'¹ 8L9aIMJY¦M
'¾ 9R:YaZÆN
'¿ :N;XAZMMQU¯I¾MÉN
'Â QHtZwU
'Ã FNQNSNwU
'Ä %H6N7WNTPRÉS
'Ç ;X
'Ë QNsb¾N
'Ò TXVJ
'Ù :NFSPKZ_sN
'Ú 6T7JVS[R]TpR
'ß %THNÇ[
'ã 7[HL
'å ¸f
'è EN·YÄZ
'é SUTWVK
'ó VNqUvLÆRÉU
'õ 7UFU¬NÄSÉT
'û %RQKvS
'ü ENPURU_S±]¾]
'ý ZT¾V
'þ ETKT
'ą P[uVÉL
'Ę Q]
'Ġ ?a@U
'ġ 6UPMRV_KaXvR|M
'Ģ VR±W²MÉY
'ħ ;R[NÇNÈIÉV
'į PXuS
'İ Pd
'Ĵ ][_M¾N
'ĵ MNSUTUÉK
'Ķ ?RESPVqNuNxRÉU
'Ľ _U¾UÉU
'Ł QRuaÉI
'ō FUV]XS]R
'ő %S*MHVXR_[
'Ŕ <c_S
'Ť M]
'ų :Z;V
'Ɗ H_´K
(# /R;T>NCS_SaRbLgV|R°U¼R
(% 3YHT£RÆ[ÉR
(' (R1W:R¨W°[±TÇRÈU
(( %TGT³]´WÃS
() :TASFNGNTR]SpZzR¹SÉV
(* %R_TsVÆTÉ[
(, 'S)R.RCLTUWTaUmN¦K¨RªVÃ]ÆS
(- GUaR|L°S³ZÃWÆY
(. 3SOR_[aMcRvR¯T¾N
(/ %a6NITuR£U¬M³V´Y¶S¹MÄSÆJ
(0 ³W
(2 #T2[3S@TUUaTeSzNÄL
(4 #S+R,R5S6N:VzR¨S³NºUÁN
(5 2R3MbX´]ºF½SÆTÉS
(6 %M'X1a2[ÀdÉM
(7 CIMNTS_XbUcdÆS
(8 %T2R¢LÄS
(9 ,R-S8M;UIRp_qS¬R
(> 2S<RUTbZuS©R´[ÇK
(? 1R4R<NCRGUOUtN~R¯V´RÆRÉS
(D B[CNSNTLlZzMÃVÆY
(F #V)R;LMNb]uNxL´K¶SÈRÉU
(H %S'V)N7R:N;U±N²T´ZÄN
(J %J1R4UAUBSOS]ReR¢R¯R
(K VS]U±M¾SÅNÉS
(L )R.T8L9U;RBMISsUwL±V¼RÉN
(M 'N2S@NCLHS£RÉR
(N RJ]J«S¬S¯MÉc
(O :U;LUX]T±S¹L
(P 2M?MÆRÉS
(R 8N;MBVYV|R~S¦VÉK
(V (R*N:TzR|R¤S¦WÉK
(W %M(V+R6N7MÉ[
([ @LORSMÈS
(] ;RaNp_¿N
(a :VMRURsNÆN
(b ;MaVyN´W¾N
(f #RkgvR¾NÉG
(g :NFSUVmT§MÈW
(i *N3S;NARBRGS]RgR¯T
(k peÀRÃS
(l ;U§MÀNÆXÉV
(m §MÆd
(p 7L8N¶S¹SÃ]ÄXÆN
(r %N(b+N:XÆSÉL
(s ddÇR
(w *WF[±T
({ CUM[¶N
(| %NGh
(} aUÃ[Æ]ÈNÉN
(~ #N%L2NbU´]Ä]
(¤ PNÄfÆR
(¦ Gc
(¬ ¢eªR
(³ #MÀJÅNÆJÉd
(´ dRÉf
(µ +N/a
(¾ ,L-UVNmSqUzN¦VºN
(Å gR§M
(Ç kaÆL
(È 3[7N
(Ë (MtR¦I°]ÅMÆSÉU
(Ï >MHYÃVÅMÉT
(Ó 1U4Z
(Þ H[ÅM
(ò ÅaÉS
(õ Äd
(ù ;RUVpX
(ú cT°YÆTÉL
(û v_
(ü Àk
(Ā :YBXÉK
(ċ ba
(ĥ ³K´XÄT
(ħ ÄMÉg
(Ł sMÉe
(Ŵ FYÆU
)# (L+N:TuS}SªS¬SÉY
)% :X;U§Z«U¬YÁSÆRÇY
)( HWpF°YÆ]
)) fNyV§RÉf
)* 2W;LBGyUzU|R~R«YÅJÉU
). #L.R/S5U7L;UFRIR_R£R¼SÉX
)3 5J6MNT°ZÆTÉX
)6 #R%W)S,TFNÆMÉU
)7 2T3RVS_VaVbSkSpTrSxI§W¾L
): 1TBUGXOTgKqR
)< :T?L¤J¬YÆRÉY
)? ,R-S6RIRTNiNuR£R§S¬RÆTÇNÈSÉM
)C *MBLsWtVuXvRÆFÉU
)J %I-T.R/R8S;SQRVRWRsNuMyS£R¬U¹NÈZ
)P #T(M:VaRrT²F
)Q TNyS|T¤R¯U¹W
)S %Y)S6X8]ÉL
)T <RESoTw[ÆM
)U 5X6S7R;L£L¤S«NÆS
)Y ;ZDSESFTwVÆRÇL
)Z %M2N;[tNxUÆMÉJ
)] VMqXrR~T
)d sYtVuT
)h VNWW~V
)i 'M-S<RhRlRsNtNwUyS¤T¹RÉU
)k -R8V;TiM£R¬RÆT
)l FRsR«S
)m *Y;L{KÉW
)s -LYTZS_UaRbUxM¾NÆM
)u :Z<ULU¥NÇN
)| ;S?LlRmRwT
)} %R:M;MWWvNÆS
)¤ %L;LÄNÉV
)¦ %NGRQTUR{NÅNÆR
)§ 'HBTÉZ
)¨ ;XhRpS
)© .X/S
)® %S2W4SÈNÉX
)³ (N?SiM«N´MÉW
)¹ 8SIU¹U
)½ %U5I6W7V9MÉN
)Ä 6XNUµLºUÉR
)Ì %K5W6V7W:R£L
)Í :U?SFN«JÉX
)Ö ¯BÆVÉV
)Ø ?YÆV
)Û %L:I;X?U@NATUUwY
)Þ ;SHVTRWMlT«UÉL
)ß %ShNiX§NÅMÆMÉV
)à ;NVJqZ~UÈN
)á 5Y7NÇVÉL
)ì 5_6N7N}T~K
)î %M:WHULS£N
)÷ 8TJR¹T
)Ă %LFS]TsN¦S
)Č iRtMÇNÉW
)ę %N2N|MÆY
)Ĝ #V%XHMÆT
)Ĥ jV
)ĩ ©M¬V
)ĳ -V_V
)ņ WWa[bS|G¼NÆLÇN
)ť #Y¬MÆU
)ŷ 5R7NVS
)Ź %N6W7V
* ÆRÉU
*# %U+LHRzR|T}S~R¤TÆV
*% %R6S:T;M£S§WªT¬SÆT
*' 6WDRORRMUNXR_XtSuS¤M¿FÁHÈRÉZ
*( #I%Y9R;M<RPMaRtH±_ÅNÉY
*) -N/M6X8L9MFSsU©L¬S¯T½TÉW
** %cPN[Ka[½WÃCÆYÉV
*+ :U;J¦MÆSÈZ
*, KTUWuL®XÆ_ÇSÉV
*- :NHTPM]IÆYÉ[
*. %VyRºWÃJÅRÆ_ÈT
*1 %X:SSSÃMÈUÉT
*2 3U4U;NRTbStR³S´LÁMÉW
*3 @TMTUWVMWRÁNÆMÉL
*6 %L(R*N-S/T0R2R¦M³MºMÀUÆTÉK
*7 ;cAMONta¤RÉ_
*< %S,T1N7UnStIuIzM~S¤WÆLÇLÈRÉU
*@ #M%T(S/R:SMR[SwR¶RÆVÉW
*B AW©M¿aÁUÃNÇMÉR
*C aTtVÃLÈXÉ]
*D )S:RbSlS¯T¹TÉN
*E %M:[±SÆTÈRÉH
*H -S0S7SKXUT¹N»SÄNÆYÉM
*I 2U9YDV_V±RÇFÉV
*K 'L:MnMsXuSÆKÉY
*L .L0S:N@JGRPLs[uX}M£X±NÃT
*M *SDH°S¼TÃLÉ[
*N ;KKK¬XÄN
*P ;VRN[LrRÉT
*Q ©e®RÃN
*S %M9e
*U jRÈYÉT
*X %ZANDRoN}R£SÂSÄN
*Z 7XÃRÉ[
*[ KUPNZMxM«K®N´MÆbÉR
*c FWMMqR¢N²M´M¹S¿SÆIÈSÉY
*o 0RAL®]ÉX
*} %VaM¾DÆUÈRÉJ
*¤ %SiRÃN
*» %U(R*W>NDMUNpN©SºLÄRÉT
*Á ALqTrN¼YÅN
*Ä %N7_[KµRÆN
*Ë ;IAU¯_½N
*× %L2T;YFSaZÆL
*Ú %N6[¶U
*ë FRnUtV¯MÆUÉL
*ï ;]QNÆUÉF
*ñ 7TxTÈUÉL
+# #R(E-R0NTSURbT¢U¦Hª[
+% #Y:V;N§Rª[¬S¸SÆNÈ[
+( (S:R?IvM¤R¦W´cÆX
+* #]?NtT}S~R¤SÈYÉI
+, +R6RCSpSuSÆMÉR
+/ 'K´[¹SÄUÈTÉN
+0 %S*R2L±TÀKÁSÄNÉL
+6 %S(T)M*RzX´U
+8 %W?[@MdNyVªN½R
+9 %Wd]oTrNtL{R§R
+< (M:X?NoL}L¦LÆXÈY
+? 'S/SERtS¤R¥SªR½S
+A 1U3HFSMSOSQRVTXRZSbSyR|R
+C ;T>MtKuTxUÇ_ÈUÉR
+D ;STJlW´UÆ[ÉT
+M #S%RÉF
+N %L:V[V¤M®S´S
+P :e?N@MERÆL
+Q ¥R¦V
+R BTfL§R´SÆNÉS
+T #R*M_Ww]ÆZ
+U #N5d6N:R@SrNÈV
+V *U¢N¥RªNÉW
+W %W+V2XHM{T
+Z BRxY½TÉM
+[ %R6M¦MÆJÇYÈTÉV
+_ 2X3R6Z¹K¿M
+a ?SCXHNUT´S
+d *L:V<JsRyJ±LÉS
+e %N*NBXHNUT£S¦Z
+f 2N4N@SBNCUUS{RÉN
+g ?T@SKRUXnR
+l *M:Z?R@T¦MÆM
+w )R;T>RyK»S
+¦ %L:T<N?S@RESyN
+§ 'T;VÉR
+© ³V
+¬ %MzS¢[
+³ :_<M?U@SsNtMwUÆM
+µ >RU[
+Í :X<K?T@RoNtKwT}N
+Ý 'W(XzM
+ï HM±LÆ[ÈS
+Ă #M'];SFTwR
+Ē +R
+ł /R¢M¥U
+Ś #ZÆWÉN
+Ű #TET_WsVÆM
,# %J+c.L1RGNIRsN³R
,% /RC_GRUTbWoSuL£M¬X®W´U
,( BMCRFNGNISKTSSTNaTuS´LÄX
,) %N+T.R5S6LÆ]
,* .R?MERKNSSmRnaoS³XÉT
,+ 'V+T.S1VBRHScLpLvT¥M
,- 'X1ZFRL_SRmN}S¬T®MÄMÉK
,. )T.N/R1SGKjRoU¦UªSÉM
,/ ´KÆh
,1 'Y)K1M8RGWnT¯S³N
,6 'V+R.S1R?JÀRÆUÉR
,7 #TTTWRdTgUkS¬MÉT
,? 'M)R.R1RSUUNWRdSnS«RÉR
,@ 8LIX¬NÀMÉZ
,B '].S6N7SÉG
,C *NBJmGsVtSuW}X~TÆR
,F 'g)N
,J %L)L+R.M/T1UFRGMIRLRdSnSyN£L¨SÉR
,P ÀNÆYÉU
,Q ¦Z¨WÉU
,S )S5V7R8V
,T #R+M>SARmUnRoV}F~JÀM
,Y )N>X@JERFSKSÄNÅN
,Z 'X.RGRaSÉL
,] :NU_dM
,i SRnW¨TÆV
,k (R7M<SGRSRTNnLoTªS¬SÆS
,m 'R)R*V+T{M¦UÀN
,p )NId£T±N
,{ MHSb
,| 'JCUDUETFNGRKRÉS
,} 'K(N7L³KÆTÉU
,¤ 'LiM²NÈTÉX
,¦ BNCZDTKU¦NÀNÈNÉR
,¨ @NU[ÇN
,¬ 'N7LnN¢L£S¦Y´SÃUÆV
,® /]Ka¦MÆJ
,¶ 'N(W.TÉK
,» 'S*N+b
,½ 6W7R8TÀMÉJ
,È #ZÆ]
,Ë %W.RTMvRÉV
,Ï BLLbÉR
,Ù KbPX
,Û >]LV¿N
,ß )K6N7LiU¦S
,ć ¬[ÀNÉN
,Č 7LiX¦NÇT
,ŀ 'N7MÀNÃXÉM
-# :LGU]LbbgRkTu[|LÃT
-% 3RBRTW½aÃSÆW
-' 7SVR¬T³RµRÄXÇRÉT
-( BRTRmR£R´S
-) BV½NÃNÉX
-* iT¯R½]¾RÆVÉS
-+ BVTIlXoWxS}LªR¯S
-, GWHUOTaScUgI£R°RÃRÄYÉU
-- BRmRÉZ
-. 3SNSZS_MgTjS³SÀTÂRÆS
-0 8R<L±W³NºR¾UÃ_ÄKÈRÉX
-1 #S%S1RSTTRaRsT¯Y³S
-3 7N@RCWDR]IhVkS°VÆU
-7 cX|MÃWÉT
-8 (M<L¦LªN½MÂVÉX
-< CKLUcWmS}V~N«RÂY
-? ESPRcSjSmNoR}SÂRÃLÆUÉR
-@ 'NÃZÆV
-B @RuM{N¬SÀXÃKÄUÆM
-C mR°Z½VÆY
-E oa}L¥R½NÉL
-H %T2S3L6R;RpUÆSÉ_
-J %L@STM]NcTdSkRlRpR}N¿SÆS
-M 1NHNMVVRcZÃY
-T m[³N½YÇN
-U :M;L]HdWkTrUÉS
-Z 1S5N@WGVH_LSsSxR
-[ c_ÉY
-d ½bÆR
-k ;R@TCTORdRjS½WÉN
-l UNoR½]ÂNÆXÉN
-n #S?SsSwR¯LÉN
-o 1THZ²Z³WÀ[ÄY
-{ MSaNÆW
-} ¯L°L¾TÆS
-¥ %SQNtS«LÃKÆTÉR
-§ :MDSFM[RÆZ
-ª 1]ÂVÆN
-¬ ¢NÃc
-¯ QRsMuR«JÆR
-¼ oS½_ÆZÉI
-Å ORgV
-Ë %ZsS³K
-Í @ULW½TÃN
-á 5MCcmTuR
-ì VMqR}T³TÆT
-ò ÃNÅRÆT
-ó ;MbNpNqXvMÉT
-õ 'WÄUÉR
-ü ½LÀRÉZ
-ý ZS³L¾R
-þ DSESKTmRÆSÉU
-Ě 5KuM¯K°J½VÆRÉS
-Ž gX
.# 2S?SDRhTmNqL}NªS«S½R
.% #T%IHjJXyL|S¨UºNÉ[
.' 6M7LFRGRMTRUVSXRZRaSuRµUÁMÇNÉW
.( 1R2TFRMRuV¦R°R¶S
.) 5T8R:V;MBRFRdRwUyS£S¬U°RºRÆN
.* _b¤M¨RÂ]Ä[È]
.+ #S%T9RHLKRsT¢S¦RªS¹S
., #N'W)N.Z/R0S8RERmLoUuM¦W
.- HTbNcS¯TÀSÃRÄSÆW
.. #RHS¨SºS¼R½R¿SÂUÄRÆR
.0 %R³W´LºRÃWÆSÉL
.1 6M:R;RMMNSSRTN[SsRvS§Sº]ÈMÉR
.2 3U4SDTKRdSgTtR
.3 @ROM]RgRlRmR
.9 :f]T§JÆNÇM
.: 1RNRhS°R
.> %U6N_SmTrLsTuM´VÉb
.? %L2S5N:T>N@S´N»S¼UÂSÆGÈNÉ[
.A #d%a;YVNrMuNzJ¯RÉY
._ BN£R»S¼WÁ]ÉS
.b %S7RÈ]ÉV
.j #S:R;TKNTKyS~S£S¤U¥S¯U´U
.y /N:YKZLNÆN
.} vN{N³]´WÃX
.~ #R%M2SSRTSXRÄT
.° »UÁ]
.¸ §F½aÂU
.Ê #RHaKRyKÆX
.Î :X<VENJS
.ĕ CNJRMNtNxS¯NÈW
.Ń ÆTÈbÉN
.ŝ #N:VHRKTpUsM´X
/# _ilRsStMºRÃcÉV
/% FRÆjÈU
/' *NCMGRMRPNSMaSbSsUuV·SÆN
/( 1R2Z?GFNGRlU¾MÈXÉR
/) 8L?SFNGS°TµN¹a
/* BMJVSSfSuR®N·SÆfÉM
/+ 'L?NQJ¢N¦K³V´UµXÆMÈUÉX
/, 1YbRnT¹TÆN
/- 1RBWVRµR·R½a¾NÃDÅMÆH
/. ±H¹ZºlÉa
// 1S±>²W¹j
/0 2T±Y¹HÂZÉL
/1 MSpM³[º[ÈX
/2 ATFSHRUUVL_SaTsUtMwRÆKÈM
/3 @RMSOLaMeR|N
/4 %N3R4TGSORQRVTmTµM
/7 PT_UaTkR
/: BRPRcSlRÆJ
/; MRORTR³K¾c
/< 2VHSMSdSzMÆ_ÉJ
/? HRNSeRqR³S¶U¸S¹TÆ]
/B 6F7GµU¶U¹WÉR
/C °S±N²[¹U
/D aU±U³V´N»RÆNÉN
/E HNbN¢M±M´V¾NÉY
/G 1S3N@RSTbK¯T´W
/H ³WµS¶U·T¸U¹U
/I %J±R¸TÂUÄTÆIÈUÉT
/X JRNTOTWTXS_MÆR
/Y FUIYJa±MºN
/[ PSRTTS_RdTÆNÈZÉN
/e BFHYJ[
/h %S'M2T¬M±W³ZÁY
/j 2S3RASERaUqR~N
/k 1N2R3ROSRRVMhStSµR·R¸T¹W
/n sRtRwS¾M
/o 'L_V³[ÃKÆMÉS
/z ²Z³R´RºW
/{ CSM[vR
/} %RÆ[
/~ §NÀLÆS
/¦ I]Jd±J¾N
/¯ QRuR
/· 1V;MÆUÈNÉL
/» ³bºX
/À nNtT¯V
/Ä µd¶cºM
/Å O]²N
/Æ 6K7K¶R·R¸T¹e¾L
/Ò TYVM
/Ö AS¯X¾M
/Ú µ]¶b
/å ·g¸U
/è ·_¸b
/ñ ¾NÆ[ÉM
/č JWsNtN±M¹SÆNÈRÉV
/ē ¹VºNÉY
/ĝ IUJc±N³MºL
/Ĺ IZJe±L³L¹NºM
/ś ±V²F¹X
/ŧ _]sT´TÃ]
/Ů 7N¹]Éa
0 ÃS
0# +R2T8M9E¢Mº]¾S¿MÃTÆN
0% ´c¿VÃ]Å[ÆRÉR
0' bRµW¶Y¾]ÁZÄR
0( #M%U<N³VÆNÉZ
0* bXtK¿bÃfÆNÉT
0, 'T+T6SFNHLLVuMÆL
0- 7NHN|G³L·LÀ_ÃhÄTÅS
0. ÁZÂ]ÄZ
0/ ³[·U¸U¹WºUÉS
00 6N7K²N¶T·U»[¿MÆN
02 2W³RÁGÃTÅYÆKÉS
04 #V-S4NzS¥S¬R³U
05 ÉL
09 #R'S;MTMrS{M¤N§R«RÆIÉS
0> )T*U7R<TbVsMÀN
0B ¶T·I¾V¿RÀeÄV
0D #R%M,RIR³N´YºTÃY
0E %N)V>U¯M±V
0F -R6S?LªR«S®R³L´JÄg
0G %N
0K %R:N¤R²NÅKÆLÉ]
0L ¹T¼UÃWÈN
0N %N'NLRzS£RªW¬SÉL
0Q ©Y»M
0R :RzS|R}R
0V +RJR¢R¦RªR¯N°LÁLÉY
0W #S%U-R.R¾MÀL
0_ +IµZºW»Y¼TÁR
0b #L9TyRÁRÈLÉZ
0e ;STNyR|S¤R
0j 2KTMbTzT}RÉV
0k +S/R9S>RpLzR{M£R±R´S¸N¹R»TÃTÅRÆN
0q -R8V>S{N¦R
0v LT£UÉN
0x aKbN}R¨T«R»MÉZ
0y )S*R9S}N~L£K¦T©S»U¼MÆM
0z bR±S´RµS»T¿i
0´ ±T¾aÉc
0¸ 1N;R±T³N½T¾JÀNÂXÃXÈN
0¾ ,N-T>RJNmNzN{N~M¤N¦W
0Ê tU±MÄNÆW
0Ñ xCÈUÉ[
0ò ÅU
0Ń %MaL|MÆJÉY
1# .S/M3RfMpS§TºS
1% %]:YuR½RÉL
1' )N;S>SQTSRbRsR±R
1( #R2S3T4RBV[RlS°S
1+ )N*S8RIROSSRUSpRsT¯S»NÆNÈN
1- :TCRLTmNtR²X½X
1. 4S?SENHRRMZN_VmVnRuN´S½R
10 %N*T.S3R8N9R;SORWRaSjRtNwS¤R¨R®R¯RµS·S¹SºM
11 5NARMTOTSTgNtTuWÉN
12 #N(T.S/NAN]TÉS
13 3RMROMQRWSgSlRqRsNwS
14 #T+R,R2R<RJR
1; 1LGTSV]SuU
1D )R:L<S>RHRMVvRwRxR
1z BSDTHSNTOTmM©T¯S¿LÇMÈN
2# %X2bVVaShM©NÄMÉM
2% 2W3_;]eJgCÅdÆc
2( %T*N2L:[;UBRRKTLVN[I]U_UeRlUpJrM±L
2) 5LVRWRZShLiTsRvNÆYÈS
2* CMFUHRKRONyH´]ÁbÅ[Æ[
2+ %L2[4U;Y?R@UHMULbT¿N
2, 1]dReTgTjS
23 1M3JWXdNgTiRmXsM
26 2R3WÃN
27 ONdSeUgXjVÉU
2; 'R7SVI³SÆH
2? ,R2R:N@SDTUU
2@ %RÅkÇL
2B %LFWLLVSvWÆU
2H DXªVÉe
2J 2f
2M )TÆLÇNÈSÉc
2P ;ZELvM{M|MÈNÉV
2Z 3XaLiL{NÆ[
2] UTV[
2l ;dsSÉT
2~ 2Rac{MÄJÉW
2® FaKL´TÉL
2Â tTwW
2Ã aLsNtRuXvK{L|LÉ]
2Æ #N(UANVVrRÁN
2Ñ aZxVÉL
2× 2SaRsL
2Ø 1T?ImYqVÅMÉU
2Ù F]
2Ý 'H£SªU«YÉ_
2û vV
2Ď ;NDRJWxN
2đ EUÅM
2ż s[wT
2Ƌ DUÆZ
3# ?X@SERZYeUfUhVmT
3% gTmSÆ[ÉY
3' MYVRqR°ZÆR
3( ANOMVWWUeSqYsM³MÉ[
3* RSTNU]VUXRfS~HÆU
3+ :N?X@MCUERMSTT]NkS
3, TTUMWUeSjVlTqNÆJ
3- ?SCRMVTU]RmTqT~N²NÆR
3. #N2S4SETFNSRTJXSZR]SmUuS~RÆS
31 CRSYkRmLuS
32 2gVXeTiVja
35 <NCRUY
36 2b
37 MVSTTUUTWT_NjUlRÆR
38 2ZMbTR]SmS~SÆN
39 ]bqR
3> ?T@WCRUThTqU
3? 2U:NNRURgSiTlR}S°S
3D MRSXT_uR
3J 2M4R@RESSUTM]RfSgTiRmS|NÆT
3K EU]VhViSvSÆWÈN
3M @MM]mS}R~Y
3T mN}d
3U 7NW_
3[ SRTYUTWWjT~JÆJ
3] VXhWm]~L
3f WVmX}a¾MÉK
3i DRURZUdXfWgUiSmSqS
3k @SBRXRZRfTÆd
3s ZaeV
3t mf
3¤ iYÆSÉL
3¯ QSSKYRuZ
3± @UURWS|J
3¾ EWVNqXÆ]ÈKÉN
3Å OIgcÆT
3Ç ]V
3Ë °aÆX
3Î :N?d@M
3ç ?Z@U
3é 5NMNSUmR}U~R
3ó ;KEUaLmVuLÆWÈJÉT
3ô hViTÇNÉL
3ú 1N3MÃYÆ[
3ý Zc
3ă hWiVÆJÉN
3ė eUÁMÆS
3Į fX
3ĸ NS
3ŕ CUM]ÆN
3Ũ jWÆW
3Ÿ dUÆW
4# %S3N9TÈZÉK
4% %f¬ZÈaÉV
4( ±S¼TÉC
4) ,T5Y8[:T;KyS¬U¹UÉM
4* %Z;UyT{R¹ZÆKÉS
4. %X-R1M3R8S<M>M§L¬V±N»NÈR
4/ )XITJR±M³[¹LÄYÈV
40 ³N´Uºd»SÆNÈNÉT
46 #h%X5RzR
47 _N¤Z«[
4< %L4S:SqLzS}U~S¢U«Y
4? #N5S:S;RVRzS£T»V
4A %G1N3RqMySzS|U}T~S¢R£R¤T§S
4G ÆMÉM
4H )W,M-U:M;N>ZªM
4J %a'R)SFRzR{RºR¼R
4N :UoR£Y®R
4Q +M£T¨W¬U®[
4R #MyT|R¢R¥U§W
4S 5X8R9VÉN
4V (S:Z¥W¦NªM¿L
4_ #X%Z'S+VJSºTÆS
4a 'N:XHMKU²LÆLÉT
4g :cÉE
4h ,U4R£M¨_¬S»K
4p IRJW£X®KºU
4r .W:Y;NKW
4w :W;[²I
4¸ §GÈX
4Ý %R'XHMKS£Y®J
4ā 1R3M?SFRGTMRQRTRZR|M
4ĉ #_%VÉM
5% 7R;KbStY¸WÆZ
5' 6R7V9R:R;X£T±R´TµLÉM
5( /T;T¢R£U°L³W
5* 'U*T9Z<RBRnRt_}M§T¬S¼SÆL
5+ /M:NMNUWdN¢SªU³Y
5. <V_W³S´X¼T½TÁW
5/ 'I³S´a¸RºcÃM
50 %U2J7I£T´WµU¶S·TÆLÉU
52 %U2L;T[M{R£S´R
54 ;SJRzT§RºT¼I
55 'T*S,N<SnR¤M«R±R³U·T¼XÁG
59 #S%TdX«R¾NÆN
5> %R(N)W,S7RdN}R¤R®S³R
5A 1RFRHRORbR
5D ,SBNKSSLUVlZ´Z
5E )Z>WnSyM»R¼N
5F %M)T-R0T9T«R®S³T»V¼N½SÄM
5J (R,N-R/U2R7R8S<RCS±T²R³LºR
5K ;SVMyTzR§R
5L .S8N±U³N¹T¼ZÀN
5N 'Y|M¢M¬S
5Q yU£R¤U©W
5R BVfNyRzS~S¢S¤U§R
5V 9SJT¦RºR
5W #R%U*c+LVN{NÅNÉM
5_ #W2W3U6V¼WÁY
5a <[CYUR²U
5b 9U<VfM}M§S©T¼RÆN
5e TNfMzT{R|S}S~S¢R£U¥S§TÉN
5f C[PVURÉM
5i )S-S6S8S9L<RBRCSTNnR|S¸MºV»R¼M
5j 2M>MTLyTzU|U¢R£S¤S
5k *S,M-S7S8T<VJSOMTRgRyN{N|N¦S³R·S¸R¹N
5q -U0R8U>SzM¨R»R
5r 'Y*X:R;R{M§R¿MÉT
5v LSoVrT
5w )R-R.K0U<N>V±W²W»NÆK
5x )R,R8R£R±XÉN
5y )S-R8UIR~L£N¤N¦S
5© ³e
5² 5S7W¶T
5µ dNnZ¢N±M²V³K
5¾ ,M-S/N0StSyL~N¦T²Z³NºK
5Ô #T*L+R<V§S
5Ü yUzR~S£R¤T¥R©R
5ë nYtNyN~N¤N¦UÇM
5Ċ *S<V³S
5Ĳ #R*]4N5L{U
6 )R
6# +U2_zK
6% #W%W'N*M,]0X8RKNzK¦N«NÀV
6' 'U/R1U2T7YÆM
6( %V'N(R)U*M@LzMÈNÉR
6) -U5V7IzW«MÆUÈMÉJ
6* %['Y*Z,T1VzG§SÀJÆIÉG
6+ #a)S1R7K8R?NÀKÈMÉW
6- 1VÉU
60 2YÆe
61 #X)U*R1U8SÀK
62 #N%T2_DL
67 #H%Y2YzL
68 %T'U2V½MÉK
6? %S+T,T1M2S5TÆKÉR
6D #V%L'S1RzW§RÆI
6w %M(N)U*b
6z #T'R(S)R0SzS
6¥ #V*KÀU
6¶ %R'M(Z,W.UÇMÉK
6» *S+X§N³N
6Æ %M)T8X±G
6Ì %Y1S6LzM§TÆR
6õ 'eÄI
6Ī #M%Z*MÉL
6ŭ #N(e
7 _R
7# *MXMdRjRÇbÉY
7% CJFWMNPSSRTbZRmN«S¿N
7' -J6M<IOSPSZR_WaV
7) @MFUORgM¤V«d
7* )NOSTNbYeUgMjJlTÆJÇ_
7+ ;N@RWSZR]RcSjR§R
7- 8K?RTUVKXFc[dYlTÉZ
71 #N)N;UONPTSITXUTWSZTÇUÈS
72 WWeUjVlV
75 bTl]
7; PUZW
7> :JU]WMbVjL
7? ?b@GSSTRcRmN
7C ;VMTPSTRURZR[R_RpUtRuNÉN
7D ;TRST]¤T
7[ RN]NdMrMÉ[
7f MRTVUYWR_UdV
7t PXWV¤M
7¢ OMWRaReRgShSkRrS¤T¾N
7´ _]d]
8% 2TBVHTm[£V±NÆRÉT
8' GSHTMTNRaF³S
8* ;WMRyRzR|R¤TÉR
8- %TbNµS½dÈS
8. HWONVLrT³N½RÂWÈK
8/ 1LANbIsK¢I£ZªM±Z´Y»W¾NÄX
80 %S´U»R¼R¾NÅWÉR
82 2X3T4SdS¢R£RÆLÉS
85 #S;VCSMJUTbSdUsL²K´ZºHÃJÆR
89 mNpVqSrV{T§N±N´SÉS
8A ANTLyU|R~TÉV
8D BWCMTRmXqR}V~MÆVÉM
8F ENKUqR{N±[²N³L¸RÈK
8O 7S;IUSVS´NÈXÉV
8X :GMScR»R½RÉY
8a %T'M)S7RBSMR¯N±LÈRÉR
8f mZ}X
8g ?S@NMNmTwS
8t :R;N?S@MWNmRnN}R~R±N
8v %UpN{V~W´T
8¸ ±M¹T¼V½SÂVÉM
8¾ %SmTqRxL¦MÉR
8ê #U%S(RvN|LÅTÉW
8ò #W%R¬SÅRÉL
8ĥ )N?NsM¢MªL±Y´LÄYÈKÉR
8Ħ BRGNIV
8ŉ qVÉK
9 #U
9# #V%T(R+ZJRyK¥LÆX
9% #R%X:c§]¬_
9( #[%X(X1KKKqJÅL
9) %H5W8SfJyU§Y¬TÆTÇY
9* %[¬R¯[Æa
9+ #Y'W+U/a:IHNªR²LÉS
9, #J+Y.ZuL¥LÆVÉX
9. 'RdT{M£R§RÆh
96 #_%X,TDLÈH
97 TN«[´S¿N
9< #S{S~T´TÆT
9C %T+NpX¬MÆ[
9H #T+T6[ÇTÉW
9J %[+H:Y>NIRsNyH|UªR
9Q %M£S¨[¬X®Z
9S #[(N5WJRºM
9U 5R:Tr[Æ[
9[ #L+Y¥IªUÆWÉM
9] ;WVKdRrb
9c 5S:KqVÉY
9h #Y%N,V/R8W¬T
9m +V{b
9o %L+X5Y6R7S®V
9u IWy]
9} %R@J±NÆWÉV
9¤ +K@MÉZ
9ª ob½T
9® #[/TzSÆH
9Ì %Z+LuK®SÇUÉU
9Ó %[5L:N«N
9Ý #R'[1L3N{M£V®M
9à ;SdSr_²N
9í #V(X¬NÉH
9î y]
9ą @NÉb
9Ĝ #T5VHM§SÆU
9Ŧ #W%KdV
9Ƃ ¤L§VªN«c
:# NT]LcXdRgUkTpS¤M
:% 3RGMHXPJVNmRuRÆYÉR
:( 3NDRETFTMRORPRRRVVWRXRgKkMmMvRÆN
:* 2M4UGTHRNSOSPSZRbRcSvS|L¢S
:- ³V
:. @RBSDSHMVMdRgRkVmSqSuR~LÂRÆT
:6 1Y2dÆJ
:7 caÆgÈE
:< mVÂ[ÆXÉG
:? 3U?S@SCRGNNSOMgVkUpSsSvM¼NÆR
:J %N1T2L3TORZRaRbRfUgRkRsR¢R´RÉN
:P ;[qRrNÆX
:] pc
:f kbÆM
:i 3VMRNSbRdRgSjRmR|N¬R°SÆRÈM
:k 1T@RURaMcSgRjUkSp]£R
:n ?TmUsRwS¯H
:s d]¿NÆUÈN
:{ CSMUaNÆV
:| Gg
:} ³NÆU
:¥ KXÆVÈJ
:¦ BVGd
:§ :M;UDSFMÉX
:ª 1VGSÀLÂRÃU
:¬ ¢b
:¯ OMgJsMuT«KÇU
:Å ORgY
:Ç kY
:È 3W
:Ò SRTRmT}N
:Ó 1W4V
:Þ 'HH_ÆN
:á 5KCUmSud
:ä ;LbRiSÈN
:ó qUÆV
:ú 1UcWÀN
:þ ;SDSmV}NÆR
:ć aLvNÆYÈK
:ċ bb¿N
:ď TYmT|J
:ė ÆU
:Į fSÆU
:Œ kX
:ş ¯Z
:ŵ cV¢L
;% %RKVoWyL|M´T½RÀMÆ]
;' FSVR±T¾U
;( 6N<LFSKN_XrLyM³X¾ZÃLÆI
;* ERFMKWLRzS}R¤T¨R©KÆY
;- mR³X´R¾TÉM
;. #S:T¤S³V¾RÂXÈM
;/ ±J³c´ZµR¸RÉM
;0 7M´T¾VÂTÃU
;1 ?TFTMUPR_MwM
;4 +R6R7M8T:L;TyT¤R§T«RºS¼R
;8 :VIM~J£R´ZÂUÆY
;9 #R%U:MVNdYmM{M¢N£R´SÆN
;< %L:NHNL_ÆN
;A 2N>NTMVK_NyUzU|U}S~U¢R¤S¥R
;B FWxR¾MÆMÉW
;D ;MARrKvSªK´VÆ[ÉN
;K _SsWuR¾X
;L 1S8MTRVSsVuR
;N 'XmL{R¢NªR¬T®R´SÉM
;R 2NbNySzT|R~S§R
;W #W%V³NÇM
;f FSTTsRxR~L
;n ?MKLsKÆMÉc
;q ¹S»[¼K
;v LL_NmMrL´c
;£ 1XGSÂNÃLÆWÉN
;³ La
;¸ 1fFMGZÂN
;ÿ VKdW¦N«R´Z¾M
<% 4R:GPIuK{S§N½RÂWÈ_É[
<* #R%U:M;LMSoN}R~S£XÂUÆNÉZ
<6 2XzZ£N´V
<7 XNdTgS¤ZÉV
<P ;NPNÇZÉV
<T nSoS}]¦G
<m {X
<{ M[
<} :N¬WÉ_
<¤ {NÈNÉa
<ª ±K½YÂU
<¬ ¢S§T¿N
<® #W,Tz]ÆM
<³ HMLV£M´U
<¼ ±RÆN
<Ï %TH[ÈV
<ã %M7TPNÉV
<Ƈ «bÈE
=n0 %S(R³jÁbÉ|
=n1 #R±U²T¿VÁ[ÄTÉ[
=n10 'N4R<MES[S]ShUlSvR¥S¯NÉN
=n2 ÉT
=passado mTrT¨8²S³S¿UÅ?ÉY
=s2 %R:R¬TÆS
=s3 %X4R:UÆRÈVÉS
># ?V@RÉW
>% 6g7Y:WsRÆNÇ_ÉV
>* ¯SÆdÈYÉX
>0 >RyR±R´N¹S¼SÁL
>3 @YUUpNsNuXÆS
>? #T)WCRFLxTÈR
>A _WÉL
>g :X@NUWÉK
>h %N_YaNÄGÉZ
>l si
>n )bAVsEÉ[
>ª od
>ß <ZxMÇV
>Ē <]
>ĭ )W
?# 2U?RTSZS_MfT|L¬R®TÅS
?% :X<N§S¬U²N
?' 6L7L@SERGUHRNSXW[S±LµS¶R¾SÁSÃSÉN
?) #N5N:M;VCSERtSuNzS|R~T«T
?* #R5S:U;SUYVLnU¦K¯R²KÆNÉW
?, 'V)T.R0S6RTNgRoS}R¦L¨T²KÉS
?. JT©R³R¹UÅVÆNÉN
?1 )S*R1R>S?LCMHRMNRSmarSuJwS¯S
?3 STmf²E
?C ;RBSPMWVaRmKuR}R°S²d
?P :XqS²LÇR
?U %R(R5WAS£N¯LÆRÉT
?Z :S@LBSDSHSmZ£S±NÃSÆR
?d #N*J:U@RERUSwZ
?l *N:V?T@SET
?¦ >R?S@SESKNQSuNÆM
?§ 'K;X?M@LDT²W
?³ %N?VERUVVL
?¿ <Z@VESUSVNtNwY
?Û ?]@T
@ ÉZ
@# (S1N3R8MECIZrS¢M¥N§R®[¹LÉR
@% %U:R>RªS¿MÁLÅHÉY
@' 7S<RPMVSÀNÉV
@( #J1S2R?LFRHRVRbUsRtRvT¦L°R³TÄN
@) 2S:WKNMT°T´LÅKÇMÉR
@* %S/N0S6R8S:H;RGSuR|K§RªRºSÁIÇJÈRÉY
@, #NWSbTiR¢N¦SªR®RÉJ
@- *R@TLN]MtT¿NÁKÉa
@. )S8S<R>NBRRSURXRoR©R¿MÆMÈG
@/ NRWT_RsR²K³SµT¶R¸RÆLÈMÉW
@0 %T)T+M,N-S.R/N2M8RETILJS¨NµUÉK
@2 #S%N4G;RDRVSqRuRwSxUzN|NÁKÅJÉX
@3 2T3R<MQRSRTRhRiRÆJ
@4 +R?R¢U¦N§R©M¬R¹RºR
@5 'L_RdRnR±U
@8 #R'S)N*NLR[RaRcRdRrRªR¹RºMÉM
@9 %S:LTM§V
@: ORPRbRfS´RÆL
@; FSGS_RvSwU³T
@> )T1R6M7U;R<R_SsRyN|R¨N©R±RµNÉJ
@@ %W)N2S8N¿MÀKÇHÉV
@A @RNRRUTRZNgR
@F )N6M;N>T«R¬TµS¸S½RÄMÉT
@K DRHLsRvRwM~R¤T§NÈNÉV
@N 'SKTLM|RªU¬W
@O %R;V<S}RÆNÉI
@R 4R;SVLsR|S~R¥R§V
@V (V+S9TJR~R¢S¦UÉI
@X %S2R4RFTHRRSVSsR»N¼R
@b #S*R/T£R§NªR¼TÈM
@j TMsR|S¥T¯TÆN
@x 5R6UISzS¨S¬VÆM
A# _[b_tMxT¯S
A% %YFU_[|U§aÉN
A' %MFTMTTRbRtR¸M
A( 1R3TBRMRaScSpTsRzS{S°RÄS
A) BSFNGTMN__yS°S
A* HLVLZRyU{R~T£R¯TÆ]
A+ %L*N1RHRKNbRtRzN
A. HTPS[StSvR©S
A2 %J2X:MDUFMsTwR¬N
A3 1M3R4RMSUMfRiRÉN
A6 2[zb
A7 _]aR¤g
A: HRONgSjRmR°R
A; ?NPR]R_SmRtR}M
A< %N1J3S:YHSzT{S}T~T¤Z
AJ %S2M4R7NVSWU{U|S~S
AQ ©b
AX RTTRdR{RÄT
Am +R{]
An ?SsTwR}M
A£ %T8R¦RÄR
AÃ sRtRwR´T
AÖ AR¯XÆMÉS
B ÉR
B# %R+N7SARFN¿KÁNÅY
B% %X6UTK_L£]·R¿TÀSÉW
B* %UFUuL£NµN¶T·X¹NÆM
B+ ESORURZS_R|L¹SÆS
B, 7STN¿JÀcÉS
B7 FfÀM
BB MWÀcÉa
BC 'S.L¾_¿LÉX
BJ %V6SPSvR·S¿WÀRÇR
Bz MTQS¿_
B¥ ÀZÇMÉS
B² 7Iµ]ÉL
BÄ 1M6T7ZµN¶WÀN
BÚ 6XµR¶G
Bå MU¸ZÀUÉR
Bè £N·W¿MÄS
B÷ #UÉZ
Bą PV_N¾N¿MÇRÉI
C% %U'N.ToR²RÉN
C' %_CNFRPMqRtT}R´N
C) %V+MrVsS}NÆV
C+ ARESpRqStUuR«T°SÆSÉJ
C- uX°b²RÆSÉM
C1 sRuS¯N°SÆM
C2 %X2KtVÆHÉY
C8 VNrJÉa
CC ;UsUtUuR°_ÆRÉM
Ch .UtIuLÉ]
D# TLlXÈR
D% aSÉL
D) ;R@NBXHMNNQUT_ZSÆMÉM
D* +La_§RÃSÆXÈV
D+ 5M:VrKªK´TÆW
D, ;RMNSUWU}S
D1 B[Sd
D3 SSlYmTuc
DE :TBMrNªM´TÆL
DW #V%Z´NÆJÉN
DØ _MmVqU
DŁ QTuVÆK
E )T±T
E# 'I(K-R;FIUJKnToMtR{HªR¶T¸K¹SºS»TÉX
E% %R(M)_:X§UªXÈYÉK
E( BVoRvL|M¦V´YÃUÆ]
E) ;_BMoNzN´MÉS
E* 'N5R7NbNySzR{R~TÆU
E, )]ITÇX
E/ )MIRJL±b¹W
E6 )azZ¯M
E< :WÈW
EI 0T>UIWJL£N±U»X
EP )N:b;NÉN
EQ (M{S}R¦R
Ed *K:Y<N@RsV
El *L:Z@U½SÂMÆNÉM
Eo )_±YÉN
EÍ :Z<NÈUÉN
F ÉU
F% 'U6ROS¾LÄZÉY
F' *W6RJT©TµX¹MÂNÄL
F* -R0Sb[³R¶S»R¾NÆNÇJÉ[
F- #R%J'L±[´N½XÃNÄ]
F. )SIR±R»U½VÄRÆMÉR
F/ JY±Y¹gÄK
F2 9Z;LbTxN²VÉT
F4 'W)R-R;LEAIXJJKW²R³I¹V»V
F5 #K6_9L³J¸f
F> 'R6V³JµX¸[¹IÇJÉR
FG 'N±J´bÄSÆNÉR
FN 'S±a²GÄJ
FO 7SIVJG±Z²T¶T¹R»T
F_ %U'N6TµV¹LºM»Z
Fa :N;M>[HN
Fo ÄgÉL
F© 0Z
Fæ -]
Fê 'Z«R¬R®R¹MºKÄZ
FĖ 'L³e¿NÉS
FĿ (M±dÈS
Fś ²C´MÄk
Fƀ É[
FƆ ±]²HÇNÉZ
G# %UKMVRbajR´RÂU
G% 1SFRPRcRsSÆb
G' FTHTMUTTaTÀNÂW
G( 2U3RGVcR¯V°UÉU
G* %L2RNTVTsVtTuVvTÃNÆMÉN
G, 'N1T@MDSTTbUuT|M´M
G. HR
G/ 1R2RCSFNGRHSWR]TÆN
G2 %L2RDTFTaRqSsTtMwSxSÉM
G3 QRWRqS~NÉM
G4 2R4RBSFRXSZS
G7 <MTS_YbWkR
G8 2R?UBXdTpN½MÂ[ÆN
G: OSaR
G; *M:UFRYRZR_SwR³NÂT
G< MXÂVÉL
GD QR_R´e
GX GROSZSxR
G[ PTRRTWZR_TdSkRÆMÉK
Ge %N(MBRDSFNHXqS
Gj 1S3N?TFROTRRYS]RcS}L¯RÆN
Gn ?RsWtRwS
Gs 6NPXaSdXfS
G{ %MCSMW
Gª GUÂT
G¯ PRuS±K
G· #N%N1RÂZÃKÆYÈKÉD
H# %T+M6Y®RÉS
H% #T%X£U¶R·UÉX
H* #N%N+TCSKS²U·VºNÉW
H, 0RÉV
H. %T7S?RDSªS¯MµR¸S¹T»R
H/ ±J¹bÉN
H6 #V%R-R0R«N
HS #J6f
HU 6S7RÆW
H_ )_IR±N¹R»N
Ha :L>UÉU
H§ ;VpN
HÄ 6Wµ[ÆTÉM
HÚ 6G7Y¶W
Hå CUKWªM·ZÆS
Hè 6L7UKY¸[
Hø %Z
Hġ £TµZÇV
Hļ %U4R£N®Y
I wSªR
I% #U%Z2SÈXÉY
I( UVWMp_rK±S
I* %RHVaWyM´XÉT
I, *S7V>VCNUVdN{N´LÉW
I0 ±X´R¾VÂUÄT
I3 V]W]]T
I6 #U)U*XHN±N´UÀJÈK
I7 _XbSÈMÉX
I: p]rNÆM
IB %MFTsNuLvSÇXÉK
IJ %V9U_T~S¸U¹N¾N
IS #R7U9UJXÀI
IU dXÆU
I[ _aaVÉT
I] dWrT~X¾N
Io *L_T¦T±Z´TÉT
Ip 9KJW¦N
Iã ³UÆUÉX
Iè #N¸b
J %Z
J# %J)SNSUTfTkS¦S
J% %S«M±RµRÈRÉR
J' 2R7KOUPRRTVRWRXRsS±N¾T
J( #N1S2N3R4R;NUS_TcN°R¸RÇS
J) #K%[2V:ShRoRyM|T«T¬R¿MÆJÉR
J* %R7RARaUiTtN´SÂSÆVÇNÈR
J+ %['M-R2NFRHNhSjNzN¦SÉS
J, %N+U.W6R7SGRdRfSoS¦VÆSÇM
J. ,R3RHSaRyR±N´L¾SÂRÅUÆUÉN
J0 %L3T:NbT¢S³VµUºR¼SÆN
J1 %Z>RCTHRMMQSWStR¹K
J2 %R4VONgU´T
J6 #S%L'R(R)R-S1U8T9S´RÀMÈN
J8 2N4TMSÂSÄRÆTÈM
JC %VGStSuUvSªW¯M
K tRÉS
K% ESRWkUsYt[¯MÆUÉW
K' sYuUvRwU¾FÉJ
K) (SfKhSkR£R§YÆMÉX
K* AUte¾TÆS
K+ 'T:TfNyTzW~S¤S¥R§UªVÉR
K- 'L:UCMoSsYuU{N¾GÄN
K. :NHLRWVRaKiTsRuTwS¾LÉS
K2 %J:LsSvSxR±KÆRÈR
K> )N;NUTmKsWuVxNÉS
KD sZuX
KE 'S:TyWzU|S~U¢R¤U¥T§UªSÈN
KL +N.NsUuW²M
Kc %[K_QLÅNÆLÉN
Kg :NAYuY
Kµ RXVYÉN
KÂ wU
L% 6T:W£X±M¹R»TÆSÉS
L) 1T6K8TIMmN±T¹T
L* 6T8S;LLSsXyS~RªT¹N¼RÆNÉS
L+ 'K:SÇNÉg
L. 'M)N0SDSWT¢T£R¼WÁL
L< :NHLLV~V¢R¤TÆN
LZ HYLUÉV
L_ %M.S»U¼X
L¥ MRVRxR±[ÇM
L© .S0S³N
L² 1S7HNTOURRVS]S
L´ MRNUORVT[R]RÉN
L¶ )Y8U9W;SIHJS±J
L¹ 8L9WIIJX¦N¹]ºS
LÄ 1T3N6MBRFRGRMROSYR]RvR»JÉN
LÚ 6T7LOSQR]TxR
L÷ IMJT±U¹b
LĢ RRVSYRxR
LĶ BRGRMSOSQRRRURVSYR
M ÉS
M% #R+N;TCMMSmU£SÉT
M' ;R?TCLGTHTMU
M( 7YFGtJÇNÉ[
M* %Y:R;Y}SÃN
M+ #R%R;_HNUWcSÈMÉK
M/ )U£Z´L
M2 %L2U3S:V;J?MBUVU
M5 #Y;WHMUT²N¼N
MK %MA[BREUFVtMwV
Mf @NmX}VÉL
Mg >U?S@LwT
Mt >T?TmX~N
Mð %T;L?WAXpNsMÉL
N 'RRH¬SÉR
N# #L%N'UKULX{N|I¬WÆSÉV
N% KR«V¬TÆNÇd
N( 'T:SOW®VÃNÆRÉJ
N) OTySzR{S}S~R¢R¤TªT«L¬TÉM
N* >WRM¢H¤N«T®dÉS
N+ %_zR}R¢T¤Rª]ÇU
N, '_:N>L£X¦M²NÆT
N< LNªL´R½]ÆNÈK
N@ ®k
NE %_zR{S¤Rª[
NY FMKe
Nm 'd{L
Nª oW½W
N¬ ¢IÆh
NÌ %N>eÉT
NÏ LV«W
NÛ :_
Nć |LªM¬T®T
Nĺ ´U
Nū ®U
O ;R
O# :M;X>RVT_]tSuT§L©S²U¼NÈU
O% IXrR~M±J¶W¹RÈ[ÉS
O( %RGNÆN
O* ;T_TyR{S~S¤U¥R±L²N¹SÉU
O. <K>W__²S¹T»Y
O/ ITJJ±_¹TÆN
OA ASTNyVzR|R~S£S§T©T¯K
OD :M_N±SÆ[ÈS
OH >VIL¹W»TÉN
OL 7T»Y¼N
ON RI[S]G£YÉY
OR yU|T£U§S
Ow :S;YUT²N
OÊ %M:X]MÉV
Où ;TALUUVY²M
Oā CSNUUR_KsRuR
P :T;f£LÉU
P# #J%R'N(N:V£KÇS
P% %V:R@SES
P' <M?MPLÇNÉ_
P) 5N;WvM{M|MÉU
P- :X;J@GPMÉV
PH :V?M@H
PP (M:R;TrYÉI
PR ÆYÉU
P¥ :X;YÉD
P§ 'H:V;S
Pƞ ;aÉK
Q ¨W©W
Q# +NyWzU{R|S}W~W¢U¤VÆNÉV
Q' 6M£Z¨W
Q( ¨T
Q* £S¥U¨U©]ÉF
Q+ £R¦S©VªR
QH %N£a¨K©N
Qb ©a
Qq ¦H¨U©a
Qâ (L¦h
QŞ ¨l
R THfLzR|T~R§SÉR
R% zS{N£T§bÇS
R) #SBLV]YRfNyV£U¤S§XÆKÇIÉT
R* |T¢T¤R¯TÆW
R+ BTzS|X~I§U
R3 h[
R6 %a2Uza
R7 ¤lÇR
R< zU{S}V~R¢U¤U
RQ ;LzR~S¤RÉM
RS zeÈU
RT }d
Rm {b
Ru :Vy]
R¬ fN¢Y§U´U
R® #[zW}MÆL
RÓ 4Z
RĄ £U
RĐ ~T
Rę §W
RĤ :M¤VÇXÉM
Rŏ }Y£N
Rŗ zR{U
S #V*T7R9W
S# 7N8IIYJVyKµR¶UÆLÈYÉT
S% #b%L*K5U8S9RÉL
S' 6V7T8SMKzRÉZ
S) #T5W
S+ #W)T*M1M3N5U9RÆKÈVÉK
S1 )U*R8U9TÀN
SE %N5Y6L7KÈW
Sc )U5U8R9T
S» *Y9RÈN
SÆ )S6R7R8SÈNÉL
T 'K<VnUoU}_
T# %MoT½R
T% .R}[¦SÉT
T' #U'N<S>TnStMwV¬N
T+ 'M:N<WmTnUoR
T- :JoZÉZ
T1 <R?SnVsNwV
T; ?WmNo[ÆL
Tt >J?KmVnT}R¦M
U 5TÆS
U# %N5U7K:X@SrYÆKÇNÉM
U% %T+N7L:MCSiSrS¤Z«MÆKÈNÉV
U) ?FrbyNÆXÉJ
UH Æ[
UU 6T7T?LÆcÈJÉb
UÖ ;ZÈZ
Uô raÉN
Uī (LrXÆLÉS
UŶ 'U.N£NÆW
V (V*S9T¦S
V# +_nL}M«V¼RÆJÉY
V% (dJ[¦S©M
V( (W1N9R¦SÈRÉM
V) (T-L:SzR{S¤V¥NªY
V* 9RyMºg
V+ :RKVyS|R¢RªW
V, (X+RHKLM¦SÉ]
V. :K<IHKJa¦RºU¼Y
V/ JVºd
V6 %N(b*b+S
VE +SKVyT¢S¤R¥RªV
VI *U9V_N{KºUÉS
VQ ySzS~U£T¤S¦i
VS *S9]JVyL
VU (frNÆT
VW *j+M
V_ ¼e
V° ¼e
Ví (Z;N
W #Y%XÈL
W# #R(T+XPM¥N
W% %W,UÉc
W( #_%T(U1J2IqNÉM
W) %K.R1R3N§XÉY
W* %V'R(R*NÆRÉV
W+ #V(R:[
W, #K%J+W._1WÉR
W1 %M)S*Z1Z
W6 #W*R,TtN¥K´S
WJ %W'S*N+L.T
WS #]ÉL
W[ +_¥M¾NÉH
Wh #Y*N,U
W» *X+g
WÌ %T'W+N
Wæ ,X
Wì %X(Y*L
Wí #T(W*NsKÅNÉL
X# 0MCNFSMRZR³SÉY
X% %S2RrVªMÉV
X' GR¾NÁSÉa
X( HSbRcRpT|N°T
X) 5T7M:RBVFSdMrRyRºNÆRÉN
X* %U1SDSURWRZR¯TºRÁRÈKÉS
X. 1R?NFTHSRR
X/ _SsRvS¸S¹RºU¾N
X0 :SPRbRµS¾eÂS
X1 ;YBYK]ÄM
X2 %N3T;N@MFTHStRuSyM«N¯RÁNÉN
X3 4R?RPSWT°S
X: CRGTNROSgNqRxS´S
X< #T7S:LOMgS£R«RÀNÉR
Y :S<U>WKawR¦I
Y# *K:Y;N>TwUÉW
Y% :R>UKXyY¦M
Y' @LF]KUaU±N
Y) %N:Y;HyXÉL
Y+ :U<S?SJSÆK
Y- 'K;NKV¦MÄNÉV
Y1 #N)L*N<Y>W?RtNwS¦J±M
Y? :X>SyNÉN
YH %MKV
Z #R6JLT¦RÉW
Z% @ZBRCM½WÆJ
Z+ .T@YBRGRsR¦RÆLÉR
Z- C_LWMJ½_¿N
Z3 ;J?TALBVCVU]ÆKÉN
Z? :L?S@TtV½M
ZĀ BEÉa
ZĠ ;X@N[N´M
Zœ #V»RÇW
[ ¥NÉc
[# %H+_
[% +SRRSTTUZR°NÉX
[' 6M7KFLHLPRRXVHWRZX]L_TuIÆT
[( +R<MkT¦M¾NÈU
[* %T1X:M;K?JPMeX}NÀRÆWÇL
[+ #V+Y;KOLTNUVgSlU¥HÈH
[- %THLTWXIdXlT~NÆT
[2 1VWRaReTfUgSjRlSÁMÆDÉU
[5 SNTMlXxMÉW
[D TW
[F ³JÈUÉW
[K ANR[VNÉT
[f TXUZdRÇL
[ê aM{NÀGÈNÉg
] ;UVepT
]% #M;LUXVUdY¿M
]' 5K6K;WVRÉ]
]( :NUbVLhSqN
]) :JULhUrSÉR
]* UWdSqMÉ_
]+ ;WTTVTqR|N~T
], dT~X
]1 VXqT~R
]> BMU_
]C VXpLqVrYÉK
]ă h[
]Ĕ VLp]
^# ¦W¿TÉS
^% ÀVÄWÆXÇXÈYÉY
^' 7R;T±R¾RÁWÉV
^( pR³SÆV
^) BRGXpN°SÆUÉR
^* ¿]ÁYÆSÈTÉX
^+ :RURdStR¥R´RÆUÉR
^, 'Z+WBRTTbW£C¦UÉ[
^- @SBX²Z½bÀWÉX
^. HS
^/ JR²X³SµS¸SºSÁRÆUÈY
^0 ÁUÃUÄUÅT
^1 %X:RBSrZ
^2 2S;RÅSÆU
^3 ÆR
^4 %R:R;S
^5 ²UºR
^6 #h%_*]2RÆMÉU
^7 PTTT_[aUdSÉZ
^8 ½TÅRÉ_
^9 #R%UrR
^: ÆV
^; ³V´U¾]ÆW
^< ÆIÉS
^> ,R
^? @S²gÆS
^@ ÉV
^A RRVR_R
^B 6Z7RFT£S¿_ÀgÉT
^C %_;LVNrKsS°eÉY
^D #U)R,TIRKU_TaXÆeÈ_
^E 'N)a>T¯D±YºR»RÉ[
^F ÄU
^G 1T¯TÂTÆT
^H #T%a'V6Y7U?U@UuL²YÇS
^I 9L;TJVVVWR´RÃLÇUÉ[
^J %XÆS
^K %SmRtUuS²UÉR
^L .W9R@T¨W±]¹Y¼[ÉW
^M ?TASCJHWtLÅUÉ_
^N #G'UO@RMªT®RÆYÇW
^O :T;X
^P :_;]@N¯KÉX
^Q yRzU{S|R~S¢R¤T¥S¨S©Y»N
^R THfLzS|S~SÇXÉT
^S #Z*Z5c7U8R9LÉX
^T @L}gÉb
^U 7MÆaÉi
^V (T¦X
^W #Z%W+R.RÈL
^X ¾TÉT
^Y :a;H<REKFZaRÉY
^Z ;N?YCVLSUS±M½[ÉU
^[ #RRUTV]M_SdTkRÆXÉR
^] 7NU[VbÆMÉ_
^a :UAXBW[ItT²WÈKÉZ
^b #V*R<TBLDF¼WÇ[
^c KR²YÃRÆVÉX
^d :]?R@TPJuSÉ]
^e ;WHUÆTÈJ
^f #[%VUS_UaW{X§XÇbÉT
^g ;N>VAWURnZtKÁbÈXÉR
^h #S-H2R_]³T¾fÄKÉR
^j yRzR|SÈS
^k pVÆT
^l :X;ewS¯IÆUÉX
^m (V+S{VÆNÉa
^n ?RsWtXwSÉZ
^o 7T_[b[tX£F²UÀ]ÆEÉY
^p 6M7HITMMyLµV¶V·T¸UÃNÆXÉK
^q )V8W>RzB»YÆUÇZÉV
^r '[:RKZOFuH{WªTÇTÉX
^s FMNXP[XNZSaSdW±N
^t >U?RVR¯V±X²VÉT
^u :];LHaJa
^v LWoV{DÁXÈcÉZ
^w )Z0T>XnT¯I±a¶L»U
^x .S5S¬R±S
^y )S8U>T|F~N¤F¦X»SÈS
^z 'L²Z¿q
^{ 6K<MCRM[mZvS
^| :UFYwVÉ_
^} FGMN³b¿UÄLÆXÉT
^¢ ¾T¿_
^£ 2SxH¦R»V¾LÃ_É[
^¤ %R@KaZ¿NÀNÉY
^¥ #[ªM«E¾RÀpÁ]ÉS
^¦ :]Éd
^§ 'S6N:WBS«R²WÆKÉT
^¨ 5J6K7MPRUSV[hRrT
^© .T/U<IBS³eÉ[
^ª 1Y6NGUoT±MÄI
^« UTtSuT
^¬ *NFN¢eÉY
^® 2[3[4Z;]FRxS}W¢T
^¯ PUXSYRuUÉ[
^° ÄZ
^² 5S7X¢G¶WÆTÇZÉR
^³ @HaNÅ]Éd
^´ %U±g¾XÀfÉd
^µ ;X>XnZqNrS¢H¦WÉX
^¶ (L-M8[EMIZ±J¿[ÉX
^· Ã_ÆUÉV
^¸ ;[oY§X´NÈbÉX
^¹ 8eI[TEWHnVxNyL|E¹RÇb
^º %RµX¸RÃJÄM
^¼ :MaRtR¯R´RÄKÉ[
^½ 5[6W7YMNÉV
^¾ ,I0S>SsHtLxSyKzI|F~I£R¤I¦b¨LºTÆXÉT
^¿ ;LtSuUÉg
^À ARmTnM¨H¯WÆS
^Á ;GAYBSUTnMqR±GÆb
^Â *KnMt]wT¯KÃNÉe
^Ã AUFMsTvRwYÉS
^Ä 6e7_ÉV
^Å 6I7MOXgS
^Æ 6Y7_
^Ç 6N7N;W]Y©L
^È 1]6K7NÆXÉU
^É ¾WÁY
^Ê #R%Y:U;]KTVHÆW
^Ë sbuVÁZÆNÉW
^Ì %X5RsTtV·SÆXÉV
^Í LXÉi
^Î :ZtVuYÉY
^Ï ;UHe
^Ð 5T6TEFµSÇXÉV
^Ñ 7LAIVUaRxU|KÉa
^Ò SVT[lT
^Ô #Y%[+V<WaUtU§TÉV
^Õ #S*L:Y;S<TKRnSwR²GÉV
^Ö :UAV¯a
^× 2XKRaXxN´RÆSÈT
^Ø :M<M?YUSmW¯UÉS
^Ù )V7LFb
^Û :_oZ
^Ü 9VyTzR{R|R~R¢R¤R§R©SºRÁU
^Ý #[%W'[:]<a>H{J}L«T
^ß (N<SVNaEhMqN¢L·ZÇZÉR
^à 6LpaÉa
^á CXmXuV
^ã %R7RPL|LÉZ
^ä VLhTiSjSkYÆMÉc
^æ ,h
^ç #c?Z@SaGÉc
^è ÇKÉg
^é r_~NÉT
^ê HLKRºTÀlÅYÆS
^ë >UVLiMyJzI|H~K£I¤L¦cÇ[ÉU
^ì ~GÃNÆLÈVÉa
^í %S@LªYÆ[ÇLÉT
^î ya¿N
^ï ;auNÉY
^ð 'U)U,J-T0R>W¯I±WºU
^ñ ÈY
^ò ¬RÀcÉT
^ó 6LEXqaÉY
^ö ,Y-N8[TJyU|N¨ZªR·NÇW
^÷ 8N±l
^ø :[<j>Irb}M~E
^û 7NvWÉZ
^ü %S¾TÀmÉL
^ý RUvR
^þ @XDV
^ÿ KR]MpUªU«W¬T
^ā ORRVVTaT
^ă VLhWjVÉX
^Ą 5W;L£SªM®KÆXÇi
^ą QRu_Çb
^Ć 7L;M[YÉV
^Ĉ ?Z@RAVVXsJ
^ĉ #H%ZÀMÆgÉW
^Ċ *a:[³UÀIÉ[
^č +N±aÄh
^Ď 6M@KDSÉc
^ď Te
^đ 6M7N@ME_
^ē %[8M²U¹]ÉX
^ĕ ;VBNGNJXtNxT¾MÈ]ÉT
^Ė '](N±W¿NÄ_
^Ě %UÆNÉd
^ě #X%Y'T1N6UÀXÈ_
^Ĝ %S7VFLKI§NÆAÉf
^ģ 1I3N6LRSaMÉV
^ĥ ;MsLyM´UÈf
^Ħ BUÆXÉb
^Ĩ :SB@FTtSÈKÉf
^Ī #g7LÉa
^Ĭ CY
^ĭ )]>XzL±XÆGÇEÉb
^Į ffÆT
^į P[uUÇeÉL
^İ 6MPYuKÆN
^Ĳ #Y%X*T<X>M{T¥MÇTÉS
^Ĵ MN]UÉW
^ķ PLYUuMÇ]
^ĸ 6LNU
^Ľ _W¾f
^ľ O]aLuS°M²SÃMÉ[
^Ŀ ;U@LCNELUWaWÉ_
^Ń Â_ÃNÆXÈUÉN
^ń VHpXra
^Ņ 6LXZ
^Ň aLvN{MÉf
^ň (N*N1L;MaH¢NÈj
^ŉ qTrgÉM
^Ŋ 'V©NªR«R¬S®R±U
^Ŏ FKZN«W¿MÉ[
^Ŗ %_t[xU²N
^Ř %J:R@SKUaKpS{N|M¯NÆ]ÈW
^ř ;JyM±_¹WÉ[
^ś ²h
^Ŝ 7NUY
^ŝ sM´jÉV
^Š %WrMxM²_ÉX
^Ţ bXÆb
^ţ %R_VÉ_
^Ū #X¤K«S®SÉ]
^Ŭ c_
^Ů 7iÉN
^ů rZÈjÉH
^Ų *b§T
^Ŵ HNVVa]xM|LÆLÉJ
^ź VS|N
^ž ÆUÉZ
^ſ WX
^ƀ >[aLuN±b³N´Y
^Ɖ ;dÉS
^Ǝ ?NVUzR¾MÉX
^Ƒ ,H-Y0X>YÉa
^ƒ 'Z(XÆTÇGÉ]
^ƕ %I1N:R{N|M¹NÆdÈ[
^Ɩ 1L3N{WÅZÉS
^Ɨ +bnV{M|I¢IÉb
^ƙ EGFNKc
^ƣ ¥S
^Ƥ 'MBNK[²hÆJ
^ƥ Äh
^Ƨ .NKY¯K³VÉb
^ƨ )b¯M±bÆJÇGÉT
^ƪ |K¨f¯M
^ƫ 'K¿YÉW
^Ʈ :d;L<V
^ư 6RKRtS²dµU·T
^ƴ ¿MÁdÃN
^Ƽ aSÃ[ÆbÉ]
^ƾ VNrK±YÄbÉX
^ǁ 9g
_ #R¼R
_# %S(V+N5N9SÁT
_% %a,R6MsT
_( %RµZ»W¼MÁU
_* %Z6NÁCÉa
_+ #[%I»SÁNÉN
_, 'S.Y0U
_0 µdºh¿M
_6 #Z%T6U¢M«MÆM
_J %X'R,RIR¹N
_M %N»Z¼]
_S #Y6U
_h #X,T»]ÉN
_p )L+N6KJSµS¹ZºW»K
_º %M+NµR¹S
_» %N(U+V¼Z
_č )V6[¼N
_ē #R%L.VÉM
_ĝ +NITJ[
a :S<TBR[J
a% :Y<U>RASETwSÆM
a) 'L:SBUES£SÆJ
a* )S;TAbÈW
a+ 'R:S;NEToSwT}R~U¤R´R
a, >IB]HNÉV
a2 ;U?XEMUTdNsMwNÆNÉM
a? :W;MUV´NÉL
aB AMMf
aE 'V:SoSyRzS~V¥S²MÉN
aH :I>[CWÉK
aO :J;Z<MuU
ac %MBSK_
ar %N.T:RETwRÉR
aĨ :RFXtSwTÆM
b 9S<RDG¼VÇR
b# *T/R9U<RJUaTyK£S¦N¹MºUÇN
b% #WJN|N§Y©RÆ_Ç_
b) #S,T<MaTbXyY|NªRÆVÇM
b+ :MaSÈfÉV
b6 #R%N*e
b7 aSbUÁKÇd
bE ªSÆNÈc
bI 9XbY
bQ ©c
bS #X*R9ZJVyK
bY :R<e
bp ºY¾NÆN
bu :R<cHNyV´R
b© .S/a
b° ¼c
bº ºb
b» *S9W¼MÇMÉX
bÑ JVVRxEÇW
bæ ,Y
bö ,V/STM£TÆU
bĞ 6MRM[NaXÇR
c %SKX
c% %T¬W¿SÆL
c( *R9TFUbSÃUÆWÉR
c* %_<NCS½LÆJÈTÉR
c- 0R1R7N[RrT¤R¦U¯RÆKÉT
c. %R-M5RSR}R±M²R¹S¾JÆTÉZ
cC )T<N±N²a¹SÉM
cJ %U<N>RTSVSoNzS~RÆNÈSÉS
cX #S%M'R(R.M/S1R5RAROR_RcRgNmRtS£R°R¶RºR
cZ ;ZBNDRnXtMxR¦LÆR
ce *N:WBX}W
cl Kk
cĂ @WDSFUÆN
d :_
d# :U?U@RzNªN
d' ?N@TESKMPLmNuX
d) %L:]DTyMÈM
d+ %R:T<MsTtMÈL
d- PKuIÉc
d1 :UÈRÉR
dC :UuVwN
dI %Y2R4SÉI
e ;RHUÆUÈM
e% ;R]N£RÃUÆ]
e' *R7LHRTMfMyTzT{S|S}S~S¤S§UÁUÇM
e- 8N;RBSDRESHUpNqS£TÈK
e0 tLÃ_É[
e2 ;cFNVK}NÆH
e5 ;UUT²NÆV
e8 ;SHRLS]NqR}RÆS
eL :XTNyUzR{S|T}S~U¢U¥R
eM ;VBUHTUT¢M£W²NÉN
ew *VÆX
f# %I@NjMmYÈLÉa
f% %TaWkT§VÇLÉ]
f' 2N;W@TCSMKWSaWÉI
f) HNTWWUÆIÉV
f+ #S'U:UURoSÇUÉN
f, CTUNmR}W
f. CSUNWRmN}U¾f
f3 @IC_UZ
f? :VURWTmR¦M¾S
fC FS_SmbÆKÉU
fH %TCW·NÇW
fI TTURWMdY
g >RA_nS
g# %NANF[MNnVtMÆN
g) :RFRUS
g1 ?RATtN|NÁNÉV
g5 >YAM»N
g? :W;MUYÁM
gµ %NULnX
g¿ ?S@MUTvKwS
gÀ A]
gâ ;IAc
h ,T8T_S¨U
h# :NWR_V¬RÉR
h% #N,Y8TFJ_W¬MÁUÉU
h( #X%M)U£S¨YÉM
h) -R.NÁZ
h+ #X/V5S¬S
hĩ %V¬T
i# 'KARIRjR|R®R±R¶N
i% oRxR¬U»RÆSÇT
i' #M5R6N7NFRHRNRRSWSXRZU]RbR£R¨RµVÁRÆNÉK
i( #N%S)R;RGT}T±N¸SºMÀNÉS
i) %R8RFUqRyMªRÉS
i+ #R?TmMsTtMwT¦S¬S³N¸UÇR
i, #L.V0S7RTNlRnUuN®RÄRÉT
j yTzT|S
j# 2R3Tbc~S¯T
j% 3SNMzV|[~L«RÈ[ÉL
j( 1YTSbL|N´UÈZÉL
j* zR|S¤S¯TÆ[
j+ %RSLzU|Y~K¤IÈKÉb
j6 2hzT
j7 ¤o
j< 1L2S3U4UqL}R~R¢R¤ZÈT
jP 'N;c}N
jQ ;NTJyT|W~U¥X
jY :Uy[
jÈ 3_
jÓ 4Y
jċ bMmU|[}K£N
k pS
k# 7MPTVN]N_NaMcSjUpL¦KÇR
k% #S%R>RkR¸RÀRÅRÆRÇRÈN
k' 7TJSPSRSTNWSXTZUaMpM¢S£R¹N¾NÁRÄNÆJ
k* #LnSoSpU|R}N~M£RºT½SÆMÉT
k, 'R.VARoRuRÀRÆV
k1 0T1M3S:N;S<WDSHSRTaSoRuT
kC 'SmNpXtVvS}S²S¾R
kH -R6M7N:RpW£S³UµT·T
kà p]
l :];R¯NÆTÉW
l# :V;X@RETRNÈM
l% :Y;ZDRURÆJÉJ
l' 7N;KtNw]§KÅNÆUÈNÉV
l) :R;XsRyI±MÈN
l* %R:TÆKÉU
l- CNÆXÉW
ll :_;N@UDRETKN±MÆMÉJ
lĪ %KoU½XÈN
m 'S)T+U{cÆTÈR
m# (U*S+V§U
m' %N*T7M¦RÆY
m) zM{X§LÆRÉR
m+ 'R+RzN{X¥I¦S
n ?UsewW
n# 7M?a
n% ?SFMnM}NÉc
n' ASKFmRsVtVÉY
n( %U?ZMLSNmS»MÈM
n) )SwW
n1 sg
n; sfxR
n? ?UwZ
nC sa
nK BJsYtX
nh .W/I£]
nr Éd
nç ?[
o ¦SÉT
o# 1NbT¦U®L³SÉJ
o% 7S8T_S¦K®U²LÀ[
o( )U+S¦U¨]±U³M´JÄTÉL
o) 5[6J7J¦W©NÉN
o+ )L1R5U6M8N¦S¬S±SÀNÆYÉR
o- 1M_cb[£GÃNÆDÉT
oE 5V7LtaÆZÉJ
oZ #YHRLN®V½MÀKÉU
p IRJR£ZµS·RºR
p# IWJSyM¦NÃLÆW
p% IR£Y±NµRÄRÆ[ÉL
p' 6MµS¶T·U¸S
pÄ µN¹SºSÉT
q )S8XzB¨V»X¼NÆRÇU
q% ©MÆ]Ça
q* )S>NIS{M¨L©Z»RÆLÉU
q, )W>SIT¨Y¹N
q0 »l¿K
q6 )]8Y
qQ ¨j
qS 8aIW
qY >fINyN
qm )b
qp IX¹V
qs Çd
qu >k
q© 0f
q° »]
q¹ 9e
qæ -d
qö -X9ZTNªMÆUÇR
qğ »c
r 'XKUOFuJ
r# CSJR[RpT¯W
r% 'L:Sa[ªTÆWÇSÉW
r) %S(L:YjR§R
r+ %Y¤R§RªXÇSÉL
r, 'a{MÉT
rC #N%R.UtT{N²LÆW
rE %V'U(S)LbN}S§VªS
rc :L;U<NEUwWÉN
rm )R*X{V¯M
rĀ K]ÉI
s PZZTdU
s# ;KdXnNÆXÇSÉ]
s' 7J;RFHMGNWPTZVaVmRuK±KµN
s- VLXEZSdc
s1 ZS_SÇV
s2 2NZLdTeUfSÆL
t 'S¯R±X
t' ?XVR[RÈKÉX
t* 'T(N>Sna²N¼S
t- mV¯[ÁN
t5 0W9WPWWM¦L±L
t> 'U:UANmT¯X
tG #M%T>W±[ÉI
tf WWmR¾RÆN
tg >fnR»NÉJ
tr [RpStS¯SÆVÉI
tĖ ±YÉR
u :T<R>XHSIZJWy_¦L
u# 9N:WIEJZyX
u' 9J>SHYJUµN
u) I[yT
u/ <MIXJX
u1 )N>]yR¦L´S
uF Jd¹N
u¹ Id
v rT£RÆTÈZ
v( ;NHMoRqMrZ~I£[ÆN
v) FKWUoV|NÆ]
v* yM£]ÈVÉJ
v, LRoVÆVÈ<
v; LbÆN
v< WR´WÈN
vP Æh
vT nWoV´U
vZ LgyMÆR
ve HNLVyMÆV
vĐ rf~G´W
w )V;X>S¯M±W
w# -R0S;I>TnR¶J¹S»SÉT
w) %K:T;TFUUT
w6 )bzT
x 5R±S
x% ,V.U:S¬cÉV
x) -U.S5X8[ÇW
x, .aÆN
x6 ,V-R/U5T6T
x7 ;T«WÆX
x8 yR~S¢R£R§W´RÉX
x< :WzS¤R«VÉS
xA yRzX|X¤W¥T©L
xQ £R¨V¬S®Y
xW #U%XÉM
xh ,U/U8V¨Y¬S»M
x© .U/]
x¶ )]-M8Y
y )R8[>S|D~M¤D¦]»T
y# *X0S9]>LIRyN£T©]
y% 'R)M0T8R9RÆYÈRÉT
y, 'b8UIT
y6 )g8Y
yS %M8]IY
yY >d
yh 8U£Y
yo 0T8X¦X¿N
yu 9N>_IEJ_yL
y© 0d
y® Æa
yã ÈTÉX
yæ -b
z ²W¿[
{ CWMimT·R
{# %S_NaNvT·S¸T
{% CUvR±N¶N¸S¿MÆXÇL
{' 6J7JMa
{1 Md
{5 <MC_MN
{Z CdDUML
{á CZMNmTÆW
{ď me
{Ĭ CX
| F]GXKYwU¸K
|' FZGVwS£MÄK
|+ 'NFUsKwS
|1 %NCSDSFTwS
|U *M:e<N@TCNESÆM
} )GFH³RÆfÉX
}# +MaMÆ[ÉM
}% %Y2T4RvM¾NÆT
}' 1NMIÆRÉX
}* ÆX
}- %R³MÉZ
}0 ¿cÃZÆJ
}2 Æ_
}} %WvMÆ[
}¥ ³gÆK
~ #RaR
~# #H%V2[3RzN
~% a_bR£NÆb
~( #T%U;MBR]MgSkTpS´NÉU
~) ;YGU_YaJ{M°RÉX
~. 1R2RCSHRVTÉ[
~3 ?SERONUR]SjSÆN
~: 4SERON]RgRvR
¢ ¾Y
¢4 %M*R:R;T|R}R¢R£N¬S®S
¢5 )R,R-RJSdN¤S¦R±U³S·T
¢: ?NCNERGSON]RgSuSwR´R
£ ÃT
£% KRxTÄh
£* :N;TJNtM§RÃSÆY
£/ ¦JµR¸R¹RÆSÈSÉX
£2 %XDKENaRxR{NÁLÄNÅMÆM
£4 #T-R:TKT¼R
£8 JUKTLRVT¾NÉS
£9 #T5S£SÆW
£¸ 1SGR§RÃ[
¤ %R6J7JiRÆVÇYÉd
¤# +NiT¢N¤M«YÄNÆTÇUÉM
¤% 6NaaiU¿LÄJÉL
¤' ]NÉY
¤) 5H;W@KaNÄNÇRÉU
¤* %XiU{NÄKÆS
¤+ )M6NÇUÉV
¤ă iVÄNÆSÉG
¤Ɓ ¯bÉI
¥ #Z«F±RÀWÆRÈL
¥* #W:[;FÀCÉY
¥+ PTTRpRsT³RÀNÁRÆS
¥1 AUVSXRZRÉN
¥B MSVRYRZNvSxR³N¿NÆL
¥C pV¾Z¿MÀLÁSÆJÈMÉU
¦ G[KR¦KÉU
¦# :b;M@SERJMyMÉF
¦% :a@RFR
¦' GWÉR
¦- ;MBSGT
¦1 *LBLCRGSQRºNÉU
§ #K'a;RBTÉU
§* ÃMÆVÉ_
§6 '_*K
§m 'a
§Ù :aFMÆNÉV
§Ď 6NDR
§đ EUÆM
§ĝ 6MBaÆN
§Ĺ 6L7MB]¿N
¨ UUVdhT¦M
¨# 2NPUhRjMnNÉZ
¨' 6J7LVShRxM
¨1 #N*MVZ~N
¨> UbVI
¨ō hWrY
© .Z/_0Z³U
©, .W
©6 ._/Y0U³K
©H 0b
©h 'N)N/b
©o +N.Y³]
©® /b
ª 1VGVoUÄN
ª# 1R6MGUJSTMoT
ª+ :NoI½c
ª, 1U7NGY
ª- ½_ÄNÉR
ªE oJ½b
« USsTuT
«* aXtT±T¼RÉJ
«0 2LÀN
«2 %N2W3NKVaNsTwM
«> )JAasKuRÉJ
«K VVtU
¬ +I7H¢g¦T®S
¬# %NzY¢F¦S§ZÉX
¬' #M%S¢X¬M®T
® #R/RFUzTÆa
®# #R3S4S}L¢T
®) /S;NFaÉK
®6 #L2c
®< 2S4WzJ}Y
®h 2S4TÆM
¯ P]QXu[«DÇR
¯# ONQRYS[SsI
¯' 7KP_SNTNVNuY±LµMÉI
¯) ubÇN
¯* PfYRÉM
¯1 bSuk
¯C sNue
¯Ę #M%TQX
° »V¼U
°% )R1N3R<UTSVMaRnMoS£Y¨R
°. 4M;S<SMRNRzS}T·N¸S
°2 (R7R<RtNyR~S¢N¦S©SºR¼M
°3 2LONUSWNjSqSuR°U
°4 DRVRYRdR£M§R¯NºR
°: >N@SQReSpSuR«N³SÇN
± @VUSWU|I
±' SMTRWj
±- %N@THTLLTVmVÆN
±2 ;MWa
±7 SMTTUSWT
±8 HWSNTTmR}R
±M @NHZmT}S
±f URWXmT}W
±t UIWRmV
±Ō SYlV
±ŕ CSMSUKWMvT
² 7g¢HÇS
²( 5S7[¶RÈL
², 7ViNuN¦KÃMÉU
²6 5X7Z
²B 7]NTWR]RxT
²S 7V¶UÈM
²o 5T7Z
²p ¶l
²{ %NMH¸_ÇY
²º ¶i
²½ 7U¶T
²Æ 7V¶Y
³ :[LU¤J¦JÉV
³# :YERFTÆM
³. ERÅi
´ ±V
´( ¨[±MÉ[
´) %c5R¦V
´+ 6R8UPR_WsU¥U³RÉN
´1 ?RHRMRORPRVR
´B CSMRNTORVSxU
´Y <e
´z DRRR±X²X
´´ ±EÀJÉj
µ /U>TnY¢L²[
µ# ;GnTqLra
µ% %SÆ[ÉX
µ, ?RAUnU¦U
µT /J?TAUnY
µY >_
µ] ;b?NU[
µu >a
¶ (R,W-F8]EIFHITKWUWZH¹SÇF
¶* #S9NHXIMyM¬W¹UÉI
¶/ JU¹hÉM
¶4 'J(]8KAM±aÈMÉR
¶S 8Z9X
¶w )M.Y;NUT
¶Ļ aK¿e
· 1VÂRÆXÉT
·' 1TÁMÃSÉR
·- 1RÂXÆV
·/ ½_ÂRÃaÆI
·0 3TÃUÉU
·8 3UÂY
·ĉ 1_
·ƅ ]JaN|NÃUÆTÈM
¸ »S¼UÈc
¸# oV½bÈM
¸% 1MFKGS§[½XÉ_
¸* GR±VÈYÉN
¸, 1RGXoVÉN
¸T od
¹ 8i9WITTG£R¹R
¹, nY£W
¹T 8Lna´U
º tKuJ´MµR¹WºVÃTÉZ
º' )M7IµX¶X·S¹SÉL
º* %UzM£_·R
º@ ´KÄMÈTÉX
ºp ¹TºS
ºª ÀNÃa
» (R+U9RKWVJ{N³VºR
¼ ÉR
¼. #R2R³RÆMÉW
¼3 ?RERMKQSvT}R
¼4 %W,RuS©RªR¼RÉL
¼> #R(M*R.R7NBSaR§R¨N¶N
½ 5[6U7U8X9W
½# #M6L7MµU¶XÆIÉ]
½' 6R7VMKÉX
½1 8T9XÉ[
½E 5Z7I
½H %N6Y7W
½U %X*M5X
¾ ,H9TmRyFzF|G~M¤M¦d²TÆRÉS
¾# ,N0U9R>WFJKSrRzJ~L£R¤N¨L©UÄN
¾, KZÆLÉT
¿ 7XBHQRvKÉ[
¿# %T7R;T«TÆNÉJ
¿) 6W:RaNuR«MÆN
¿¿ iYsLtNvKÈTÉR
À AY¨I¯lÆ[
À' AS¯]
À- ;M¯WÉU
À0 AI¦L¯LÉc
À8 AUmVÆN
Àr {JÆ]ÉN
ÀÔ +L<KmUÆ_ÉM
Á AUBRnIqTtV±HÆV
Á% /TJSaW³NÆVÉI
Á- ;MBSUS[R²NÆT
Á8 ;NATUTVKqRtNwSxL¼TÉR
ÁK ARUTVLtTÆTÈM
Ág ;TAWsMwRxIÆLÉY
Áµ /a;MAWURnHÉI
Â 'L*MtjwaxR
Â) wS
ÂC tW²N
Ã slwW¦T
Ã# AVFMaLtWuUvU{L|L¦R
Ã) wWÉR
Ã+ %SsWwT
Ã? >NARsMwa
Ä 6Z7XaJµTÇR
Ä1 6SBSMR
ÄB 6E7VFRQR
Å 6KOog[ÇR
Å# g[ÆN
Å' 6M7LOT
Å1 %NO]gN
Å2 gSÆU
ÅÅ 7NOYgS
Åÿ gb§M
Æ )R7S?TTR±T
Æp 6J7LµV¶T·RÉN
Ç ;T]pkX
Ç# ;F]YÈNÉ_
Ç% ]RaUkU
Ç' 7L;R]V
Ç1 ]Z
ÇÇ ;W]U
È %T1j3dRN
È# %W2R6NÆLÈWÉU
È' 1V6LMMRJÉS
È- %N1XÆU
È1 1b3I
È2 3]ÃNÉM
É ¾XÁY
É3 2U:NERMSTTURÆM
É4 +R1S3NJROS~R¢R¹N
É: QTjSqSuSwR
É; GRQRZR_S³M¾]
Ê %V:S;YKVwUÆT
Ê# %V:LHT«NÆS
Ê% %T:YaMwU
Ê( tV±M¾LÀNÄMÆMÉX
Ê) :KHWyJ|M§UÆY
Ê* %Y:VHJÆXÉJ
Ê6 #_%W¹M
ÊP ;XHNaKÇN
ÊÏ :X²M
Ë sUªT°ZÁUÉU
Ë' PKsTtMuUªR°VÄLÅN
Ë- qS¯M°ZÅLÉR
ËK BMsW°K²NÆYÉN
Ì %b5U>RAV¦HÆYÉS
Ì# %Y+L5X;NcT¤MÆK
Ì% 2W3N>RbK¦N´TÆS
Í :YLWÀRÃTÉ_
Í) oTyM½X
ÍZ L]ÉH
Î :V<T>S?UtSuV
Î) :R;W@N_MaU¤SÉK
Î+ :R}S~R¤T¥S
Î? %M:T<WAN
ÎE ySzR}R¥W
ÎM :X;UÉN
Ï ;VHgLR§N
Ï# :X«U²NÃM
Ï+ %L:R;WªNÈUÉR
Ð 5T6lEGµSÇTÉU
Ð6 %M5W6Z
ÐS 6X
Ðp µi
Ð{ MI·bÇ[
Ðº %Nµ_ÉN
Ð½ %M6UµS
ÐÆ 6WµX
Ñ 7N>NAJIRJSaSxsyK|L¦MÇRÉR
Ñ# %L6N8NIWJVVUaUyN|K¦M
Ñ% _NÉY
Ò 8GSZTd|SÇV
Ò# TTVNmS
Ò' TcÄM
Ò1 7NSg|R
Òƍ 6M7NSZ
Ó 'T/V1U4j
Ó# 4T«NÉS
Ó- 1[
Ô #V%S/R;N<dtR§SÉW
Ô% %M+La]§ZÆWÉN
Ô6 %L'K+a
ÔI %_tLÆNÉL
ÔT <X?MmTÆL
ÔY :T<W
Ôm +d{N¯NÆU
Ôu :V<[
Õ *N:[<[ARnSwR²J¾TÉT
Õ# #d%X¦K
Õ* AWÆZÉ]
Õ+ %K'X5N:V;L
Õ? :S<WATKSÉM
Õ_ #[%Y4N«NÉL
Õï ;b
Ö ASnJ¯g±S
Ö# #N%W:S;UATJRVN[T]TrM~N²LÆT
Ö( 6NAWMN
× #S;SDSKRaUxRÉL
×# %V2W«NÆK
×P ;Z
×~ #V;SÆU
Ø 1Y?jmZqS¯S
Ø( %NpMq[rNÉM
Ù )TFqÉS
Ù# F]KN
Ù) #N)V8NFWÉK
Ú 6]7X¶W
Ú1 7SPRmN¶V
ÚB 6]OR
Û 'M)L:d>f@R¦H
Û1 )L8N>W?R@TnNÉN
Û; :K?XL]oNwG
Ü 9YyUzS|T}S~S¢R¤S§R©RºRÉW
Ü% {R|T¢U§b
Ü* CMDVzJ~V©M¯SÆ[
Ü6 zh
Ü< ;NtLuJzT{S~V¢V£L¤V«MÉU
ÜP ;b}N
Ý 'd<S>NBJHKKX{G}M«R³T
Ý* +SK[¢N©N®Y³TÆMÉL
Ý6 %T'Y1M3M
ÝY Kd
Þ #JHZKSÅLÉX
Þ' HXÉ[
Þ* %L:Z@TERÆK
Þ- ;LHXÅK
ß 'J(N)I<RiRxH·SÇpÉZ
ß# HN¦J·VÇT
ßp ·dÇM
ßÆ 6K7L¦N·[
à ;ZV]dZp]qTrU
àĔ #Np_
á 5[C]mVu_
á# %NmTuT
áC CRmJu_ÆN
áZ Ca
â (gA[wW¦S±M
â# :H;TAVENtNwSÆL
ã %S7R¦FÆSÉm
ã# %X|JÆUÇGÉR
ã' 7MPKuN±RÉ]
ä bZhTjYkTÉR
ä# ;MjTkSÆR
ä, jSÉZ
ä7 bbjU
å MT·TÀTÉX
åB MU·F¸U
æ ,s-_>L¦M
æ6 -W
ç #Z?b@XVXaJ
ç# ?F@UVS
ç+ [SrM°MÆU
ç3 ?W@[WN
çB ?]DSEU
è #Z7R¦J¸VÇHÉY
é SST_mT~c
é# MN_K~U
é) 5L}S~S
é1 Sb
éB T[ÉR
ê ÀWÄRÅV
ê# aNvN|LªR¬T®S¹NºT¼MÅS
ê, 1S9MKSªR«R¬RÀRÂNÄNÆT
ë >UFVnZtTyEzG{J|C~H¢L£E¤F¦h¯NÆUÇRÉR
ë* nX¦MÉY
ë, KNnXÇJÈT
ì %V(a5U6N;Fqf}S³TÈW
ìT }[
ìĐ q]
í %Z(U)S;M{X¬LÉc
í( #Y%T(U1MsNÁNÆHÉC
í* #R*N{RÉZ
î 8MxNys¦U
ï 'N;h¯KÉc
ï' ;DuMÉc
ð 'R,KAaUW¯K±c
ð# )X-S;J>RBNIVJNºS
ñ »KÈoÉb
ñ# xTÈY
ñ' RMÉX
ñ( ¾MÆFÈcÉE
ñ+ ÈZ
ò HMÅaÉX
ò0 #N%RÅU
ó 6NESbRqWvLÆSÈNÉT
ó# 6NqS~R
ô hRqXrTÇNÉN
õ 7YvNÄ]ÉX
ö -S8SKTTFyR£Rªi·LÇT
ö# ,V-I/Y0LyW³NÆM
ö% -V/R>Nªb
ö´ ª_
÷ 8[IR±X¹XºSÉU
ø %X+T:W<VrS~GÆTÉR
ø# (S+MÆW
ù ;gUUpYrZ
ùI dWpV
ú %TcW°TÃRÉS
ú- 1X
úU %dÆKÉN
û %Svy
ûC sNvT
ûġ ;MsMÆWÉU
ü #[±W¾RÀcÆV
ü+ #S%T;V_TÀK
ý +NRXZh
ý# +LRSZSvS
þ @zDR
þ+ ;S@UDSKS
þ? ;SDW
ÿ dWfMkYpR§Y«S¬U´]
ÿ% OM]NdRgSkU§Y
ÿ( k[ÉK
Ā .TB_KXQT²HÉZ
ā RRVS]T_[
ā£ %LVT_NaS
Ă 'Z*NFU]SÉU
ă hXiZÉd
ă# iTÆJ
ă) jVÆT
Ą 5T¢H£q¦T®K´VÇZ
Ą# £Y¦T®M
Ą% £G©LÆ[ÇW
ą ulÇXÉ]
Ć [{
Ć# 7NPKÉ[
Ć' [VaR
ć #M|MªH¬pÉU
ć# aMvNªJ¬SÆS
Ĉ %R?V@WAbUUVS
Ĉ' ;M@RMN¿MÉ_
Ĉ2 ?R@XUJWMÆR
Ĉ> @IASUW¯U
ĉ #X%a1SÆVÉU
ĉ* #ZÆLÉR
ĉ+ #T%G1RÆc
Ċ *j<ZBUtR³SÀLÉT
Ċ/ ³h
Ċ6 *[
Ċm *X
ĊĀ *NBdÉN
ċ 8KbgmX|c£[
ċ# HNmWnM|Y}M
Č 7Lii¦IÇb
Č# (NjJ¦MÇU
č ±_ÄX
Ď 6M@HD}ÇW
Ď' 6M@NDTHM
ď 8GTomU|fÇU
ď# %NTXmTÇT
Đ <JqSrV~q¦W
đ 6N@ME|KR
Ē +Z<a¢I¥o
ē %V.V²V¹d½SÄSÉ[
ē% %W©L¹NÄ_ÉT
ē, ._
Ĕ ;NALBcOSaVgTpZq[rMuU¯R°WÃSÉN
Ĕ- aRqS°U
Ĕ] VLp]
ĕ BKGNI[JiKLxSÈVÉY
ĕ£ ;TDKJRxX
ĕÁ ;XAKDKJT
Ė 'S±S³Y¸UÄV
Ė, 'U(M±L¿LÉX
Ėč ±L³WÄS
ė em
ė# eTÆS
Ę ,X-J;NKVQhsTµT
Ę# ,[KTsStRÉW
ę <K§o´N½NÆRÈd
ę# %N§IÆNÈa
Ě %S5D7MuB¯KÆZÈ_Éa
Ě# oT´M½UÆZÉK
ě #]%Y6RIVbTÀSÈY
Ĝ #c5S6U7U8_§TÆd
Ĝ% #KKL§_ÆT
Ĝ) #K5_6K7L_N§TÆH
ĝ <[BcIXJd³N
ĝ# <L>NITJVyM¦M
Ğ 7IVSaj¨RÇVÉT
Ğ# 7NRLVY[L¨V©UÇR
Ğĩ a_
ğ £T±X¶RºT»U¼T¾WÄUÇM
Ġ ;W?S@cDSJR
Ġ# 'M;U?L@RDU
ĠZ :X?L@Y
ġ 6aRSaRxT£RµS
Ģ -T]W_Y¯W±R²M
Ģ1 -S@RVR
ĢB 1SFSGRVRxR
ģ Ry
ģ# 1N3N²NÀMÉZ
ģ' 6KR_aT
Ĥ ¤o¦V«YÇS
ĥ sMuS§F´qÈf
Ħ BlIRJTsRÉT
ħ PLVK[M]MafÇIÈGÉ_
ħ# VN[N]NaYtMuN¦NÇN
Ĩ BTDBFZGKHT_RtTwWÉX
ĨÂ tHw]ÉN
ĩ -NaUªT¬f¾M
Ī %sÆR
ī bVmSrY~NÆSÈUÉU
Ĭ CqÆU
Ĭ# %NC]pV
ĬZ 6NCZ
ĭ )n*R>UzK±WÉW
ĭ/ )A±i¾MÉI
Į fn¢N§e
Į# ÆV
į PbQSucÇX
įB P[uT
İ #L'M)M;SPbtbÉY
İ# PfaSÆN
İ' %T+M6MuN¥MÉS
ı Yw
ı' PMYY
Ĳ #Z%Y*a<X>MaT{U¥N
Ĳ6 #S*]ÀN
ĲS #U*[
ĳ ,Z-mIS_R¾U
Ĵ XT]eÆN
Ĵ# MNXT[U_NÆN
ĵ #M)FSUTf¦MÆWÉ_
ĵB T_
Ķ -XVSªVºS
Ķ1 %M-S?S@RQS
ķ %T7L;ZYXsRÇpÉL
ķ# Y]ÇI
ĸ 6NN||R
ĸ' 6MNR
ĸ1 NW
Ĺ *I;DBeIVJZKZÉT
Ĺ1 *MITÉW
ĺ #J(Dª}
ĺ# ªV
Ļ ap¿TÆR
Ļ# _NaY¿RÉR
ļ FNaRsU£SªV®YÀTÆTÉX
Ľ -[_Y¾e
ĽI _UaRÉJ
ľ %S:R;KBIVNaHuR°T±TÇRÈSÉ[
ľÅ OVÇU
Ŀ %REN]G©X±RÉZ
ŀ +M7IaTÃcÆXÇKÉZ
Ł 7NQVucÇXÉZ
ł +e/S{J¢J¥WÆN
ł# ¢K¥a¿N
Ń aLxMÂZÆUÈ[ÉX
Ń# ;NÈ[ÉH
ń ;SqVrayV
ń¨ ;VpSqRrY
Ņ 6NX}dS
Ņ' XS
ņ HNWSaSxL|q¦V¨R¬R
Ň %SqUrGvM}V²VÆSÉb
ň ;WRM]LaHÈoÉU
ŉ qkrh
Ŋ 'Z©M«R¬S®U±T
Ŋ# ©L¬S®S±U
Ŋ, 'ZªT«S¬R
ŋ ll
Ō SUTVlUrT
ō FRKWhSrTxNÉW
Ŏ %SPNQXuL«yÀL
Ŏ# %S2S4S«R
ŏ 8GVK}e~Z£e
ŏ# VL}T~X
Ő )J7InM±Z²U³]¹e»SÀUÈIÉU
ő HR_TaMbSd[´YÆW
Œ %S+M]Kko
Œ# %T+LjKkU
œ #R;JCRKZPGaLÇ_ÉT
œ# :NCVKTPJÇX
Ŕ :]<Y_TÉU
ŔƉ 'M:Y;UJN¯NÈN
ŕ CVMaWNÉR
Ŗ %SHMdRt]vKxVÃVÆVÉ]
ŖÂ tT
ŗ )Y8Nzq{T¦U
Ř %K:[@RKWaLpT{N|MÆZÈT
ŘY :[
ř ;MI_±b¹YºZÉU
Ś ;c²cÉg
ś ²n´NÄYÈK
Ŝ 6M@NU|
Ŝ# UW
ŝ sMyK´g¿SÄRÆWÈS
Ş %S£T¦M¨U©]ª_ÉS
ş Ab¯hÈ[
Š #M%VEJtLwY²WÉ_
Š8 rMÆMÈTÉZ
š ?fsNÃNÄZÉ[
šB ?WsLÄZÉT
Ţ bm´XÆX
ŢŢ ´Z
ţ %X_[mWÆTÉV
ţ# _VmU{N}LÆSÈL
Ť 5NCfJRM_·K¸_ÉU
ŤB JUM]
ť #X*M0N>GzJ{UÉU
Ŧ #kdZÉT
Ŧ~ %J¦M½NÉa
ŧ aLbV{N|MÃWÆ]ÉJ
Ũ je
ũ SNx[ÈMÉM
ũũ SNxZÈNÉM
Ū #hp[|N¤L«U¬W®XÉT
ū #Iªa®m
Ŭ cwl[
Ŭ# cRÆK
ŭ (X:Z;HRNmJtMuK}_¦[ÆNÉV
Ů #S%N7k¹bÆZ
ů EUK[qVrSÈ[É]
Ű :S>VEV_ftEw[ÆJÉ_
ű %Lav§T
Ų #_*k§U
Ų% #R*M§c
ų ;_¾VÉd
Ŵ FXV[a]xJ|NÆXÉN
ŵ cX¢I£v
Ŷ #M+V.SqU¬T³VºMÆTÉT
ŷ 5h7NVUÅNÆ[ÉR
Ÿ #M%Sdq
Ź 5gCNpT£K
ź VY[V
ź# VU[T
Ż %V?H@aVSnf
Ż# #T%R:SnXsRÆNÉS
ż FLscwdÉS
Ž ONgelSÇY
ž #cÆZÉV
ž, ÆTÉY
ſ 6NW}ÇX
ƀ >]aJtIyM±i³N´SÉ_
Ɓ uX¦Lª_¯S²TÀGÁ_ÉY
Ƃ ¤N§Vª_«Z
ƃ 5humÆV
Ƅ %Rslwa¯LÆaÉU
ƅ ÃTÆmÈN
Ɔ HJ¢J£g§_±U´XÉe
Ƈ 6N¦M«WÈpÉ]
ƈ ¶mÇLÉW
Ɖ :S;iÈZ
Ɗ %ZHe´KÈMÉK
Ƌ DSÆgÈVÉ[
ƌ %Tqh°N
ƍ 6NSf
Ǝ ;T?MVTzZ¾MÉT
Ǝ( ?MVU¾MÉY
Ə %M¬c
Ɛ sMtXuRxR¦LÆMÉM
Ɛ# sNtUuSxR¦LÆMÉL
Ƒ ,E-W/L0_>myN¦M³IÇYÉV
ƒ 'l(W:X;J{L±DÄVÇIÉY
Ɠ +L;MRL|n¦VÃTÆTÉY
Ɣ |u¦U
ƕ #M+N:R¹bÆbÈW
Ɩ %U1D:HBM{UÅYÉl
Ɨ +jnZ{G|I¢IÉa
Ƙ iNtsÃMÉX
ƙ FJKqÆfÉL
ƚ xs
ƛ °x
Ɯ [M}X~V°hÆN
Ɲ LlÃYÉY
ƞ ;WFNsTyVÉ[
Ɵ 2N:h;_¿NÈS
Ơ ÃdÆUÈMÉG
ơ pNri
Ƣ 'M(JJNÆm
ƣ ¥}
Ƥ KXMLmZ¦M±J²d¿JÆNÉa
ƥ 'L(a2JKWa_Äi
Ʀ 'S¦M²aÇTÉg
Ƨ Kr³VÉX
ƨ )_;N¯I±jÆNÇHÉc
Ʃ 6H7F8L_ZÆv
ƪ |E¨t¯DÆg
ƫ 'D(N±N³N¿eÉc
Ƭ _Jbc£o¦L
ƭ :k;M²eÉY
Ʈ :e<g>i±L
Ư #R:RKksI¾N
ư %S'M6T:StR±M²fµT·T¸T¹T¿KÆS
Ʊ :M;c²mÉZ
Ʋ )E;TaZuNÆYÇaÉU
Ƴ :U;Fb]£J±LÄHÈhÉU
ƴ ¿MÁj
Ƶ (M*gFh¢NÉX
ƶ %c2_£W
Ʒ 6K7L£w©M
Ƹ ;M@LaMbM|M£LÆkÈSÉU
ƹ %S[M]KÃbÆVÉZ
ƺ #j%VªT
ƻ »f¼g
Ƽ %T'RaUÃ[ÆaÉY
ƽ :N;YÆ[ÇHÈTÉT
ƾ rM±a²XÄaÉW
ƿ 6R;W<J?hµT¸Y¹NÉM
ǀ #X%N'R.d¼XÁM
ǁ 9o
ǂ #S'Y;LRcÉZ
ǃ ;kÉX
Ǆ ;vÉR
ǅ ´n¾N
ǆ #l%X
Ǉ #L%]2T9]°N
ǈ Æv
ǉ :N;_aM|L§HÆeÈM
Ǌ %TvSÁNÄUÉ]
ǋ Ét
ǌ RV|LÉX
Ǎ %N;Nah
ǎ ;YsKtKwa}K
Ǐ Ãn
ǐ :M;b`,bv=Array.from({length:460},(e,t)=>String.fromCharCode(t+35)).filter(e=>!/[$\\`&^=\x7f-\xa1\xad]/.test(e)).join(``),xv=.16,Sv=1.6;function Cv(e,t){let n=n=>t(e[n]);return e[0]===`&`?`${n(1)}&${n(2)}`:e[0]===`^`?`^${n(1)}`:e[0]===`!`?`${n(1)}$`:e[0]===`=`?e.slice(1):e.length===1?n(0):`${n(0)}>${n(1)}`}var wv=[],Tv=new Map;function Ev(){wv=_v.split(` `);let e=vv.split(` `),t=new Map([...bv].map((e,t)=>[e,t]));for(let n of yv.trim().split(`
`)){let r=n.indexOf(` `),i=new Float32Array(n.length-r-1);for(let e=0;e<i.length;e+=2)i[e]=t.get(n[r+1+e]),i[e+1]=(t.get(n[r+2+e])-42)*xv;Tv.set(Cv(n.slice(0,r),n=>e[t.get(n)]),i)}}function ey(e,t=6){wv.length===0&&Ev();let n=new Float32Array(wv.length);for(let t of e){let e=Tv.get(t);if(e)for(let t=0;t<e.length;t+=2)n[e[t]]+=e[t+1]}let r=-1/0;for(let e of n)e>r&&(r=e);let i=0,a=wv.map((e,t)=>{let a=Math.exp(Sv*(n[t]-r));return i+=a,{meaning:e,p:a}});for(let e of a)e.p/=i;return a.sort((e,t)=>t.p-e.p).slice(0,t)}var ty=[[`(?:feliz|bom) natal`,`Feliz Natal`],[`(?:feliz|bom) (?:ano novo|reveillon)|boa (?:virada|entrada)(?: de ano)?`,`Feliz Ano Novo`],[`boas festas`,`Boas festas`],[`(?:feliz|boa) pascoa`,`Feliz Páscoa`],[`bom carnaval`,`Bom carnaval`],[`bom feriad(?:o|ao)`,`Bom feriado`],[`bom (?:fim|final) de semana`,`Bom fim de semana`],[`boa semana`,`Boa semana`],[`bom domingo`,`Bom domingo`],[`bom sabado`,`Bom sábado`],[`boa viagem`,`Boa viagem`],[`hoje eh (?:o )?(?:meu aniversario|dia do meu aniversario)|(?:eu )?(?:faco|to fazendo|estou fazendo) (?:aniversario|anos) hoje|eh (?:o )?meu aniversario(?: hoje)?`,`Parabéns`]],ny=RegExp(`^(?:(?:oi|ola|opa|e|entao|remi|um|muito) )*(?:${ty.map(([e])=>`(${e})`).join(`|`)})(?: (?:(?:e )?(?:um )?(?:prospero|feliz|bom) ano novo|(?:pra|para) (?:voce|vc|todos|todo mundo|nohs|gente|ti)|tambem|remi|chefe|parceiro|meu amigo|amigo))*$`),ry=({likeness:e})=>e**(e<.9?4:2);function iy([{meaning:e,p:t}],n){return e===`unknown`?0:G(e)?t*uh(e,n):t*.5}var ay=/^(tocar|ouvir|cantar)$/,oy=/^(querer|todo|ter|poder|ser|estar|dar|fazer|ir|nao|sim|voce|eu|ele|ja|se|como|onde|quanto|qual)$/,sy=3;function cy(e,t,n){var r;let i=wd(e,t,n),a=ey(Ed(i)),o=1,s=new Map,{tags:c}=i;if(c.length<=3&&((r=c[0])==null?void 0:r.idea)===`e`&&c[c.length-1].idea===`~`)return{reading:i,guesses:a,trust:o};for(;s.size<sy&&iy(a,i)<.85;){let r=null;for(let[a,o]of i.tags.entries()){var l,u;if(o.idea!==`~`&&o.idea!==`~p`)continue;let c=(l=i.tags[a+1])==null?void 0:l.past,d=ay.test(((u=i.tags[a-1])==null?void 0:u.idea)??``);for(let i of ad(e[o.from])){if(c&&q.test(i.idea)||d&&oy.test(i.idea))continue;let a=wd(e,t,n,new Map(s).set(o.from,i)),l=ey(Ed(a)),u=iy(l,a)*ry(i);u>((r==null?void 0:r.value)??0)&&(r={at:o.from,guess:i,reading:a,guesses:l,value:u})}}if(!r||r.value<iy(a,i)+.12)break;s.set(r.at,r.guess),i=r.reading,a=r.guesses,o*=ry(r.guess)}return{reading:i,guesses:a,trust:o}}var ly=/^(que|porque|pois|senao|mas|enquanto)$/,uy=(e,t)=>/^(?:pra|para) (?:eu|mim|gente|nohs|ele|ela|nao)(?: (?:me|nao))? \w+[aeio]r(?: |$)/.test(e.slice(t,t+5).map(e=>e.plain).join(` `)),dy=/^(o|a|os|as|do|da|dos|das|no|na|ao|de|por|para|com|em|tem|tenho|tinha)$/,fy=.85,py=.8,my=3;function hy(e,t,n,r){let i=t.flatMap((e,n)=>n>0&&n+1<t.length&&(e.plain===`e`||e.pause)?[n]:[]).slice(0,my),a=({candidates:e})=>{let[t]=e;return t!==void 0&&G(t.meaning)&&!t.denied&&e.reduce((e,n)=>n.intent.id===t.intent.id?e+n.score:e,0)>=py},o=t.slice(0,i[0]).some(e=>/^(que|qual|quant[oa]s?|como|horas?)$/.test(e.plain)),s=(i,s=t.length)=>{var c;let l=Z(e,t.slice(t[i].plain===`e`?i+1:i,s),n,r);return a(l)&&(l.reading.tags.slice(0,2).some(e=>!e.past&&(q.test(e.idea)||K.test(e.idea)))||o&&((c=t[i-2])==null?void 0:c.plain)!==`com`&&l.reading.tags.length===1&&Et.test(l.candidates[0].intent.id))?l:null};for(let o of i){var c;let l=Z(e,t.slice(0,o),n,r),u=/^(tirar|parar|chega)$/.test(((c=l.reading.tags[0])==null?void 0:c.idea)??``)?s(o):null;if((u==null?void 0:u.candidates[0].intent.id)===`music.play`)return u;if(!a(l))continue;let d=s(o,i.find(e=>e>o+1&&s(e)));if(!d)continue;let[{intent:f},{intent:p}]=[l.candidates[0],d.candidates[0]];return p.id===f.id&&!(Et.test(p.id)&&JSON.stringify(p)!==JSON.stringify(f))?l:{...l,also:p}}return null}function gy(e,t,n,r){let[i,a,...o]=hu(t,r);if(!a||o.length>0||a.from!==i.to+1||!/^(e|ou)$/.test(t[i.to].plain))return null;let[s,c]=[[...t.slice(0,i.to),...t.slice(a.to)],[...t.slice(0,i.from),...t.slice(a.from)]].map(t=>Z(e,t,n,r)),[l,u]=[s.candidates[0],c.candidates[0]];return(l==null?void 0:l.intent.id)===`weather`&&(u==null?void 0:u.intent.id)===`weather`&&u.score>=py?{...s,also:u.intent}:null}var _y=`(?:(?:bem|muito|mais|bastante) )?`,vy=[[/^no (?:volume )?(?:maximo|talo)$|^no ultimo(?: volume)?$/,{id:`volume.set`,percent:100}],[RegExp(`^${_y}(?:alto|alta|altinho)$`),{id:`volume.step`,direction:1,amount:2}],[RegExp(`^${_y}(?:baixo|baixinho|baixinha)$`),{id:`volume.step`,direction:-1,amount:2}],[/^(?:no|em) (?:modo )?aleatorio$|^(?:misturad|embaralhad)[oa]s?$/,{id:`music.shuffle`,on:!0}]];function yy(e,t,n,r){for(let a=Math.max(2,t.length-3);a<t.length;a++){var i;let o=t.slice(a).map(e=>e.plain).join(` `),s=(i=vy.find(([e])=>e.test(o)))==null?void 0:i[1];if(!s)continue;if(n.search(t,0,t.length).some(e=>!e.partial&&e.from<a&&e.to>a&&e.likeness>=.85))return null;let c=t.slice(0,a),l=Z(e,c,n,r),[u]=l.candidates;return(u==null?void 0:u.intent.id)===`music.play`&&(u.intent.query||c.some(e=>/^(uma?|alguma)$/.test(e.plain)))&&!u.denied&&u.score>=py?{...l,also:s}:null}return null}function by({text:e,reading:t},n,r,i,a=!1){for(let o=1;o+1<n.length;o++){let s=a&&uy(n,o),c=n[o].plain===`so`&&n[o+1].plain===`nao`;if(!(s||c||ly.test(n[o].plain))||/^horas?$/.test(n[o+1].plain)||!s&&dy.test(n[o-1].plain)||o===1&&(n[0].plain===`para`||!il(n[0].plain))||t.names.some(e=>e.from>o&&!e.partial))continue;let l=Z(e,m0(n.slice(0,s&&n[o-1].plain===`so`?o-1:o)),r,i),[u]=l.candidates;if((l.reading.tags.some(e=>q.test(e.idea))||s||xy.test((u==null?void 0:u.meaning)??``))&&u&&u.meaning!==`unknown`&&u.score>=.75)return{...l,candidates:l.candidates.map(e=>({...e,score:e.score*fy}))}}return null}var xy=/^(nav\.nearby|music\.library)/,Sy=/^(estar|ser|ter|gostar|amar|precisar|cansar|enjoar|aguentar|carregar|~p)$/,Cy=/^(ir|querer|vai|vamos|poder)$/,wy=e=>e.length>1&&e.some(e=>e.past||Sy.test(e.idea)),Ty=/^(?:(?:toca|solta|solte|coloca|coloque|bota|bote|poe|ponha|mete|abaixa|abaixe|baixa|baixe|diminui|diminua|aumenta|aumente|sobe|arregaca|desliga|desligue|liga|ligue|tira|tire|procura|procure|acha|arruma|arranja|mostra|mostre|pula|pule|troca|troque|muda|mude|apaga|apague|abre|abra|fecha|feche|cancela|cancele|encerra|segura|segure|pausa|pause|diga|fale|repete|repita|volta|volte|continua|continue|confere|traca|calcula|corre|deixa|deixe) |da uma \w+ada |me (?:leva|mostra|diz|fala|acha|ve|toca|ajuda) |que horas |quanto (?:falta|tempo)|quantas horas|qual |sera que |vamos (?:primeiro |logo |direto |la )?(?:pra|para|pro|em|no|na) )/,Ey=/^(estar|ser|ficar|muito|mais|bem|pouco|musica|som|porta|bateria)$/,e2=/^(?:to|tou|ta|tao|estou|estamos|esta|eu|minhas?|meus?|[oa]s?|ess[ae]|nao|ja|tenho|mudei|preciso|acho|faz (?:tempo|dias|horas)|so (?:nao|que|trouxe)|igual) /,t2=/^(nao|me|que|se|quando|ele|eu|gente|voce|so|sempre|parente|amigo|de|em|e|ou|pra|para|com|como|saber|ver|falar|lembrar|esquecer|entender|querer|poder|ir|vai)$/,n2=/^(?:eu|gente|ele|ela|voce|com|em|pra|para|ate|e|que|ou|por|como|d[aeo]s?|n[ao]s?|pr[ao]s?)$/;function r2(e,t,n){if(hu(e.slice(t),n).length>0)return[];let r=hu(e.slice(0,t),n).pop();return r?e.slice(r.from,r.to):[]}var i2=({tags:e,words:t})=>e.length===2&&/^(chamar|abrir)$/.test(e[0].idea)&&e[1].idea===`@app`&&!/^(whats|zap|uber|ifood)/.test(t[e[1].from].plain)||/^(?:por|abrir) (?:la )?em @app\b/.test(e.map(e=>e.idea).join(` `)),a2=/^(?:remi )?(?:(?:pode|vamos) )?(?:continu(?:a|ar|e)|seg(?:ue|uir)|siga|retom(?:a|ar|e)|pross(?:egue|eguir|iga)) (?:com )?(?:[ao] |na |no |essa |minha |nossa )?(?:viagem|rota|caminho|navegacao|trajeto)$/,o2=/^(?:remi )?(?:quero )?(?:abr(?:e|ir)|tra[cç](?:a|ar)|faz|fazer|cria|criar|calcul(?:a|ar)|mont(?:a|ar)|comec(?:a|ar)|inici(?:a|ar)) uma (?:nova )?(?:rota|navegacao|viagem)(?: nova)?$/,s2=/^(?:remi )?(?:me lev[ae]|leva (?:eu|a gente|nohs)|nos leva|me guia|naveg(?:a|ar|ue)|tra[cç](?:a|e) (?:a |uma )?rota|rota) (?:ate|pra|pro|para|ao) \S/;function c2(e,t){let n=e.map(e=>e.plain).join(` `);return a2.test(n)||o2.test(n)?[{meaning:`nav.start`,p:.93}]:/^quanto (?:tempo )?falta (?:pra|para|ate) (?:a )?(?:nossa |proxima )?parada$/.test(n)?[{meaning:`nav.fact/time`,p:.93}]:t===`unknown`&&s2.test(n)?[{meaning:`nav.go`,p:.9}]:null}var l2=4;function u2({text:e,reading:{tags:t,words:n}},r,i){let a=l2,o=t=>{if(a--<=0)return null;let n=Z(e,t,r,i),[o]=n.candidates;return o&&G(o.meaning)&&!o.meaning.startsWith(`chat`)&&!o.denied&&o.score>=.85?{...n,candidates:n.candidates.map(e=>({...e,score:e.score*.85}))}:null},s=e=>n.slice(e).map(e=>e.plain).join(` `);for(let e=2;e<t.length;e++){let{from:r}=t[e],a=t.slice(0,e),c=Ty.test(`${s(r)} `)&&!t2.test(t[e-1].idea)&&!(Ey.test(t[e-1].idea)&&/^(baixa|fecha|liga|abre) /.test(s(r)))&&(wy(a)||q.test(t[e].idea)&&a.some(e=>Cy.test(e.idea)))?o([...n.slice(r),...r2(n,r,i)]):null;if(c)return c}for(let e=1;e<t.length-1;e++){let r=t[e-1].to<t[e].from?t[e].from-1:t[e].from;if(!e2.test(s(r))||!wy(t.slice(e))||!t.slice(0,e).some(e=>q.test(e.idea)||K.test(e.idea))||K.test(t[0].idea)&&t.slice(1,e).every(e=>/^(km|tempo|hora|litro|temperatura)$/.test(e.idea))||n2.test(n[r-1].plain)||q.test(t[e-1].idea)&&/^(?:[oa]s?|ess[ae]|minhas?|meus?)$/.test(n[r].plain))continue;let i=o(n.slice(0,r));if(i&&(i.candidates[0].intent.id!==`music.play`||i.candidates[0].intent.query))return i}return null}var d2=/^(abaixa|aumenta|pula|troca|pausa|repete)$/,f2=/^(nao|que|se|quando|ele|eu|gente|voce|so|sempre|parente|de|em|e|ou)$/;function p2({text:e,reading:{tags:t,words:n}},r,i){let a=t[t.length-1],o=t.slice(0,-1);if(o.length<2||!d2.test(n[a.from].plain)||f2.test(o[o.length-1].idea)||!o.some(e=>e.past||/^(estar|ser)$/.test(e.idea)))return null;let s=Z(e,n.slice(a.from),r,i);return{...s,candidates:s.candidates.map(e=>({...e,score:e.score*.58}))}}var m2=/ (?:(?:voce )?me (?:leva|guia)|(?:traca|faz|calcula|bota|poe|coloca|marca|joga)(?: ai)?(?: (?:a rota|o caminho|no gps|no mapa))|(?:(?:voce )?sabe |vou ter que |preciso |tenho que |quero |vou )(?:chegar|voltar|ir)|vamos (?:visitar|ver) (?:ele|ela|eles))(?: (?:ai|de volta|pra|para|ate|la|mim|gente|agora|hoje))*$/,h2=/^(.+?) (?:(?:pr[ao]|por|la pr[ao]) )?la(?: (?:agora|hoje|amanha))?$/;function g2({text:e,reading:t},n,r){var i;let{tags:a,words:o}=t,s=o.map(e=>e.plain).join(` `),[c]=m2.exec(s)??[``],l=o.length-(c?c.trim().split(` `).length:1),u=(e,t)=>{var n;return/^@(?:casa|trabalho|lugar|categoria)$/.test(e.idea)||e.idea===`~`&&/^(?:em|pra|para|ate)$/.test(((n=a[t-1])==null?void 0:n.idea)??``)},d=a.filter((e,t)=>e.to<=l&&u(e,t)),f=d.filter(e=>{var t;return/^(?:em|n[ao]|pr[ao]|para|ate)$/.test(((t=o[e.from-1])==null?void 0:t.plain)??``)}).pop()??d.pop();if(!f)return null;let p=o.slice(f.from,f.to),m=o.slice(f.to,l).some(e=>e.plain===`perto`)?k(`mais perto`):[],h=(e,t)=>({...e,candidates:e.candidates.map(e=>({...e,score:e.score*t}))});if(c)return h(Z(e,[...k(`me leva pra`),...p,...m],n,r),.9);let g=o.slice(f.to),[,_]=h2.exec(g.map(e=>e.plain).join(` `))??[];if(!_)return null;let v=Z(e,[...g.slice(0,_.split(` `).length),...k(`em`),...p,...r2(o,f.to,r)],n,r);return((i=v.candidates[0])==null?void 0:i.intent.id)===`weather`?h(v,.9):null}function _2(e,t,n,r){var i,a;let o=T0(t),s=yy(e,o,n,r)??gy(e,o,n,r)??hy(e,o,n,r);if(s)return s;let c=Z(e,o,n,r),l=c.candidates[0],u=(i=uv(c.reading))==null?void 0:i.then;if(u){let t=Z(e,o.slice(u),n,r),[i]=t.candidates,a=(i==null?void 0:i.meaning)===(l==null?void 0:l.meaning)&&t.reading.tags.length===1;if(i&&G(i.meaning)&&i.score>=.75&&!a)return t}let d=!l||!G(l.meaning)||l.meaning.startsWith(`chat`)||l.score<.7?g2(c,n,r):null;if(d&&G(((a=d.candidates[0])==null?void 0:a.meaning)??`unknown`))return d;let f=l&&Et.test(l.intent.id)&&!c.reading.tags.some(e=>K.test(e.idea)||e.idea===`que`),p=!l||!G(l.meaning)||l.score<.7||f?u2(c,n,r):null;if(p&&(!l||!G(l.meaning)||f||p.candidates[0].score>l.score))return p;let m=by(c,o,n,r);if(l&&G(l.meaning)&&!l.meaning.startsWith(`chat`)&&l.score>=.6){let[e]=(m==null?void 0:m.candidates)??[],t=e&&(e.intent.id!==l.intent.id||JSON.stringify(e.intent)===JSON.stringify(l.intent));return m&&t&&e.score>l.score?m:c}let h=nv(c.reading);if(h){var g;let t=Z(e,h.words,n,r),i=t.candidates.map(e=>({...e,score:e.score*h.worth(e.meaning)})).filter(e=>e.score>0);if(((g=i[0])==null?void 0:g.score)>=.4)return{...t,candidates:i}}let _=m?null:by(c,o,n,r,!0);return m??_??(!l||!G(l.meaning)||l.score<.5?p2(c,n,r):null)??c}var v2={average:`consumption`,instant:`consumption`,fuel:`fuel`,range:`fuel`},y2=(e,t)=>t.id===`screen.open`&&(e.id===`car.reading`&&t.screen===`cockpit`&&t.part===(v2[e.reading]??`readings`)||e.id===`fuel.last`&&t.screen===`refuel`),b2=/^(?:e |mas |remi )?(?:ate|a) quanto (?:eu |a gente )?(?:posso|pode|podemos|dah pra) (?:ir|andar|correr|dirigir)\b(?!.*(?:tanque|combustivel|gasolina|alcool|etanol))/;function Z(e,t,n,r){var i,a;let{lexicon:o}=n,s=Sd(t,n.search(t,0,t.length)),{reading:c,guesses:l,trust:u}=cy(t,Cd(t,s),r),d=function(e){let t=sh(e);return t.length===1?t[0].category:void 0}(c);if(d)return{text:e,reading:c,hits:s,candidates:[{intent:{id:`nav.nearby`,place:{text:``,category:d}},meaning:`nav.nearby`,score:.5}]};let f=new Map,p=function(e){let{words:t}=e,n=sh(e),[r]=n;return n.length===1&&r.to-r.from===1&&!r.idea.startsWith(`@`)&&!il(t[r.from].plain)}(c)?.2:1,m=c.tags.some(e=>K.test(e.idea)),h=uv(c);if(!h&&ch(c))return{text:e,reading:c,hits:s,candidates:[{intent:{id:`off-topic`,about:`phone`},meaning:`off-topic/phone`,score:.93*u}]};let g=function(e){let t=ny.exec(e.map(e=>e.plain).join(` `));return t?ty[t.slice(1).findIndex(e=>e!==void 0)][1]:null}(t);if(g)return{text:e,reading:c,hits:s,candidates:[{intent:{id:`chat`,topic:`greeting`,wish:g},meaning:`chat/greeting`,score:.92*u}]};if(/^(?:muito )?boa remi$/.test(t.map(e=>e.plain).join(` `)))return{text:e,reading:c,hits:s,candidates:[{intent:{id:`chat`,topic:`praise`},meaning:`chat/praise`,score:.9}]};let _=c.tags.filter((e,t)=>e.idea!==`favor`&&!Td(c,t));if(_.length>0&&_.every(e=>e.idea===`sim`))return{text:e,reading:c,hits:s,candidates:t.some(e=>e.plain===`bom`)?[{intent:{id:`remi.stop`},meaning:`remi.stop`,score:.73}]:[]};if(b2.test(t.map(e=>e.plain).join(` `)))return{text:e,reading:c,hits:s,candidates:[{intent:{id:`nav.fact`,fact:`speed-limit`},meaning:`nav.fact/speed-limit`,score:.9}]};let v=_.filter(e=>!/^(?:mandar|soltar|querer|eu|me)$/.test(e.idea));if(!h&&v.length===1&&v[0].name&&/^@(?:artista|titulo)$/.test(v[0].idea)){let{intent:t,fit:n}=X(`music.play/name`,c,s,o);return{text:e,reading:c,hits:s,candidates:[{intent:t,meaning:`music.play/name`,score:.9*n*u}]}}let y=h?null:cp(c,s);if(y)return{text:e,reading:c,hits:s,candidates:[{intent:{id:`nav.save`,...y},meaning:`nav.save`,score:.93*u}]};let b=h?null:function(e){let t=e.words.map(e=>e.plain).join(` `);return/^(?:remi )?(?:(?:o )?nome d(?:a|essa|esta) viagem (?:eh|vai ser|fica) |(?:chama|nomeia|batiza|salva|grava|guarda) (?:a|essa|esta) viagem (?:de|como) |(?:poe|coloca|bota|salva|grava|deixa) .+ como (?:o )?nome d(?:a|essa|esta) viagem)/.test(t)?p_(e,d_):null}(c);if(b)return{text:e,reading:c,hits:s,candidates:[{intent:{id:`trip.name`,name:b},meaning:`trip.name`,score:.93*u}]};let x=nm(c);for(let{meaning:e,p:n}of x?cm(l,x,c):xf(c)?[{meaning:`nav.nearby`,p:.9}]:i2(c)?[{meaning:`app.open`,p:.9}]:c2(t,(i=l[0])==null?void 0:i.meaning)??l){if(n<.02)continue;let{intent:t,fit:r}=X(e,c,s,o),i=n1(c,t)??(hv(c,h,e)?s1(t):t),a=n*r*(h!=null&&h.stuck?.6:1)*(e===`unknown`?1:p)*xh(e,c)*(G(e)?u*uh(e,c):1)*(m&&Tt.has(i.id)?.4:1),l=h!==null&&gv(h,e,i),d=JSON.stringify([i,l]),g=f.get(d);g?g.score+=a:f.set(d,{intent:i,meaning:e,score:a,...l?{denied:l}:{}})}let S=[...f.values()].sort((e,t)=>t.score-e.score);return S.length>1&&(y2(S[0].intent,S[1].intent)||y2(S[1].intent,S[0].intent))&&(S[0].score+=S.splice(1,1)[0].score),((a=S[0])==null?void 0:a.meaning)===`unknown`&&function(e){let t=sh(e).filter(e=>e.idea!==`de`),n=e=>/^(@lugar|local|rua)$/.test(e.idea)||e.category!==void 0;return t.some(n)&&t.every(e=>n(e)||R(e.idea))}(c)?{text:e,reading:c,hits:s,candidates:[{intent:X(`nav.go`,c,s,o).intent,meaning:`nav.go`,score:.5}]}:{text:e,reading:c,hits:s,candidates:S}}var x2=(e,t,n)=>_2(e,k(e),ou(t),n),S2=.42,C2=.97,w2=.7,T2=.97,E2=/^(d[aeo]s?|em|n[ao]s?|pr[ao]|para|ate|[ao]s?|com)$/,e4=.6;function t4(e){let t=[],n=``;for(let r of e)t.push(n.length),n+=I(r);return t.push(n.length),{sound:n,starts:t}}function n4(e,t,n,r){let i=t4(t),a=t4(e);if(i.sound===``||a.sound===``)return null;let o=te(i.sound,a.sound),s=[...e],c=1,l=!1;for(let t of[...n].sort((e,t)=>t.from-e.from)){if(t.likeness<T2||t.partial)continue;let[n,u]=[o[i.starts[t.from]],o[i.starts[t.to]]],d=0;for(;d<e.length&&(a.starts[d]+a.starts[d+1])/2<n;)d++;let f=d;for(;f<e.length&&(a.starts[f]+a.starts[f+1])/2<=u;)f++;if(f===d){if(d===0||!E2.test(e[d-1].plain))continue;s.splice(d,0,...k(t.name)),c=Math.min(c,e4),l=!0;continue}let p=O(a.sound.slice(a.starts[d],a.starts[f]),i.sound.slice(i.starts[t.from],i.starts[t.to]));p<(r>=C2?w2:S2)||p>=T2||(s.splice(d,f-d,...k(t.name)),c=Math.min(c,p),l=!0)}return l?{words:s,text:s.map(e=>e.raw).join(` `),likeness:c}:null}var r4=4,i4=40,a4=.8,o4=({also:e},t)=>t>=a4?e:void 0,s4=.25,c4=.45,l4=({id:e})=>e===`unknown`,Q=({id:e})=>e===`unknown`||e===`off-topic`,u4=e=>Math.max(0,Math.min(1,e)),d4=.75;function f4({source:e,confidence:t}){if(e===`typed`)return 1;let n=u4(t??.8);return(.55+.45*n)*(e===`domain`?u4(1-(d4-n)*3):1)}var p4=/^(tocar|ouvir|por|soltar|abrir|levar|navegar|cancelar|encerrar|fechar|ligar|desligar|procurar|mostrar|salvar|trocar|chamar|falar|abastecer|abasteci|recalcular|repetir|pausar|continuar|silenciar|aumentar|abaixar|quehoras|quantotempo|quanto|qual|onde|quem|como|tirar|vamos|calcular)$/,m4=.85;function h4(e,t){let n=e.candidates[0];if(!n||Q(n.intent)||n.score<.7)return!1;let r=t=>e.reading.tags.some(e=>t.test(e.idea));return t.kind===`confirm`?!(t.yes.id===`trip.name`&&n.intent.id===`nav.go`&&!r(/^(levar|navegar|ir|vai|vamos)$/)):t.kind===`fill`?n.intent.id===`nav.go`&&(t.slot===`place`||t.intent.id===`trip.name`)&&!r(/^(levar|navegar)$/)||n.intent.id===`nav.where`&&t.intent.id===`nav.save`||n.intent.id===`remi.rename-user`&&t.slot===`name`?!1:r(p4)||n.score>=m4&&!lg(t,e):!0}function g4(e,t,n,r){var i,a,o,s;let c=ou(n),l=[];for(let t of e.hypotheses){let e=k(t.text).slice(0,i4);e.every(e=>e.plain===`?`)||l.some(e=>e.hypothesis.text===t.text)||l.length===r4||l.push({hypothesis:t,sentence:_2(t.text,e,c,r),trust:f4(t),sound:e.map(I).join(``)})}if(l.length===0)return{intent:{id:`unknown`},score:0,text:((i=e.hypotheses[0])==null?void 0:i.text)??``};let u=l.find(e=>e.hypothesis.source===`open`);if(u){let e=l.find(e=>e.hypothesis.source===`domain`);e&&(y4(e,u)&&(e.trust*=.6),v4(e)!==``&&v4(u)!==``&&v4(e)!==v4(u)&&(e.trust*=.6),b4(l,u,e,c,r));let t=u4(((u.hypothesis.confidence??.8)-.35)/.4);for(let e of l){if(e.hypothesis.source!==`domain`)continue;let n=S4(Math.max(O(e.sound,u.sound),O(x4(e.sentence),u.sound)));e.trust*=1-(1-n)*t}}let d=u!=null&&(a=u.sentence.candidates[0])!=null&&a.denied?u.sentence.candidates[0].intent.id:null,f=e.opening===`follow-up`&&!t.expecting?.9:1,p=C4(l,t,c,r,e.at),m=new Map;for(let{sentence:n,trust:r}of l)for(let i of n.candidates){let a=i.denied||i.intent.id===d?o1(i.intent,t,e.at,e.opening!==`follow-up`):null,o=(a==null?void 0:a.intent)??a0(i.intent,n,t,e.at),s=i.score*((a==null?void 0:a.score)??1)*r*(Q(o)?1:f),c=JSON.stringify(o),l=m.get(c),u=i===n.candidates[0]?o4(n,r):void 0;l?(l.also??(l.also=u),l.miss*=1-s,s>l.best&&(l.best=s,l.text=n.text)):m.set(c,{intent:o,miss:1-s,text:n.text,best:s,also:u})}let h=[...m.values()].map(({intent:e,miss:t,text:n,also:r})=>({intent:e,score:1-t,text:n,also:r})).sort((e,t)=>t.score-e.score),g=h[0];if(g&&Et.test(g.intent.id)&&((o=h[1])==null?void 0:o.intent.id)===g.intent.id&&(g.score=1-(1-g.score)*(1-h[1].score)),p&&(!g||p.score>=(Q(g.intent)?0:g.score*.75)))return p;if(!g||l4(g.intent)||g.score<(Q(g.intent)?c4:s4))return{intent:{id:`unknown`},score:u4((g&&!l4(g.intent)?g.score:((s=h[1])==null?void 0:s.score)??0)*.5),text:(g==null?void 0:g.text)??l[0].sentence.text};let _=h.find(e=>e!==g&&!Q(e.intent)&&e.intent.id!==g.intent.id),v=_!==void 0&&!Q(g.intent)&&_.score>=.25&&_.score>=g.score*.5;return _4({intent:g.intent,score:u4(g.score),text:g.text,...v?{runnerUp:_.intent}:{}},g.also)}var _4=(e,t)=>t&&N(e)?{...e,also:t}:e,v4=({sentence:e})=>e.reading.numbers.map(e=>e.value).join(` `);function y4(e,t){let[n,r]=[e,t].map(e=>e.sentence.reading.words.filter(e=>!F(e.plain)).map(e=>e.plain)),i=0;for(let e of r)e===n[i]&&i++;return n.length<r.length&&i===n.length}function b4(e,t,n,r,i){let a=n4(t.sentence.reading.words,n.sentence.reading.words,n.sentence.reading.names,t.hypothesis.confidence??0);if(!a)return;let o=_2(a.text,a.words,r,i),s=e=>{var t;return(t=e.candidates[0])==null?void 0:t.intent.id},[c]=t.sentence.candidates;t.sentence.candidates.some(e=>e.intent.id===s(o)&&e.score>=c.score*.6)&&(e.push({hypothesis:{...t.hypothesis,text:a.text},sentence:o,trust:t.trust*(.75+.25*a.likeness),sound:t.sound}),t.trust*=.6,s(n.sentence)===s(o)&&o.candidates[0].score>=n.sentence.candidates[0].score*.8&&(n.trust*=.6))}var x4=({reading:{words:e,names:t}})=>e.filter((e,n)=>!t.some(e=>n>=e.from&&n<e.to)).map(I).join(``),S4=e=>u4(.35+(e-.35)*1.6);function C4(e,t,n,r,i){let{expecting:a}=t,o=null,s=null;for(let{sentence:c,trust:l}of e){let e=null,u=o4(c,l);if(a){let o=l>=a4?T4(c,a,n,r):null;!(e=o??_g(a,c,n.lexicon))&&a.kind===`fill`&&a.slot===`city`&&(e=_1(c,t,i,n.lexicon)),u=(o==null?void 0:o.also)??u,(e&&`name`in e.intent||(e==null?void 0:e.intent.id)===`answer.free`)&&h4(c,a)&&(e=null)}else e=_1(c,t,i,n.lexicon);if(!e)continue;let d=e.score*l,f=_4({intent:e.intent,score:d,text:c.text},u);d>((o==null?void 0:o.score)??0)&&(o=f),e.intent.id===`answer.no`&&d>((s==null?void 0:s.score)??0)&&(s=f)}return(o==null?void 0:o.intent.id)===`answer.yes`&&s?s:o}var w4=.9;function T4({text:e,reading:{words:t}},n,r,i){let a=t.slice(0,4).findIndex((e,t)=>t>0&&e.plain===`e`);if(a<0||a+2>=t.length)return null;let o=_g(n,_2(e,t.slice(0,a),r,i),r.lexicon),[s]=_2(e,t.slice(a+1),r,i).candidates;return o&&o.score>=w4&&/^answer\.(yes|no|pick)$/.test(o.intent.id)&&s&&!Q(s.intent)&&!s.denied&&s.score>=a4?{...o,also:s.intent}:null}var E4=`
mudei de ideia não vou mais
coloca umas músicas de {título}
{cidade} é pra que lado
coloca o volume em {porcento}
o cliente desmarcou tirar rota
chega de música
tira do mudo
continua o desenho
não aguento mais silêncio toca alguma coisa
onde eu deixo o carro lá
ouvi essa dez vezes
toca ela desde o comecinho
como vai estar o céu
a estrada tá com neblina
me avisa se tiver tempestade
mostra a parte das músicas
deixa eu ver os abastecimentos
pulei a música sem querer
hoje é segunda ou segunda
essa não
aumenta volume
volta o som
segura o filme
quais álbuns eu tenho
em {cidade} tá frio
já passou das {número}
quero ouvir só essa
vamos primeiro pra {cidade}
dá uma olhada nível do óleo
abre as configurações do sistema
pra tela inicial
tenho que deixar uma amiga na {lugar}
isso para quando
bota na {aplicativo}
tem {artista} aí
volume zero
a quantos graus tá ar na admissão
qual a carga do motor
que dia é hoje
recebi mensagem da defesa civil é pra cá
para de ficar repetindo
vontade de comer pizza
{cidade} de carro dá quantas horas
até {lugar} quanto dá
quantos reais de pedágio
salva aqui como casa
cadê os vídeos
ativa aleatório
repete tudo
toca uma moda
dar uma chegada em {lugar}
cansei dessa
vem um ciclone
liga a voz da navegação
toca música do {artista}
nem senti trocar que marcha
{quando} em {cidade} vai dar sol
abaixa volume
volta a falar as ruas
a bateria vai me deixar na mão
não gosto dessa estrada me acha outra
tem como fugir do trânsito
parar de me guiar
bateria tá boa
gasolina que chegue
quanto o motor tá sendo exigido
abre histórico de viagens
tem neblina na estrada
pulei errado volta nela
depois de {cidade} tem {categoria}
lista de aplicativos
tá chovendo
já deu {número} horas ou ainda dá tempo
mais alto
qual o consumo instantâneo
coloca uma música de {título}
essa de novo não de novo
o pneu tá murcho
qual pressão do turbo
já entrou na reserva
preciso de sombrinha
chove antes chegar
roda aquele vídeo
quem tá cantando
mostra pra mim a parte de consumo
é só isso
silencia
desmuta
que música é essa
quero ver o painel
tela do mapa
tira essa voz que fica mandando eu virar
vai pra próxima
como tá o tempo daqui até {cidade}
mas que vento
qual a temperatura de fora
{quando} o céu vai estar limpo
abre a tela de abastecer
qual praia mais perto
me vê a hora
volta tela anterior
volta pro começo
mostra meu carro
repete a lista
continue o desenho das crianças
posso andar a quanto
corre pro hospital
quero passar a manhã ouvindo só essa
tira esse negócio de repetir
minha casa é aqui
em que rua tô
sai dessa tela
{cidade} {quando} é de casaco
pausa
tirar do silencioso
onde o próximo radar
que horas eu tô em {cidade}
refresca
a próxima curva
desliga repetição
passa num portão de {número} metros
abre garagem
abre configurações
quais cantores tenho guardados
sim pode
quanto tá por litro
quanto é a máxima
o óleo já esquentou
coloca no mudo
gps com voz
frio ou calor em {cidade}
o nome dessa rua
daqui {cidade} dá quanto tempo
vou atrasar
temperatura externa
cancela rota
acabei de sair do posto anota
no lugar desse {cor} põe {cor}
espera
tchau
primeira
não quero mais ir
voltar a tocar
quantas libras coloco
cala a boca
de jeito nenhum
tira isso que abriu
tira repetir a mesma
desativa o mudo
o que tá tocando
pausar música por favor
bem mais baixo
quero o som de volta
toca na ordem
se o tanque tiver vazio entra quanto
viro direita ou direita
inicia o gps
e aí tudo em riba
menu principal
pode aumenta
me acha uma estrada mais calma
segure o filme um pouquinho
o ar da admissão tá quente
despausa
o álcool já passou dos setenta por cento
fecha isso da frente
quanto marca o odômetro
por enquanto é só
quanto turbo tá dando
iniciar a rota
quanto combustível tem
aqui é casa
passei a entrada
você é uma ia
mostra álbuns
abre abastecimento
tá ventando
será que malas cabem
me ajuda não sei mexer você
coloca volume em {volume}
liga rádio
põe {rua}
quantos quilômetros de autonomia
qualquer uma
ou levar no mecânico
abasteci ontem ou anteontem
cansou de rodar comigo
pra que lado é {cidade}
que dia da semana
querem ver um vídeo do pendrive
calibragem dos pneus
quando acabar repete
aquele {tema} é bonito deixa ele
o vento tá forte
desisti não vou mais pra lá
um
qual é o limite
que vento vai ficar assim
volta com o áudio
tira o embaralhar
entra no {aplicativo}
mostra as bandas
mostra os ponteiros
qual a tensão da bateria
baixa volume
sobe volume
corta som
o pessoal desmarcou pode tirar essa rota
ele faz quanto por litro na estrada de fábrica
tem muito carro na chegada
consumo médio
quero ficar ouvir só essa o dia todo
play
deixa eu ver os abastecimentos que eu já anotei
tenho reunião em {cidade} quanto tempo de viagem
toca as músicas do {artista}
{cidade} fica longe
não sou {nome} sou {nome}
gasolina que chegue ou preciso parar num posto
até onde dá pra ir com esse tanque
tô correndo muito
aumenta um pouco volume
enjoei dessa já
fala mais rápido
escutei essa aí dez vezes
me leva pro início
toca no aleatório
quais são os cantores que tenho
lá em {cidade} está frio {quando}
procura {categoria} no caminho
menos volume
compensa álcool ou gasolina
quantos dá rodar
dá início trajeto
som no zero
mistura músicas
vai ventar
mostra artistas
abre tocador
tira som
bom dia dormiu bem
continuar
qual a rotação
qual a quilometragem
qual a velocidade
que marcha tá
quais artistas posso ouvir
bota o volume no {porcento}
vou pegar chuva
deixa em loop
que banda é esse
abre painel digital
volta pra onde eu tava
quantos por hora posso andar
deixa eu ver mapa ali
abre os ajustes do aplicativo
não precisa ficar esperando
aumentar
abaixar
muta
onde estou
não obrigado
onde viro
toca essa outra vez
avisa se vier tempestade chegando
está ventando agora
muda o endereço de casa
a estrada está com neblina lá pra frente
quanto custa o pedágio
queria ouvir alguma coisa
muito agradecido
te amo
tá na hora de calibrar
toca umas modas
desiste da rota
coloca na metade
pode continua
pode abaixa
hoje é terça ou terça
a pista tá com cerração
tem acidente na rodovia
não preciso mais nada
modo silencioso
emitiu alerta
abrir apps
repetir todas
salva esse lugar como trabalho
marcha atual
o motor tá fervendo
quero usar {aplicativo}
volta uma tela
eu amo {cor} deixa tudo {cor}
volta para o começo da música
chega de som por hoje
deixa com a cara de {tema}
em que lugar eu paro o carro quando chegar
em que mês estamos
qual a medida do pneu
toca aleatoriamente
recomeça música
quero configurar
música anterior
cadê aqueles vídeos que eu coloquei
uma vontade de comer um lanche
deixa só essa direto
agora continua o desenho
quero ver por onde eu andei
quanto gastei com gasolina esse mês
repete essa lista toda
fica repetindo essa
volta ordem normal
vê o giro
toca músicas misturadas
quanto tá gastando nesse momento
continua música
o moço encheu e deu {reais}
o trânsito tá livre
não quero você escutando a conversa
silêncio
descansar
preciso tá em {cidade} antes das {número}
quanto eu calibro
você sabe meu nome
fecha essa corrida
dá um uma aumentada som
quero mudar a aparência
rotação do motor
qual a pressão
chega de ouvir essa música repetida
esfria
não tô ouvindo
tem radar na frente
que programas dá pra abrir
onde é que a gente tô
cancelar rota
abre ajustes
que ventania
ativar aleatório
chega de ficar mudo pode falar
falta quanto ainda
toca em modo aleatório
coloca cenário {cenário}
quais informações temos
que chuvarada essa chuva para quando
quantos giros
sem som
pra qual lado vou
calor ou frio em {cidade}
volte a prestar atenção
quais músicas eu tenho
botei vintão de gasolina
tudo certinho com ele
a distância do radar
tocou essa umas dez vezes hoje
quantos litros cabe no porta malas
volta página de antes
abre o aplicativo {aplicativo}
próxima música
diminui volume para {porcento}
peraí
logo
faltam quantos quilômetros
assim que acabar começa de novo
coloca música aí
quero ver os gastos com combustível
voa pro pronto socorro
de quem tem música
como tá a chegada de {cidade}
e agora onde
começar a guiar
me fala horas certa
o carro tem quanto de torque
apareceu um erro no painel
tem alerta temporal
tô dirigindo faz já deu quanto tempo
liga o modo de embaralhar
coloca pra repetir
que horas são
abre minhas músicas
qual a temperatura do ar de admissão
toca o que você quiser
vai chover
quem canta
de noite refresca um pouco
sua voz tá alta
para de mandar eu virar toda hora
toca a próxima da lista
data de hoje
para com repetir música
o carro tá forçando
deixa eu dar uma olhada no mapa
o turbo tá funcionando
tá fazendo frio lá fora
abre viagens
abre aplicativos
desliga aleatório
quanto gastar de pedágio
põe {artista} pra tocar
quantos mil quilômetros já rodou
ativa repetição de tudo
previsão
desliga a voz do gps
deixa o visual diferente
que motor tem esse carro
que pneu usa nesse carro
o motor tá quantas rotações
desliga o visor
vamo primeiro em {cidade}
que álbuns do {artista} eu tenho
tá estourando meu ouvido
não aguento mais esse silêncio bota alguma coisa
abre {aplicativo} aí
toca {artista}
pausa música
levanta volume
manda música
abra a área do consumo
aumenta o brilho
sim
dá uma abaixada som
dá o nome {nome} pra viagem
existe alerta tempestade
solta a som
tira ficar repetir
pula
segunda opção
some com isso aí
qual autonomia do carro
quanto falta pra trocar o óleo
toca um {artista}
vai ter radar
tô a quantos
quanto tem gasolina
tu é burro
abre aí o {aplicativo}
lista as últimas viagens
o som tá alto demais
o pneu da frente tá meio murcho confere aí
pulei essa sem querer volta
como chama essa rua
aumenta som para {volume}
odômetro total
pare
tô perdido
tem sol em {cidade}
sair dessa página
pode passa
bateria está segurando a carga
página inicial
mostra discos
limite de velocidade da via
cabe numa vaga de {número} metros
como eu me chamo
você fala muito devagar
qual posto eu abasteci
gosto de você
fala as curvas
alerta de tempestade
que hora é
tempo na rota
chego antes do meio dia
volta pro original que esse ficou feio
quais alertas
fala com mais calma que eu não acompanho
o motor está fervendo nesse trânsito
quantos pila de pedágio até lá
dá uma conferida no carro
não ouvi diz de novo
pra que lado fica {cidade}
o cliente cancelou tirar rota
tem {categoria} aberta
entra nas configurações
não repete mais
histórico de abastecimento
tchau tchau rémi
as rodas é aro quanto
essa cor tá apagada troca
esquece esse destino
qual o {categoria} mais próximo
pode voltar o som
qual cachoeira mais perto daqui
mudo
dois
o gps não tá falando
deixa no silencioso
a minha viagem mais longa
em {cidade} tá muito calor
bota no máximo
toca ela do comecinho de novo
tem pardal
que avenida
quero ver as viagens que eu fiz
configurações
viagens
garagem
quais discos eu tenho
já passa das {número}
tem alguma música da {artista}
quantos quilômetros faz com um litro
volta a dizer as ruas pra mim
a previsão de chegada
em que cidade tô
qual a velocidade do vento
qual a temperatura da água
que artistas tenho guardadas
o alternador tá carregando
não me chama assim me chama de {nome}
interrompe a fala
repete toda a playlist
abaixa esse volume
essa aqui não
voltar pro {lugar}
vale a pena etanol
quanto paguei no litro da última vez
abre mapa
abre música
quais aplicativos
essa viagem é para {nome}
um pouco mais de volume
cancela navegação
volume mudo
volume {porcento}
computador de bordo
baixar
mutar
preciso deixar um amigo no {lugar}
fechar essa tela
cancela a navegação
diz a data
começa essa do começo
onde estão os vídeos do cartão
toca tudo misturado
chove antes da gente chegar
sigo reto
pra {lugar} quantos km
já entreguei fecha viagem
tô acima do limite
o tanque tá cheio
já sei o caminho pode parar
recalcula rota
tá econômico
tá bom
quantos radares
quantos pedágios
quanto gasolina tem no tanque
abre player
retoma música
quanto está fazendo agora
abre a última viagem
quero dar uma espiada no o mapa
deixa {cor} igual ao meu time
quantos quilômetros por hora tá vento
os pneus tão cheios
deixa a tela mais clara
para
claro pode ir
bota umas moda aí
para de misturar
que cantores tem guardados aqui
não mistura
inicia rota
tem do {artista} na biblioteca
tira da repetição
tem vento forte
dá pausa na música
roda o vídeo aí
chega de silêncio aqui toca alguma coisa
tá esquentando
como vão as coisas
o câmbio é automático
deixa isso mais bonito
já cheguei
escolhe música
vai estar chovendo essa hora
me mostra o meu carro
qual o modelo do veículo
embaralha músicas
mostra cantores
volta naquela
quanto tá soprando a turbina
quando a troca de óleo
abaixa som
tira volume
já ouvi essa muitas vezes
quer namorar comigo
quanto já andou
salvar aqui como minha trabalho
que marcha que está
como está o clima
tensão
quero ver os álbuns que tem
tira todo o som
tira do pause
desiste de ir
leva até {lugar}
gasolina que dê
tem algum radar
a próxima manobra
qual a média
hoje é quarta ou é quarta
com quantas libras ponho
traça rota até {lugar}
esse é trabalho
só isso mesmo
coloca nome da viagem {nome}
quais cantoras tenho aqui
inicia a orientação
coloquei {litros} de {combustível}
em {cidade} tá pedindo casaco
coloca som em {volume}
tira repetindo a mesma música
põe o volume a {porcento}
dá pra fugir desse trânsito
que marcha ele tá agora
que músicas você tem
toca uma modas pra nós
deixa eu ver aí os abastecimentos
vou viajar com chuva
ativa a repetição dessa música
quanto esse carro devia fazer
o radar é quanto
valeu
gostei
vai para a garagem
quantos eu consigo rodar
mostra {categoria} próximos
meu trabalho é aqui
mais volume
não cancela
onde vira
onde ficam os aplicativos
quem está cantando essa
qual dia do mês
precisa de sombrinha {quando}
abre diário de viagens
tem cerração na estrada
vou dar uma passada em {lugar}
esquenta
tem lombada eletrônica
que dados do carro você lê
coloca tudo quieto
outro cenário
abaixa o volume até o zero
a serra tá com nevoeiro
abaixa um pouco som
fica caladinho
abre programas
vamos começar
abre opções
quantos volts
outra rota
já entendi
segue música
assistir vídeo
ativa o aleatório
que carro é este
quero abrir {aplicativo}
a ventania tá fraco
abre a biblioteca de músicas
quanto tempo falta
que horas chego
óleo do motor
quanto carga tem
eu moro aqui
velocidade máxima aqui
coloca músicas aí
continua de onde parou
você se chama
tem um jeito melhor
{quando} o céu vai tá aberto
deixa essa no repeat
atende quando eu chamar
rota alternativa
a gasolina dá pra quantos quilômetros
voltar tela passada
gostaria de ouvir um som
volta a me escutar
ligar o microfone
parar de navegar
confere no nível do óleo
{cidade} daqui são quantas horas
vem ciclone vindo
ele tem quantas marchas
quantos quilômetros o carro faz litro
quantos cavalos o carro rende
estou acima da velocidade permitida
encerra rota
devolve o som
há quanto tempo dirigindo
o pneu parece murcho
me deu vontade de comer pizza agora
como fica o céu {quando}
quais cantores eu tem aqui
entra pra garagem
coloca mais baixo que eu tô falando no telefone
aguarda
terceira
falou
zera som
reduz volume
essa aí não
tá com uma zoada estranha será que quebrou
vou passar o dia ouvindo essa
salva a casa aqui
mostra músicas salvas
ir pra início
qual a chance de chuva
o que o alerta do tempo
vai pro mapa
vou me atrasar muito
como tá nível do combustível
tocar aleatoriamente
quero ajustar
reinicia música
quanto ele fazendo
aqui lugar é empresa
teve alerta laranja
bota o tocador na tela
quanto eu rodei ontem
quais sensores funcionam
quem sou eu
você entendeu errado
que praia que mais perto
qual o nome desta música
mostra todos os artistas
quais artistas eu tenho
quem é você
abre o player de vídeo
muda aparência da tela
repete só esta
faz uma misturada
agradecido me ajudou
sabe quem eu sou
aumenta esse som
fala mais alto que eu tenho o ouvido ruim
música seguinte
som zero
continua tocar
continuar música
por que tá parado
quanto pode andar aqui
tá consumindo quanto agora
obrigado viu
anterior
aplicativos
procura um lugar pra comer
salva este local como meu casa
que horas que eu chego em {cidade}
viro esquerda ou esquerda
quero escutar o {artista}
dormir
quantos álbuns tem aí
coloca rádio aí
mal tô escutando direito
vai esfriar
hora certa
quantas libras eu coloco no pneu
para de tocar música
vai fazer frio
o porta malas é grande
fique caladinho quero pensar
navegação com som
chegamos encerra a viagem
rpm do motor
qual a calibragem
será que três malas grandes cabem lá atrás
voltar pra a página anterior
máxima de {quando}
abrir a tela da garagem
minha localização
confirma rota
ajuda
quero que você me chame de {nome}
oi
a quanto estou andando
repete todas as músicas
ativa no modo aleatório
você tá surdo
qual o esforço do motor
tem como escapar do trânsito
tá baixo demais
vem granizo
toca aí alguma coisa
o carro tem quantos metros de comprimento
o pessoal cancelou pode cancelar essa rota
não era isso
vou pagar pedágio
desliga do aleatório
abre meus aplicativos
cadê minhas viagens
volta pros aplicativos
salva o destino como casa
avança
volta pro tema original
quantos litros combustível ainda tem
abre o carro em 3d
continua a tocando
pode mandar
abre vídeo
onde nós tô exatamente
quero ver meus abastecimentos
era só isso por enquanto
que aplicativos estão instalados
volta a que tava tocando
qual rua aqui
a primeira opção
abrir os abastecimento
fale com calma
quantos reais vai dar de pedágio nessa viagem
cansei dessa aí já
que porcaria
tem aviso
quero ouvindo só essa a manhã toda
espera aí um minuto
ficha técnica
tem de {artista}
vou chegar atrasado
não pode deixar
coloco gasolina ou etanol
você gosta de mim
quando foi último abastecimento
pode ficar me ouvindo
até {lugar} quanto dá de chão
onde que eu largo o carro lá
quase não dá pra ouvir
abre velocímetro
listar álbuns
cuidado dos radar
me dá um resumo do carro
qual o tamanho do porta malas
libera o música
calar essa boca
não senti ele trocar em que marcha
agora pode continuar o desenho
dá um abaixada no som
qual temperatura tá lá fora
dobro direita ou à direita
próxima faixa
cor de destaque
tenho que buscar uma amiga no {lugar}
cansado de rodando comigo
em {cidade} tá calor {quando}
parabéns
coloca essa novamente
mostra as duplas
volta na garagem
repete esta música
mostra os instrumentos
sai desta tela
estamos indo para {nome} anota na viagem
dá pra rodar quantos quilômetros
existe {artista} aqui
tanto faz
bota uma músicas
verifica a voltagem
subir
diminuir
silenciar
dá uma segurada o filme
manda o gps calar
qual a capacidade do tanque de combustível
liga o rádio pra gente
em rua eu estou
quantos quilômetros tem
liga as instruções da gps
quem te criou
pressão dos pneus
{categoria} próximo
quanto vou gasto de pedágio
volta música desde o início
em {cidade} está muito frio
abrir viagens
abre apps
abrir aplicativos
abrir configurações
repetir tudo
abrir garagem
desativa aleatório
lê os códigos de erro
dar início ao trajeto
a quantos graus está entrando ar na admissão
que saída eu pego
a bateria vai aguentar
quantos quilômetros rodados tem
a gente vai atrasar
tá vindo um ciclone aí
tem {categoria} aberto nesse fim de mundo
repetir essa playlist inteira
três
desligar o monitor
me fala a potência
painel
não aguento mais tanto silêncio põe alguma coisa
já é meia noite
como você funciona
qual marcha
toca outra
me ajuda a fugir dele
qual praia é mais perto
quero ver rota no mapa
gasolina suficiente
me localiza
que tal vai ser o domingo
na rotatória qual saída
{cidade} fica pra que lado
tô com fome
quanto gasta nesse momento
quanto torque o motor
é pra virar onde
não precisa mais rota
quais cds eu tenho
o motor tá sofrendo
o que dá pra saber do carro
deixa sem silêncio
espera um momento rémi
você não entende nada
abrir as ajustes
quero ouvir {artista}
quero ouvir música
mete mais som
me diz que é da rua
o pneu de trás tá murcho
qual música está tocando agora
abaixa aí
aumenta aí
coloca {artista}
para música
preciso mudar uma configuração
corre para o hospital mais perto
preciso estar em {cidade} às {número}
bota música pra mim
bateria está boa ainda
quais as medidas do carro
voltar uma página
música pausada
dá uma diminuída som
aumenta volume pra {porcento}
dá uma levantada som
você é muito legal
está gastando bastante
pro tela principal
dá play numa música
tira isso de repetindo música
calcula a rota de novo
sou o {nome}
ativa modo de repetição
pare de falar
não repita mais essa
vamos primeiro para {cidade}
tenho cliente em {cidade} quanto tempo dá
onde a gente estou agora
qual a nossa velocidade atual
quanto tenho gasolina
remove a rota
põe aí {rua}
não quero aleatório
lista de álbuns
me avisa se tiver temporal chegando
para que lado eu vou agora
coloca {aplicativo}
coloca a tela preta
troca visual
vai ter neblina no caminho
baixa um pouquinho volume
voltar para onde estava
coloca alguma músicas
quantos km já foram hoje
onde tem {categoria} aqui perto
vai ter ventar forte {quando}
quanto o carro já rodou na vida
mostra histórico
mostre a área das músicas
tem congestionamento
tô perdidos
desisto dessa rota
pode sobe
em quantas giros eu tô
tem alguém aí
qual seu nome
qual o aro
eu tava com a cabeça longe diz de novo
tá tudo certo com ele ou levar no mecânico
tá chovendo nessa hora {quando}
mostra minhas últimas viagens
tem nuvem em {cidade}
próximo radar fica quanto
tá ventando muito agora
quais apps eu tenho
retorna música
posso ir a quanto aqui
acha uma estrada mais tranquila
quais bandas tenho salvos
{quando} em {cidade} vai dar praia
aperta play aí
desliga as vozes do navegação
me ajude não sei mexer em você
coloca umas músicas de {título} aí
que discos tem
porta malas de quantos litros
que vento é esse vai continuar
abasteci {litros}
encerrar viagem
te agradeço
cadê meus vídeos
repete a fila
esse caminho tem pedágio
ainda dá tempo de chegar
tira a rota do mapa
esses dados são de verdade
volta aquela que tocou antes
cancela o navegação
falta muito pra chegar
que chuva isso para quando
aumenta a velocidade da voz
pulei a outra sem querer
coloca em ordem
quais avisos
mostrar {categoria}
você é uma inteligência artificial
toca uma música aleatória
toca o cantor {artista}
não tá saindo som
consumo do inmetro
entra em configurações
tira o shuffle
fecha esta tela
modo tela apagada
em quantos rotações eu tô
vou ter reunião em {cidade} quanto tempo leva
não gosto dessa br me acha outro caminho
quantos faltam
misturar músicas
será que você pode tocar uma música
toca fora de ordem
a chuva vai parar
vou guarda chuva
baixa som
tira áudio
silencia som
corta volume
sobe som
horas
abastecimentos
mapa
toca qualquer música
agora mesmo sair do posto registra
em vez desse {cor} bota {cor}
pode abaixar aí
pode aumentar aí
pode pausar a música
bota volume no {volume}
está quente lá fora
tire isso
pra home
abre preferências
desliga modo aleatório
põe na {aplicativo}
o gps tá sem falando liga
que marcha está agora
quanto falta de estrada
a defesa civil emitiu algum alerta
qual a próxima instrução
mistura as lista
vai vento {quando}
muda a cara disso
preciso usar o {aplicativo}
silencia o gps
o cliente desmarcou cancelar a rota
o pneu está murcho dá uma olhada
botei trintão de gasosa
já escutei essa várias vezes já
ajustes
bateria tá fraca
qual o rpm
sem voz navegação
meu apelido agora é {nome}
pode iniciar o trajeto
este é minha casa
coloca o volume na {porcento}
mudei de ideia não vou mais não
obrigada
cenário de {cenário}
álcool ou álcool
sobe um pouco o volume
quantos artistas tem
qual o ano do c quatro
chegou uma mensagem da defesa civil é pra cá
que medidas o carro manda
abrir o app {aplicativo}
tá fazendo uma média boa
deu alerta
quilometragem total
coloca {lugar} no gps
tem trânsito
tem falha
queria escutar alguma coisa
quanto custa esse pedágio
minha casa fica aqui
quantos quilômetros fazendo litro
amo você
o carro está forçando muito
saiu algum aviso tempestade
quais álbuns dos {artista} tem
{cidade} {quando} é de camiseta
mudei de ideia não vou mais lá não
negativo
tá tendo muito trânsito
pausa a música
desmuta o som
silencia a música
coloca pela metade
quero uma voz de mulher
define esse ponto como serviço
espere
mistura essas
abre músicas
abrir painel
abrir música
lista álbuns
abrir mapa
abre abastecimentos
abre gps
abrir abastecimento
vou deixar minha mãe na {lugar}
navega até {lugar}
repete o álbum
quantas cilindradas o carro
leve para {lugar}
não estou escutando
cancela gps
som mudo
cancelar navegação
não precisa ficar ouvindo eu te chamar
o leitor tá conectado
a água do radiador tá quente
eu voltar lá pro {lugar}
me ajuda que não sei usar você
do início
quanto eu gastei na última viagem
onde entro
cala essa moça do gps
hoje é quinta ou quinta
tem horas
agora continue o filme das crianças
começa música outra vez
tem algo do {artista}
abre registro de viagens
tem nevoeiro na estrada
pode passar
toca a seguinte da playlist
quero ver vídeo
tela do painel
lista de artistas
tem {artista} no aparelho
perdi a entrada
tá bebendo muito
tem as horas
o motor é turbo ou aspirado
quais os alertas do inmet
tem ciclone pro nosso lado
recalcular rota
câmbio atual
guarda a trabalho aqui
a quanto tô indo
não quero você ouvindo a conversa aqui dentro
coloca as músicas da {artista}
mistura a músicas
ela tá acabando
em qual que rua estou
deixa música em loop
em que ano estamos
o vento está forte
tudo bem com você
responde só escreve
você é um robô
preciso buscar um amigo na {lugar}
bota a {aplicativo}
quinta marcha
quanto o motor tá trabalhando
bora iniciar
coloca tema {tema}
o que compensa
não embaralha
quero outra música
sua fala tá lenta
muda tema
quais comandos
muda cor
acabou viagem
fica atento
inicia navegação
não quero
espera rémi
iniciar rota
o quê você disse
pode muda de música
pode começa a tocar
quanto que paguei o litro
a pista está com neblina aí na frente
quanto quilômetros dá andar ainda
{aplicativo}
vento vento forte
quando terminar repete
quantas viagens a gente fez
pedágio no caminho
vai estar nublado
já chegamos
ativa repetir de tudo
{cidade} de carro leva quantas horas de viagem
quantos km por litro agora
tirar o gps do mudo
o som está alto
quanto tá marcando o odômetro
muito bem
desliga tela
liga tela
qual meu nome rémi
você acha que chove
passa aquele vídeo que eu gravei
já está na reserva
quantos contos de pedágio
dê uma aumentada
condições do trânsito
carregando a bateria
baixa o volume
corta o som
sai do mudo
sobe o volume
cadê o som
tem risco de vendaval
apaga a tela que tá me cegando
dar um pulo em {lugar}
faixa anterior
ativa em aleatório
que horas chega
vai ter cerração lá na frente
lista os discos
a rodovia tá congestionada
parar de dar instruções
toca embaralhado
recomeçar música
qual foi a resposta
esse {tema} ficou bonito põe ele
que são os cantoras tem guardadas aqui
abasteci {reais} no {posto}
basta
tá muito silêncio nesse carro toca alguma coisa
em cidade estou
dá pra andar quantos quilômetros com essa gasolina
o que marca no hodômetro
quantos litros de gasolina cabe
coloca no talo
mudar de música
quanto precisa pra encher o tanque
com quantos quilômetros tá
giro do motor
cê sabe qual é meu nome
{quando} o céu fica limpo
vai cair uma chuva
o tempo vai melhorar
quanto faz fazendo por litro
que distância falta do destino
o motor tá se esforçando
quanto vai no pneu
quantos graus faz do lado de fora
deixa eu olhar mapa aí
vai quanto de gasolina no tanque vazio
o combustível dá até quantos quilômetros
deixa ver tela inicial
dar uma esticada em {lugar}
compara álcool e gasolina
página do tocador
quero assistir um clipes
volume lá embaixo
abaixa até mínimo
qual essa música que
tá gastando muito
carga do motor
bateria tá segurando a carga ainda
{cidade} de carro são quanto tempo
quais dados temos
fala mais depressa
coloca ambiente {cenário}
limite aqui
abre pra mim a área de consumo
toca essa desde o começo de novo
como tá o tempo no destino
acendeu luz da injeção
em {cidade} tá pedindo blusa
continua tocando
continuar tocar
que rua é esta
quais programas posso abrir
qual o valor é pedágio
não foi isso que eu pedi
que câmbio usa o carro
tá com muito carro na pista
abre navegador
abre cockpit
onde posso abastecer`,e3=2500,t3=450,n3=120,r3=[50,30,20,80,10,40,70,60,100,25,15,5,90,75,35,45].map(hl),i3={porcento:r3.map(e=>`${e} por cento`),volume:r3,número:r3,litros:[`trinta`,`vinte`,`quarenta`,`dez`,`cinquenta`,`trinta e cinco`,`vinte e cinco`].map(e=>`${e} litros`),reais:[`cem`,`cinquenta`,`duzentos`,`cento e cinquenta`,`oitenta`].map(e=>`${e} reais`),preço:[`cinco e oitenta e nove`,`seis e dezenove`,`quatro e trinta e nove`,`cinco e noventa e nove`,`três e setenta e nove`],combustível:[`gasolina`,`etanol`,`gasolina aditivada`,`álcool`,`gasolina comum`],posto:[`posto`,`posto ipiranga`,`posto shell`,`posto petrobras`,`posto central`],categoria:[`posto`,`restaurante`,`farmácia`,`mercado`,`hotel`,`hospital`,`borracharia`,`padaria`,`mecânico`,`estacionamento`,`banco`,`posto de gasolina`,`oficina`,`pizzaria`,`caixa eletrônico`,`lanchonete`],gênero:[`sertanejo`,`rock`,`pagode`,`samba`,`forró`,`gospel`,`mpb`,`funk`,`pop`,`modão`,`piseiro`,`rap`,`eletrônica`,`louvor`],quando:[`amanhã`,`hoje`,`hoje à noite`,`sábado`,`no fim de semana`,`domingo`,`depois de amanhã`,`amanhã de manhã`,`sexta`,`essa semana`,`segunda`,`à tarde`],cor:[`azul`,`vermelho`,`ciano`,`platina`,`âmbar`],rua:[`xv de novembro`,`sete de setembro`,`brasil`,`das flores`,`marechal deodoro`]},$=e=>[...new Set(e.map(e=>e.trim()).filter(e=>e!==``))];function a3(e){let{artists:t,albums:n,tracks:r,genres:i,apps:a,places:o,cities:s,themes:c,scenes:l,userName:u}=e,d=new Map;for(let{artist:e}of r)e&&d.set(e,(d.get(e)??0)+1);let f=$([...o,...s]);return{...i3,artista:$(t).sort((e,t)=>(d.get(t)??0)-(d.get(e)??0)),título:$(r.map(e=>yl(e.title))),álbum:$(n.map(e=>yl(e.name))),gênero:$([...i.map(e=>e.toLowerCase()),...i3.gênero]),aplicativo:$(a.flatMap(e=>[e.name,...Sl(e.name)])),lugar:f.length>0?f:[`o centro`],cidade:s.length>0?$(s):[`minha cidade`],tema:c.map(wl),cenário:l.map(wl),nome:$([u,...s,`trabalho`,`férias`,`praia`])}}function o3(e){let t=a3(e),n=new Set,r=e=>{n.size<e3&&n.add(e)},i=E4.trim().split(`
`),a={},o=e=>{let n=!0,r=e.replace(/\{([^}]+)\}/g,(e,r)=>{let i=t[r];i!=null&&i.length||(n=!1);let o=a[r]??0;return a[r]=o+1,(i==null?void 0:i[o%i.length])??``});return n?r:null},s=(e,t)=>{for(let n of i.slice(e,t)){let e=o(n);e&&r(e)}},c=(e,n)=>{for(let i=e;i<n;i++){let{artista:e,título:n,aplicativo:a,lugar:o,cidade:s,álbum:c,tema:l,cenário:u}=t;e[i]&&r(`toca ${e[i]}`),a[i]&&r(`abre o ${a[i]}`),o[i]&&r(`me leva pra ${o[i]}`),n[i]&&r(`toca ${n[i]}`),s[i]&&r(`vai chover em ${s[i]}`),l[i]&&r(`coloca o tema ${l[i]}`),u[i]&&r(`coloca o cenário ${u[i]}`),e[i]&&r(`quero ouvir ${e[i]}`),c[i]&&r(`toca o álbum ${c[i]}`)}};return s(0,t3),c(0,n3),s(t3,i.length),c(n3,Math.max(...Object.values(t).map(e=>e.length))),[...n]}function s3(e,t,n,r=new Date){return g4(e,t,n,r)}function c3(e){x2(`cancela arruda`,e,new Date)}var l3=e({createSession:()=>y3}),u3=(e,t)=>new ws(t,()=>M(e,{},E().driving),e=>D.preload([e])),d3={wake:u3(`wake`,2),patience:u3(`patience`,1)};function f3(){D.getState().providerState!==`ready`||n.getState().maneuverNear||(d3.wake.refill(),d3.patience.refill())}var p3={ready(){let{enabled:e,volume:t}=h().jarvis,{available:n,blocked:r,assistantMuted:i,providerState:a}=D.getState();return!e||i||t<=0||r||n===!1?!1:n&&(a===`ready`||a===`error`)?!0:(ce(),!1)},say(e,{ttlMs:t,onStart:n}){let r=w.speak(e,{force:!0,ttlMs:t}),i=D.subscribe(()=>{var e;((e=r.report())==null?void 0:e.latencyMs)!=null&&(i(),n())});return{done:r.done.then(i),cancel:r.cancel}},hush:()=>w.stop(),now(){let{speaking:e,channel:t,currentText:n}=D.getState();return e&&t?{channel:t,text:n??``}:null},onChange(e){let t=p3.now();return D.subscribe(()=>{let n=p3.now();((n==null?void 0:n.channel)!==(t==null?void 0:t.channel)||(n==null?void 0:n.text)!==(t==null?void 0:t.text))&&(t=n,e())})},readyLine:e=>d3[e].take(),rested:f3},m3=e=>{typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:3e3}):setTimeout(e,300)},h3=()=>ae.isNative()&&h().jarvis.listening.wakeWord,g3=6e3,_3={kind:`fill`,intent:{id:`nav.go`,place:{text:``}},slot:`place`},v3=()=>s.getState().entry!==`opening`&&(l.inFront()||h3());function y3(){let e=xs(),n=null,r=()=>n==null?void 0:n.setLexicon(e,o3(e)),i=function(e){return new yc(e)}({clock:ba,makeEars(){return n=function(){let e=new URL(vs,document.baseURI).href;return x()?new ns(new fe,new _s({base:e,local:!0})):ps()?new ns(new hs(e),new _s({base:e,local:!1})):new ys}(),r(),n},understand:(t,n)=>s3(t,n,e),places:()=>[...e.places,...e.cities],act:e=>ai(e,{find:tl,clock:ba}),voice:p3,duck:(e,t)=>e?o.listeningStarted(e):o.listeningEnded(t),chime:xe,settings:()=>h().jarvis,learned:e=>g.getState().updateListening({callAs:e}),surroundings:E,example:()=>t(1,Math.floor(Math.random()*10))[0],publish:e=>ne.setState(e),onlyWritten:()=>_.getState().setDisplayOff(!1)}),c=()=>{let{askedWhereAt:e}=s.getState();e!==null&&i.hearAnswer(f,_3,e+g3)},u=D.getState().providerState,d=[Cs(()=>{e=xs(),d3.wake.reset(),m3(()=>{r(),c3(e),f3()})}),g.subscribe(({settings:{jarvis:e}},{settings:{jarvis:t}})=>{(e.enabled!==t.enabled||e.listening!==t.listening)&&i.attend()}),l.onFront(()=>i.front(v3())),s.subscribe((e,t)=>{e.entry!==t.entry&&i.front(v3()),e.askedWhereAt!==t.askedWhereAt&&c()}),D.subscribe(()=>{let{providerState:e}=D.getState();e!==u&&(u=e,f3())})];return ce(),f3(),c(),m3(()=>{a(),c3(e),nl().catch(()=>void 0)}),{talk:i,close(){for(let e of d)e();i.close()}}}export{tl as a,xt as c,y3 as createSession,M as d,ht as f,yl as i,vt as l,s3 as n,xs as o,it as p,Cl as r,bt as s,l3 as t,yt as u};