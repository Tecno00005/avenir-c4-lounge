const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./music-C8_r1ka_.js","./App-BTmU_tFJ.js","./rolldown-runtime-9C0vUP4u.js","./index-DKXF56Jx.js","./index-BiajnSEM.css","./App-C6PUWQWh.css","./library-OX0hH2Jk.js","./videoCatalogue-C8gpzxP4.js","./videoScreen-DiMpPAzH.js","./playback-C_i5a-E3.js","./navigation-L40svoBe.js","./navStorage-P1KOQOwA.js","./navigation-DT4HpWN0.js","./positionAge-C6KWIb0u.js","./roadWords-CMJkBidK.js","./weather-DjZ3fpHj.js","./vehicle-DOJAIy71.js","./refuelFormat-DcPAbYho.js","./diagnosticsView-CH6gQceo.js","./trips-Dh3OD0-J.js","./place-C8fqquob.js","./system-Cf9z1LL7.js","./panelPlace-BWGnffBw.js","./chat-pHrb9E6k.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-9C0vUP4u.js";import{$i as t,Aa as n,At as r,Bc as i,Cs as a,Da as o,Ea as s,Ha as c,Hc as l,Oa as u,Oi as d,Qa as f,Qi as p,St as m,Ta as h,Tn as g,Uc as _,Ur as v,Ut as y,Vc as b,Xa as x,_a as S,_i as C,_l as w,aa as T,ct as E,dl as D,ds as O,fs as k,ja as ee,ka as A,kt as te,nt as ne,pt as re,q as j,qr as ie,tt as ae,va as oe,vc as se,vi as ce,vt as le,wa as ue,wn as de,xc as fe,xt as pe,ya as me,yc as he,yi as M}from"./App-BTmU_tFJ.js";import{D as ge,t as N}from"./index-DKXF56Jx.js";import{a as _e,i as ve,l as ye,n as be,r as xe,t as Se}from"./callRules-b0DHGdmI.js";import{a as Ce,r as we}from"./navStorage-P1KOQOwA.js";import"./library-OX0hH2Jk.js";import{i as Te,n as Ee}from"./videoCatalogue-C8gpzxP4.js";var et={listening:[{pitch:587,at:0,lasts:.11},{pitch:880,at:.08,lasts:.2}],done:[{pitch:784,at:0,lasts:.16}]},tt={listening:.13,done:.09},nt=300;function rt(e){let t=x();if(!t)return;if(t.state===`running`)return it(t,e);let n=performance.now();t.resume().then(()=>performance.now()-n<nt&&it(t,e),()=>void 0)}function it(e,t){for(let{pitch:n,at:r,lasts:i}of et[t]){let a=e.currentTime+r,o=e.createOscillator(),s=e.createGain();o.type=`sine`,o.frequency.value=n,s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(tt[t],a+.012),s.gain.exponentialRampToValueAtTime(1e-4,a+i),o.connect(s).connect(e.destination),o.start(a),o.stop(a+i+.02)}}var at=3,ot=.6,st=(e,t)=>typeof e==`string`?e:t?e[0].replace(`{nome}`,()=>t):e[1],ct=class{constructor(e=Math.random){this.said=new Map,this.random=e}draw(e,t){let n=this.said.get(e)??[],r=t.filter(e=>!n.includes(e)),i=r.length>0?r:t.filter(e=>e!==n[0]),a=i[Math.floor(this.random()*i.length)]??t[0]??``;return this.said.set(e,[a,...n.filter(e=>e!==a)].slice(0,Math.floor(t.length*ot))),a}},lt={playing:[`Tocando {musica}, com {artista}.`,`Aí vai {musica}, com {artista}.`,`No som, {musica}, com {artista}.`,`Boa escolha! {musica}, com {artista}.`,`Agora, {musica}, com {artista}.`,`Deixa comigo. {musica}, com {artista}.`],playingArtist:[`Boa escolha! Colocando {artista} para tocar!`,`Boa! Colocando {artista} para tocar!`,`Aí vai {artista}! Primeiro, {musica}.`,`Tocando {artista}. Primeiro, {musica}.`,`Deixa comigo! Primeiro, {musica}.`,`Hora de {artista}! Abrindo com {musica}.`],playingAlone:[`Tocando {musica}.`,`Aí vai {musica}.`,`Agora, {musica}.`,`No som, {musica}.`,`Deixa comigo. {musica}.`],playingVideo:[`Tocando o vídeo {musica}.`,`Aí vai o vídeo {musica}.`,`No vídeo, {musica}.`],playingVideoBy:[`Tocando o vídeo {musica}, com {artista}.`,`Aí vai o vídeo {musica}, de {artista}.`,`No vídeo, {musica}, com {artista}.`],playingVideoArtist:[`Tocando os vídeos de {artista}. Primeiro, {musica}.`,`Aí vão os vídeos de {artista}. Primeiro, {musica}.`,`Vídeos de {artista}. Primeiro, {musica}.`],playingVideos:[`Tocando os seus vídeos. Primeiro, {musica}.`,`Aí vão os vídeos. Primeiro, {musica}.`,`Vamos de vídeo. Primeiro, {musica}.`],playingPlaylist:[`Tocando a playlist {lista}. Primeiro, {musica}.`,`Aí vai a playlist {lista}. Primeiro, {musica}.`,`Playlist {lista} no ar. Primeiro, {musica}.`],playlistEmpty:[`Playlist {lista} vazia.`,`A playlist {lista} está sem nada para tocar.`,`Não há nada para tocar na playlist {lista}.`],mediaMissing:[`Não encontrei {pedido} nos vídeos nem nas músicas.`,`Procurei nos vídeos e nas músicas e não achei {pedido}.`,`Não achei {pedido}, nem em vídeo nem em música.`],playingLively:[`Para animar, {musica}.`,`Vamos animar, com {musica}.`,`Mais ritmo! {musica}.`],playingCalm:[`Uma mais calma, {musica}.`,`Para relaxar, {musica}.`,`Com calma, {musica}.`],playingTrip:[`Boa para a estrada, {musica}.`,`Som de viagem, {musica}.`,`Pé na estrada, com {musica}.`],moodNone:[`Não achei nenhuma assim por aqui.`,`Entre as suas, não achei nenhuma assim.`,`Nenhuma das suas é desse jeito.`],moodUnknown:[`Os arquivos não dizem quais são assim.`,`Não sei quais das suas são assim.`,`Nada aqui diz o ritmo das músicas.`],playingDemo:[`Tocando {musica}, da demonstração.`,`Aí vai {musica}, uma faixa de demonstração.`,`Agora, {musica}. É da demonstração.`],playingAlbum:[`Tocando o álbum {album}, com {artista}.`,`Aí vai o álbum {album}, com {artista}.`,`Álbum {album}, com {artista}. Aproveite!`],playingAlbumAlone:[`Tocando o álbum {album}.`,`Aí vai o álbum {album}.`,`Álbum {album} no som.`],playingGenre:[`Tocando {genero}. Primeiro, {musica}.`,`Aí vai {genero}. Primeiro, {musica}.`,`Hora de {genero}. Primeiro, {musica}.`],playingRecent:[`Tocando as mais novas. Primeiro, {musica}.`,`Aí vão as mais recentes. Primeiro, {musica}.`,`As últimas que chegaram. Primeiro, {musica}.`],whatPlaying:[`Essa é {musica}, com {artista}.`,`Está tocando {musica}, com {artista}.`,`É {musica}, com {artista}.`,`Você está ouvindo {musica}, com {artista}.`],whatPlayingAlone:[`Essa é {musica}.`,`Está tocando {musica}.`,`O nome dela é {musica}.`],whatPaused:[`Está em pausa. É {musica}.`,`Em pausa, {musica}.`,`Parou em {musica}.`],whatDemo:[`Essa é {musica}, da demonstração.`,`Está tocando {musica}, uma faixa de demonstração.`,`É {musica}, da demonstração.`],whatVideo:[`É o vídeo {musica}.`,`Está passando o vídeo {musica}.`,`O vídeo se chama {musica}.`],whatOther:[`O som vem de outro aplicativo. Daqui eu não vejo o nome.`,`É outro aplicativo que está tocando, e ele não me conta o nome.`,`Quem toca é outro aplicativo. Não consigo ver o nome.`],nothingPlaying:[`Não tem nada tocando agora.`,`Nada tocando no momento.`,`O som está parado agora.`,`Está tudo em silêncio por aqui.`],onlyOneSong:[`De {artista}, só tenho essa.`,`Essa é a única de {artista}.`,`Só há essa de {artista} aqui.`],songMissing:[`Não encontrei {pedido} nas suas músicas.`,`Procurei e não achei {pedido} aqui.`,`{pedido} não está na sua biblioteca.`,`Não achei {pedido} por aqui.`],songMissingDemo:[`Não achei {pedido}. Por enquanto, só tenho faixas de demonstração.`,`Não encontrei {pedido}. Aqui só há faixas de demonstração.`,`{pedido} não está aqui. Só tenho faixas de demonstração.`],openMusicOffer:[`Quer abrir a tela Música para colocar as suas?`,`Abro a tela Música para você escolher as suas?`,`Quer que eu abra a tela Música?`],outsideOffer:[`Procuro no {aplicativo}?`,`Quer que eu procure no {aplicativo}?`,`Tento no {aplicativo}?`],outsideAsked:[`Pedi ao {aplicativo} para procurar.`,`Pedido enviado ao {aplicativo}.`,`Passei o pedido para o {aplicativo}.`],outsideFailed:[`O {aplicativo} não abriu. Tente por ele mesmo.`,`Não consegui chamar o {aplicativo}.`,`O {aplicativo} não respondeu ao pedido.`],songAlmost:[`Encontrei {achado}. Posso tocar?`,`O mais parecido é {achado}. Serve?`,`Achei {achado}. É essa?`],whichSong:[`Boa! Qual música você prefere?`,`Boa escolha! Qual música?`,`Claro! Qual você quer ouvir?`,`Com prazer! Qual delas?`],wrongSong:[`Opa, me enganei. Qual você quer ouvir?`,`Desculpa! Qual é a música?`,`Errei essa. Qual música você quer?`],songWhich:[`Achei mais de uma. {lista}?`,`Tem mais de uma com esse nome. {lista}?`,`Qual delas? {lista}?`],whoseWhich:[`Achei mais de um. {lista}?`,`Tem mais de um com esse nome. {lista}?`,`Qual deles? {lista}?`],outsideDeaf:[`O outro aplicativo não respondeu.`,`O aplicativo que está tocando não me atendeu.`,`Não consegui falar com o outro aplicativo.`],noDates:[`Os arquivos não dizem quando chegaram.`,`Não sei quais chegaram por último.`,`As suas músicas não têm data para eu saber.`],whoIsIt:[`Não tem música tocando para eu saber de quem.`,`Sem uma música tocando, não sei de quem você fala.`,`De quem? Não tem nada tocando agora.`],soundBlocked:[`Toque na tela para liberar o som e peça de novo.`,`O navegador só solta o som depois de um toque na tela.`,`Falta um toque na tela para o som sair.`],songFailed:[`Essa música não abriu.`,`Não consegui tocar essa música.`,`O arquivo dessa música não abriu.`],musicPermission:[`Falta liberar o acesso às músicas do aparelho.`,`Ainda não tenho permissão para ver as suas músicas.`,`Preciso da sua permissão para ler as músicas.`],permissionOffer:[`Abro a tela Música para você liberar?`,`Quer abrir a tela Música e liberar agora?`,`Quer que eu abra a tela Música?`],stillReading:[`Ainda estou lendo as suas músicas. Peça de novo daqui a pouco.`,`A lista de músicas ainda está carregando. Tente em instantes.`,`Estou terminando de ler as músicas. Já já dá certo.`],noMusic:[`Não encontrei músicas neste aparelho.`,`Ainda não há músicas neste aparelho.`,`A biblioteca de músicas está vazia.`],noNext:[`Não há outra música na fila.`,`Essa é a única da fila.`,`A fila só tem essa.`],firstInQueue:[`Essa é a primeira. Vai tocar de novo.`,`Não há outra antes. Voltei ao início dela.`,`Essa abre a fila. Voltei ao início.`],shuffleOn:[`Aleatório ligado.`,`Misturei a fila.`,`Pronto, ordem aleatória.`],shuffleOff:[`Aleatório desligado.`,`Agora na ordem da lista.`,`Pronto, na ordem certa.`],repeatOne:[`Vou repetir essa música.`,`Pronto, essa vai repetir.`,`Repetindo essa.`],repeatAll:[`Vou repetir a lista inteira.`,`Pronto, a lista vai repetir.`,`Repetindo tudo.`],repeatOff:[`Repetição desligada.`,`Pronto, sem repetir.`,`Não repito mais.`],onlyInPlayer:[`Isso só muda no aplicativo que está tocando.`,`Quem toca é outro aplicativo. Só muda por ele.`,`Isso é com o aplicativo que está tocando.`],libraryAll:[`Você tem {musicas}, de {artistas}.`,`São {musicas}, de {artistas}.`,`Aqui há {musicas}, de {artistas}.`],libraryCount:[`Você tem {musicas}.`,`São {musicas} neste aparelho.`,`Aqui há {musicas}.`],libraryDemo:[`Por enquanto, só {musicas} de demonstração.`,`Aqui só há {musicas} de demonstração.`,`Suas músicas ainda não estão aqui. Há {musicas} de demonstração.`],libraryArtists:[`São {artistas}. {lista}.`,`Você tem {artistas}. {lista}.`,`Aqui há {artistas}. {lista}.`],libraryAlbums:[`São {albuns}. {lista}.`,`Você tem {albuns}. {lista}.`,`Aqui há {albuns}. {lista}.`],libraryArtist:[`De {artista}, você tem {musicas}.`,`São {musicas} de {artista}.`,`Há {musicas} de {artista} aqui.`],libraryNoAlbums:[`Suas músicas não dizem de que álbum são.`,`Os arquivos não trazem o nome dos álbuns.`,`Não há nomes de álbuns nas suas músicas.`],artistMissing:[`Não tenho músicas de {artista}.`,`Não achei nada de {artista} aqui.`,`{artista} não está na sua biblioteca.`],volumeNow:[`Volume em {volume} por cento.`,`Pronto, {volume} por cento.`,`Som em {volume} por cento.`],volumeUp:[`Claro! Vamos dar um pouco mais de vida a esse som!`,`Claro! Mais vida a esse som!`,`Subi o som!`,`Pronto, mais alto!`,`Deixa comigo, mais som!`,`Agora sim, mais som!`],volumeDown:[`Claro! Baixei o som.`,`Pronto, mais baixo.`,`Baixei um pouco.`,`Certo, som mais baixo.`,`Combinado, mais baixo.`],volumeMax:[`Já está no máximo.`,`Esse é o máximo.`,`Mais que isso não dá.`],volumeMin:[`Já está no mínimo.`,`Esse é o mínimo.`,`Menos que isso, só sem som.`],volumeFixed:[`O volume desta central só muda no botão dela.`,`Aqui o volume é só pelo botão da central.`,`Não consigo mudar o volume desta central.`],volumeStuck:[`O volume não mudou. Tente pelo botão.`,`Não consegui mudar o volume.`,`O volume ficou como estava.`],videoFull:[`Vídeo em tela cheia.`,`Pronto, em tela cheia.`,`Agora na tela inteira.`,`Feito, tela cheia.`],videoAlreadyFull:[`O vídeo já está em tela cheia.`,`Já ocupa a tela inteira.`,`Mais que isso a tela não tem.`],videoFullFailed:[`O vídeo não abriu em tela cheia.`,`Não consegui pôr em tela cheia.`,`A tela cheia não abriu. Tente pelo botão.`],videoNormal:[`Pronto, tela normal.`,`Vídeo no tamanho normal.`,`De volta ao tamanho normal.`],videoNotFull:[`O vídeo não está em tela cheia.`,`Nada em tela cheia agora.`,`A tela já está no tamanho normal.`],videoNone:[`Nenhum vídeo aberto agora.`,`Não há vídeo aberto.`,`Ainda não abrimos um vídeo.`],videoOffer:[`Quer ver um em tela cheia?`,`Quer que eu toque um?`,`Abro um em tela cheia?`],videosEmpty:[`Ainda não há vídeos neste aparelho.`,`A sua lista de vídeos está vazia.`,`Não encontrei vídeos por aqui.`],videosOffer:[`Quer abrir a tela dos vídeos para colocar os seus?`,`Abro a tela dos vídeos para você escolher?`,`Quer que eu abra a tela dos vídeos?`],videoOnlySong:[`Essa é só a música, sem vídeo.`,`Aqui ela não tem vídeo.`,`Só achei o som, sem vídeo.`],backToMap:[`De volta ao mapa.`,`Pronto, o mapa.`,`O mapa está na tela.`],mapFull:[`Mapa em tela cheia.`,`Pronto, só o mapa.`,`O mapa ocupa a tela inteira.`],mapAlreadyFull:[`O mapa já está em tela cheia.`,`O mapa já ocupa a tela inteira.`,`Aqui o mapa já está inteiro.`],mapMenu:[`Menu de volta.`,`Pronto, com o menu.`,`O menu está na tela.`],mapNotFull:[`O menu já está na tela.`,`O mapa já está com o menu.`,`O mapa não está em tela cheia.`],opened:[`Abri {tela}.`,`Pronto, {tela}.`,`Certo, {tela}.`,`Feito, {tela}.`,`Olha aí, {tela}.`,`Na tela, {tela}.`],alreadyOpen:[`Você já está vendo {tela}.`,`Já estou mostrando {tela}.`,`É o que está aberto, {tela}.`],openFailed:[`Não consegui abrir {tela}.`,`A tela não abriu. Tente de novo.`,`Não deu para abrir {tela} agora.`],wentHome:[`Pronto, de volta à Garagem.`,`Garagem na tela.`,`Voltamos para a Garagem.`],appOpened:[`Abrindo {aplicativo}.`,`Pronto, {aplicativo}.`,`Lá vai {aplicativo}.`,`Certo, {aplicativo}.`],appRequested:[`Pedi para abrir {aplicativo}.`,`Pedido feito. {aplicativo} deve abrir.`,`Chamei {aplicativo}.`],appMissing:[`Não encontrei {aplicativo} aqui.`,`{aplicativo} não está instalado aqui.`,`Procurei {aplicativo} e não achei.`],appWhich:[`Achei mais de um. {lista}?`,`Qual deles? {lista}?`,`Tem mais de um parecido. {lista}?`],appBlockedByBrowser:[`O navegador não deixou. Toque em {aplicativo} na tela de aplicativos.`,`Por voz o navegador não abre. Toque em {aplicativo} na tela.`,`Falta um toque seu. Abra {aplicativo} na tela de aplicativos.`],appBlocked:[`O Android não deixou abrir {aplicativo}.`,`O Android segurou {aplicativo}. Abra pela tela inicial da central.`,`{aplicativo} não abriu daqui.`],openedBehind:[`Deixei {tela} no jeito. É só voltar para o {app}.`,`Pronto por aqui. Volte ao {app} para ver.`,`Já está no {app}. Falta só você voltar para ele.`],cannotClose:[`Não consigo fechar outro aplicativo. Volte pelo botão da central.`,`Outro aplicativo só fecha por ele mesmo.`,`Fechar eu não consigo. Use o botão voltar da central.`],nowhereBack:[`Não há para onde voltar daqui.`,`Você já está na primeira tela.`,`Daqui não dá para voltar mais.`],stillGuiding:[`Continuo guiando por voz.`,`A rota segue, com a minha voz.`,`Eu sigo avisando as curvas.`],guidingSilent:[`A rota segue, mas sem voz.`,`A rota continua, com a voz desligada.`,`Sigo com a rota, sem falar.`],guidingMayStop:[`Com ele na frente, a voz do mapa pode parar.`,`O mapa pode parar enquanto ele estiver na frente.`,`A voz do mapa pode falhar com ele na frente.`],displayOff:[`Tela apagada. É só tocar nela.`,`Apaguei a tela. Toque para voltar.`,`Pronto. Um toque traz a tela de volta.`],displayFailed:[`Não consegui apagar a tela.`,`A tela não apagou. Tente de novo.`,`Não deu para apagar a tela agora.`],themeSet:[`Tema {nome}. Ficou bonito!`,`Pronto, tema {nome}.`,`Agora é o tema {nome}.`,`Tema {nome} no lugar.`],sceneSet:[`Pronto, ambiente {nome}.`,`A Garagem agora é {nome}.`,`Ambiente {nome} na Garagem.`,`Mudamos de lugar. Ambiente {nome}.`],accentSet:[`Detalhes em {nome}.`,`Pronto, detalhes em {nome}.`,`Agora o destaque é {nome}.`],lookSet:[`Pronto, estilo {nome}.`,`Agora é o estilo {nome}.`,`Estilo {nome} no lugar.`],surprised:[`Que tal assim? Se não gostar, é só pedir o anterior.`,`Pronto, visual novo!`,`Olha só que diferença!`,`Caprichei no visual!`],styleBack:[`Pronto, voltou o visual anterior.`,`Voltei ao visual de antes.`,`De volta ao visual anterior.`],styleNoBack:[`Não há visual anterior para voltar.`,`Esse já é o visual mais antigo que tenho.`,`Não tenho outro visual guardado para voltar.`],styleSame:[`Já está em uso, {visual}.`,`O visual já é {visual}.`,`É {visual} que está na tela.`],styleMissing:[`Não encontrei o visual {nome}. Tenho {lista}.`,`{nome} não está entre os visuais. Há {lista}.`,`Esse visual eu não tenho. Escolha entre {lista}.`],styleFailed:[`O visual não mudou. Tente de novo.`,`Não consegui mudar o visual.`,`Não deu para trocar o visual agora.`],noPhoto:[`Você ainda não escolheu uma foto. Dá para escolher em Ajustes.`,`Falta escolher a foto, em Ajustes.`,`Ainda não há uma foto sua para mostrar.`],voiceLouder:[`Pronto, falo mais alto.`,`Assim você me ouve melhor.`,`Subi a minha voz.`],voiceSofter:[`Pronto, falo mais baixo.`,`Baixei a minha voz.`,`Falo mais baixo agora.`],voiceLoudest:[`Já estou no volume máximo.`,`Mais alto que isso eu não consigo.`,`Esse é o meu máximo.`],voiceSoftest:[`Já estou no volume mínimo.`,`Mais baixo que isso, só em silêncio.`,`Esse é o meu mínimo.`],voiceFaster:[`Pronto, falo mais rápido.`,`Acelerei a fala.`,`Vou mais rápido agora.`],voiceSlower:[`Pronto, falo mais devagar.`,`Vou com mais calma agora.`,`Mais devagar, combinado.`],voiceFastest:[`Mais rápido que isso eu me enrolo.`,`Já estou na velocidade máxima.`,`Esse é o meu ritmo máximo.`],voiceSlowest:[`Mais devagar que isso não dá.`,`Já estou na velocidade mínima.`,`Esse é o meu ritmo mínimo.`],voiceBack:[`Voltei a falar!`,`Estou de volta, com voz!`,`Pronto, pode me ouvir de novo.`],callOn:[`Pronto! Pode me chamar quando quiser.`,`Agora é só me chamar pelo nome.`,`Combinado. Fico na escuta.`],callAlready:[`Já estou na escuta. É só chamar.`,`Já estou atento ao chamado.`,`Pode chamar, já estou ouvindo.`],callPreparing:[`Estou me preparando. A tela avisa quando puder me chamar.`,`Falta pouco para eu ouvir o chamado. Acompanhe na tela.`,`Ligando a escuta. A tela mostra quando estiver no ponto.`],callFailed:[`Não consegui ligar a escuta. O motivo está na tela.`,`A escuta não ligou. Veja na tela o que falta.`,`Não deu para ligar a escuta. A tela diz por quê.`],callOff:[`Certo, não espero mais o chamado. Toque no microfone para falar comigo.`,`Parei de ouvir. Quando quiser, toque no microfone.`,`Microfone desligado. Para falar comigo, toque nele.`],renamed:[`Combinado, {nome}!`,`Prazer, {nome}!`,`Guardei. Oi, {nome}!`,`Muito bem, {nome}!`],askName:[`Como quer que eu chame você?`,`Que nome eu uso para você?`,`Diga o nome que você prefere.`],help:[`Você pode dizer, {exemplos}.`,`Peça, por exemplo, {exemplos}.`,`Experimente dizer, {exemplos}.`,`Dá para pedir, por exemplo, {exemplos}.`]},ut={wake:[`Pois não, chefe!`,[`Pode falar, {nome}!`,`Pode falar!`],[`Estou ouvindo, {nome}!`,`Estou ouvindo!`],`Sempre às ordens!`,[`Sim, {nome}?`,`Sim, chefe?`],`Como posso ajudar?`,[`Estou aqui, {nome}!`,`Estou aqui!`],`Às suas ordens!`,`O que necessita?`,[`Diga, {nome}!`,`Diga, chefe!`],[`Na escuta, {nome}!`,`Na escuta!`],[`Fala, {nome}!`,`Fala, chefe!`],`O que manda?`,[`Às ordens, {nome}!`,`Às ordens, chefe!`],[`Pode pedir, {nome}!`,`Pode pedir!`],[`Oi, {nome}!`,`Oi, chefe!`],`Sou todo ouvidos!`,[`Pois não, {nome}?`,`Pois não?`],[`Opa, {nome}!`,`Opa, chefe!`],`Qual a missão?`,[`Fala comigo, {nome}!`,`Fala comigo!`],`Copiloto na escuta!`,[`Manda, {nome}!`,`Manda, chefe!`],[`Posso ajudar, {nome}?`,`Posso ajudar?`],`É só dizer!`,[`Presente, {nome}!`,`Presente, chefe!`],[`Diga lá, {nome}!`,`Diga lá!`],`O que deseja?`,[`A postos, {nome}!`,`A postos!`],[`Conte comigo, {nome}!`,`Conte comigo!`],`É só pedir!`,[`Chamou, {nome}?`,`Chamou, chefe?`],[`Aqui estou, {nome}!`,`Aqui estou!`],`Do que precisa?`,[`Pode mandar, {nome}!`,`Pode mandar!`],[`Estou pronto, {nome}!`,`Estou pronto!`]],misheard:[`Não entendi. Pode repetir?`,`Desculpe, não peguei. Fala de novo?`,`Não ouvi direito. Repete para mim?`,`Essa eu não entendi. Diz de novo?`,`Perdão, não captei. Pode repetir?`,`Acho que perdi alguma coisa. Repete?`,`Pode repetir? Não peguei essa.`,`Hum, não entendi. Tenta de outro jeito?`,`Não captei. Fala mais uma vez?`],giveUp:[`Ainda não entendi, desculpe. Um bom exemplo é, {exemplo}.`,`Vamos tentar depois. Você pode dizer, {exemplo}.`,`Não consegui entender. Que tal dizer, {exemplo}?`,`Fico devendo essa. Experimente dizer, {exemplo}.`,`Não deu certo agora. Mais tarde, tente dizer, {exemplo}.`,`Não peguei de novo, desculpe. Uma ideia é dizer, {exemplo}.`],unclear:[`Não entendi esse pedido. Que tal, {exemplo}?`,`Esse eu não entendi. Uma ideia é, {exemplo}.`,`Não sei o que fazer com isso. Tente, {exemplo}.`,`Isso eu não entendi. Você pode pedir, {exemplo}.`],offTopic:[`Essa eu não sei responder.`,`Disso eu não entendo.`,`Essa fica fora do meu mapa.`,`Aí já passa do que um copiloto sabe.`,`Esse assunto eu deixo para quem entende.`,`Fora do carro eu me perco.`,`Essa pergunta passou longe da minha estrada.`,`Boa pergunta, mas não é comigo.`,`Nessa eu fico devendo.`],offerMusic:[`Quer que eu toque uma música?`,`Que tal uma música?`,`Coloco uma música para a gente?`,`Vai uma música?`],offerHelp:[`Quer ouvir o que eu sei fazer?`,`Quer umas ideias do que pedir?`,`Quer saber no que eu ajudo?`],offerWeather:[`Quer saber como está o tempo?`,`Quer ouvir a previsão de hoje?`,`Vejo a previsão do tempo para você?`],offTopicCar:[`Isso eu não comando. Só nos botões do carro.`,`Nessa parte do carro eu não mexo, só leio os dados.`,`Esse botão fica com você. Eu cuido do som e do mapa.`,`Aí é com os botões do carro mesmo.`,`Os botões do carro ficam por sua conta.`],offTopicPhone:[`Ligações e mensagens ficam com o celular.`,`Com o telefone eu não mexo.`,`Não faço ligações nem leio mensagens.`,`Isso é com o celular. Eu cuido do carro e do som.`],thanks:[`Sempre às ordens! Boa viagem!`,[`De nada, {nome}!`,`De nada!`],[`Por nada, {nome}!`,`Por nada!`],[`Imagina, {nome}!`,`Imagina!`],`Disponha sempre!`,`É um prazer!`,[`Conte comigo, {nome}!`,`Conte comigo!`],`Estou aqui para isso!`,`Às ordens, chefe!`,[`Que isso, {nome}! Estamos juntos.`,`Que isso! Estamos juntos.`],[`Sempre que precisar, {nome}!`,`Sempre que precisar!`]],bye:[[`Até mais, {nome}!`,`Até mais!`],`Combinado! É só chamar.`,[`Fico por aqui, {nome}. É só chamar.`,`Fico por aqui. É só chamar.`],[`Valeu, {nome}! Até já.`,`Valeu! Até já.`],`Certo! Quando quiser, me chame.`,[`Até a próxima, {nome}!`,`Até a próxima!`],[`Tchau, {nome}! Boa viagem.`,`Tchau! Boa viagem.`],`Beleza! Sigo por aqui.`],justDriving:[`Boa! Bom passeio.`,`Combinado. Bora rodar!`,`Ótima ideia. Boa volta!`,`Perfeito. Aproveita o caminho.`],noDestination:[`Sem pressa. Quando decidir, me chama.`,`Tudo bem. Decidiu, é só falar.`,`Combinado. Quando souber, me chama.`,`Sem problema. Estou por aqui.`],leftAsIs:[`Tudo bem, deixa para lá.`,`Certo, não mexo em nada.`,`Sem problema.`,`Combinado, fica como está.`,`Beleza, deixei quieto.`,`Tranquilo, esquece então.`],patience:[`Só um instante.`,`Um momento.`,`Já vejo isso.`,`Estou vendo aqui.`,`Deixa comigo, só um segundo.`,`Só um segundo.`],tooLong:[`Demorou demais e eu parei. Tente de novo.`,`Não consegui a tempo. Tente de novo.`,`Isso não respondeu a tempo. Tente outra vez.`,`Esperei e não veio resposta. Tente mais tarde.`],broke:[`Não consegui fazer isso agora.`,`Alguma coisa falhou por aqui. Tente de novo.`,`Deu problema e não consegui. Tente outra vez.`,`Falhou por aqui, desculpe. Tente de novo.`],cannotYet:[`Isso eu ainda não sei fazer.`,`Essa eu ainda não aprendi.`,`Ainda não consigo fazer isso.`],confirm:[`Você quer {desejo}?`,`Entendi certo? Você quer {desejo}?`,`Só para confirmar, você quer {desejo}?`,`Seria isso? Você quer {desejo}?`],confirmBetween:[`Você quer {desejo}, ou {outro}?`,`Fiquei na dúvida. Você quer {desejo}, ou {outro}?`,`Qual dos dois? Você quer {desejo}, ou {outro}?`],notAnOption:[`Essa não está na lista. Qual delas?`,`Não achei essa opção. Qual delas?`,`Essa opção não existe aqui. Qual delas?`],nothingToRepeat:[`Ainda não falei nada para repetir.`,`Não tenho nada para repetir ainda.`,`Por enquanto, não há nada para repetir.`],wellWithCar:[[`Estamos muito bem, {nome}! Tudo pronto para pegar a estrada!`,`Estamos muito bem, chefe! Tudo pronto para pegar a estrada!`],[`Tudo em ordem, {nome}! O carro está bem e eu também.`,`Tudo em ordem, chefe! O carro está bem e eu também.`],[`Estamos ótimos, {nome}! É só escolher o caminho.`,`Estamos ótimos, chefe! É só escolher o caminho.`],[`Melhor impossível, {nome}! Nenhum aviso no carro.`,`Melhor impossível! Nenhum aviso no carro.`],[`Tudo certo por aqui, {nome}! Bora rodar?`,`Tudo certo por aqui, chefe! Bora rodar?`],[`Estamos muito bem, {nome}!`,`Estamos muito bem, chefe!`]],wellSoFar:[[`Estamos muito bem, {nome}! O que já li do carro está em ordem.`,`Estamos muito bem, chefe! O que já li do carro está em ordem.`],[`Tudo certo até aqui, {nome}!`,`Tudo certo até aqui, chefe!`],`Por mim, tudo ótimo! E o carro vai bem até aqui.`,[`Vamos bem, {nome}! Nada fora do normal até agora.`,`Vamos bem! Nada fora do normal até agora.`],[`Até agora, tudo em ordem, {nome}!`,`Até agora, tudo em ordem!`]],wellDemo:[[`Estamos muito bem, {nome}! Aqui na demonstração, tudo pronto para a estrada!`,`Estamos muito bem, chefe! Aqui na demonstração, tudo pronto para a estrada!`],[`Tudo certo na demonstração, {nome}!`,`Tudo certo na demonstração, chefe!`],[`Eu estou ótimo, {nome}! E o carro de demonstração também.`,`Eu estou ótimo, chefe! E o carro de demonstração também.`],[`Na demonstração, tudo em ordem, {nome}!`,`Na demonstração, tudo em ordem!`]],wellWithoutCar:[[`Eu estou ótimo, {nome}! Do carro, ainda não tenho leitura.`,`Eu estou ótimo, chefe! Do carro, ainda não tenho leitura.`],`Por aqui, tudo muito bem! Falta só a leitura do carro.`,[`Estamos muito bem, {nome}! Só não vejo os dados do carro ainda.`,`Estamos muito bem, chefe! Só não vejo os dados do carro ainda.`],[`Tudo bem comigo, {nome}! O carro ainda não está conectado.`,`Tudo bem comigo! O carro ainda não está conectado.`],[`Muito bem, {nome}! Falta conectar o carro.`,`Muito bem, chefe! Falta conectar o carro.`]],wellBut:[`Eu estou bem, mas o carro pede atenção. {aviso}`,`Quase tudo certo. {aviso}`,`Comigo tudo bem. Já o carro, nem tanto. {aviso}`,`Estamos quase perfeitos. {aviso}`],praise:[`Faço o meu melhor! E ainda temos muita estrada pela frente!`,`Faço o meu melhor, chefe!`,[`Obrigado, {nome}! Faço com carinho.`,`Obrigado! Faço com carinho.`],[`Que bom ouvir isso, {nome}!`,`Que bom ouvir isso!`],`Assim eu fico sem jeito!`,[`Você também manda bem, {nome}!`,`Você também manda bem!`],`Obrigado! Formamos uma boa dupla.`,`Valeu! Ganhei o dia.`,`Obrigado, chefe! Sigo caprichando.`],greeting:[[`{saudacao}, {nome}! O que vamos fazer?`,`{saudacao}! O que vamos fazer?`],[`{saudacao}, {nome}! Que bom ouvir você.`,`{saudacao}! Que bom ouvir você.`],[`{saudacao}, {nome}! Como posso ajudar?`,`{saudacao}! Como posso ajudar?`],[`Oi, {nome}! {saudacao}!`,`Oi! {saudacao}!`],[`{saudacao}, {nome}! É só pedir.`,`{saudacao}! É só pedir.`]],wishBack:[[`{voto} para você também, {nome}!`,`{voto} para você também!`],[`{voto}, {nome}! E que venha muita estrada boa!`,`{voto}! E que venha muita estrada boa!`],[`Obrigado, {nome}! {voto}!`,`Obrigado! {voto}!`],`{voto} para você e para todos a bordo!`,[`{voto}, {nome}!`,`{voto}, chefe!`]],birthday:[[`Parabéns, {nome}! Muita saúde e muita estrada!`,`Parabéns! Muita saúde e muita estrada!`],[`Parabéns, {nome}! Hoje o dia é seu.`,`Parabéns! Hoje o dia é seu.`],[`Feliz aniversário, {nome}!`,`Feliz aniversário!`],[`Que notícia boa, {nome}! Parabéns, e que venha um ano cheio de viagens!`,`Que notícia boa! Parabéns, e que venha um ano cheio de viagens!`]],whoAreYou:[`Eu sou o {remi}, seu copiloto. Cuido da música, do caminho e dos dados do carro.`,`Sou o {remi}, o assistente do {app}. Música, caminho, clima e carro são comigo.`,`Me chamo {remi}. Vou com você, cuidando do som, do mapa e do carro.`,`Sou o {remi}, seu copiloto.`,`O {remi}, assistente do {app}.`,`{remi}, às suas ordens!`],whoAmI:[`Você é {nome}, claro!`,`Quem manda aqui é você, {nome}!`,`{nome}! Eu não esqueço.`,`Você é {nome}, e o banco é seu.`],whoAmIUnknown:[`Ainda não sei o seu nome. Como quer que eu chame você?`,`Não me disseram ainda. Qual é o seu nome?`,`Ainda não sei. Qual é o seu nome?`,`Não sei ainda. Como você se chama?`],complaint:[[`Desculpe, {nome}. Vamos de novo?`,`Desculpe. Vamos de novo?`],`Foi mal. Me diga de outro jeito que eu tento.`,[`Puxa, {nome}, desculpe. O que faltou?`,`Puxa, desculpe. O que faltou?`],`Tem razão. Vamos tentar outra vez?`,`Desculpe por essa. Pode pedir de novo.`],love:[[`Também adoro a sua companhia, {nome}!`,`Também adoro a sua companhia!`],`Assim o motor até acelera!`,`Que bom! Viajar com você é a melhor parte.`,[`Eu também, {nome}! Vamos longe juntos.`,`Eu também! Vamos longe juntos.`],`Ganhei o dia com essa!`]},dt={garage:`a Garagem`,navigation:`o mapa`,music:`a música`,cockpit:`o painel`,trips:`as viagens`,refuel:`os abastecimentos`,apps:`os aplicativos`,settings:`os ajustes`},ft={video:`os vídeos`,consumption:`o consumo`,fuel:`o combustível`,readings:`as leituras do carro`,diagnostics:`o diagnóstico`,appearance:`a personalização`,system:`os ajustes do sistema`,jarvis:`os ajustes do assistente`,vehicle:`os ajustes do carro`,data:`os dados guardados`,about:`a tela Sobre`},pt=(e,t)=>(t&&ft[t])??dt[e]??`a tela`,mt={speed:`a velocidade`,rpm:`as rotações do motor`,gear:`a marcha`,coolant:`a temperatura do motor`,outside:`a temperatura lá fora`,voltage:`a carga da bateria`,instant:`o consumo de agora`,average:`o consumo médio`,range:`quanto ainda dá para rodar`,fuel:`quanto tem no tanque`,odometer:`a quilometragem do carro`,boost:`a pressão do turbo`,intake:`a temperatura do ar que entra no motor`,load:`a carga do motor`,oil:`como está o óleo`,tyres:`a calibragem dos pneus`},ht={model:`o modelo do carro`,engine:`qual é o motor do carro`,power:`a potência do carro`,torque:`o torque do carro`,gearbox:`como é o câmbio do carro`,tank:`o tamanho do tanque`,trunk:`o tamanho do bagageiro`,size:`as medidas do carro`,tyres:`a medida dos pneus`,consumption:`o consumo de fábrica`},gt={time:`quanto tempo falta`,distance:`quantos quilômetros faltam`,arrival:`a hora de chegada`,"next-turn":`a próxima manobra`,"speed-limit":`o limite de velocidade`,radar:`se há radar à frente`,toll:`se há pedágio no caminho`,traffic:`como está o trânsito`,street:`o nome da rua`};function _t(e){return e?e.sameArtist?`que eu toque mais do mesmo artista`:e.recent?`que eu toque as músicas mais novas`:e.mood?`que eu toque ${e.genre??`uma música`} ${e.mood===`trip`?`para a estrada`:e.mood===`calm`?`mais calma`:`mais animada`}`:e.title&&e.artist?`que eu toque ${e.title}, com ${e.artist}`:`que eu toque ${e.title??e.artist??(e.album?`o álbum ${e.album}`:e.genre??e.text)}`:`que eu toque uma música`}function vt({text:e,saved:t,category:n}){return t?t===`home`?`para casa`:`para o trabalho`:e?`até ${e}`:n?`até o lugar mais próximo`:`até lá`}function yt(e){return e.kind===`now`?`agora`:e.kind===`weekend`?`no fim de semana`:e.kind===`week`?`nos próximos dias`:e.days===0?`hoje`:e.days===1?`amanhã`:`nesse dia`}var bt=e=>e.volume?`que eu fale mais ${e.volume>0?`alto`:`baixo`}`:`que eu fale mais ${e.speed===1?`rápido`:`devagar`}`;function xt(e){switch(e.id){case`music.play`:return _t(e.query);case`music.next`:return`que eu passe para a próxima música`;case`music.previous`:return`que eu volte para a música anterior`;case`music.pause`:return`que eu pause o som`;case`music.resume`:return`que o som continue`;case`music.restart`:return`que a música volte ao início`;case`music.shuffle`:return e.on?`que eu misture as músicas`:`as músicas na ordem da lista`;case`music.repeat`:return e.mode===`off`?`que eu pare de repetir`:e.mode===`one`?`que eu repita essa música`:`que eu repita a lista`;case`music.what`:return`saber que música é essa`;case`music.library`:return`saber que músicas você tem`;case`video.fullscreen`:return e.on?`o vídeo em tela cheia`:`o vídeo no tamanho normal`;case`volume.set`:return`o volume em ${e.percent} por cento`;case`volume.step`:return`que eu ${e.direction>0?`aumente`:`abaixe`} o volume`;case`volume.mute`:return e.on?`que eu tire o som`:`o som de volta`;case`nav.go`:return`que eu trace a rota ${vt(e.place)}`;case`nav.nearby`:return`que eu procure um lugar aqui perto`;case`nav.start`:return`que eu inicie a rota`;case`nav.stop`:return`que eu encerre a rota`;case`nav.fact`:return`saber ${gt[e.fact]}`;case`nav.where`:return`saber onde estamos`;case`nav.voice`:return e.on?`a voz do mapa ligada`:`a voz do mapa desligada`;case`nav.reroute`:return`que eu refaça a rota`;case`nav.save`:return`que eu guarde o lugar como ${e.as===`home`?`casa`:`trabalho`}`;case`car.reading`:return`saber ${mt[e.reading]}`;case`car.status`:return`saber como está o carro`;case`car.faults`:return`saber se há algum defeito no carro`;case`car.available`:return`saber o que eu consigo ler do carro`;case`car.spec`:return`saber ${ht[e.about]}`;case`trip.status`:return`saber como está a viagem`;case`trip.end`:return`que eu encerre a viagem`;case`trip.name`:return e.name?`que a viagem se chame ${e.name}`:`dar um nome para a viagem`;case`fuel.compare`:return`saber se compensa álcool ou gasolina`;case`fuel.last`:return`saber do último abastecimento`;case`fuel.log`:return`que eu anote um abastecimento`;case`weather`:return`saber como fica o tempo ${yt(e.when)}${e.place?` em ${e.place}`:``}`;case`weather.route`:return`saber o tempo no caminho`;case`weather.alerts`:return`saber se há alerta do tempo`;case`screen.open`:return`que eu abra ${pt(e.screen,e.part)}`;case`screen.home`:return`que eu volte para a Garagem`;case`screen.back`:return`que eu volte uma tela`;case`app.open`:return e.name?`que eu abra ${e.name}`:`que eu abra um aplicativo`;case`display.off`:return`que eu apague a tela`;case`display.on`:return`que eu ligue a tela`;case`style.set`:return e.name?`o visual ${e.name}`:`que eu mude o visual`;case`clock.time`:return`saber as horas`;case`clock.date`:return`saber que dia é hoje`;case`remi.stop`:return`que eu pare de falar`;case`remi.bye`:return`encerrar por aqui`;case`remi.repeat`:return`que eu repita`;case`remi.help`:return`saber o que eu sei fazer`;case`remi.voice`:return bt(e);case`remi.mute`:return e.on?`que eu fique em silêncio`:`que eu volte a falar`;case`remi.call`:return e.on?`que eu atenda quando me chamar`:`que eu pare de esperar o chamado`;case`remi.rename-user`:return e.name?`que eu chame você de ${e.name}`:`que eu chame você de outro nome`;default:return null}}var St={...ut,...lt},Ct=new ct,wt=()=>d(se().jarvis.ownerName),Tt=e=>/^\S*\p{Lu}/u.test(e)?e:e.charAt(0).toUpperCase()+e.slice(1),Et=(e,t)=>e.replace(/\{(\w+)\}/g,(n,r,i)=>{let a=t[r];return a===void 0?n:i===0||/[.!?] $/.test(e.slice(0,i))?Tt(a):a}).replace(/,(?=[.!?,])/g,``);function P(e,t={},n=!1){let r=wt(),i=St[e].map(e=>st(e,r));return Et(Ct.draw(e,n?function(e){let t=e.filter(e=>e.length<=42);return t.length>=at?t:[...e].sort((e,t)=>e.length-t.length).slice(0,at)}(i):i),{remi:ge.assistant,app:ge.name,...t})}function en(e,t){return e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} ${t} ${e[e.length-1]}`}var tn=e=>e?2:3,nn=(e,t,n)=>`${e.toLocaleString(`pt-BR`)} ${e===1?t:n}`,rn=(...e)=>e.filter(e=>e!==``).join(` `),an=.6,on=.8,sn=new Set([`trip.end`,`trip.name`,`nav.stop`,`nav.save`,`fuel.log`,`display.off`,`remi.mute`,`remi.call`,`remi.rename-user`]),cn=new Set([`trip.end`,`nav.stop`,`fuel.log`,`display.off`,`remi.mute`,`remi.call`]),ln=/^(nav\.fact|car\.(reading|spec)|weather|music\.library)$/,un=({id:e})=>sn.has(e),dn=e=>un(e)?on:an,F=({intent:e,score:t})=>e.id!==`unknown`&&t>=dn(e),fn=`Aracaju,Belém,Belo Horizonte,Boa Vista,Brasília,Campo Grande,Cuiabá,Curitiba,Florianópolis,Floripa,Fortaleza,Goiânia,João Pessoa,Macapá,Maceió,Manaus,Natal,Palmas,Porto Alegre,Porto Velho,Recife,Rio Branco,Rio de Janeiro,Salvador,São Luís,São Paulo,Sampa,Teresina,Vitória`,pn=`Beto Carrero,Beto Carrero World,Vila Velha,Ilha do Mel,Cataratas do Iguaçu,Hopi Hari,Beach Park`,mn=[[`RS`,`Alvorada,Bagé,Bento Gonçalves,Cachoeira do Sul,Cachoeirinha,Camaquã,Canela,Canoas,Capão da Canoa,Caxias do Sul,Cruz Alta,Erechim,Feliz,Garibaldi,Gramado,Gravataí,Ijuí,Lajeado,Livramento,Não-Me-Toque,Nova Petrópolis,Novo Hamburgo,Osório,Passo Fundo,Pelotas,Rio Grande,Santa Cruz do Sul,Santa Maria,Santa Rosa,Santana do Livramento,Santo Ângelo,São Leopoldo,Sapiranga,Torres,Tramandaí,Uruguaiana,Vacaria,Viamão`],[`SC`,`Araranguá,Balneário Camboriú,Barra Velha,Biguaçu,Blumenau,Bombinhas,Brusque,Caçador,Camboriú,Campos Novos,Canoinhas,Chapecó,Concórdia,Criciúma,Curitibanos,Garopaba,Gaspar,Governador Celso Ramos,Imbituba,Indaial,Itajaí,Itapema,Itapoá,Jaraguá do Sul,Joaçaba,Joinville,Lages,Laguna,Mafra,Navegantes,Palhoça,Penha,Piçarras,Pomerode,Porto Belo,Porto União,Rio do Sul,São Bento do Sul,São Francisco do Sul,São Joaquim,São José,São Miguel do Oeste,Timbó,Treze Tílias,Tubarão,Urubici,Videira,Xanxerê`],[`PR`,`Almirante Tamandaré,Antonina,Apucarana,Arapongas,Araucária,Assis Chateaubriand,Bandeirantes,Cambará,Cambé,Campina Grande do Sul,Campo Largo,Campo Magro,Campo Mourão,Cândido de Abreu,Capanema,Carambeí,Cascavel,Castro,Chopinzinho,Cianorte,Colombo,Colorado,Contenda,Cornélio Procópio,Coronel Vivida,Curiúva,Dois Vizinhos,Fazenda Rio Grande,Foz do Iguaçu,Francisco Beltrão,Goioerê,Guaíra,Guamiranga,Guarapuava,Guaratuba,Ibaiti,Ibiporã,Imbaú,Imbituva,Inácio Martins,Ipiranga,Irati,Itaperuçu,Ivaí,Ivaiporã,Jacarezinho,Jaguariaíva,Jandaia do Sul,Lapa,Laranjeiras do Sul,Londrina,Mallet,Mandaguari,Mandirituba,Marechal Cândido Rondon,Marialva,Maringá,Matinhos,Medianeira,Morretes,Ortigueira,Palmeira,Palotina,Paranaguá,Paranavaí,Pato Branco,Paulo Frontin,Pinhais,Pinhão,Piraí do Sul,Piraquara,Pitanga,Ponta Grossa,Pontal do Paraná,Porto Amazonas,Prudentópolis,Quatro Barras,Quedas do Iguaçu,Realeza,Rebouças,Reserva,Rio Azul,Rio Branco do Sul,Rio Negro,Rolândia,Santa Helena,Santa Terezinha de Itaipu,Santo Antônio da Platina,São João do Triunfo,São José dos Pinhais,São Mateus do Sul,São Miguel do Iguaçu,Sarandi,Sengés,Siqueira Campos,Teixeira Soares,Telêmaco Borba,Terra Rica,Tibagi,Tijucas do Sul,Toledo,Ubiratã,Umuarama,União da Vitória,Ventania,Wenceslau Braz`],[`SP`,`Americana,Aparecida do Norte,Araçatuba,Araraquara,Atibaia,Barretos,Barueri,Bauru,Bertioga,Botucatu,Bragança Paulista,Campinas,Campos do Jordão,Caraguatatuba,Casa Branca,Cotia,Cubatão,Diadema,Embu das Artes,Franca,Guarujá,Guarulhos,Holambra,Hortolândia,Ilhabela,Indaiatuba,Itanhaém,Itapetininga,Itapeva,Itu,Jacareí,Jaú,Jundiaí,Limeira,Marília,Mauá,Mogi das Cruzes,Mongaguá,Olímpia,Osasco,Ourinhos,Peruíbe,Pindamonhangaba,Piracicaba,Praia Grande,Presidente Prudente,Registro,Ribeirão Preto,Rio Claro,Santo André,Santos,São Bernardo do Campo,São Caetano do Sul,São Carlos,São José do Rio Preto,São José dos Campos,São Sebastião,São Vicente,Serra Negra,Sorocaba,Sumaré,Suzano,Taboão da Serra,Tatuí,Taubaté,Ubatuba,Valinhos,Vinhedo,Votuporanga`],[`RJ ES`,`Angra dos Reis,Araruama,Armação dos Búzios,Arraial do Cabo,Barra Mansa,Belford Roxo,Búzios,Cabo Frio,Campos dos Goytacazes,Duque de Caxias,Itaboraí,Itaperuna,Macaé,Maricá,Niterói,Nova Friburgo,Nova Iguaçu,Paraty,Petrópolis,Resende,Rio das Ostras,São Gonçalo,São João de Meriti,Teresópolis,Volta Redonda,Cachoeiro de Itapemirim,Colatina,Guarapari,Linhares,Serra,Vila Velha`],[`MG`,`Araguari,Araxá,Barbacena,Betim,Capitólio,Caratinga,Contagem,Diamantina,Divinópolis,Governador Valadares,Ipatinga,Itabira,Itajubá,Juiz de Fora,Lavras,Luz,Mariana,Monte Verde,Montes Claros,Muriaé,Ouro Preto,Paracatu,Passa Quatro,Passos,Patos de Minas,Poços de Caldas,Pouso Alegre,São João del Rei,São Lourenço,Sete Lagoas,Teófilo Otoni,Tiradentes,Três Corações,Uberaba,Uberlândia,Varginha,Viçosa`],[`DF GO MT MS`,`Alto Paraíso,Anápolis,Aparecida de Goiânia,Águas Claras,Águas Lindas de Goiás,Bonito,Caldas Novas,Catalão,Cáceres,Corumbá,Dourados,Formosa,Itumbiara,Jataí,Lucas do Rio Verde,Luziânia,Pirenópolis,Ponta Porã,Rio Verde,Rondonópolis,Sinop,Sorriso,Taguatinga,Três Lagoas,Várzea Grande`],[`BA SE AL PE PB RN CE PI MA`,`Arapiraca,Arraial d’Ajuda,Barreiras,Camaçari,Campina Grande,Caruaru,Caucaia,Chapada Diamantina,Crato,Cumbuco,Eunápolis,Feira de Santana,Fernando de Noronha,Garanhuns,Gravatá,Ilhéus,Imperatriz,Itabuna,Itacaré,Jaboatão dos Guararapes,Jequié,Jericoacoara,Juazeiro,Juazeiro do Norte,Lauro de Freitas,Maragogi,Maracanaú,Mossoró,Olinda,Parnaíba,Parnamirim,Petrolina,Pipa,Porto de Galinhas,Porto Seguro,Sobral,Teixeira de Freitas,Trancoso,Vitória da Conquista`],[`AC AM AP PA RO RR TO`,`Altamira,Ananindeua,Araguaína,Ariquemes,Castanhal,Gurupi,Ji-Paraná,Manacapuru,Marabá,Parauapebas,Santarém,Vilhena`]],hn=new Set([fn,pn,...mn.map(([,e])=>e)].join(`,`).split(`,`).map(i)),gn=new Set([`mariana`,`marilia`,`gaspar`,`colorado`,`santos`]),_n=e=>gn.has(i(e)),vn=Math.max(...[...hn].map(e=>e.split(` `).length)),yn=/^(ir|vou|vamos|vai|iamos|chegar|chego|chegamos|voltar|volto|levar)$/,bn=/^(km|quilometros?|longe|perto|distancia|saudades?|rumo|sentido|centro)$/,xn=/^(?:|(?:por favor|de carro|fica|eh|esta|dah|vai|no|na|nesse|amanha|hoje|me leva)(?: .*)?)$/;function Sn(e,t){var n,r;let[i,a]=[((n=e[t-1])==null?void 0:n.plain)??``,((r=e[t-2])==null?void 0:r.plain)??``];if(t===0){let t=Cn(e,0);return(t>1||t===1&&e.length>1&&!/^(natal|serra|penha|formosa)$/.test(e[0].plain))&&xn.test(e.slice(t).map(e=>e.plain).join(` `))?t:0}return!/^(pra|pro|para|ate|em|rumo|sentido)$/.test(i)&&!(i===`a`&&yn.test(a))&&!(i===`de`&&bn.test(a))?0:Cn(e,t)}function Cn(e,t){for(let n=Math.min(vn,e.length-t);n>0;n--){let r=e.slice(t,t+n).map(e=>e.plain).join(` `);if(hn.has(r)&&!gn.has(r))return n}return 0}function wn(e){let t=mn.findIndex(([t])=>e&&t.split(` `).includes(e)),n=e=>Math.abs(e-t),r=mn.map(([,e],t)=>({names:e,at:t})).sort((e,r)=>t<0?0:n(e.at)-n(r.at)),[i,...a]=t<0?[{names:fn},...r]:r;return[...new Set([i.names,fn,pn,...a.map(({names:e})=>e)].join(`,`).split(`,`))]}var Tn={fuel:`posto postos banheiro banheiros toalete sanitario calibrador`,restaurant:`restaurante restaurantes lanchonete lanchonetes pizzaria pizzarias churrascaria churrascarias hamburgueria lanche rodizio lancheria pastelaria esfiharia buffet cantina`,cafe:`cafe cafeteria padaria padarias panificadora cafezinho confeitaria`,pharmacy:`farmacia farmacias drogaria remedio remedios`,hospital:`hospital hospitais upa`,hotel:`hotel hoteis pousada pousadas motel hospedagem hostel`,supermarket:`mercado mercados supermercado supermercados mercadinho hipermercado mercearia`,mechanic:`mecanico mecanica oficina oficinas guincho alinhamento balanceamento`,tyres:`borracharia borracharias borracheiro furou furei furado estourou`,parking:`estacionamento estacionamentos estacionar estaciono estacione vaga vagas`,bank:`banco bancos caixa eletronico sacar saque`},En={fuel:`shell ipiranga petrobras`,restaurant:`mcdonalds mcdonald mequi habibs bobs subway outback giraffas madero burger graal`,cafe:`starbucks`,pharmacy:`panvel nissei drogasil`,supermarket:`carrefour atacadao assai muffato condor`,bank:`itau bradesco santander sicredi sicoob`},er=new Map,tr=new Set;for(let[e,t]of Object.entries(Tn))for(let n of t.split(` `))er.set(n,e);for(let[e,t]of Object.entries(En))for(let n of t.split(` `))er.set(n,e),tr.add(n);var nr={"tirar dinheiro":`bank`,"pegar dinheiro":`bank`,"sacar dinheiro":`bank`,"posto de saude":`hospital`,"auto eletrica":`mechanic`,"loja de pneu":`tyres`,"loja de pneus":`tyres`},rr=e=>er.get(e)??nr[e],ir=e=>tr.has(e),ar=()=>er.keys(),or=new Set(`de do da gasolina combustivel mecanica pronto auto center eletronico horas vinte quatro aberto aberta abertos boa bom barato barata simples bonito grande pequeno limpo legal confortavel`.split(` `)),sr={floripa:`Florianópolis`,sampa:`São Paulo`,bh:`Belo Horizonte`,beaga:`Belo Horizonte`,poa:`Porto Alegre`,foz:`Foz do Iguaçu`,jampa:`João Pessoa`},cr=e=>sr[e],lr=new Set([`casa`,`lar`,`casinha`]),ur=new Set([`trabalho`,`servico`,`trampo`,`firma`,`trabalhar`,`escritorio`,`empresa`]),dr=.8,fr=/^(?:(?:ah|bom|olha|eh|e|entao|remi|eu|a gente|acho que|por enquanto|hoje) )*(?:ainda )?(?:nao sei|nao|nao precisa|nao decidi|nao decidimos|nenhum(?: lugar)?|lugar nenhum|a lugar nenhum|sei la|depois eu (?:falo|vejo|digo|te falo)|espera(?: ai| um pouco)?|calma|pode deixar|deixa(?: pra la| assim| quieto)?)(?: (?:ainda|agora|nao|remi|obrigad[oa]|sei|ai|hoje|precisa))*$/,pr=/(?:^|\s)(?:dar uma (?:volta|voltinha|rodada)|passear|sem (?:destino|rumo)|(?:rodar|andar) por ai)(?: (?:por ai|de carro|(?:na|pela) cidade|rapidinho))?$/,mr=/^(?:(?:ah|bom|olha|eh|e|entao|oi|remi|hoje|agora|primeiro|sim|isso|eu|nos|a gente|acho que|pode ser|direto|de volta)\s+)+/,hr=/^(?:(?:eu |a gente |nos )?(?:quero|queria|preciso|precisamos|tenho que|temos que|tem que|gostaria de|vamos|vou|vai|estou|estamos|to|tamo|ta|esta|bora|partiu|simbora|toca|segue|me leva|nos leva|leva a gente|leva|ir|indo|rota|navegar|navega|passar|passa|parar|voltar|viajar|dar uma passada|dar um pulo)\s+)+/,gr=/^(?:(?:direto |la )?(?:pr[ao]s?|para(?: [ao]s?)?|ate(?: [ao]s?)?|aos?|as?|n[ao]s?|em|num|numa|rumo a|sentido)\s+)/,_r=/^(?:tras|frente|la|ca|ai|ali|aqui|dentro|fora|cima|baixo|o? ?lado|mim|ti|voce|voces|ele|ela|eles|elas|gente|que|quem|quando|depois|amanha|hoje|agora|sempre|isso|isto|com|de|nao|tudo|nada|um pouco|cama|banho|banheiro|fazer xixi|embora(?! pra | para )|meio|porta malas?|beber|verdade|serio|segunda|terca|quarta|quinta|sexta|sabado|domingo|consulta|reuniao|prova|aula)(?:\s|$)/,vr=/^(?:minha |meu |a |o )?(?:mae|pai|filh[oa]s?|criancas?|nene|bebe|todo mundo)$/,yr=new Set([`vitoria`,`mariana`,`marilia`]),br=/(?:^|\s)(?:amanha|ontem|outro dia|mais tarde|(?:semana|mes|ano) que vem)(?:\s|$)/,xr=new Set(`rua avenida av praca travessa alameda rodovia estrada br centro bairro vila jardim parque shopping hotel pousada escola colegio creche faculdade universidade igreja catedral santuario praia lagoa cachoeira represa aeroporto rodoviaria terminal estacao porto estadio arena museu teatro cinema feira loja predio condominio chacara sitio fazenda clube academia clinica consultorio laboratorio prefeitura forum cartorio detran correio correios delegacia zoologico casa cidade padaria lanchonete salao barbearia`.split(` `)),Sr=/\s(?:parana|santa catarina|sao paulo|rio grande do sul|minas gerais|rio de janeiro|bahia|goias|pr|sc|sp|rs|mg|rj|ba|go)$/,Cr=/\s(?:por favor|remi|mesmo|agora|hoje|entao|ne|ta|obrigad[oa])$/,wr=e=>{let t=e;for(;Cr.test(t);)t=t.replace(Cr,``);return t};function Tr(e,t,n){let r=wr(i(e)).replace(mr,``),a=r.replace(hr,``),o=a.replace(gr,``);if(o===``||br.test(r)||_r.test(o)||/\s(?:de tras|da frente)$/.test(o)||vr.test(o)&&!n.some(e=>i(e)===o))return!1;if(a!==r&&(t.saved||t.category)||/^(?:pr[ao]s?|para|ate|aos?|rumo|sentido|direto)\s/.test(a)||a!==r&&o!==a)return!0;let s=o.replace(/^(?:o|a|os|as|um|uma)\s+/,``),c=s.replace(Sr,``);if(hn.has(c)&&!yr.has(c)||n.some(e=>i(e)===s||i(e)===c))return!0;let[l,...u]=s.split(` `);return t.saved&&u.length>0?!1:(xr.has(l)||lr.has(l)||ur.has(l)||rr(l)!==void 0)&&u.length<=7&&!/\s(?:ta|tava|esta|estava|foi|eh|era|tem|tinha|ficou|vai|fica|ligou|ve|gente|eu|ele|ela)\s/.test(` ${u.join(` `)} `)}var Er=({id:e})=>/^(?:chat|unknown|off-topic|answer\.|remi\.(?:bye|voice))/.test(e);function ei(e,t,n){let r=e=>e.id===`nav.go`||e.id===`nav.nearby`?e.place:null,a=wr(i(e.text));if(fr.test(a)||pr.test(a))return{intent:{id:`answer.no`},score:1,text:e.text};if(/(?:^|\s)(?:pr[ao]\s(?:tras|frente|la|ca)|(?:ir|vou|vai|vem|senta|fica) no meio)$/.test(a))return null;for(let i of[e,t]){let e=i.intent.id===`answer.free`?i.intent.intent:i.intent,t=e?r(e):null;if(t&&F(i)&&Tr(i.text,t,n))return i}return!Er(t.intent)&&!r(t.intent)&&F(t)&&t.score>=dr?t:null}var ti=({id:e})=>e.startsWith(`music.`)||e.startsWith(`volume.`)||e.startsWith(`video.`),ni=.85,ri=new Set([`remi.stop`,`remi.bye`]),ii=.8,ai=/^(?:music\.(?!play)|volume\.|nav\.(?:go|nearby)|screen\.back)/,oi=/(?:^|\s)(?:toc(?:a|ar|que)|ouvir|musicas?|som|volume|album|playlist|videos?|clipes?|tela|rota|gps|naveg\S*|leva\S*|procur\S*|mais proxim[oa]s?|perto)(?:\s|$)/,si=/^(?:(?:a|as|o|uma|umas) )?(?:musicas?|som)$|(?:^| )(?:ta|esta|tava|estava) tocando(?: |$)|(?:^| )(?:tocando|tocou|passou) n[oa] |^no radio$/,ci=/^(?:(?:o|oh|ei|oi|olha) )?(?:mae|mamae|pai|papai|filh[oa]|filhao|filhinh[oa]|amor|mozao|querid[oa]|vovo|titi[oa]|tia|tio|criancas?|alo)(?: (?!remi)|$)/,li=e=>Er(e)||un(e)||e.id.startsWith(`remi.`);function ui({intent:e,score:t,text:n,also:r}){if(t<ii||li(e)||r&&li(r))return!1;let a=i(n);return oi.test(a)||!ai.test(e.id)&&a.split(` `).length>2}function di(e,t,n){let{intent:r,score:a}=e;return n!==`talk`&&r.id===`music.play`&&!r.query&&si.test(i(e.text))||n!==`talk`&&ci.test(i(e.text))?{kind:`ignore`}:n===`sound`?(ti(r)||ri.has(r.id))&&a>=ni?{kind:`act`,intent:r}:{kind:`ignore`}:n===`maybe`&&!ui(e)||n!==`talk`&&(r.id===`off-topic`||!F(e))?{kind:`ignore`}:r.id===`unknown`?{kind:`misheard`}:r.id===`off-topic`?{kind:`reply`,reply:_i(r.about,t)}:r.id.startsWith(`answer.`)?F(e)?fi(e,t.expecting):{kind:`misheard`}:F(e)?r.id===`remi.repeat`?{kind:`repeat`}:{kind:`act`,intent:r,also:e.also}:gi(e)}function fi({intent:e,text:t,also:n},r){if(!r)return{kind:`misheard`};if(e.id===`answer.no`)return r.kind===`confirm`&&r.no?{kind:`act`,intent:r.no,choice:r.choice,also:n}:n?{kind:`act`,intent:n}:{kind:`reply`,reply:{outcome:`answer`,say:P(r.kind===`fill`&&r.intent.id===`nav.go`?pr.test(i(t))?`justDriving`:`noDestination`:`leftAsIs`)}};if(e.id===`answer.yes`){if(r.kind===`confirm`)return{kind:`act`,intent:r.yes,choice:r.choice,confirmed:!0,also:n};if(r.kind===`choose`&&r.options.length===1)return{...pi(r.options[0]),also:n}}if(e.id===`answer.pick`&&r.kind===`choose`){let t=mi(e,r.options);if(t)return{...pi(t),also:n}}return e.id===`answer.free`&&e.intent?{kind:`act`,intent:e.intent,also:n}:r.kind===`choose`?{kind:`reply`,reply:{outcome:`ask`,say:P(`notAnOption`),expect:r}}:{kind:`misheard`}}var pi=e=>({kind:`act`,intent:e.intent,choice:e,confirmed:!0});function mi({index:e,text:t},n){if(e!==null)return n[e<0?n.length+e:e];let r=i(t??``);return r===`mais recente`?n[0]:n.find(({label:e,detail:t})=>r!==``&&i(`${e} ${t??``}`).includes(r))}var hi=e=>{let t=e.replace(/^que eu /,``).replace(/^saber /,``);return t.charAt(0).toUpperCase()+t.slice(1)};function gi({intent:e,runnerUp:t}){let n=xt(e);if(!n)return{kind:`misheard`};let r=t?xt(t):null;if(t&&r&&r!==n){let i=[e,t].map((e,t)=>({id:`duvida-${t}`,label:hi(t===0?n:r),intent:e}));return{kind:`reply`,reply:{outcome:`ask`,say:P(`confirmBetween`,{desejo:n,outro:r}),expect:{kind:`choose`,options:i}}}}return{kind:`reply`,reply:{outcome:`ask`,say:P(`confirm`,{desejo:n}),expect:{kind:`confirm`,yes:e}}}}function _i(e,{driving:t,playing:n}){if(e)return{outcome:`refused`,say:P(e===`phone`?`offTopicPhone`:`offTopicCar`,{},t)};let r=P(`offTopic`,{},t);if(t)return{outcome:`refused`,say:r};let i=[[`offerHelp`,{id:`remi.help`}],[`offerWeather`,{id:`weather`,when:{kind:`day`,days:0},aspect:`general`,place:null}]];n||i.push([`offerMusic`,{id:`music.play`,query:null}]);let[a,o]=i[Math.floor(Math.random()*i.length)];return{outcome:`refused`,say:rn(r,P(a)),expect:{kind:`confirm`,yes:o}}}var vi={nav:25e3,weather:15e3,"music.play":2e4,video:2e4},yi=8e3,bi=e=>vi[e]??vi[e.split(`.`)[0]]??yi;async function xi(e,{find:t,clock:n}){let{intent:r,context:i,signal:a}=e;if(a.aborted)return null;let o=new AbortController,s=()=>void 0,c=new Promise(e=>s=e),l=()=>s(`cancelled`);a.addEventListener(`abort`,l);let u=n.after(bi(r.id),()=>s(`late`)),d=(async()=>{let n=await t(r.id);return n?n({...e,signal:o.signal}):{outcome:`unavailable`,say:P(`cannotYet`,{},i.driving)}})().catch(e=>(o.signal.aborted||console.warn(`[remi] falha ao atender`,r.id,e),{outcome:`failed`,say:P(`broke`,{},i.driving)})),f=await Promise.race([d,c]);return u(),a.removeEventListener(`abort`,l),typeof f==`object`?a.aborted?null:f:(o.abort(),f===`late`?{outcome:`failed`,say:P(`tooLong`,{},i.driving)}:null)}var Si=8e3,Ci=1300,wi=3,Ti=2,Ei=3,ea=2,ta=``,na=be(l),ra=class{constructor(e,t,n){this.teaching={step:1,heard:null,result:null},this.found=[],this.misses=0,this.silences=0,this.unclear=!1,this.stopPause=()=>void 0,this.settings=e,this.clock=t,this.host=n,this.list=be(e.callAs)}next(){this.list=be(this.settings.callAs),this.unclear=!1,this.tell({step:this.found.length+1,heard:null}),this.host.hear(Si)}read(e){let{sensitivity:t,callAs:n}=this.settings;if(this.list!==na){let r=xe(e,t,null,n);return!r||r.certainty===`faint`?(this.list=na,`again`):(this.understood(ta),`done`)}if(this.list=be(n),e.length===0)return this.unclear=!0,`nothing`;let r=xe(e,`loose`,null,l);return r&&r.certainty!==`faint`?this.understood(r.word):this.missed(),`done`}silence(){if(this.unclear||this.agreed)return this.missed();this.silences++,this.silences===ea?this.tell({heard:!1,result:`silence`}):this.pause(!1)}close(){this.stopPause()}understood(e){this.silences=0,this.found.push(e),this.times(ta)>=wi?this.tell({heard:!0,result:`already`}):this.found.length>wi||this.found.length===wi&&this.agreed?this.conclude(!0):this.pause(!0)}missed(){this.silences=0,this.misses++,this.agreed||this.misses===Ei?this.conclude(!1):this.pause(!1)}times(e){return this.found.filter(t=>t===e).length}get agreed(){return this.found.find(e=>e!==ta&&this.times(e)>=Ti)}conclude(e){let{agreed:t}=this;t?this.tell({heard:e,result:`learned`},_([t,...this.settings.callAs])):this.tell({heard:e,result:`failed`})}pause(e){this.tell({heard:e}),this.stopPause=this.clock.after(Ci,()=>this.next())}tell(e,t){this.teaching={...this.teaching,...e},this.host.tell(this.teaching,t)}},ia=250,aa=220,oa=300+aa,sa=oa+100,ca=8,la=class{constructor(e,t){this.voice=null,this.beganAt=-1/0,this.quietAt=-1/0,this.named=!1,this.deciding=null,this.doubtful=-1/0,this.clock=e,this.settle=t}onVoice(e,t){this.voice=e?{atMs:t,at:this.clock.now()}:null,e?this.beganAt=t:this.quietAt=t,e?this.decide(!0):this.named&&this.settle(t)}onText(e,t){this.named=e,e&&this.settle(this.voice?t+ia:t)}whetherMore(e,t,n){this.drop();let r=this.clock.now()-(t-e),i=(e,t)=>{this.deciding={then:n,stop:this.clock.after(r+e-this.clock.now(),t)}};i(oa,()=>{this.voice?this.decide(!0):i(sa,()=>this.decide(!1))}),this.wentOn(e)&&this.decide(!0)}get undecided(){return this.deciding!==null}wentOn(e){return this.voice?this.voice.atMs>e:this.spokeAfter(e)}spokeAfter(e){return this.quietAt-e>aa}beganAfter(e){return this.beganAt>=e}get upTo(){return this.voice?this.voice.atMs+this.clock.now()-this.voice.at:this.quietAt===-1/0?null:this.quietAt+300}again({start:e,end:t}){let n=e-this.doubtful;return this.doubtful=t,n>0&&n<ca}restart(e=!1){this.drop(),this.named=!1,e||(this.doubtful=-1/0)}reset(){this.voice=null,this.beganAt=this.quietAt=-1/0,this.restart()}decide(e){let{deciding:t}=this;this.drop(),t==null||t.then(e)}drop(){var e;(e=this.deciding)==null||e.stop(),this.deciding=null}},ua={now:()=>performance.now(),after:(e,t)=>{let n=setTimeout(t,Math.max(0,e));return()=>clearTimeout(n)}},da=700,fa=1200,pa=1050,ma=2200,ha=1800,ga=1e4,_a=2500,va=700,ya=1200,ba=3e3,xa=e=>new Set(e.split(` `)),Sa=xa(`o a os as um uma de do da dos das no na nos nas em pra pro por com sem até e ou que qual quais como quanto quanta quantos quantas quando onde me meu minha seu sua toca tocar toque coloca colocar coloque bota botar põe pôr abre abrir abra leva levar leve procura procurar mostra mostrar liga ligar desliga desligar aumenta aumentar diminui troca trocar muda mudar quero queria ao aos à às`),Ca=xa(`ir vai vamos música músicas banda cantor cantora álbum disco cidade rua avenida posto aplicativo tela tema perto antes depois mais menos`);function wa(e,t){if(e===``&&!t)return pa;let n=e.lastIndexOf(` `),r=e.slice(n+1).toLowerCase();return Sa.has(r)||r===`para`&&n>0?ma:Ca.has(r)?t?fa:ha:t?da:fa}var Ta=class{constructor(e){this.deadline=0,this.timers=new Map,this.text=``,this.known=!1,this.onlyCalled=!1,this.talkingSince=null,this.quietSince=null,this.ended=!1,this.noWordsMs=_a,this.paced=!1,this.deps=e,this.wait(e.waitMs)}wait(e){this.deadline=this.deps.clock.now()+e,this.set(`wait`,e,()=>this.late())}get left(){return this.deadline-this.deps.clock.now()}voice(e){this.ended||e===(this.talkingSince!==null)||(e?(this.talkingSince=this.deps.clock.now(),this.quietSince=null,this.drop(`quiet`),this.timers.has(`longest`)||this.set(`longest`,ga,()=>this.end(`spoken`))):(this.talkingSince=null,this.quietSince=this.deps.clock.now()-300,this.waitQuiet()))}heard(e,t,n=!1){this.ended||e===this.text&&t===this.known&&n===this.onlyCalled||(this.text=e,this.known=t,this.onlyCalled=n,this.quietSince!==null&&this.waitQuiet(),(e!==``||n)&&this.set(`words`,n?ya:this.noWordsMs,()=>this.end(`spoken`)))}pace(e){this.ended||(this.noWordsMs=Math.max(_a,e+va),!this.paced&&!this.onlyCalled&&this.timers.has(`words`)&&this.set(`words`,this.noWordsMs,()=>this.end(`spoken`)),this.paced=!0)}close(){this.ended=!0;for(let e of this.timers.values())e();this.timers.clear()}late(){let{talkingSince:e}=this;if(e===null)this.quietSince===null&&this.end(`silence`);else if(this.text===``&&!this.onlyCalled){let t=this.deps.clock.now()-e;t>=ba?this.end(`spoken`):this.set(`wait`,ba-t,()=>this.late())}}waitQuiet(){this.set(`quiet`,(this.quietSince??0)+wa(this.text,this.known)-this.deps.clock.now(),()=>this.end(`spoken`))}end(e){this.close(),this.deps.onEnd(e)}set(e,t,n){this.drop(e),this.timers.set(e,this.deps.clock.after(t,n))}drop(e){var t;(t=this.timers.get(e))==null||t(),this.timers.delete(e)}},Ea={óptimo:`ótimo`,óptima:`ótima`,excepto:`exceto`,assumpção:`assunção`,eléctrico:`elétrico`,eléctrica:`elétrica`,telemóvel:`celular`,ecrã:`tela`,gp:`gps`,gpé:`gps`,gpê:`gps`,gpes:`gps`},eo=/^(abje|artefa|cole|conta|contra|corre|diale|dire|ere|extra|fa|fra|infra|inje|insurre|ja|proje|re|retra|se|subse|ta|te)c(?=ç|t[oa]s?$)/;function to(e){return Ea[e]??e.replace(eo,`$1`).replace(/ü/g,`u`).replace(/éi(?=[ac])/g,`ei`).replace(/ói(?=[ac])/g,`oi`).replace(/ôo/g,`oo`).replace(/êe(?=m$)/,`ee`).replace(/é(?=[mn][aeiou])/g,`ê`).replace(/ó(?=[mn][aeiou])/g,`ô`)}var no=class{constructor(e=[]){this.byFirst=new Map;for(let[t,n]of e){let e=t.split(` `),r=this.byFirst.get(e[0]);r?r.push({words:e,real:n}):this.byFirst.set(e[0],[{words:e,real:n}])}for(let e of this.byFirst.values())e.sort((e,t)=>t.words.length-e.words.length)}restore(e,t=!1){let n=e.split(` `).filter(e=>e!==``&&e!==`[unk]`),r=[];for(let e=0;e<n.length;){let i=this.byFirst.get(n[e]),a=i==null?void 0:i.find(t=>t.words.every((t,r)=>n[e+r]===t)),o=n.length-e,s=t&&(i==null?void 0:i.some(t=>t.words.length>o&&t.real.split(` `).length<t.words.length&&n.slice(e).every((e,n)=>t.words[n]===e)));if(!a&&s)break;r.push(a?a.real:to(n[e])),e+=a?a.words.length:1}return r.join(` `)}},ro=`[unk]`,io=.4,ao=.9,oo=.6,so=.75,co=e=>e.toLowerCase().normalize(`NFD`).replace(/[^a-z0-9]/g,``).replace(/(.)\1+/g,`$1`),lo=class{constructor({commands:e,back:t}={commands:[],back:[]}){this.names=new no(t),this.safeNames=new no(t.filter(([e,t])=>e.includes(` `)||co(e)===co(t))),this.lines=new Set(e)}partial(e,t){let n=uo(e),r=this.lines.has(n||e),i=this.names.restore(e,!0),a=this.safeNames.restore(t,!0),o=(n===``||!r)&&a.split(` `).length>i.split(` `).length*1.5,s=uo(i===``||o?a:i);return{text:s,known:r,onlyCalled:e!==``&&n===``&&s===``}}isCall(e){let t=this.names.restore(e.text);return t!==``&&uo(t)===``}final(e,t){let n=[],r=(e,t,r,i=1)=>{let a=uo(r.restore(e.text));if(a===``||n.some(e=>e.text.toLowerCase()===a.toLowerCase()))return;let o=fo(e.words);n.push({text:a,source:t,confidence:o===null?null:Math.min(o,i)})};if((t==null?void 0:t.text)===``&&(fo(e.words)??0)<so)return[];let i=!t&&!this.lines.has(uo(e.text))&&e.words.some(e=>e.conf<ao);return r(e,`domain`,this.names,i?oo:1),t&&r(t,`open`,this.safeNames),po(e.words)>io?n.reverse():n}},uo=e=>e.replace(/^(?:(?:(?:ei|e|aí|oi|olá|fala|ô|o|ok|opa)\s+){0,2}r[ée]m[ie](?=\s|$)\s*)+/i,``);function fo(e){return e.length===0?null:e.reduce((e,t)=>e+(t.word===ro?0:t.conf),0)/e.length}function po(e){let t=e=>e.reduce((e,t)=>e+t.end-t.start,0),n=t(e);return n>0?t(e.filter(e=>e.word===ro))/n:0}var mo=3e3,ho=500,go=300,_o=500,vo=250,yo=1200,bo=500,xo=3e3,So=1e4,Co=400,wo=8e3,To=.95,Eo=4,es=12e4,ts=24e4,ns=6e4,rs=class{constructor(e,t,n=ua){this.listeners=new Set,this.settings=null,this.engineState=`off`,this.progress=null,this.error=null,this.status={phase:`off`,progress:null,error:null},this.onReady=[],this.slowTimes=0,this.slowRest=es,this.restMinutes=0,this.names=null,this.namesAsked=!1,this.commands=[],this.text=new lo,this.lesson=null,this.testing=!1,this.listening=null,this.wanted=null,this.lastRead=null,this.maybeFrom=null,this.spoken=null,this.spokenBefore=``,this.quietSince=-1/0,this.stopUnclaimed=null,this.stopCut=null,this.stopEcho=null,this.stopResult=null,this.stopLinger=null,this.stopRest=null,this.id=e.id,this.engine=e,this.maker=t,this.clock=n,this.call=new la(n,t=>{this.listening||e.settle(t)}),e.subscribe(e=>this.onEngine(e))}getStatus(){return this.status}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}start(e){return this.slowRest=es,this.begin(e)}begin(e){this.dropRest();let t=this.settings;return this.settings=e,this.slowTimes=0,this.error&&(this.error=null,this.engineState===`error`&&(this.engineState=`off`)),t&&(t.wakeWord!==e.wakeWord||t.callAs!==e.callAs)&&this.renew(`call`),e.wakeWord||this.testing?this.openEngine():!this.listening&&!this.wanted&&this.closeEngine(),this.publish(),this.engineState===`preparing`?new Promise(e=>this.onReady.push(e)):Promise.resolve()}stop(){this.settings=null,this.testing=!1,this.error=null,this.dropRest(),this.closeAll(),this.closeEngine(),this.maker.close(),this.namesAsked=!1,this.publish()}listen(e){if(!this.settings)return;this.endLesson(),this.dropLinger(),e.afterCall&&this.maybeFrom!==null&&this.openUnclaimed(this.maybeFrom,!0);let t=this.listening;e.afterCall&&t&&!t.claimed?this.claim(t,e.waitMs):this.want(e.waitMs,e.goOn&&this.lastRead&&this.clock.now()<this.lastRead.until?this.lastRead.atMs:null),this.publish()}test(e){this.settings&&e!==this.testing&&(this.testing=e,this.settings.wakeWord||this.renew(`call`),e?this.openEngine():this.linger(),this.publish())}teach(){this.settings&&(this.endLesson(),this.dropLinger(),this.lesson=new ra(this.settings,this.clock,{hear:e=>{this.renew(`commands`),this.want(e),this.publish()},tell:(e,t)=>{e.result!==null&&this.closeLesson(),this.emit({type:`teaching`,teaching:e,...t&&{callAs:t}})}}),this.lesson.next())}cancel(){this.endLesson(),this.wanted=null,this.dropListening(),this.engineState===`preparing`&&!this.attentive&&this.closeEngine(),this.linger(),this.publish()}setSpeaking(e){if(e!==null){var t;this.spoken=this.spokenBefore=e,(t=this.stopEcho)==null||t.call(this),this.stopEcho=null,this.forgetRead();let{listening:n}=this;n&&!n.claimed&&this.call.undecided?this.calledOver():this.stopCut||this.holdForSpeech()}else if(this.spoken!==null){var n;this.spoken=null,this.quietSince=this.clock.now(),(n=this.stopCut)==null||n.call(this),this.stopCut=null,this.openWanted()}this.publish()}setLexicon(e,t){this.names={lexicon:e,phrases:t},this.namesAsked=!1,this.engineState!==`off`&&this.askNames()}get attentive(){return this.settings!==null&&(this.settings.wakeWord||this.testing)}lists(){var e;return{call:this.settings&&this.attentive?be(this.settings.callAs):[],commands:((e=this.lesson)==null?void 0:e.list)??this.commands}}renew(e){this.engineState!==`off`&&this.engine.setLists({[e]:this.lists()[e]})}openEngine(){this.engineState!==`on`&&this.engineState!==`preparing`&&(this.engineState=`preparing`,this.progress=null,this.error!==`too-slow`&&(this.error=null),this.engine.start(this.lists()),this.askNames())}closeEngine(){this.dropLinger(),this.settled(),this.engineState!==`off`&&(this.engineState=`off`,this.call.reset(),this.engine.stop())}askNames(){if(!this.names||this.namesAsked)return;this.namesAsked=!0;let{names:e}=this;this.maker.make(e.lexicon,e.phrases,t=>{this.names===e&&this.setList(t)})}setList(e){this.commands=e.commands,this.text=new lo(e),this.lesson||this.renew(`commands`)}onEngine(e){if(this.engineState!==`off`)switch(e.type){case`state`:this.onState(e);break;case`speech`:this.onVoice(e.on,e.atMs);break;case`call`:this.onCallText(e);break;case`level`:var t;(t=this.listening)!=null&&t.claimed&&this.emit(e);break;case`partial`:this.onPartial(e);break;case`result`:this.onResult(e);break;case`load`:this.onLoad(e.ratio)}}onState({state:e,progress:t,error:n}){e!==`off`&&(this.engineState=e,this.progress=t,e===`error`?(this.error=n??`failed`,this.commands.length===0&&(this.namesAsked=!1),this.closeAll()):this.error!==`too-slow`&&(this.error=null),e===`on`?(this.openWanted(),this.linger()):(this.call.reset(),this.forgetRead(),this.listening&&this.suspend()),this.publish(),e!==`preparing`&&this.settled())}settled(){for(let e of this.onReady.splice(0))e()}onLoad(e){if(this.id===`native`)return;this.slowTimes=e>To?this.slowTimes+1:0;let{settings:t}=this;this.slowTimes<Eo||!(t!=null&&t.wakeWord)||this.listening||this.wanted||this.lesson||this.testing||(this.settings={...t,wakeWord:!1},this.closeEngine(),this.error=`too-slow`,this.rest(t,this.slowRest),this.slowRest=Math.min(this.slowRest*2,ts))}rest(e,t){this.restMinutes=Math.ceil(t/ns),this.publish(),this.stopRest=this.clock.after(Math.min(t,ns),()=>t>ns?this.rest(e,t-ns):void this.begin(e))}dropRest(){var e;(e=this.stopRest)==null||e.call(this),this.stopRest=null}linger(){this.dropLinger(),this.attentive||this.engineState!==`on`||this.listening||this.wanted||(this.stopLinger=this.clock.after(wo,()=>{this.spoken===null?this.closeEngine():this.linger(),this.publish()}))}dropLinger(){var e;(e=this.stopLinger)==null||e.call(this),this.stopLinger=null}onVoice(e,t){let{listening:n}=this;n&&(n.window.voice(e),e&&(n.voiceAt||(n.voiceAt=t)),n.claimed&&this.emit({type:`voice`,on:e})),this.call.onVoice(e,t)}onCallText({final:e,heard:t,atMs:n,nowMs:r}){let{settings:i}=this;if(!i||(this.call.onText(!e&&_e(t.text,i.callAs),n),!e||!this.attentive||this.lesson||this.listening&&this.spoken===null))return;let a=this.spoken??(this.clock.now()-(r-n)-this.quietSince<yo?this.spokenBefore:null),o=ve(t.words,i.sensitivity,a,i.callAs);if(typeof o==`string`)return this.judged(t,`refused`,o);let s=Math.round(o.end*1e3);if(o.certainty===`sure`||this.call.again(o))return this.judged(t,`accepted`,o.certainty===`sure`?`called`:`again`),this.testing?void 0:this.onCalled(s,r);let c=o.certainty===`faint`;c&&this.judged(t,`doubtful`,`faint`),this.call.whetherMore(s,r,e=>{if(c)return e?void 0:this.onMaybe(null);this.judged(t,e?`doubtful`:`accepted`,e?`kept-talking`:`called`),e?o.likely&&this.onMaybe(s):this.onQuietCall(s)})}judged({words:e},t,n){if(e.length===0)return;let r=e=>{var t;return _e(e,(t=this.settings)==null?void 0:t.callAs)},i=e.filter(({word:e})=>r(e)),a=i.length>0?Math.max(...i.map(({conf:e})=>e)):null;this.emit({type:`judged`,call:{words:e.map(({word:e})=>r(e)?Se:e),confidence:a,verdict:t,why:n}})}onMaybe(e){this.testing||this.listening||this.wanted||this.spoken!==null||(this.maybeFrom=e,this.emit({type:`maybe`,kept:e!==null}),this.maybeFrom=null)}onQuietCall(e){this.testing||this.listening||this.spoken!==null||(this.wanted=null,this.openUnclaimed(e),this.announce(!1))}onCalled(e,t){this.emit({type:`name`}),this.wanted=null,this.dropListening(),this.openUnclaimed(e),this.spoken===null?this.call.whetherMore(e,t,e=>this.announce(e)):this.calledOver()}calledOver(){var e;this.call.restart(),(e=this.stopCut)==null||e.call(this),this.stopCut=this.clock.after(ho,()=>{this.stopCut=null,this.holdForSpeech(),this.publish()}),this.announce(!0)}calledAgain(e,t){this.openUnclaimed(t?e:null),this.spoken===null?this.announce(t&&this.call.wentOn(e)):this.calledOver(),this.publish()}announce(e){var t;(t=this.stopUnclaimed)==null||t.call(this),this.stopUnclaimed=this.clock.after(mo,()=>this.dropListening()),this.emit({type:`called`,more:e})}endLesson(){this.lesson&&(this.dropListening(),this.closeLesson(),this.emit({type:`teaching`,teaching:null}))}closeLesson(){var e;(e=this.lesson)==null||e.close(),this.lesson=null,this.wanted=null,this.renew(`commands`),this.linger(),this.publish()}reread(e,t){this.openWindow(t,Math.max(0,e-Co),!0),this.finish(),this.publish()}want(e,t=null){this.dropListening(),this.wanted={waitMs:e,fromMs:t,doubtful:!1},this.engineState===`on`?this.openWanted():this.openEngine()}claim(e,t){var n;if(this.call.restart(e.doubtful),(n=this.stopUnclaimed)==null||n.call(this),this.stopUnclaimed=null,e.claimed=!0,e.waitMs=t,e.over)return this.finish();e.window.wait(t),this.call.voice&&this.emit({type:`voice`,on:!0}),this.showPartial(e)}openWanted(){if(!this.wanted||this.spoken!==null||this.engineState!==`on`)return;let e=this.clock.now(),t=go-(e-this.quietSince);if(t>0){var n;(n=this.stopEcho)==null||n.call(this),this.stopEcho=this.clock.after(t,()=>{this.stopEcho=null,this.openWanted(),this.publish()});return}let{waitMs:r,fromMs:i,doubtful:a}=this.wanted,{voice:o}=this.call,s=o&&o.at>Math.max(this.quietSince,e-_o)-_o;this.wanted=null,this.openWindow(r,i??(s?Math.max(0,o.atMs-vo):null),!0,a)}openUnclaimed(e,t=!1){this.openWindow(2*mo,e,!1,t)}openWindow(e,t,n,r=!1){this.dropLinger(),this.lastRead=null;let i=new Ta({clock:this.clock,waitMs:e,onEnd:e=>this.onWindowEnd(e)}),{voice:a}=this.call,o=t!==null&&(this.call.spokeAfter(t)||n&&this.call.beganAfter(t));this.listening={window:i,waitMs:e,claimed:n,over:!1,closing:!1,readTo:null,doubtful:r,voiceAt:a||o?t??(a==null?void 0:a.atMs)??0:0,domain:``,open:``,shown:``},this.engine.listen(t),(a||o)&&i.voice(!0),!a&&o&&i.voice(!1),a&&n&&this.emit({type:`voice`,on:!0})}onWindowEnd(e){let{listening:t}=this;t&&(t.claimed?e===`spoken`?this.finish():this.endInSilence():t.over=!0)}finish(){let{listening:e}=this;e&&(e.closing=!0,e.readTo=this.spoken===null?this.call.upTo:null,e.window.close(),this.engine.finish(!0),this.stopResult=this.clock.after(So,()=>this.endInSilence()))}endInSilence(){if(this.dropListening(),!this.lesson)return this.ended({type:`silence`});this.lesson.silence(),this.publish()}ended(e){this.emit(e),this.linger(),this.publish()}onPartial({text:e,source:t,nextMs:n}){let{listening:r}=this;if(!r||r.closing)return;r[t]=e,n!==void 0&&r.window.pace(n);let i=this.text.partial(r.domain,r.open);r.window.heard(i.text,i.known,i.onlyCalled),this.showPartial(r)}showPartial(e){let{text:t}=this.text.partial(e.domain,e.open);e.claimed&&!this.lesson&&t!==``&&t!==e.shown&&(e.shown=t,this.emit({type:`partial`,text:t}))}onResult({domain:e,open:t}){let{listening:n,lesson:r,settings:i}=this;if(!(n!=null&&n.closing)||!i)return;let{readTo:a,doubtful:o}=n,{left:s}=n.window;if(this.forgetListening(),r){let t=r.read(e.words);if(t===`done`)return this.publish();if(this.renew(`commands`),t===`again`)return this.reread(n.voiceAt,s)}else{let n=xe(e.words,i.sensitivity,null,i.callAs);if(n&&this.text.isCall(e)){let t=e.words.reduce((e,t)=>_e(t.word,i.callAs)?Math.max(e,t.end):e,n.end);return this.calledAgain(Math.round(t*1e3),a!==null)}let r=this.text.final(e,t);if(r.length>0){let t=n!==null&&n.start===e.words[0].start&&(n.certainty===`sure`||this.call.again(n));return this.lastRead=a===null?null:{atMs:a,until:this.clock.now()+xo},this.ended({type:`heard`,hypotheses:r,...t&&{named:t}})}}let c=a!==null&&this.call.beganAfter(a)&&s>-5e3;if(s<bo&&!c)return this.endInSilence();this.wanted={waitMs:this.spoken===null?s:n.waitMs,fromMs:a,doubtful:o},this.openWanted(),this.publish(),this.unsay(n)}holdForSpeech(){let{listening:e}=this;e&&!e.closing&&(e.claimed&&!this.call.voice&&this.text.partial(e.domain,e.open).text!==``?this.finish():this.suspend())}suspend(){let{listening:e}=this;this.dropListening(),e!=null&&e.claimed&&(this.wanted={waitMs:e.waitMs,fromMs:null,doubtful:e.doubtful},this.call.voice?this.emit({type:`partial`,text:``}):this.unsay(e))}unsay({shown:e}){e!==``&&this.emit({type:`partial`,text:``})}forgetRead(){this.lastRead=null,this.wanted&&(this.wanted.fromMs=null),this.listening&&(this.listening.readTo=null)}dropListening(){this.listening&&this.engine.finish(!1),this.forgetListening()}forgetListening(){var e,t,n,r;(e=this.listening)==null||e.window.close(),this.call.restart((t=this.listening)==null?void 0:t.doubtful),this.listening=null,(n=this.stopUnclaimed)==null||n.call(this),(r=this.stopResult)==null||r.call(this),this.stopUnclaimed=this.stopResult=null}closeAll(){var e,t;this.endLesson(),this.dropListening(),this.wanted=null,(e=this.stopEcho)==null||e.call(this),(t=this.stopCut)==null||t.call(this),this.stopEcho=this.stopCut=null}phase(){var e;return this.settings?this.engineState===`error`?`error`:this.engineState===`preparing`?`preparing`:this.spoken!==null&&this.engineState===`on`?`held`:(e=this.listening)!=null&&e.claimed||this.wanted?`listening`:this.settings.wakeWord&&this.engineState===`on`?`waiting`:`ready`:`off`}publish(){var e;let t=this.phase(),n=t===`preparing`?this.progress:null,i=this.error&&{code:this.error,message:r(this.error,this.id,this.restMinutes,this.attentive)},a=this.status;(a.phase!==t||a.progress!==n||((e=a.error)==null?void 0:e.message)!==(i==null?void 0:i.message))&&(this.status={phase:t,progress:n,error:i},this.emit({type:`status`,status:this.status}))}emit(e){for(let t of[...this.listeners])t(e)}},is={audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}},as=16e3,os=class extends Error{constructor(e,t){super(String(t)),this.code=e}};async function ss(){try{return await navigator.mediaDevices.getUserMedia(is)}catch(e){throw new os(cs((e==null?void 0:e.name)??``),e)}}function cs(e){return e===`NotAllowedError`||e===`PermissionDeniedError`?`mic-permission`:e===`NotFoundError`||e===`OverconstrainedError`||e===`DevicesNotFoundError`?`no-mic`:e===`NotReadableError`||e===`AbortError`||e===`TrackStartError`?`mic-busy`:e===`SecurityError`||e===`TypeError`?`unsupported`:`failed`}var ls=e=>e.getTracks().forEach(e=>e.stop()),us=class{constructor(e,t){this.undo=[],this.closed=!1,this.stream=e,this.undo.push(()=>ls(e));for(let n of e.getAudioTracks())n.addEventListener(`ended`,t),this.undo.push(()=>n.removeEventListener(`ended`,t))}async connect(e){let{context:t,source:n}=this.openContext(),r=await ds(t,e),i=t.createGain();return i.gain.value=0,n.connect(r),r.connect(i),i.connect(t.destination),this.closed||await this.wake(t),this.closed?null:t.sampleRate}close(){this.closed=!0;for(let e of this.undo.splice(0))e()}openContext(){let e=e=>{let t=new AudioContext({latencyHint:`balanced`,...e});return this.undo.push(()=>void t.close().catch(()=>void 0)),{context:t,source:t.createMediaStreamSource(this.stream)}};try{return e({sampleRate:as})}catch{return e({})}}async wake(e){let t=()=>{!this.closed&&e.state!==`running`&&e.resume().catch(()=>void 0)},n=[`pointerdown`,`keydown`];n.forEach(e=>document.addEventListener(e,t,!0)),e.addEventListener(`statechange`,t),this.undo.push(()=>n.forEach(e=>document.removeEventListener(e,t,!0))),e.state!==`running`&&await new Promise(n=>{e.addEventListener(`statechange`,()=>{e.state!==`suspended`&&n()}),this.undo.push(n),t()})}};async function ds(e,t){if(e.audioWorklet)try{await e.audioWorklet.addModule(new URL(new URL(`capture.worklet-C5mrNvF1.js`,import.meta.url).href,``+import.meta.url).href);let n=new AudioWorkletNode(e,`carmotion-capture`,{numberOfInputs:1,numberOfOutputs:1,channelCount:1});return n.port.postMessage(t,[t]),n}catch{}let n=e.createScriptProcessor(1024,1,1);return n.onaudioprocess=({inputBuffer:e})=>{let n=new Float32Array(e.getChannelData(0));t.postMessage(n,[n.buffer])},n}var fs=12e4,ps=6e4,ms=()=>{var e;return typeof navigator<`u`&&!!((e=navigator.mediaDevices)!=null&&e.getUserMedia)&&typeof WebAssembly==`object`&&typeof Worker==`function`&&typeof AudioContext==`function`&&typeof DecompressionStream==`function`},hs=class extends Error{constructor(e,t){super(t),this.code=e}},gs=class{constructor(e){this.id=`web`,this.listeners=new Set,this.lists={call:[],commands:[]},this.loading=null,this.microphone=null,this.turn=0,this.crashedAt=-1/0,this.stopRetrying=()=>void 0,this.base=e}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}start(e){this.lists=e,clearTimeout(this.forget),this.open()}stop(){var e;this.turn++,this.stopRetrying(),this.closeMicrophone(),(e=this.loading)!=null&&e.ready||this.unload(),clearTimeout(this.forget),this.forget=setTimeout(()=>this.unload(),fs)}setLists(e){this.lists={...this.lists,...e},this.microphone&&this.send({type:`lists`,lists:e})}settle(e){this.send({type:`settle`,atMs:e})}listen(e){this.send({type:`listen`,fromMs:e})}finish(e){this.send({type:`finish`,wanted:e})}open(){let e=++this.turn;this.stopRetrying(),this.closeMicrophone(),this.state(`preparing`),this.prepare(e).then(()=>e===this.turn&&this.state(`on`),t=>e===this.turn&&this.fail(t instanceof os||t instanceof hs?t.code:`failed`,t))}async prepare(e){let t=await ss();if(e!==this.turn)return ls(t);let n=this.loading??(this.loading=this.load());try{await n.download&&ls(t),await n.loaded}catch(e){throw ls(t),e}if(e===this.turn&&t.getAudioTracks().every(e=>e.readyState===`ended`)&&(t=await ss()),e!==this.turn)return ls(t);let r=new us(t,()=>this.open());this.microphone=r;let{port1:i,port2:a}=new MessageChannel,o=await r.connect(i);o!==null&&this.send({type:`mic`,port:a,rate:o,lists:this.lists},[a])}load(){let e=new Worker(new URL(new URL(`ears.worker-D7UqvBtq.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`remi-ouvido`}),t=0,n,r=()=>void 0,i=new Promise(e=>n=e),a=new Promise((i,a)=>{let s=(t,r)=>{var i;if(n(!1),a(new hs(t,r)),((i=this.loading)==null?void 0:i.worker)!==e)return;let{ready:o}=this.loading;this.unload(),o&&this.microphone&&this.crashed(r)};r=()=>{n(!1),a(new hs(`failed`,`desligado`))},e.onerror=e=>s(`failed`,e.message),e.onmessage=({data:e})=>{switch(e.type){case`download`:t=e.missing,n(t>0);break;case`progress`:this.state(`preparing`,Math.min(1,Math.floor(e.done/t*100)/100));break;case`loaded`:var r,a;o.ready=!0,t>0&&((r=navigator.storage)==null||(a=r.persist)==null||a.call(r).catch(()=>void 0)),this.state(`preparing`),i();break;case`failed`:s(e.code,e.detail);break;case`event`:this.emit(e.event)}}});a.catch(()=>void 0);let o={worker:e,download:i,loaded:a,ready:!1,drop:r};return e.postMessage({type:`load`,base:this.base,wasm:new URL(new URL(`vosk-DFCewozY.wasm`,import.meta.url).href,``+import.meta.url).href}),o}crashed(e){let t=performance.now(),n=t-this.crashedAt<ps;this.crashedAt=t,n?this.fail(`failed`,e):this.open()}fail(e,t){this.turn++,this.closeMicrophone(),console.warn(`[ouvido]`,e,t),this.emit({type:`state`,state:`error`,progress:null,error:e}),this.lists.call.length>0&&(e===`no-mic`||e===`mic-busy`)&&this.retryLater()}retryLater(){let e=()=>{document.visibilityState===`visible`&&this.open()};navigator.mediaDevices.addEventListener(`devicechange`,e),document.addEventListener(`visibilitychange`,e),this.stopRetrying=()=>{navigator.mediaDevices.removeEventListener(`devicechange`,e),document.removeEventListener(`visibilitychange`,e),this.stopRetrying=()=>void 0}}closeMicrophone(){this.microphone&&(this.microphone.close(),this.microphone=null,this.send({type:`mic-off`}))}unload(){let{loading:e}=this;this.loading=null,e==null||e.worker.terminate(),e==null||e.drop()}send(e,t=[]){var n;(n=this.loading)==null||n.worker.postMessage(e,t)}state(e,t=null){this.emit({type:`state`,state:e,progress:t,error:null})}emit(e){for(let t of[...this.listeners])t(e)}},_s=2e4,vs=class{constructor(e){this.worker=null,this.id=0,this.source=e}make(e,t,n){clearTimeout(this.forget);let r=++this.id,i=this.worker??(this.worker=new Worker(new URL(new URL(`lists.worker-CufdR16p.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`remi-palavras`}));i.onerror=e=>{console.warn(`[ouvido] lista de palavras`,e.message),this.close()},i.onmessage=({data:e})=>{e.id===this.id&&(n(e.list),e.more||(this.forget=setTimeout(()=>this.close(),_s)))},i.postMessage({id:r,lexicon:e,phrases:t,...this.source})}close(){var e;clearTimeout(this.forget),(e=this.worker)==null||e.terminate(),this.worker=null}},ys=`listen/pt/`;function bs(){let e=new URL(ys,document.baseURI).href;return m()?xs(new rs(new pe,new vs({base:e,local:!0}))):ms()?xs(new rs(new gs(e),new vs({base:e,local:!1}))):new Ss}function xs(e){return e.subscribe(e=>void(e.type===`judged`&&ye(e.call))),e}var Ss=class{constructor(){this.id=`none`,this.listeners=new Set,this.status={phase:`off`,progress:null,error:null}}getStatus(){return this.status}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}start(){let e=window.isSecureContext?r(`unsupported`,`none`):te;return this.set({phase:`error`,progress:null,error:{code:`unsupported`,message:e}}),Promise.resolve()}stop(){this.set({phase:`off`,progress:null,error:null})}listen(){}teach(){}test(){}cancel(){}setSpeaking(){}setLexicon(){}set(e){if(e.phase!==`off`||this.status.phase!==`off`){this.status=e;for(let t of[...this.listeners])t({type:`status`,status:e})}}},Cs=e=>[...new Set(e.flatMap(e=>(e==null?void 0:e.trim())||[]))];function ws(){var e;let{tracks:t,source:n}=c.getState(),r=n!==`demo`,{jarvis:i,style:o}=se(),{destination:s}=a.getState(),{home:l,work:u,recents:d}=we(),{place:f}=ie.getState(),m=Ee(p.getState().library.items);return{artists:Cs([...m.artists.map(e=>e.name),...r?oe().map(e=>e.name):[]]),albums:r?S().map(({name:e,artist:t})=>({name:e,artist:t})):[],tracks:[...m.tracks,...t].map(({id:e,title:t,artist:n,source:r})=>({id:e,title:t,artist:r===`demo`?null:n})),playlists:Cs(Te.getState().lists.map(({name:e})=>e)),genres:me().map(e=>e.name),apps:[...new Map([...E(),...re.getState().links.map(le)].map(({id:e,name:t})=>[e,{id:e,name:t}])).values()],places:Cs([l,u,...d,s].map(e=>e==null?void 0:e.name)),cities:Cs([f==null?void 0:f.city,(e=i.defaultCity)==null?void 0:e.name,...wn(f==null?void 0:f.uf)]),themes:Cs([...D,...j,...o.saved].map(e=>e.name)),scenes:w.map(e=>e.name),userName:i.ownerName.trim()}}var Ts=1500;function Es(e){let n,r=()=>{clearTimeout(n),n=setTimeout(e,Ts)};t.loadLibrary().catch(()=>void 0);let i=[p.subscribe((e,t)=>{e.library.items!==t.library.items&&r()}),Te.subscribe(r),c.subscribe((e,t)=>{e.revision!==t.revision&&r()}),re.subscribe((e,t)=>{(e.installed!==t.installed||e.links!==t.links)&&r()}),a.subscribe((e,t)=>{var n,i;((n=e.destination)==null?void 0:n.name)!==((i=t.destination)==null?void 0:i.name)&&r()}),ie.subscribe((e,t)=>{var n,i,a,o;(((n=e.place)==null?void 0:n.city)!==((i=t.place)==null?void 0:i.city)||((a=e.place)==null?void 0:a.uf)!==((o=t.place)==null?void 0:o.uf))&&r()}),fe.subscribe(({settings:e},{settings:t})=>{(e.jarvis.ownerName!==t.jarvis.ownerName||e.jarvis.defaultCity!==t.jarvis.defaultCity||e.style.saved!==t.style.saved)&&r()}),Ce(r)];return()=>{clearTimeout(n);for(let e of i)e()}}var ec=class{constructor(e,t,n){this.lines=[],this.amount=e,this.draw=t,this.preload=n}take(){return this.lines.shift()??this.draw()}refill(){for(;this.lines.length<this.amount;)this.lines.push(this.draw());for(let e of this.lines)this.preload(e)}reset(){this.lines=[]}},tc=4e3,nc=3e3,rc=60,ic=15e3,ac=2e4,oc=12e3,sc=class{constructor(e,t){this.now={...de},this.stopClear=()=>void 0,this.clock=e,this.publish=t}set(e){if(Object.keys(e).every(t=>e[t]===this.now[t]))return;let t=e.state!==void 0&&e.state!==this.now.state;this.now={...this.now,...e,...t&&{since:Date.now()}},this.publish(this.now)}talking(e){this.stopClear(),this.set(e)}rest(e){this.settle();let{reply:t,options:n}=this.now,r=Math.min(ic,nc+t.length*rc);this.clearIn(n.length>0?ac:t===``?0:e?tc:r)}clear(){this.settle(),this.wipe()}close(){this.stopClear(),this.now={...de},this.publish(this.now),this.publish=()=>void 0}settle(){let{attentive:e,error:t}=this.now,n=t!==null&&t.code!==`too-slow`;this.set({state:n?`error`:e&&!t?`idle`:`off`,opening:null,level:0})}wipe(){this.stopClear(),this.set({heard:``,reply:``,failed:!1,options:[]}),this.now.state!==`error`||this.now.attentive||(this.stopClear=this.clock.after(oc,()=>{this.set({error:null}),this.settle()}))}clearIn(e){if(this.stopClear(),e===0)return this.wipe();this.stopClear=this.clock.after(e,()=>this.wipe())}},cc=7e3,lc=8e3,uc=8e3,dc=6e3,fc=4e3,pc=4e3,mc=1500,hc=1e3,gc=1200,_c=700,vc=300,yc=2e3,bc=900,xc=1500,Sc=15e3,Cc=2500,wc=1200,Tc=4e3,Ec=uc+ac,el=[`failed`,`not-found`,`unavailable`],tl=e=>e.charAt(0).toUpperCase()+e.slice(1),nl=`Ouvi algo parecido com o meu nome. Chame de novo.`,rl=`Não ouvi nenhuma voz. Faça o teste do ouvido em Ajustes, Assistente ${ge.assistant}.`,il=class{constructor(e){this.stops=[],this.ears=null,this.attending=null,this.inFront=!0,this.work=new AbortController,this.waits=[],this.speech=null,this.floor=null,this.opening=`touch`,this.aloud=!1,this.greeted=!1,this.chimeDue=!1,this.chimedAt=-1/0,this.calledAt=null,this.dropName=null,this.voiceSince=null,this.quietAt=-1/0,this.voiced=!1,this.testing=!1,this.followUntil=0,this.hushed=!0,this.wordless=!1,this.last=null,this.question=null,this.asking=null,this.lastReply=null,this.queued=null,this.trouble=null,this.deps=e,this.view=new sc(e.clock,e.publish),this.stops.push(e.voice.onChange(()=>{var t,n;return(t=this.ears)==null?void 0:t.setSpeaking(((n=e.voice.now())==null?void 0:n.text)??null)}))}attend(e=!1){var t;let{enabled:n,listening:r}=this.deps.settings(),i=n&&r.wakeWord&&(e||this.deps.micAllowed());if(this.view.set({attentive:i}),!i||!this.inFront){var a,o,s;return this.attending=null,(this.aloud||this.testing)&&this.inFront?(a=this.ears)==null||a.start({...r,wakeWord:!1}):(o=this.ears)==null||o.stop(),this.testing&&((s=this.ears)==null||s.test(!0)),this.busy()||this.view.settle(),Promise.resolve(!1)}return(((t=this.attending)==null?void 0:t.settings)!==r||this.deaf())&&(this.attending={settings:r,done:this.wakeUp(r)}),this.attending.done}async wakeUp(e){let t=this.hearing().start(e);return this.testing&&this.hearing().test(!0),await t,this.busy()||this.view.settle(),!this.deaf()}deaf(){let{phase:e,error:t}=this.hearing().getStatus();return t!==null||e===`off`||e===`error`}touch(){if(this.floor===`talk`&&this.view.now.state===`listening`)return this.end(!0);this.interrupt(),this.open(`touch`,lc),this.chimeWhenOpen()}type(e){let t=e.trim();t!==``&&(this.interrupt(),this.aloud=!1,this.opening=`typed`,this.turn([{text:t,source:`typed`,confidence:null}],`talk`))}choose(e){let t=this.view.now.options.find(t=>t.id===e);if(!t)return;let{question:n}=this;this.interrupt(),this.aloud||(this.opening=`touch`);let r={intent:{id:e===al?`answer.yes`:`answer.no`},score:1,text:t.label},i=(n==null?void 0:n.expect.kind)===`confirm`?di(r,{...this.context(),expecting:n.expect},`talk`):pi(t);this.view.talking({state:`thinking`,opening:this.opening,heard:t.label,reply:``,options:[]}),this.follow(i,this.begin())}hearAnswer(e,t,n){!this.busy()&&this.deps.settings().listening.conversation&&(this.asking={question:e,expect:t,until:n},this.hearAsked())}hearAsked(){var e;let{asking:t}=this;if(!t||((e=this.ears)==null?void 0:e.getStatus().phase)!==`waiting`)return;this.begin();let n=this.deps.clock.now();n>t.until||this.deps.surroundings().guiding||(this.aloud=!0,this.wordless=!1,this.opening=`follow-up`,this.question={expect:t.expect,until:n+Ec},this.followUntil=n+uc,this.view.talking({heard:``,reply:t.question,failed:!1,options:[]}),this.listen(`follow-up`,uc),this.chimeWhenOpen())}teach(){this.cancel(),this.awake().teach()}testEar(e){var t;if(this.testing=e,!e)return(t=this.ears)==null?void 0:t.test(!1);this.cancel(),this.awake().test(!0)}cancel(){this.interrupt(),this.question=null,this.end(!0),this.view.clear()}write(){if(!this.question||!this.asked())return this.cancel();this.interrupt(),this.end(!1),this.question.until=1/0,this.view.talking({})}front(e){e!==this.inFront&&(this.inFront=e,e||this.end(!0),this.attend())}close(){var e;this.interrupt(),this.end(!0),(e=this.ears)==null||e.stop();for(let e of this.stops.splice(0))e();this.view.close()}hearing(){if(!this.ears){var e;this.ears=this.deps.makeEars(),this.stops.push(this.ears.subscribe(e=>this.onEar(e))),this.ears.setSpeaking(((e=this.deps.voice.now())==null?void 0:e.text)??null)}return this.ears}awake(){let{enabled:e,listening:t}=this.deps.settings(),n=this.hearing(),{phase:r}=n.getStatus();return(r===`off`||r===`error`)&&n.start({...t,wakeWord:e&&t.wakeWord}),n}listen(e,t,{afterCall:n=!1,goOn:r=!1}={}){this.floor=e,this.hushed=!0,this.view.talking({state:`listening`,opening:e===`talk`?this.opening:`follow-up`,level:0});let i=this.awake();this.view.now.state===`listening`&&(this.voiceSince=null,i.listen({waitMs:t,afterCall:n,goOn:r}),this.tune())}open(e,t,n=!1){this.begin(),this.aloud=!0,this.wordless=!1,this.voiced=!1,this.opening=e,this.view.talking(this.asked()?{heard:``}:{heard:``,reply:``,failed:!1,options:[]}),this.listen(`talk`,t,{afterCall:n})}onEar(e){switch(e.type){case`status`:return this.onStatus(e.status);case`name`:return this.onName();case`called`:return this.onCalled(e.more);case`maybe`:return this.onMaybe(e.kept);case`voice`:return this.onVoice(e.on);case`level`:(this.view.now.teaching||this.floor===`talk`&&this.view.now.state===`listening`)&&this.view.set({level:Math.round(e.level*16)/16});return;case`partial`:return this.floor===`talk`?e.text===``?this.onUnsaid():(this.view.now.state===`listening`&&this.hushSpeech(),this.view.set({heard:tl(e.text)})):void 0;case`heard`:if(!this.floor)return;e.named&&this.floor!==`talk`&&(this.opening=`call`,this.floor=`talk`),this.turn(e.hypotheses,this.floor);return;case`silence`:this.floor&&this.leave();return;case`teaching`:this.view.set({teaching:e.teaching,level:0}),e.callAs&&this.deps.learned(e.callAs),this.tune()}}leave(){let{greeted:e}=this,t=this.floor===`talk`?this.asked():null;if((t==null?void 0:t.kind)===`fill`&&t.otherwise){this.floor=null,this.perform({intent:t.otherwise},null,this.begin());return}let n=this.floor===`talk`&&this.opening===`touch`&&!t&&!this.voiced&&!this.speaking();this.unanswered(),n&&this.view.talking({reply:rl,failed:!0}),this.end(!n),e&&this.view.clear()}speaking(){return this.voiceSince!==null&&this.deps.clock.now()-this.chimedAt>bc}onVoice(e){this.speaking()&&(this.voiced=!0),this.voiceSince=e?this.voiceSince??this.deps.clock.now():null,e||(this.quietAt=this.deps.clock.now(),this.chimeInQuiet()),e&&this.floor===`talk`&&this.view.now.state===`listening`&&this.hushSpeech()}unanswered(){this.question&&this.view.now.options.length===0&&(this.question.until=Math.min(this.question.until,this.deps.clock.now()+tc))}onStatus({phase:e,progress:t,error:n}){this.view.set({preparing:e===`preparing`?t??0:null,error:n}),e===`error`&&(this.floor||this.view.now.teaching)?this.end(!0):this.busy()||this.view.settle(),this.chimeIfOpen(),this.tune(),this.hearAsked()}onName(){var e;(e=this.dropName)==null||e.call(this),this.dropName=this.deps.clock.after(hc,()=>{this.dropName=null,this.tune()}),this.tune()}onMaybe(e){if(!(this.busy()||this.view.now.teaching||this.view.now.reply!==``)){if(this.view.talking({heard:``,reply:nl,failed:!1,options:[]}),!e)return this.view.rest(!1);this.begin(),this.aloud=!0,this.wordless=!1,this.opening=`follow-up`,this.followUntil=this.deps.clock.now()+pc,this.listen(`maybe`,pc,{afterCall:!0})}}onCalled(e){var t;let n=(t=this.deps.voice.now())==null?void 0:t.channel,r=this.greeted&&this.floor===`talk`;n===`assistant`&&this.deps.voice.hush(),this.open(`call`,cc,!0),n===`navigation`?this.chimeDue=!0:e?(this.calledAt=this.deps.clock.now(),this.chimeInQuiet()):(this.chime(`listening`),!r&&!this.asked()&&this.greet())}onUnsaid(){var e;if(this.view.set({heard:``}),((e=this.deps.voice.now())==null?void 0:e.channel)!==`navigation`)return this.chimeInQuiet();this.calledAt=null,this.chimeDue=!0}chimeInQuiet(){let{calledAt:e}=this;if(e===null||!this.waitsForWords())return;let t=this.voiceSince===null?Math.max(e,this.quietAt)+vc:1/0,n=Math.min(e+yc,Math.max(e+_c,t))-this.deps.clock.now();if(n>0)return this.wait(n,()=>this.chimeInQuiet());this.calledAt=null,this.chimeWhenOpen()}waitsForWords(){return this.floor===`talk`&&this.view.now.state===`listening`&&this.view.now.heard===``}greet(){let e=this.deps.voice.readyLine(`wake`);if(this.greeted=!0,this.view.set({reply:e}),!this.deps.settings().listening.chime)return this.sayGreeting(e);this.wait(gc,()=>{var t;this.waitsForWords()&&!this.voiced&&!this.speaking()&&((t=this.ears)==null?void 0:t.getStatus().phase)===`listening`&&this.sayGreeting(e)})}sayGreeting(e){this.deps.voice.ready()&&this.speak(e,xc).then(()=>{this.floor&&this.view.now.state===`speaking`&&(this.view.set({state:`listening`}),this.tune())})}async turn(e,t){let n=this.begin();if(this.floor=null,t===`talk`){var r;if(this.view.talking({state:`thinking`,opening:this.opening,heard:tl(((r=e[0])==null?void 0:r.text)??``),reply:``,options:[],level:0}),this.tune(),await this.pause(0),n.aborted)return}this.wordless=!1;let i=this.context(),a={hypotheses:[...e],opening:t===`talk`?this.opening:`follow-up`,at:this.deps.clock.now()},o=this.read(a,i,t!==`talk`),s=di(o,i,t);if(s.kind===`ignore`)return this.keepWaiting(t);this.view.talking({state:`thinking`,opening:this.opening,heard:tl(o.text),reply:``,options:[],level:0}),await this.follow(s,n)}read(e,t,n=!1){var r;let{expecting:i}=t,{understand:a}=this.deps,o={intent:{id:`unknown`},score:0,text:((r=e.hypotheses[0])==null?void 0:r.text)??``};try{let r={...t,expecting:null};if(i&&n)return ei(a(e,t),a(e,r),this.deps.places())??o;if((i==null?void 0:i.kind)===`choose`&&i.suggestions){let t={...r,last:{intent:ol,at:this.deps.clock.now()}},[n]=[a(e,r),a(e,t)].filter(e=>F(e)&&!e.intent.id.startsWith(`answer.`)).sort((e,t)=>t.score-e.score);if(n)return n}return a(e,t)}catch(e){return console.warn(`[remi] falha ao entender`,e),o}}keepWaiting(e){let t=this.followUntil-this.deps.clock.now();if(t>=mc)return this.listen(e,t,{goOn:!0});this.unanswered(),this.end(!0)}async follow(e,t){switch(e.kind){case`act`:return this.perform(e,e.also??null,t);case`reply`:{let n=e.reply.outcome===`ask`;return n&&this.trouble===`asked`?this.misheard(t):(this.trouble=n?`asked`:null,n||(this.queued=null),this.lastReply=e.reply,this.answer(e.reply,t))}case`repeat`:return this.answer(cl(this.lastReply),t);case`misheard`:return this.misheard(t)}}async misheard(e){let t={exemplo:this.deps.example()};return this.aloud?this.trouble?this.answer({outcome:`failed`,say:P(`giveUp`,t),close:!0},e):(this.trouble=`misheard`,this.answer({outcome:`failed`,say:P(`misheard`),expect:this.asked()??void 0},e,`talk`)):this.answer({outcome:`failed`,say:P(`unclear`,t),close:!0},e)}async perform(e,t,n){var r;this.trouble=null,this.greeted=!1,this.question=null;let i=await this.run(e,n);if(!i)return;let a=(t==null?void 0:t.id)===`video.fullscreen`&&i.outcome!==`done`,o=((r=this.queued)==null?void 0:r.id)===`video.fullscreen`&&e.intent.id!==`music.play`?null:this.queued,s=a?null:t??(i.expect?null:o);this.queued=a&&i.expect?t:null;let c=i;if(s){let e=await this.run({intent:s},n);if(!e)return;i.expect&&e.expect?this.queued=s:c=ll(i,e)}c.outcome!==`refused`&&e.intent.id!==ol.id&&(this.last={intent:e.intent,at:this.deps.clock.now()}),this.lastReply=c;let l=ti(s??e.intent)&&!c.expect;await this.answer(c,n,l?`sound`:`follow-up`)}async run(e,t){this.view.talking({state:`acting`,reply:``,options:[]}),this.tune(),this.wait(Cc,()=>{this.aloud&&this.deps.voice.ready()&&!this.deps.voice.now()&&(this.speech=this.deps.voice.say(this.deps.voice.readyLine(`patience`),{ttlMs:wc,onStart:()=>void 0}))}),this.wait(Tc,()=>{this.hushed=!1,this.tune()});let n=await this.deps.act({...e,context:this.context(),signal:t});return t.aborted?null:(this.stopWaits(),n)}async answer(e,t,n=`follow-up`){this.wordless=e.say===``,this.question=e.expect?{expect:e.expect,until:this.deps.clock.now()+Ec}:null;let r=e.show??e.say;this.view.talking({reply:r,failed:el.includes(e.outcome),options:sl(e.expect)});let{voice:i}=this.deps,a=!1;if(e.say===``)this.aloud&&this.chime(`done`);else if(i.ready()){if(await this.speak(e.say,Sc),t.aborted)return;a=this.view.now.state===`speaking`,this.question&&(this.question.until=this.deps.clock.now()+Ec)}else r!==``&&this.deps.onlyWritten();if(e.close||!this.aloud||!this.inFront)return this.end(a);if(this.question||n===`talk`)return this.listen(`talk`,uc,{goOn:!0});if(!this.deps.settings().listening.conversation)return this.end(a);let o=n===`sound`?fc:dc;this.followUntil=this.deps.clock.now()+o,this.listen(n,o,{goOn:!0})}async speak(e,t){let n=null,r=this.deps.voice.say(e,{ttlMs:t,onStart:()=>{(n===null||this.speech===n)&&(this.view.set({state:`speaking`}),this.tune())}});n=this.speech=r,await r.done,this.speech===r&&(this.speech=null)}busy(){return this.view.now.state===`thinking`||this.view.now.state===`acting`||this.view.now.state===`speaking`||this.floor!==null}begin(){var e;this.work.abort(),this.work=new AbortController,this.stopWaits(),this.hushSpeech(),(e=this.dropName)==null||e.call(this),this.dropName=null,this.chimeDue=!1,this.calledAt=null,this.asking=null;let{teaching:t}=this.view.now;if(t){var n;t.result===null&&((n=this.ears)==null||n.cancel()),this.view.set({teaching:null})}return this.work.signal}interrupt(){var e,t;this.begin(),((e=this.deps.voice.now())==null?void 0:e.channel)===`assistant`&&this.deps.voice.hush(),this.floor&&((t=this.ears)==null||t.cancel()),this.floor=null}end(e){var t;this.begin();let n=this.floor!==null;this.floor=null,this.aloud=!1,this.greeted=!1,this.queued=null,this.trouble=null,n&&((t=this.ears)==null||t.cancel()),this.view.rest(e),this.tune(),this.deps.voice.rested()}hushSpeech(){let{speech:e}=this;this.speech=null,e==null||e.cancel()}wait(e,t){this.waits.push(this.deps.clock.after(e,t))}stopWaits(){for(let e of this.waits.splice(0))e()}pause(e){return new Promise(t=>void this.deps.clock.after(e,t))}chime(e){this.chimeDue=!1,this.deps.settings().listening.chime&&(this.chimedAt=this.deps.clock.now(),this.deps.chime(e))}chimeWhenOpen(){this.chimeDue=!0,this.chimeIfOpen()}chimeIfOpen(){var e;this.chimeDue&&this.floor&&((e=this.ears)==null?void 0:e.getStatus().phase)===`listening`&&this.chime(`listening`)}asked(){return this.question&&this.deps.clock.now()<this.question.until?this.question.expect:null}context(){return{last:this.last,expecting:this.asked(),...this.deps.surroundings()}}tune(){var e;let{state:t,teaching:n}=this.view.now,r=(e=this.ears)==null?void 0:e.getStatus().phase;if(n)return this.deps.duck(n.result===null&&r!==`preparing`?`command`:null,!1);if(this.dropName)return this.deps.duck(`command`,!1);let i=t===`listening`&&(r===`listening`||r===`held`),a=(t===`thinking`||t===`acting`)&&this.hushed,o=this.aloud?a||i&&this.floor===`talk`?`command`:i&&(this.floor===`follow-up`||this.floor===`maybe`)?`follow-up`:null:null;this.deps.duck(o,this.wordless)}},al=`sim`,ol={id:`remi.help`};function sl(e){return(e==null?void 0:e.kind)===`choose`?e.options:(e==null?void 0:e.kind)===`confirm`?[{id:al,label:`Sim`,intent:e.yes},{id:`nao`,label:`Não`,intent:e.no??{id:`answer.no`}}]:[]}function cl(e){let t=(e==null?void 0:e.say)||(e==null?void 0:e.show);return e&&t?{outcome:`answer`,say:t,show:e.show,expect:e.expect}:{outcome:`answer`,say:P(`nothingToRepeat`)}}function ll(e,t){let[n,r]=e.expect?[t,e]:[e,t],i=rn(n.show??n.say,r.show??r.say),a=rn(n.say,r.say);return{outcome:r.expect||n.outcome===`done`?r.outcome:n.outcome,say:a,...i!==a&&{show:i},expect:r.expect,close:n.close&&r.close}}var ul={music:()=>N(()=>import(`./music-C8_r1ka_.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url),navigation:()=>N(()=>import(`./navigation-L40svoBe.js`).then(e=>e.t),__vite__mapDeps([10,2,3,4,11,12,1,5,13,14]),import.meta.url),weather:()=>N(()=>import(`./weather-DjZ3fpHj.js`),__vite__mapDeps([15,1,2,3,4,5,12,10,11,13,14]),import.meta.url),vehicle:()=>N(()=>import(`./vehicle-DOJAIy71.js`).then(e=>e.t),__vite__mapDeps([16,2,1,3,4,5,17,14,18]),import.meta.url),trips:()=>N(()=>import(`./trips-Dh3OD0-J.js`),__vite__mapDeps([19,1,2,3,4,5,20,17,16,14,18]),import.meta.url),system:()=>N(()=>import(`./system-Cf9z1LL7.js`),__vite__mapDeps([21,1,2,3,4,5,22,8,9,6,7]),import.meta.url),chat:()=>N(()=>import(`./chat-pHrb9E6k.js`),__vite__mapDeps([23,1,2,3,4,5,9,6]),import.meta.url)},dl={music:`music`,volume:`music`,video:`music`,nav:`navigation`,weather:`weather`,car:`vehicle`,trip:`trips`,fuel:`trips`,screen:`system`,app:`system`,display:`system`,style:`system`,clock:`system`,remi:`chat`,chat:`chat`},fl={};async function pl(e){let t=dl[e.split(`.`)[0]];return t?(fl[t]??(fl[t]=(await y(ul[t])).skills))[e]??null:null}async function ml(){await Promise.all(Object.keys(ul).map(async e=>fl[e]??(fl[e]=(await y(ul[e])).skills)))}var hl=new Set(`toca tocar play musica musicas proxima proximo seguinte passa pula pular avanca outra anterior pausa pausar pause para pare parar stop continua continuar continue segue
retoma despausa reinicia abasteci repete repetir repita embaralha embaralhar aleatorio shuffle aumenta aumentar aumente sobe subir abaixa abaixar abaixe baixa baixar diminui diminuir silencia
silenciar muta mutar mudo desmuta transito radar radares pedagio pedagios distancia recalcula recalcular mapa mapas gps navegacao velocidade velocimetro rotacao rpm giro tensao voltagem
bateria consumo autonomia tanque combustivel gasolina odometro hodometro quilometragem oleo pneu pneus calibragem marcha turbo temperatura diagnostico defeitos falhas erros previsao tempo clima chuva
vento alertas painel cockpit garagem viagens abastecimentos aplicativos apps configuracoes ajustes player tocador video videos tema temas cenario cenarios inicio volta voltar hora horas data
silencio quieto calado shiu psiu chega basta espera perai cancela cancelar esquece tchau adeus falou fui como ajuda socorro desculpa desculpe perdao comandos obrigado obrigada valeu agradeco agradecido agradecida gratidao parabens show legal top home nada
maximiza maximizar maximize minimiza minimizar minimize
equalizador excelente perfeito otimo otima maravilha arrasou gostei bacana massa sensacional oi ola opa eai alo burro burra idiota inutil`.split(/\s+/)),gl=e=>hl.has(e),_l=new Set(`a o as os um uma uns umas ai dai dali ne entao assim olha ei ah hein tipo mano maestro vei tche guri pia uai oxe visse mesmo tambem pois viu rapidinho urgente direito ue bah`.split(` `));function vl(e){let t=e.slice(0,-2),n=t.endsWith(`c`)?/(come|avan|tra|lan)c$/.test(t)?t:`${t.slice(0,-1)}qu`:t.endsWith(`g`)?`${t}u`:t;return{ask:[`${t}a`,`${t}ar`,`${t}o`,`${t}ando`,`${t}am`,`${t}amos`,`${n}e`,`${n}em`,`${t}ado`,`${t}ada`],past:[`${t}ou`,`${n}ei`,`${t}aram`,`${t}ava`]}}var yl=new Map;function bl(e,t,n){let r=(t,n,r)=>{(r||!yl.has(t))&&yl.set(t,{idea:e,past:n})},i=!1;for(let e of t)if(e===`<`)i=!0;else if(e.endsWith(`*`)){let t=vl(e.slice(0,-1));for(let e of t.ask)r(e,!1,!1);for(let e of t.past)r(e,!0,!1)}else r(e,i,n)}for(let e of`tocar tocar* reproduz reproduzir reproduza rola rolar rolando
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
fechar fechar* esconder* esconde
ampliar ampliar* maximizar* expandir expande expanda expandi esticar*
minimizar minimizar* encolher encolhe encolha
grande grande grandes grandao grandona maior maiorzinho gigante enorme
pequeno pequeno pequena menor menorzinho pequenininho pequenininha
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
bom bom boa bons boas anima animar anime melhor melhores maiores famosas famosos tocadas tocados conhecidas sucesso sucessos hits classicos agita agitar agite
ritmo animada animado animadas animados animadinha animadinho agitada agitado agitadas agitados agitadinha dancante dancantes empolgante movimentada movimentado relaxante relaxantes
relaxar relaxar*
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
`)){let[t,...n]=e.split(` `);bl(t,n,!0)}for(let e of`sobra sobram sobrar sobrando sobrou inventa inventar inventou historinha historinhas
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
feliz triste bravo brava nervoso nervosa doente sozinho sozinha junto juntos ocupado ocupada pronta comprido curto grosso fino gordo gorda magro magra bonitinho feio feia velhinho limpo limpa sujo suja seco seca molhado molhada duro dura mole doce amargo abafado abafada vazias caro cara caros sozinhos esquisito estranho estranha absurdo impossivel dificil facil importante diferentes igual iguais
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
`))bl(`comum`,e.split(` `),!1);var xl=new Map;for(let e of`denovo de novo|outra vez|novamente|mais uma vez
@categoria tirar dinheiro|pegar dinheiro|sacar dinheiro|ponto turistico|pontos turisticos|atracao turistica|atracoes turisticas|lava jato|lava rapido|lava car|loja de conveniencia|posto de saude|posto policial|posto da policia|posto fiscal|auto eletrica|loja de pneu|loja de pneus
favor por favor|por gentileza|fazendo favor|fazendo o favor|faz favor|faz o favor|na moral|por caridade|pelo amor de deus|por amor de deus|pelo amor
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
telacheia encher a tela|enche a tela|encha a tela|tela cheia|tela inteira|tela toda|toda a tela|full screen|fullscreen|tela completa|tela grande|tela maxima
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
`)){let t=e.indexOf(` `);for(let n of e.slice(t+1).split(`|`)){let r=n.split(` `),i=xl.get(r[0])??[];xl.set(r[0],[...i,{idea:e.slice(0,t),parts:r}].sort((e,t)=>t.parts.length-e.parts.length))}}function Sl(e,t){var n;return(n=xl.get(e[t].plain))==null?void 0:n.find(({parts:n})=>n.every((n,r)=>{var i;return((i=e[t+r])==null?void 0:i.plain)===n}))}var I=e=>yl.get(e),L=e=>_l.has(e),Cl=()=>yl.entries(),wl=`zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezesseis dezessete dezoito dezenove`.split(` `),Tl=`_ _ vinte trinta quarenta cinquenta sessenta setenta oitenta noventa`.split(` `),El=`_ cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos`.split(` `);function eu(e){return e<20?wl[e]:e<100?Tl[Math.floor(e/10)]+(e%10?` e ${wl[e%10]}`:``):e===100?`cem`:e<1e3?El[Math.floor(e/100)]+(e%100?` e ${eu(e%100)}`:``):e<1e4?`${e<2e3?``:`${wl[Math.floor(e/1e3)]} `}mil${e%1e3?` ${e%1e3<=100||e%100==0?`e `:``}${eu(e%1e3)}`:``}`:String(e)}var tu={ii:2,iii:3,iv:4,vii:7,viii:8,ix:9,xii:12,xiii:13,xiv:14,xv:15,xvi:16,xx:20,xxi:21,xxiii:23},nu={a:`a`,b:`bê`,c:`cê`,d:`dê`,e:`é`,f:`efe`,g:`gê`,h:`agá`,i:`i`,j:`jota`,k:`cá`,l:`ele`,m:`eme`,n:`ene`,o:`ó`,p:`pê`,q:`quê`,r:`erre`,s:`esse`,t:`tê`,u:`u`,v:`vê`,w:`dáblio`,x:`xis`,y:`ípsilon`,z:`zê`},ru=e=>/^[A-Z](?:[./]?[A-Z]){1,3}\.?$/.test(e)?[...e.toLowerCase()].flatMap(e=>nu[e]??[]).join(` `):null;function R(e){let{plain:t,said:n}=e;if(t===`e`)return`i`;if(tu[t])return s(eu(tu[t]));let r=/^([a-z]*)(\d{1,4})$/.exec(t);return r?s(r[1])+eu(Number(r[2])).split(` `).map(e=>e===`e`?`i`:s(e)).join(``):s(n)}var iu=e=>{let t=e.replace(/\s*[([{][^)\]}]*[)\]}]?/g,` `).replace(/\s[-–—]\s.*\b(ao vivo|live|remix|remaster|remastered|ac[uú]stic[oa]|vers[aã]o|version|edit|part|feat|ft)\b.*$/i,``).trim();return t===``?e:t},au={whatsapp:[`whats`,`zap`],instagram:[`insta`],facebook:[`face`],"google maps":[`maps`,`mapa do google`,`mapas do google`]},ou={radio:[`rádio`],tv:[`tv`,`televisão`],camera:[`câmera`]},su=e=>au[i(e)]??ou[i(e).split(` `)[0]]??[],cu=e=>e.replace(/(^|\s)(\p{L})/gu,(e,t,n)=>t+n.toUpperCase()),lu=e=>e.replace(/^su(a)\s|^seu\s/i,(e,t)=>t?`minha `:`meu `);function uu(e){let t=b(e),n=t.findIndex(e=>{var t;return!L(e.plain)&&!/^d[aeo]s?$/.test(e.plain)&&!rr(e.plain)&&((t=I(e.plain))==null?void 0:t.idea)!==`local`});return n>0&&t.slice(n).some(e=>e.plain.length>=6&&!I(e.plain))?t.slice(n).map(e=>e.raw).join(` `):null}var du=64;function fu(e,t){return t<=3?.99:t<=5?.88:e.some(e=>e.plain.length>2&&!L(e.plain)&&!I(e.plain))?.77:.9}var pu=({plain:e})=>L(e)||/^(e|em|com|pr[ao]|para|d[aeo]s?|n[ao]s?)$/.test(e)?.05:1,mu=128,hu=(e,t)=>e.charCodeAt(t)*mu+e.charCodeAt(t+1),gu=class{constructor(e){this.entries=[],this.start=new Uint32Array(16385),this.list=new Uint32Array,this.shared=new Uint16Array,this.lexicon=e,this.collect(),this.link()}add(e,t,n,r,i=!1){let a=b(r),o=a.map(R).join(``);o.length>=(i?3:1)&&this.entries.push({kind:e,name:t,index:n,sound:o,pairs:0,partial:i,needed:fu(a,o.length)})}collect(){let{artists:e,tracks:t,albums:n,genres:r,apps:a,places:o,cities:s,themes:c,scenes:l}=this.lexicon,u=new Map,d=e.map(e=>{let t=i(e).split(` `),n=/^(os|as|the|o|a)$/.test(t[0])&&t.length>1?1:0;return u.set(t[n],(u.get(t[n])??0)+1),t.slice(n)});e.forEach((e,t)=>{this.add(`artist`,e,t,e);let n=d[t],r=new Set,a=ru(e);a&&this.add(`artist`,e,t,a),/^(os|as|the|o|a)\s/i.test(e)&&r.add(n.join(` `));let[o]=e.split(/\s+(?:&|e|and|,)\s+/i);o!==e&&i(o).split(` `).length>=2&&r.add(o),n.length>2&&r.add(n.slice(0,2).join(` `).replace(/ (e|do|da|de|dos|das|n)$/,``)),n.length>1&&u.get(n[0])===1&&n[0].length>=4&&r.add(n[0]);for(let n of r)this.add(`artist`,e,t,n,i(n)!==i(e).replace(/^(os|as|the|o|a) /,``));o!==e&&this.add(`artist`,e,t,e.replace(/\s+(?:&|e|and)\s+/i,` `))}),t.forEach((e,t)=>this.add(`title`,e.title,t,iu(e.title))),n.forEach((e,t)=>this.add(`album`,e.name,t,iu(e.name))),r.forEach((e,t)=>this.add(`genre`,e,t,e)),a.forEach((e,t)=>[e.name,...su(e.name)].forEach(n=>this.add(`app`,e.name,t,n))),o.forEach((e,t)=>{if(lr.has(i(e))||ur.has(i(e)))return;this.add(`place`,e,t,e);let n=uu(e);n&&this.add(`place`,e,t,n,!0)}),s.forEach((e,t)=>this.add(`city`,e,t,e)),c.forEach((e,t)=>this.add(`theme`,e,t,lu(e))),l.forEach((e,t)=>this.add(`scene`,e,t,lu(e)))}link(){let{entries:e,start:t}=this,n=new Uint32Array(16384),r=t=>{n.fill(0),e.forEach(({sound:e},r)=>{for(let i=0;i+1<e.length;i++){let a=hu(e,i);n[a]!==r+1&&(n[a]=r+1,t(a,r))}})};r((n,r)=>{t[n+1]++,e[r].pairs++});for(let e=1;e<t.length;e++)t[e]+=t[e-1];this.list=new Uint32Array(t[t.length-1]);let i=t.slice();r((e,t)=>{this.list[i[e]++]=t}),this.shared=new Uint16Array(e.length)}search(e,t,n,r){let{entries:i,start:a,list:o,shared:s}=this,c=[],l=``;for(let r=t;r<n;r++)c.push(l.length),l+=R(e[r]);if(c.push(l.length),l===``)return[];let u=[],d=new Set;for(let e=0;e+1<l.length;e++)d.add(hu(l,e));for(let e of d)for(let t=a[e];t<a[e+1];t++)s[o[t]]++===0&&u.push(o[t]);let f=[];for(let e of u){let t=i[e],n=s[e]/t.pairs;s[e]=0,(!r||r.has(t.kind))&&n>=(t.pairs<=4?.7:.4)&&f.push({e,worth:n**3*Math.min(t.pairs+6,18)})}f.sort((e,t)=>t.worth-e.worth);let p=new Map,m=n-t;for(let{e}of f.slice(0,du)){var g;let n=i[e],r=n.sound.length,a=0,o=0,s=0;for(let e=0;e<m;e++)for(let t=e+1;t<=m;t++){let i=c[t]-c[e];if(i<r*.6)continue;if(i>r*1.5+1)break;let u=h(l.slice(c[e],c[t]),n.sound,Math.max(a,n.needed));u>a&&(a=u,o=e,s=t)}if(a<n.needed)continue;let u=`${n.kind}${n.index}${n.partial}`;a>(((g=p.get(u))==null?void 0:g.likeness)??0)&&p.set(u,{kind:n.kind,name:n.name,index:n.index,from:t+o,to:t+s,likeness:a,partial:n.partial})}let _=({from:t,to:n,likeness:r})=>e.slice(t,n).reduce((e,t)=>e+pu(t),0)*r;return[...p.values()].sort((e,t)=>_(t)-_(e)||t.likeness-e.likeness)}},_u=new WeakMap;function vu(e){let t=_u.get(e);return t||(t=new gu(e),_u.set(e,t)),t}var yu={domingo:0,segunda:1,terca:2,quarta:3,quinta:4,sexta:5,sabado:6},bu=new Set(`no na pra para ate de proxima nesse nessa esse essa e tempo clima previsao temperatura chover chove chuva frio calor quente sol vento ventar esfria esfriar esquenta esquentar viajar viajo vou vamos`.split(` `)),xu=[`janeiro`,`fevereiro`,`marco`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],Su=864e5,Cu=(e,t)=>t?{kind:`day`,days:e,part:t}:{kind:`day`,days:e};function wu(e,t){var n,r,i,a,o;let s=((n=e[t])==null?void 0:n.plain)===`as`?A(e,t+1):null,c=s?/^horas?$/.test(((r=e[s.to])==null?void 0:r.plain)??``)?s.to+1:s.to:t;for(s&&(t=c);c<e.length&&/^(a|de|da|na|no|pela|pro|pra|bem|logo|mais|fim|final)$/.test(e[c].plain)&&c-t<3;)c++;let l=(i=e[c])==null?void 0:i.plain;return l===`noite`||l===`noitinha`?{part:`night`,to:c+1}:l===`tarde`||l===`tardinha`?((a=e[c-1])==null?void 0:a.plain)===`mais`?null:{part:`afternoon`,to:c+1}:l===`manha`||l===`cedo`||l===`cedinho`||l===`manhazinha`?{part:`morning`,to:((o=e[c+1])==null?void 0:o.plain)===`cedo`?c+2:c+1}:null}function Tu(e,t,n){let r=new Date(e.getFullYear(),e.getMonth(),e.getDate()),i=new Date(e.getFullYear(),n??e.getMonth(),t);return i<r&&(i=n===null?new Date(e.getFullYear(),e.getMonth()+1,t):new Date(e.getFullYear()+1,n,t)),i.getDate()===t?Math.round((i.getTime()-r.getTime())/Su):null}function Eu(e,t,n){let r=t=>{var n;return((n=e[t])==null?void 0:n.plain)??``},i=(e,t,r)=>({days:Tu(n,e,t),to:r}),a=r(t-1)===`de`&&/^(musicas?|cancao|cancoes|modas?)$/.test(r(t-2));return r(t)===`natal`?a||/^(em|pra|para|ate|a)$/.test(r(t-1))?null:i(25,11,t+1):r(t)===`reveillon`?i(31,11,t+1):r(t)===`virada`&&r(t+2)===`ano`?i(31,11,t+3):r(t)===`ano`&&r(t+1)===`novo`?i(1,0,t+2):null}function ed(e,t,n){let r=t=>{var n;return((n=e[t])==null?void 0:n.plain)??``},i=(n,r)=>{let i=wu(e,r);return i?{from:t,to:i.to,when:Cu(n,i.part)}:{from:t,to:r,when:Cu(n)}},a=r(t)===`vespera`,o=Eu(e,a?r(t+1)===`de`||r(t+1)===`do`?t+2:t+1:t,n);if(o)return i(Math.max(0,o.days-+!!a),o.to);switch(r(t)){case`agora`:case`momento`:return{from:t,to:t+1,when:{kind:`now`}};case`hoje`:return i(0,t+1);case`amanha`:return i(1,t+1);case`depois`:return r(t+1)===`de`&&r(t+2)===`amanha`?i(2,t+3):null;case`fds`:return{from:t,to:t+1,when:{kind:`weekend`}};case`feriado`:case`feriadao`:return{from:t,to:t+1,when:{kind:`week`}};case`fim`:case`final`:return r(t+1)===`de`&&r(t+2)===`semana`?{from:t,to:t+3,when:{kind:`weekend`}}:null;case`semana`:return r(t+1)===`que`&&r(t+2)===`vem`?{from:t,to:t+3,when:{kind:`week`}}:r(t+1)===`passada`?null:{from:t,to:t+1,when:{kind:`week`}};case`proxima`:case`proximos`:return r(t+1)===`semana`||r(t+1)===`dias`?{from:t,to:t+2,when:{kind:`week`}}:r(t+2)===`dias`&&A(e,t+1)?{from:t,to:t+3,when:{kind:`week`}}:null;case`daqui`:{if(r(t+1)!==`a`)return null;if(r(t+2)===`pouco`)return{from:t,to:t+3,when:Cu(0)};let n=A(e,t+2);return n?/^dias?$/.test(r(n.to))?i(n.value,n.to+1):/^semanas?$/.test(r(n.to))?i(n.value*7,n.to+1):null:null}case`mais`:case`logo`:return r(t+1)===`tarde`||r(t)===`logo`&&r(t+1)===`mais`?{from:t,to:t+2,when:Cu(0)}:null;case`dia`:{let a=A(e,t+1);if(!a||a.value<1||a.value>31||!Number.isInteger(a.value))return null;let o=r(a.to)===`de`?xu.indexOf(r(a.to+1)):-1,s=Tu(n,a.value,o<0?null:o);return s===null?null:i(s,o<0?a.to:a.to+2)}}let s=yu[r(t)];if(s!==void 0){let a=r(t+1)===`feira`;if(!(a||r(t)===`sabado`||r(t)===`domingo`||r(t)===`terca`||t>0&&(bu.has(r(t-1))||/^(a|de|cedo)$/.test(r(t+1))&&!/^(a|as|uma|opcao)$/.test(r(t-1))&&wu(e,t+1)!==null))||/^(passad[ao])$/.test(r(a?t+2:t+1)))return null;let o=a?t+2:t+1,c=(s-n.getDay()+7)%7,l=r(o)===`que`&&r(o+1)===`vem`;return l&&(o+=2),i(c===0&&(l||r(t-1)===`proxima`)?7:c,o)}if(/^(a|de|essa|hoje|da)$/.test(r(t))&&/^(noite|tarde|manha|noitinha|tardinha)$/.test(r(t+1))){let r=wu(e,t+1);if(r)return{from:t,to:r.to,when:Cu(+(r.part===`morning`&&n.getHours()>=12),r.part)}}return null}function td(e,t){let n=[];for(let r=0;r<e.length;){let i=ed(e,r,t);i?(n.push(i),r=i.to):r++}if(n.length===2){let[e,t]=n;if(e.when.kind===`day`&&e.when.part&&t.when.kind===`day`&&!t.when.part)return[e,{...t,when:Cu(t.when.days,e.when.part)}]}return n}var nd=e=>e.length>0?e[e.length-1].when:null,rd=new Set([`~`,`~p`,`comum`,`grande`,`pequeno`,`objeto`,`corpo`,`evento`,`parente`]),z=e=>e!==void 0&&rd.has(e),id=`descarte`,ad=new Set(`azul ciano platina prata ambar vermelho vermelha verde amarelo amarela laranja roxo roxa rosa lilas dourado dourada branco branca turquesa menta lima champanhe ouro coral rose magenta violeta`.split(` `)),od=e=>ad.has(e),sd=/^(?:deixar?|mudar?|trocar?|pintar?|colocar?|bota|poe) (?:(?:tudo|isso|pra|para|em|de) ){0,2}(\w+)$/,cd=new Set(`sertanejo sertaneja sertanejos sertanejao rock rockzinho rockinho rockzao pagode pagodinho pagodao samba sambinha sambao forro forrozinho forrozao forrobodo funk funkao pop popzinho mpb gospel louvor louvores eletronica eletronico rap trap reggae axe jazz blues country classica classico piseiro arrocha modao sofrencia gauchesca gaucha gauchesco vanerao vaneira vanera bailao xote caipira romantica romanticas romantico romanticos lambada frevo maracatu infantil instrumental bossa brega bregao tecnobrega bachata reggaeton techno trance lofi house soul metal punk indie`.split(` `)),ld=new Set(`netflix globoplay deezer tiktok tidal disney telegram facebook instagram uber ifood chrome shazam twitch kwai pinterest messenger`.split(` `)),ud={artist:`@artista`,title:`@titulo`,album:`@titulo`,genre:`@genero`,app:`@app`,place:`@lugar`,city:`@lugar`,theme:`@tema`,scene:`@tema`};function B(e){let t=u(e);if(t!==null)return{idea:`@ordem`,value:t};if(lr.has(e))return{idea:`@casa`};if(ur.has(e))return{idea:`@trabalho`};let n=rr(e);return n?{idea:`@categoria`,category:n}:ad.has(e)?{idea:`@cor`}:cd.has(e)?{idea:`@genero`}:ld.has(e)?{idea:`@app`}:cr(e)?{idea:`@lugar`}:I(e)??null}var dd=/^(gps|rota|musica|som|video|viagem|radio|player|moda|lista)$/,fd=(e,t)=>{var n,r,i;return e[t].plain===`para`&&/^[oa]s?$/.test(((n=e[t+1])==null?void 0:n.plain)??``)&&dd.test(((r=I(((i=e[t+2])==null?void 0:i.plain)??``))==null?void 0:r.idea)??``)};function pd(e,t,n){var r,i,a,o,s,c;let{plain:l,raw:u}=e[t],[d,f]=[((r=e[t-1])==null?void 0:r.plain)??``,((i=e[t+1])==null?void 0:i.plain)??``];return n&&fd(e,t)?{idea:`parar`}:u===`saí`?{idea:/^d[ao]$/.test(f)&&/^(rota|estrada|localizacao)$/.test(((a=I(((o=e[t+2])==null?void 0:o.plain)??``))==null?void 0:a.idea)??``)?`errei`:`sair`,past:!0}:l===`mudo`&&/^(|eu|onde|como|se|quando)$/.test(d)&&/^([oa]s?|de|minha|meu|sua|seu)$/.test(f)?{idea:`trocar`}:/^desc(?:e|er|a)$/.test(l)&&/^(volume|som|musica)$/.test(((s=I(((c=e[t+2])==null?void 0:c.plain)??``))==null?void 0:s.idea)??``)?{idea:`abaixar`}:u===`contínua`||u===`contínuo`||l===`parada`&&/^(a|da|na|uma|proxima|minha|nossa|outra)$/.test(d)?{idea:`comum`}:l===`curto`&&d===`eu`?{idea:`gostar`}:l===`seu`&&f!==``&&B(f)===null&&!L(f)?null:B(l)}var md=(e,t)=>{var n;return e[t].plain.length>=4&&/(ou|aram|eram|iram|ava|avam|eu|iu|isse|ouxe)$/.test(e[t].plain)&&!/^(pra|pro|para|em|no|na|ate|de|do|da|ao)$/.test(((n=e[t-1])==null?void 0:n.plain)??``)},hd=null,gd=new Map;function _d(){if(!hd){let e=new Map,t=t=>{t.length>=3&&e.set(s(t),t)};for(let[e]of Cl())t(e);for(let e of[...ar(),...cd,...ad,...lr,...ur])t(e);hd=[...e].map(([e,t])=>({sound:e,plain:t}))}return hd}function vd(e){let t=gd.get(e.said);if(t)return t;let n=s(e.said),r=new Map,i=(e,t)=>{var n;let i=B(e).idea;t>(((n=r.get(i))==null?void 0:n.likeness)??0)&&r.set(i,{plain:e,idea:i,likeness:t})},a=n.length>=5&&/^[aou]/.test(n)?n.slice(1):``;for(let{sound:e,plain:t}of _d()){for(let r of[n,a]){if(r.length<3||Math.abs(e.length-r.length)>2)continue;let a=r.length<=3?.93:r.length<=4?.85:.74,o=h(r,e,a);o>=a&&i(t,r===n?o:o-.02)}e.length>=5&&n.length>e.length&&n.endsWith(e)&&i(t,.8)}let o=[...r.values()].sort((e,t)=>t.likeness-e.likeness).slice(0,4);return gd.size>4e3&&gd.clear(),gd.set(e.said,o),o}var yd=e=>e.plain!==`?`&&!L(e.plain),bd=/^(hoje|amanha|ontem|agora|noite|manha|tarde|sabado|domingo|segunda|terca|quarta|quinta|sexta|semana)$/,xd=e=>{var t;return yd(e)&&!bd.test(e.plain)&&z(((t=B(e.plain))==null?void 0:t.idea)??`~`)},Sd={title:new Set([`tocar`,`ouvir`,`cantar`,`soltar`,`musica`,`aquela`]),artist:new Set([`tocar`,`ouvir`,`soltar`,`artista`]),album:new Set([`album`]),app:new Set([`abrir`,`aplicativo`,`usar`,`ligar`]),theme:new Set([`tema`,`visual`]),scene:new Set([`tema`,`cenario`,`visual`])},Cd=new Set([`musica`,`player`,`video`,`mapa`,`gps`,`ajustes`,`painel`,`viagem`,`garagem`,`inicio`]),wd=new Set([`ter`,`cade`,`tocar`,`ouvir`,`cantar`,`soltar`,`por`,`musica`,`aquela`,`artista`,`album`,`chamar`,`querer`,`mandar`,`de`,`com`,`ver`,`outra`]),Td=new Set([`pra`,`para`,`ate`,`em`,`de`,`ir`,`levar`,`vamos`,`navegar`,`cidade`]),Ed=/^(ir|levar|vamos|navegar|chegar|viajar|rota|destino|gps)$/,ef=new Set([`tema`,`cenario`,`visual`,`cor`,`garagem`,`por`,`trocar`]),tf=new Set([`cor`,`destaque`,`tema`,`visual`,`tela`,`painel`,`todo`,`aplicativo`,`ajustes`,`luz`]),nf=new Set([`tocar`,`ouvir`,`cantar`,`soltar`,`por`,`mandar`,`musica`,`aquela`,`album`,`artista`,`querer`,`pra`,`para`,`ate`,`em`,`com`,`abrir`,`levar`,`ir`,`vamos`,`chamar`,`ser`]),rf=new Set([...nf,`de`,`favor`,`remi`,`me`,`agora`,`aqui`,`so`,`nome`,`e`,`denovo`,`poder`,`voce`,`aplicativo`]);function af(e,t){var n;let r=t=>{var n;if(e[t]&&!L(e[t].plain)&&e[t].plain!==`?`)return((n=B(e[t].plain))==null?void 0:n.idea)??(A(e,t)?`@num`:`~`)};if(t.likeness<.93&&nf.has(r(t.from)??``)||t.likeness<.93&&t.to-t.from===1&&r(t.from)!==`~`)return!1;let[i,a]=[r(t.from-1),r(t.to)];return t.partial&&(z(i)||z(a)||((n=e[t.from-1])==null?void 0:n.plain)===`seu`)?!1:t.to-t.from>1||xd(e[t.from])?!0:(i===void 0||rf.has(i))&&(a===void 0||rf.has(a))}function of(e,t){var n;for(let r=t-1;r>=0&&r>=t-3;r--)if(!L(e[r].plain))return(n=B(e[r].plain))==null?void 0:n.idea}var sf=new Set([`musica`,`moda`,`som`,`album`,`artista`,`aquela`,`antigo`,`recente`,`algum`,`qualquer`,`outra`,`todo`,`so`,`mais`,`bom`,`@genero`,`@ordem`,`ultimo`]);function cf(e,t){for(let r=t-1;r>=0;r--){var n;if(L(e[r].plain)||r===t-1&&/^d[aeo]s?$/.test(e[r].plain))continue;let i=((n=B(e[r].plain))==null?void 0:n.idea)??``;if(/^(tocar|ouvir|soltar|por)$/.test(i))return!0;if(!sf.has(i))return!1}return!1}function lf(e,t){return t.filter(t=>{var n,r,i;if(t.kind!==`city`)return!0;if(/^d[eao]$/.test(((n=e[t.from-1])==null?void 0:n.plain)??``)&&/^(musicas?|modas?|clipes?|cancao|cancoes|hinos?|som)$/.test(((r=e[t.from-2])==null?void 0:r.plain)??``))return!1;let a=/^(pra|pro|para|ate|em|a|de|rumo|sentido)$/.test(((i=e[t.from-1])==null?void 0:i.plain)??``);return _n(t.name)?t.likeness>=.93&&a&&Ed.test(of(e,t.from-1)??``):t.likeness>=.93||a&&t.likeness>=.76&&e.slice(t.from,t.to).some(e=>I(e.plain)===void 0&&!L(e.plain))})}function uf(e,t){let n=Array(e.length),r=[],i=e.some(e=>{var t;return ef.has(((t=B(e.plain))==null?void 0:t.idea)??``)}),a=e=>{for(let t=e.from;t<e.to;t++)if(n[t])return!1;return!0},o=e=>{n.fill(e,e.from,e.to),r.push(e)},s=[];for(let n of t){if(!a(n))continue;let t=e.slice(n.from,n.to),r=t.filter(yd).length,l=t.filter(xd).length,u=t.every(e=>!yd(e)||B(e.plain)!==null),d=of(e,n.from),f=!e.some((e,t)=>(t<n.from||t>=n.to)&&yd(e)&&!/^(por|favor|remi)$/.test(e.plain)),p;if(!((n.kind===`theme`||n.kind===`scene`)&&!i&&!(f&&l>0)||n.kind===`app`&&d!==`aplicativo`&&r===1&&t.some(e=>{var t;return Cd.has(((t=B(e.plain))==null?void 0:t.idea)??``)}))){if(!af(e,n))p=!1;else if(n.kind===`app`&&r>=2&&!n.partial&&n.likeness>=.95)p=!0;else if(l===0){var c;p=d!==void 0&&((((c=Sd[n.kind])==null?void 0:c.has(d))??!1)||n.kind===`artist`&&(d===`de`&&r>=2||cf(e,n.from)))&&n.likeness>=.9||(f&&r>=2&&!n.partial||r>=3||r===2&&d===`por`)&&n.likeness>=.95}else p=r===1&&(n.partial||u||n.kind===`title`||n.kind===`album`)?f&&!u||d!==void 0&&((n.kind===`city`||n.kind===`place`?Td:wd).has(d)||n.kind===`app`&&Sd.app.has(d)):l*2>=r||n.likeness>=.85;p?o(n):(n.kind===`title`||n.kind===`artist`)&&n.likeness>=.9&&!n.partial&&s.push(n)}}let l=t=>{var n;return/^(d[aeo]s?|com)$/.test(((n=e[t])==null?void 0:n.plain)??``)};for(let e of s){let t=l(e.from-1)?e.from-1:e.from,n=l(e.to)?e.to+1:e.to,i=r=>r.kind===(e.kind===`title`?`artist`:`title`)&&r.likeness>=.9&&(r.to===t||r.from===n);a(e)&&(r.some(i)||s.some(i))&&o(e)}return r}function df(e,t,n,r){var i;let a=td(e,n),s=o(e).filter(e=>!a.some(t=>e.from<t.to&&e.to>t.from)),c=r!=null&&r.size?e.map((e,t)=>r.has(t)?{...e,plain:r.get(t).plain}:e):e,l=[],u=new Map;for(let{from:e,to:t,when:n}of a)u.set(e,{idea:n.kind===`now`?`agora`:`@quando`,from:e,to:t,past:!1,sure:1});for(let{from:t,to:n,value:r}of s){var d,f,p;let i=((d=e[n])==null?void 0:d.plain)===`por`&&((f=e[n+1])==null?void 0:f.plain)===`cento`?n+2:((p=e[n])==null?void 0:p.plain)===`porcento`?n+1:0;u.set(t,{idea:i?`@pct`:`@num`,from:t,to:i||n,past:!1,sure:1,value:r})}for(let n of t){let t=ud[n.kind];if(n.to-n.from!==1||!a.some(e=>n.from<e.to&&n.to>e.from)||/^@(artista|titulo)$/.test(t)&&/^(tocar|ouvir|cantar|soltar|por|musica)$/.test(of(e,n.from)??``)){for(let e=n.from;e<n.to;e++)u.delete(e);u.set(n.from,{idea:t,from:n.from,to:n.to,past:!1,sure:n.likeness,name:n})}}let m=e.some(e=>{var t;return tf.has(((t=I(e.plain))==null?void 0:t.idea)??``)})||ad.has(((i=sd.exec(e.map(e=>e.plain).join(` `)))==null?void 0:i[1])??``);for(let t=0;t<e.length;){var h,g;let n=u.get(t),i=!n||n.idea===`@num`?Sn(e,t):0;if(i>1||i===1&&(B(e[t].plain)===null||((h=e[t-1])==null?void 0:h.plain)===`em`||Ed.test(((g=l[l.length-2])==null?void 0:g.idea)??``))){l.push({idea:`@lugar`,from:t,to:t+i,past:!1,sure:1}),t+=i;continue}if(n){l.push(n),t=n.to;continue}let a=Sl(c,t);if(a){l.push({idea:a.idea,category:rr(a.parts.join(` `)),from:t,to:t+a.parts.length,past:!1,sure:1}),t+=a.parts.length;continue}let o=r==null?void 0:r.get(t),s=(o==null?void 0:o.plain)??e[t].plain;if(s===`?`)l.push({idea:`?`,from:t,to:t+1,past:!1,sure:0});else if(!L(s)){let n=o?B(s):pd(e,t,l.every(e=>e.idea===`remi`||e.idea===`favor`)),r=n&&(n.idea!==`@cor`||m)?n:{idea:md(e,t)?`~p`:`~`};l.push({past:o!==void 0&&md(e,t),sure:(o==null?void 0:o.likeness)??1,...r,from:t,to:t+1})}t++}return{words:e,tags:l,whens:a,numbers:s,names:t}}var ff=({words:e,tags:t},n)=>{var r;return t[n].idea===`remi`&&(n===t.length-1||t.slice(0,n).every(e=>/^(favor|oi|agora)$/.test(e.idea)))&&!/^(o|do|ao|pro|no|de|com)$/.test(((r=e[t[n].from-1])==null?void 0:r.plain)??``)};function pf(e){var t;let n=e.tags.filter((t,n)=>t.idea!==id&&t.idea!==`favor`&&!ff(e,n)),r=((t=n[n.length-2])==null?void 0:t.idea)===`meu`?2:1;n.length>r&&n[n.length-1].idea===`amigo`&&!/^(eh|ser|ter|querer|como)$/.test(n[n.length-1-r].idea)&&n.splice(-r);let i=new Set,a=n.length,o=0,s=!1;i.add(a<=2?`n${a}`:a<=5?`n3`:a<=9?`n6`:`n10`),a>0&&(i.add(`^${n[0].idea}`),i.add(`${n[a-1].idea}$`));for(let e=0;e<a;e++){let{idea:t}=n[e];i.add(t),(n[e].past||t===`~p`)&&(s=!0),(t===`~`||t===`~p`)&&o++,e+1<a&&i.add(`${t}>${n[e+1].idea}`);for(let r=e+1;r<a;r++){let e=n[r].idea;t!==e&&i.add(t<e?`${t}&${e}`:`${e}&${t}`)}}return s&&i.add(`passado`),o>0&&i.add(o<=2?`s${o}`:o<=4?`s3`:`s5`),[...i]}var V=e=>e.reading.tags.map(e=>e.idea),H=e=>e.reading.words.map(e=>e.plain).filter(e=>e!==`remi`).join(` `),mf=/^(aqui|agora|eh|ser|estar|onde|gente|eu|essa|isso|lugar|sim|poder|salvar|remi|favor|como|@casa|@trabalho)$/;function hf(e){let t=V(e);return t.every(e=>mf.test(e))&&(t.includes(`aqui`)||t.includes(`onde`)&&t.includes(`estar`)||t.includes(`essa`)&&t.includes(`lugar`))}var gf=/^\s*(a\s+)?[\d.,]+\s*(km|m|min)?\s*$/i;function _f(e){let t=new Set;for(let n of[e.label,e.detail??``])if(n!==``){t.add(n);for(let e of n.split(/,|\(|\)|·|•| - | e /))gf.test(e)||t.add(e)}return[...t].map(e=>i(e)).filter(e=>e.length>=3)}var vf=e=>e.map(R).join(``);function yf(e,t){let{words:n}=e.reading,r=/^(a|o|as|os|do|da|de|dos|das|em|no|na|quero|toca|coloca|poe|bota|escolhe|pode|ser|vai|seja|essa|esse|aquela|aquele|pra|para|eh|remi|musica|ir|me|leva|la|lugar)$/;for(;n.length>0&&r.test(n[0].plain);)n=n.slice(1);for(;n.length>0&&/^(por|favor|remi|ai|mesmo|esse|essa)$/.test(n[n.length-1].plain);)n=n.slice(0,-1);if(n.length===0)return null;let i=t.flatMap((e,t)=>n.length===1&&_f(e).some(e=>e.split(` `).includes(n[0].plain))?[t]:[]);if(i.length===1)return{index:i[0],likeness:.95};let a=vf(n);if(a.length<3)return null;let o=t.map(e=>{let t=0;for(let n of _f(e)){let e=b(n);if(t=Math.max(t,h(a,vf(e),.6)),!gf.test(n)){for(let n=1;n<e.length;n++)t=Math.max(t,h(a,vf(e.slice(0,n)),.6)-.04);for(let n of e.slice(1))n.plain.length>=4&&(t=Math.max(t,h(a,R(n),.6)-.08))}}return t}),s=Math.max(...o),c=o.filter(e=>e>=s-.05).length;return s>=(a.length<=5?.86:.76)&&c===1?{index:o.indexOf(s),likeness:s}:null}function bf({detail:e}){let t=/(\d+(?:[.,]\d+)?)\s*(km|m)\b/.exec(e??``);return t?Number(t[1].replace(`,`,`.`))*(t[2]===`km`?1e3:1):null}function xf({reading:{words:e}},t){for(let r=0;r<e.length;r++){var n;let i=A(e,r);if(i&&t.test(((n=e[i.to])==null?void 0:n.plain)??``))return i.value}return null}var Sf=[[/^(musica|tocar|ouvir)$/,`music.`],[/^(rota|levar|ir|navegar|gps|mapa|lugar)$/,`nav.`],[/^(aplicativo|abrir)$/,`app.`]];function Cf(e,t){var n,r;let{tags:a,words:o}=e.reading,s=t.length,c=(e,t=.97)=>({intent:{id:`answer.pick`,index:e,text:null},score:t}),l=V(e);if(l.includes(`@ordem`)&&l.length<=5&&!(l[0]===`@ordem`&&/^(eu|gente|ele|voce|parente|amigo)$/.test(l[1]??``))){let e=a.find(e=>e.idea===`@ordem`).value;if(e<=s)return c(e-1)}let u=o.filter(e=>!/^(a|o|numero|opcao|quero|pode|ser|eh|toca|vai|na|no|remi|por|favor)$/.test(e.plain)),d=u.length===1?A(u,0):null;if(d&&d.value>=1&&d.value<=s)return c(d.value-1);let f=H(e);if(/^(?:[ao]s? |ess[ea] )?(?:la )?(?:de|em) (?:cima|baixo)$/.test(f))return c(f.endsWith(`cima`)?0:s-1);if(/^(?:nenhum[ao]? )?(?:(?:quero|nao) )?outr[ao]s?$/.test(f))return{intent:{id:`answer.no`},score:.9};if(/^(?:(?:tem|mostra|quero|nao tem) )?(?:mais(?: opcoes| alguma| algum)?|(?:alguma? )?outr[ao]s?(?: opcoes| opcao)?)$/.test(f))return{intent:{id:`answer.pick`,index:null,text:`outra`},score:.85};if(/^(?:pode )?(?:escolh(?:e|er|a) voce|voce (?:que )?(?:escolhe|decide|sabe)|[ao] que voce (?:quiser|achar|preferir)(?: melhor)?)$/.test(f))return c(0,.9);let p=xf(e,/^(quilometros?|km)$/);if(p!==null&&l.length<=5){let e=t.map(e=>Math.abs((bf(e)??1/0)/1e3-p)),n=e.indexOf(Math.min(...e));if(e[n]<=Math.max(.6,p*.1))return c(n)}let m=(n=Sf.find(([e])=>l.length<=3&&l.some(t=>e.test(t))))==null?void 0:n[1],h=m?t.flatMap(({intent:e},t)=>e.id.startsWith(m)?[t]:[]):[];if(h.length===1&&s>1)return c(h[0],.9);let g=hf(e)?t.findIndex(({label:e})=>i(e)===`onde estamos`):-1;if(g>=0)return c(g);let _=yf(e,t);if(_&&_.likeness>=.9)return c(_.index,_.likeness);if(l.length<=3&&o.some(e=>e.plain===`meio`))return c(Math.floor((s-1)/2));if(l.length<=5&&!a.some(e=>e.past||e.idea===`~`||e.idea===`~p`)){if(l.some(e=>e===`ultimo`||e===`fim`))return c(s-1);if(l.some(e=>e===`perto`||e===`prox`||e===`distancia`)){let e=t.map(bf);if(e.every(e=>e!==null))return c(e.indexOf(l.includes(`distancia`)?Math.max(...e):Math.min(...e)));if(!l.includes(`nao`)&&t.every(({intent:e})=>e.id.startsWith(`nav.`)))return c(l.includes(`distancia`)?s-1:0,.85)}if(l.includes(`recente`))return{intent:{id:`answer.pick`,index:null,text:`mais recente`},score:.95};if(l.includes(`qualquer`)||l.includes(`indiferente`)||l.includes(`algum`)&&!l.includes(`nao`))return c(0,.9)}if(_)return c(_.index,_.likeness);let v=o.length<=7?(r=/^(?:[ao]s? |ess[ea] |aquel[ea] )(?:de|d[ao]s?) (.+)$/.exec(f))==null?void 0:r[1]:void 0;return v?{intent:{id:`answer.pick`,index:null,text:v},score:.8}:null}function U({words:e,tags:t}){let n=Array(e.length);for(let e of t)n.fill(e,e.from,e.to);return n}var wf=/^(?:por|com|sem|sobre)$/;function Tf(e,t,n,r,i){let a=U(e),{from:o,to:s}=t,c=(t,n)=>!(i!=null&&i(t))&&(a[t]?n.has(a[t].idea):L(e.words[t].plain)||e.words[t].plain===`?`);for(;o<s&&c(o,n);)o++;for(;s>o&&c(s-1,r);)s--;for(;s>o&&s<t.to&&wf.test(e.words[s-1].plain);)s++;return{from:o,to:s}}var W=(e,{from:t,to:n})=>e.slice(t,n).filter(e=>e.plain!==`?`).map(e=>e.raw).join(` `),G=[`descarte`,`favor`,`remi`,`oi`,`saudacao`,`sera`,`voce`,`poder`,`eu`,`me`,`agora`,`sim`,`e`,`entender`,`ja`,`gente`,`amigo`,`obrigado`],Ef=new Set([...G,...`levar ir vai vamos lado visitar navegar chegar chega querer quer precisar voltar passar por abrir comecar ligar calcular recalcular trocar destino gps mapa procurar mostrar tocar continuar saber dar fazer nao so logo rota caminho pra para ate em de a que ter estar como onde cade aqui mais qual ser eh ver mandar pegar parar botar perto prox informacao agora mas ficar achar outra deixar lista viagem viajar direcoes depois ja pesquisar soltar sair vir acho se alternativo rapido lugar embora salvar @quando`.split(` `)]),ep=new Set([...G,...`levar rota calcular recalcular gps mapa destino em pra para la aqui perto prox de fazer comecar navegar cansar rapido mais denovo embora como pelo @quando`.split(` `)]),tp=new Set([...Ef,...`quanto quantotempo quehoras quando km distancia tempo faltar demorar pedagio radar transito velocidade limite la previsto ainda muito perto cidade todo litro hora dia se dirigir rodar`.split(` `)]),np={socorro:`hospital`,xixi:`fuel`,quebrado:`mechanic`,comer:`restaurant`,dormir:`hotel`,abastecer:`fuel`,encher:`fuel`,combustivel:`fuel`,alcool:`fuel`,tanque:`fuel`,pneu:`fuel`,descansar:`hotel`};function rp(e){let t=e.tags.find(e=>np[e.idea]),n=dp(e);return t?{text:``,category:np[t.idea],...n?{where:n}:{}}:null}function ip({tags:e}){return e.some(e=>e.category||e.name||np[e.idea])||!e.some(e=>/^(cansar|parar|corpo)$/.test(e.idea))?null:e.some(e=>e.idea===`carro`)?{place:{text:``,category:`parking`},sure:.9}:{place:{text:``,category:`fuel`},sure:.55}}function ap({tags:e,words:t}){var n;let r=e=>t.some(t=>e.test(t.plain));if(r(/^lav(?:o|a|ar|amos)$/)&&e.some(e=>e.idea===`carro`))return{place:{text:`lava jato`,where:`here`},sure:e.some(e=>/^(onde|lugar|aqui|perto)$/.test(e.idea))?1:.6};if(r(/^(?:conhecer|passear|visitar|fazer)$/)&&e.some(e=>e.idea===`ter`)&&e.some(e=>/^(aqui|perto|cidade|local|lugar)$/.test(e.idea)))return{place:{text:`pontos turísticos`,where:`here`},sure:1};if(!(e.some(e=>e.idea===`onde`)||((n=e[0])==null?void 0:n.idea)===`ter`&&e.some(e=>/^(aqui|perto|prox)$/.test(e.idea)))||e.some(e=>e.category))return null;if(r(/^(?:dorme|durmo|dormimos)$/))return{place:{text:``,category:`hotel`},sure:1};let i=(...t)=>e.some(e=>t.includes(e.idea));return i(`trocar`,`compra`)&&i(`oleo`,`bateria`)?{place:{text:``,category:`mechanic`},sure:1}:i(`trocar`,`compra`)&&i(`pneu`)?{place:{text:``,category:`tyres`},sure:1}:i(`compra`)?{place:{text:``,category:`supermarket`},sure:.9}:null}var op=/^(onde|ter|cade|achar|procurar|mostrar|qual|ser|eh|de|em|com|mais|perto|prox|aqui|agora|aberto|cidade|bom|~|comum|local|@lugar|@categoria)$/,sp=e=>{var t,n,r;let{tags:i}=e;if(ap(e))return/^(onde|ter)$/.test(i[0].idea);let a=i.some((e,t)=>{var n;return t>0&&e.idea===`mais`&&((n=i[t+1])==null?void 0:n.idea)===`prox`});return(a||(((t=i[0])==null?void 0:t.idea)===`onde`?((n=i[1])==null?void 0:n.idea)===`ter`:/^(achar|procurar|mostrar)$/.test(((r=i[0])==null?void 0:r.idea)??``)&&i.some(e=>/^(perto|prox)$/.test(e.idea))))&&i.some(e=>z(e.idea)||a&&e.idea===`local`)&&i.every(e=>op.test(e.idea)||G.includes(e.idea))},cp=/^(levar|ir|vamos|navegar|continuar|gps|rota)$/,lp=({tags:e})=>e.some((t,n)=>{var r,i,a;return cp.test(t.idea)&&!t.past&&/^(em|ate|pra|para)$/.test(((r=e[n+1])==null?void 0:r.idea)??``)&&(((i=e[n+2])==null?void 0:i.category)!==void 0||/^@(casa|trabalho|lugar)$/.test(((a=e[n+2])==null?void 0:a.idea)??``))&&!e.slice(0,n).some(e=>e.category!==void 0||/^(ter|onde|procurar|achar|mostrar|cade|qual)$/.test(e.idea))}),up=({tags:e})=>e.some((t,n)=>{var r;return t.idea===`anterior`&&((r=e[n+1])==null?void 0:r.idea)===`de`});function dp(e){let{tags:t}=e;if(up(e))return`route`;if(t.some(e=>e.idea===`nocaminho`))return t.some(e=>e.idea===`quebrado`)?`here`:`route`;for(let e=0;e<t.length;e++){var n,r;let i=(n=t[/^(meu|gente)$/.test(((r=t[e-1])==null?void 0:r.idea)??``)?e-2:e-1])==null?void 0:n.idea;if((t[e].idea===`rota`||t[e].idea===`estrada`||t[e].idea===`viagem`||t[e].idea===`frente`)&&(i===`em`||i===`durante`||i===`pelo`))return`route`;if(t[e].idea===`destino`)return`destination`}}var fp=.79,pp=new Set([`de`,`em`,`pra`,`para`]),mp=new Set([`vamos`,`ir`,`vai`,`levar`,`chegar`,`navegar`,`voltar`]);function hp(e,t){var n;let r=e=>e!==void 0&&!ep.has(e.idea);for(let i=e.length-2;i>t;i--)if(e[i]&&mp.has(e[i].idea)&&!pp.has(((n=e[i-1])==null?void 0:n.idea)??``)&&e.slice(i+1).some(r))return i+1;return t}function gp(e,t){let n=U(e);for(let a=t+1;a+1<e.words.length;a++){var r,i;let t=(r=n[a])==null?void 0:r.idea,o=((i=n[a+1]??n[a+2])==null?void 0:i.idea)??``;if((t===`que`||t===`porque`||t===`mas`)&&/^(eu|gente|estar|ja|precisar|ter|nao|ele|querer)$/.test(o)||t===`com`&&/^(que|essa|tanque|combustivel|alcool|pedagio)$/.test(o)||t===`de`&&/^(combustivel|alcool|pedagio)$/.test(o)||/^(passando|parando)$/.test(e.words[a].plain)&&/^(por|pel[oa]s?|em|n[oa]s?|num|numa)$/.test(e.words[a+1].plain)||/^(antes|depois)$/.test(e.words[a].plain)&&/^d[aeo]$/.test(e.words[a+1].plain)||/^pel[ao]$/.test(e.words[a].plain)&&/^(litoral|interior|serra|br|contorno|marginal|rodovia|estrada|rodoanel|norte|sul|praia)$/.test(e.words[a+1].plain)||/^(tenho|preciso|to|estou|quero|vou)$/.test(e.words[a].plain)||e.words[a].plain===`se`&&/^(sair|eu|ir|gente|agora)$/.test(o))return a}return e.words.length}function _p(e,t){let n=U(e),r=e=>{var t,r;return/^(@lugar|@casa|@trabalho|@categoria|local|rua)$/.test(((t=n[e])==null?void 0:t.idea)??``)||((r=n[e])==null?void 0:r.idea)===`~`};if(!e.words.some((e,t)=>/^(ate|pra|para|pro|em|no|na|ao)$/.test(e.plain)&&(r(t+1)||n[t+1]===void 0&&r(t+2)))){var i;let t=e.tags.find(e=>e.idea===`@lugar`);if(t)return{text:((i=t.name)==null?void 0:i.name)??W(e.words,t)};let r=e.words.findIndex(e=>/^(?:fica|eh|esta|dah)$/.test(e.plain));return r>0&&r<=4&&e.words.slice(0,r).every((e,t)=>{var r,i;return((r=n[t])==null?void 0:r.idea)===`~`||((i=n[t])==null?void 0:i.idea)===`local`||L(e.plain)||t>0&&/^d[aeo]s?$/.test(e.plain)})&&e.tags[0].idea===`~`?{text:W(e.words,{from:0,to:r})}:null}let{place:a,sure:o}=Cp(e,t,tp);return a&&o>=.8?a:null}function vp(e,t=0){var n,r;let i=U(e),a=e.tags.filter(e=>e.idea===`@casa`||e.idea===`@trabalho`),o=e=>{var t,n;return((t=((n=i[e.from-1])==null?void 0:n.idea)===`meu`?i[e.from-2]:i[e.from-1])==null?void 0:t.idea)===`de`&&i.some((t,n)=>n>=e.to&&/^(ate|pra)$/.test((t==null?void 0:t.idea)??``))},s=a.filter(e=>!o(e)),c=s.find(e=>e.from>=t)??s[0];if(!c)return null;let l=((n=i[c.to])==null?void 0:n.idea)===`de`?(r=i[c.to+1])==null?void 0:r.idea:void 0;return l&&(z(l)||/^(ele|meu|seu|amigo|local|cidade|@artista|@lugar|@categoria)$/.test(l))?null:c.idea===`@casa`?`home`:`work`}var yp=new Set([...G.filter(e=>e!==`agora`),`salvar`,`trocar`,`por`,`lugar`,`de`,`meu`,`querer`,`recente`]),bp=/^(rua|@lugar|~|comum|de|em|e|@num|@ordem|numero|local|cidade|estrada|evento|objeto|@cor|@artista|@titulo)$/;function xp(e,t){var n,r,i;let{tags:a,words:o}=e,s=a.findIndex(e=>/^(@casa|@trabalho|morar)$/.test(e.idea)),c=a.findIndex(e=>/^(salvar|trocar|por)$/.test(e.idea));if(s<0||a.some(e=>e.past||e.idea===`aqui`))return null;let l=a.length-1-(a[a.length-1].idea===`favor`),u=c>=0&&s===l&&((n=a[s-1])==null?void 0:n.idea)===`meu`?s-1:s,d=c>=0&&s===l&&((r=a[u-1])==null?void 0:r.idea)===`como`,f=/^(em|como|para|pra|ser|ficar)$/;if(!d&&!a.slice(0,s).every(e=>yp.has(e.idea)))return null;let p=d?c+1:s+1;if(!d)for(;f.test(((i=a[p])==null?void 0:i.idea)??``);)p++;let m=a.slice(p,d?u-1:l+1),h=m.some(e=>e.idea===`rua`),g=a.slice(0,s).some(e=>/^(meu|eu|lugar)$/.test(e.idea));if(!d&&p===s+1||!(c>=0?h||m.some(e=>e.idea===`@lugar`):h&&g)||!m.every(e=>bp.test(e.idea)))return null;let{from:_}=m[0];for(;L(o[_].plain);)_++;let v=t.filter(e=>(e.kind===`place`||e.kind===`city`)&&e.likeness>=.85);return{as:a[s].idea===`@trabalho`?`work`:`home`,place:{text:Tp(e,{from:_,to:m[m.length-1].to},v)}}}function Sp({tags:e,words:t}){var n;let r=e.findIndex(e=>/^(busc|peg|deix|lev|visit)/.test(t[e.from].plain)),i=e[((n=e[r+1])==null?void 0:n.idea)===`meu`?r+2:r+1];return r<0||!i||!(/^(parente|amigo)$/.test(i.idea)||z(i.idea)&&!t[e[r].from].plain.startsWith(`visit`))?null:t.findIndex((e,t)=>t===i.to&&/^(n[ao]s?|em|pr[ao]s?|para|ao)$/.test(e.plain))+1||null}function Cp(e,t,n=Ef){var r,i,a,o;let{words:s}=e,c=U(e),l=t.filter(e=>(e.kind===`place`||e.kind===`city`)&&e.likeness>=.72),u=e.tags.filter(e=>e.idea===`@lugar`),d=dp(e),f=e=>u.some(t=>e>=t.from&&e<t.to),p=Tf(e,{from:0,to:s.length},n,new Set,f),m=hp(c,p.from),h=n===tp?e.tags.find(e=>e.from>m&&/^(quanto|quantotempo|quehoras)$/.test(e.idea)&&!f(e.from)):void 0,g=Tf(e,{from:m,to:Math.max(m,Math.min(gp(e,m),(h==null?void 0:h.from)??s.length))},m>p.from?n:pp,n===tp?tp:ep,f),_=e=>{var t,n,r;return(((t=s[e])==null?void 0:t.raw)===`são`||((n=s[e])==null?void 0:n.plain)===`sao`||((r=s[e])==null?void 0:r.plain)===`nossa`)&&v(e+1)},v=e=>{var t,n;return z((t=c[e])==null?void 0:t.idea)||/^(@lugar|@artista|@titulo|@cor|@ordem|local)$/.test(((n=c[e])==null?void 0:n.idea)??``)},y=e.tags.find(e=>{var t;return e.category!==void 0&&e.idea===`@categoria`&&!(ir(s[e.from].plain)&&((t=c[e.from-1])==null?void 0:t.idea)===`rua`)});if(y){let t=y.to,n=e=>(e>y.to?/^(d[aeo]s?|e)$/:/^d[ao]s?$/).test(s[e].plain)&&v(e+1);for(;t<s.length&&(n(t)||!or.has(s[t].plain)&&(v(t)||_(t)||ir(s[t].plain)));)t++;let r=l.find(e=>e.kind===`place`&&e.from<=y.from&&e.to>=y.to&&e.likeness>=.8);if(r)return{place:{text:r.name,category:y.category},sure:1};let i=ir(s[y.from].plain)||t>y.to&&!/^(em|na|no|por|pelo|pela|ate|para|pra)$/.test(s[y.to].plain),a=e.tags.some(e=>e.idea===`perto`||e.idea===`prox`||e.idea===`aqui`),o=i||up(e)?null:wp(e,l,y.to),c={text:i?W(s,{from:y.from,to:t}):o?`${s[y.from].raw} em ${o}`:``,category:y.category};return d?c.where=d:a&&(c.where=`here`),{place:c,sure:i?.95:1}}if(up(e)&&rp(e))return{place:rp(e),sure:1};let b=vp(e,m);if(b)return{place:{text:``,saved:b},sure:1};if(g.from>=g.to&&c.some(e=>(e==null?void 0:e.idea)===`embora`))return{place:{text:``,saved:`home`},sure:.6};if(g.from>=g.to)return{place:rp(e),sure:1};let x=l.find(e=>e.likeness>=.8&&e.from<=g.from+1&&e.to>=g.to&&s.slice(g.from,e.from).every(e=>L(e.plain)));if(x)return{place:{text:x.name},sure:x.likeness};let S=l.find(e=>e.likeness>=.85&&e.to>=g.to&&e.from>g.from&&/^(pra|para|pro|ate)$/.test(s[e.from-1].plain));if(S)return{place:{text:S.name},sure:S.likeness};let{from:C}=g;s[C].plain===`la`&&/^(em|no|na|pra|pro|para)$/.test(((r=s[C+1])==null?void 0:r.plain)??``)&&C+2<g.to&&(C+=2);for(let e=C+1;e<g.to-1;e++)((i=c[e])==null?void 0:i.idea)===`rua`&&/^(na|no|em|ate|pra|para)$/.test(s[e-1].plain)&&(C=e);let w=u.filter(e=>e.from>C&&e.to<=g.to&&/^(em|pra|pro|para|ate)$/.test(s[e.from-1].plain)).pop();w&&!c.slice(C,w.from).some(e=>/^(rua|local|estrada|parente|amigo|@casa|@categoria)$/.test((e==null?void 0:e.idea)??``))&&(C=w.from);let T=Sp(e);T!==null&&T>C&&T<g.to&&(C=T);for(let e=C+1;e<g.to-1;e++)s[e].plain===`ate`&&(C=e+1);for(;C<g.to-1&&L(s[C].plain);)C++;let E=Tp(e,{from:C,to:g.to},l),D=e.tags.filter(e=>e.from>=C&&e.to<=g.to),O=D.some(e=>z(e.idea)||/^(@lugar|@categoria|rua|estrada|cidade|local|@artista|@titulo|@app)$/.test(e.idea));if(!O&&D.some(e=>np[e.idea]))return{place:rp(e),sure:1};let k=T!==null&&!s.some(e=>e.plain.startsWith(`visit`))||((a=c[C-1])==null?void 0:a.idea)===`levar`&&/^(seu|meu|ele|parente)$/.test(((o=c[C])==null?void 0:o.idea)??``),ee=e.tags.some(e=>/^(ir|vamos|precisar|ter|querer|gente)$/.test(e.idea)),A=e.tags.some(e=>e.idea===`prox`||e.idea===`perto`);if(A||d){let e=D.flatMap(e=>e.idea===`~`?vd(s[e.from]):[]).find(e=>e.likeness>=fp&&rr(e.plain));if(e)return{place:{text:``,category:rr(e.plain),where:d??`here`},sure:e.likeness}}return{place:{text:E,...A?{where:d??`here`}:{}},sure:k?ee?.58:.4:O?.95:.6}}function wp(e,t,n){let{words:r}=e,i=U(e);for(let e=n;e+1<r.length;e++){var a,o;if(!/^(em|no|na|de|do|da)$/.test(r[e].plain))continue;let n=t.find(t=>t.kind===`city`&&t.from===e+1&&t.likeness>=.85);if(n)return n.name;let s=e+1;for(;((a=i[s])==null?void 0:a.idea)===`~`||((o=i[s])==null?void 0:o.idea)===`@lugar`;)s++;if(r[e].plain===`em`&&s>e+1)return W(r,{from:e+1,to:s})}return null}function Tp(e,t,n){let{words:r,numbers:i}=e,a=[],o=/^(rua|avenida|travessa|alameda|rodovia|estrada|br)$/.test(r[t.from].plain);for(let e=t.from;e<t.to;){let l=i.find(t=>t.from===e),u=n.find(n=>n.from===e&&n.to<=t.to&&n.likeness>=.85),d=l!==void 0&&e>t.from+1&&(l.to===t.to||r[e-1].plain===`numero`||/^(em|no|na)$/.test(r[l.to].plain));if(r[e].plain===`numero`&&i.some(t=>t.from===e+1))e++;else if(o&&d)a.push(String(l.value)),e=l.to;else if(u)a.push(u.name),e=u.to;else{var s,c;let n=((s=r[e+1])==null?void 0:s.plain)===`do`?void 0:cr(r[e].plain);/^(interior|estado)$/.test(r[e].plain)&&/^d[eo]$/.test(((c=r[e+1])==null?void 0:c.plain)??``)&&e>t.from?e++:r[e].plain!==`?`&&a.push(n??r[e].raw),e++}}return a.join(` `)}function Ep(e,t){let{words:n}=e,r=U(e),i=t.find(t=>t.kind===`city`&&t.likeness>=.76&&!e.whens.some(e=>t.from<e.to&&t.to>e.from));if(i)return i.name;for(let e=0;e+1<n.length;e++){var a,o,s,c;if(!/^(em|na|no|de|do|da|pra|para|ate)$/.test(n[e].plain))continue;let t=e+1,i=!1;for(;t<n.length&&(z((a=r[t])==null?void 0:a.idea)||((o=r[t])==null?void 0:o.idea)===`@lugar`||((s=r[t])==null?void 0:s.idea)===`@tema`||t>e+1&&/^(d[aeo]s?)$/.test(n[t].plain)&&z((c=r[t+1])==null?void 0:c.idea));){var l,u;(((l=r[t])==null?void 0:l.idea)===`~`||((u=r[t])==null?void 0:u.idea)===`@lugar`)&&(i=!0),t++}if(i||t>e+2&&n[e].plain===`em`)return t===e+2&&cr(n[e+1].plain)||W(n,{from:e+1,to:t})}return null}function em(e){let t=t=>e.words.some(e=>t.test(e.plain)),n=t(/^(etanol|alcool)$/);if(n&&t(/^gasolina$/))return;let r=t(/^aditivad[ao]$/);return n?r?`etanol-aditivado`:`etanol-comum`:t(/^(premium|podium)$/)?`gasolina-premium`:r?`gasolina-aditivada`:t(/^gasolina$/)?`gasolina-comum`:void 0}var tm=e=>e<15,nm=1e3,rm=80;function im(e,t){let{words:n}=e,r=e=>{var t;return((t=n[e])==null?void 0:t.plain)??``},i=U(e),a={id:`fuel.log`};i.some((e,t)=>(e==null?void 0:e.idea)===`encher`||r(t)===`tanque`&&(r(t+1)===`cheio`||r(t+2)===`cheio`))&&(a.full=!0);for(let e=0;e<n.length;){if(!A(n,e)||/^uma?$/.test(r(e))&&!/^litros?$/.test(r(e+1))){e++;continue}let t=A(n,e);if(/^(litros?|l)$/.test(r(t.to))){let n=r(t.to+1)===`e`&&r(t.to+2)===`meio`;a.litres=t.value+(n?.5:0),e=t.to+(n?3:1);continue}if(/^(km|quilometros?)$/.test(r(t.to))){t.value>=nm&&(a.odometerKm=t.value),e=t.to+1;continue}let i=ee(n,e),{money:o}=i,{to:s}=i,c=/^(o|no|por|cada)$/.test(r(s))&&/^litro$/.test(r(s+1))||r(s)===`cada`;c&&(s+=2),c||tm(i.value)&&(o||!Number.isInteger(i.value)||r(e-1)===`a`)?a.pricePerLitre=i.value:o||i.value>rm||/^(por|deu|paguei|gastei|total)$/.test(r(e-1))?a.total=i.value:a.litres===void 0&&i.value>=3&&(a.litres=i.value),e=Math.max(s,e+1)}let o=em(e);o&&(a.grade=o);let s=lm(e,t,i);return s&&(a.station=s),a}function am(e,t,r){var i;let{words:a}=t;if(e.odometerKm===0){let t=n(a);return t===null?null:{log:{...e,total:t},sure:.95}}let o=im(t,r),s=[o.litres,o.total,o.pricePerLitre].filter(e=>e!==void 0);if(o.full||s.length>1)return{log:{...e,...o},sure:.93};let c=a.findIndex(({plain:e},t)=>!/^uma?$/.test(e)&&A(a,t)!==null);if(c<0)return null;let{value:l,money:u}=ee(a,c);if(/^litros?$/.test(((i=a[A(a,c).to])==null?void 0:i.plain)??``))return{log:{...e,litres:o.litres},sure:.95};let d=e.litres===void 0&&e.total===void 0;return tm(l)&&e.pricePerLitre===void 0&&!(d&&Number.isInteger(l))?{log:{...e,pricePerLitre:l},sure:.95}:u||e.litres!==void 0||l>rm?{log:{...e,total:l},sure:.93}:{log:{...e,litres:l},sure:.85}}var om=[`total`,`pricePerLitre`,`litres`];function sm({litres:e=0,pricePerLitre:t=0}){return Number.isInteger(e*2)?/(00|90?)$/.test(String(Math.round(t*1e3)))?`total`:`pricePerLitre`:`litres`}function cm(e,t,r){let{litres:i,total:a}=e,o=t.tags.some(e=>e.idea===`odometro`),s=n(t.words);if(s!==null&&(o||s>=nm))return{...e,odometerKm:s};if(o)return i&&a?{...e,pricePerLitre:a/i,total:void 0,odometerKm:0}:null;let c=im(t,r),l=t.tags.some(e=>e.idea===`nao`),u=om.filter(e=>c[e]===void 0);if(u.length===om.length){let n=t.words.map(e=>e.plain).join(` `);return c.full&&(t.words.length<=2||/\btanque\b/.test(n))?{...e,full:!l||void 0}:c.grade&&/^(?:nao )?(?:eh|foi|era) /.test(n)?{...e,grade:c.grade}:c.station&&/^(?:nao )?(?:(?:foi|era|abasteci|coloquei|botei) n[oa]|posto) /.test(n)?{...e,station:c.station}:null}let d=u.length===2&&u.includes(sm(e))?sm(e):u[0];return{...e,...c,...d&&{[d]:void 0}}}function lm(e,t,n){var r,i;let{words:a}=e,o=a.findIndex(e=>e.plain===`posto`),s=t.find(e=>e.kind===`place`&&e.likeness>=.8&&(o<0||e.from<=o&&e.to>o));if(s)return s.name;let c=o>=0?o:a.findIndex((e,t)=>{var r,i;return/^(no|na)$/.test(e.plain)&&(z((r=n[t+1])==null?void 0:r.idea)||ir(((i=a[t+1])==null?void 0:i.plain)??``))})+1;if(c<=0&&o<0)return;let l=o>=0?c+1:c,u=e=>{var t,r;return/^(a|e|que|por|com|de|deu|hoje|agora|ontem|litros?)$/.test(a[e].plain)||((t=n[e])==null?void 0:t.past)===!0||((r=n[e])==null?void 0:r.idea)===`encher`};for(;l<a.length&&!u(l)&&!e.numbers.some(e=>e.from===l);)l++;return/^(da|do|dos|das)$/.test(((r=a[l])==null?void 0:r.plain)??``)&&z((i=n[l+1])==null?void 0:i.idea)&&(l+=2),l>c+ +(o>=0)?W(a,{from:c,to:l}):void 0}var um=new Set([...G.filter(e=>e!==`eu`&&e!==`voce`&&e!==`ja`),...`que de pra para por aqui la em com mais menos recente anterior prox passar passada denovo outra algum qualquer indiferente bom todo so sem ate essa isso aquela favorito alto baixo misturar repetir tocar musica som moda artista album lista video radio logo vai @app @quando @num @pct @ordem`.split(` `)]),dm=/^(ele|parente|corpo|objeto|cabine)$/,fm=/^(~|@titulo|@artista)$/,pm=new Set([...G,`querer`,`que`,`de`,`ter`,`como`,`se`,`ver`,`dar`,`pra`,`para`,`vontade`]);function mm({tags:e,words:t}){var n;let r=e.length-(/^(ele|favor|remi)$/.test(((n=e[e.length-1])==null?void 0:n.idea)??``)?2:1),i=e.findIndex(e=>/^@(artista|titulo)$/.test(e.idea));return i>=0&&i<r&&t[e[r].from].plain===`toca`&&!e.slice(0,r).some(e=>/^(tocar|ele|parente|nao)$/.test(e.idea))?{by:`before`,from:e[i].from}:null}function hm(e){var t;let{tags:n,words:r}=e,i=mm(e);if(i)return i;let a=n.findIndex((e,t)=>{var r;return/^(tocar|ouvir|por)$/.test(e.idea)||e.idea===`cantar`&&fm.test(((r=n[t+1])==null?void 0:r.idea)??``)});if(a<0||n[a].past||n.slice(0,a).some(e=>!pm.has(e.idea)))return null;let o=e=>n[e]!==void 0&&!n[e].past&&!um.has(n[e].idea),s=n.findIndex((e,t)=>t>a&&e.idea===`musica`);return s>0&&s<=a+2?o(s+1)&&/^(?:a|aquela)$/.test(r[n[s].from-1].plain)?{by:`title`,from:n[s].to}:null:n[a].idea===`por`?((t=n[a+1])==null?void 0:t.idea)===`~`&&/^(um|uma|uns|umas)$/.test(r[n[a+1].from-1].plain)?{by:`one`,from:n[a].to}:null:o(a+1)&&!dm.test(n[a+1].idea)?{by:n[a].idea===`ouvir`?`wish`:`verb`,from:n[a].to}:null}var gm=/^(music|volume|screen(?!\/settings)|app\.open|style|display|nav\.(start|stop))/,_m=/^(style|screen\/(?!music|video)|nav\.(go|nearby|save))/,vm=/^(weather|nav\.voice|remi|voice|chat)/,ym=/^(tempo|clima|previsao|como)$/,bm=/^(voce|remi|voz)$/;function xm(e,{by:t,from:n},{tags:r}){var i;let a=r.length<=2&&r.some(e=>/^@(lugar|casa|trabalho|categoria)$/.test(e.idea)),o=ym.test(((i=r.find(e=>e.from>=n))==null?void 0:i.idea)??``),s=r.some(e=>e.idea===`assunto`),c=e=>t===`one`?e===`app.open`?.6:0:t===`title`||t===`before`?+!/^(music\.(?!play|previous|next|what|library)|volume)/.test(e):t===`wish`&&_m.test(e)?1:gm.test(e)||/^nav\.(go|nearby)/.test(e)&&a||t===`wish`&&vm.test(e)&&(e.startsWith(`weather`)?o:e.startsWith(`nav`)||r.some(e=>bm.test(e.idea)))?0:e.startsWith(`off-topic`)?+!s:e===`unknown`?.6:1,l=0,u=e.flatMap(({meaning:e,p:t})=>{let n=e===`music.play/name`?1:c(e);return l+=t*n,n>0?[]:[{meaning:e,p:t}]});return l>0?[...u,{meaning:`music.play/name`,p:l}].sort((e,t)=>t.p-e.p):u}var Sm=new Set([...G,`tocar`,`ouvir`,`por`,`soltar`,`mandar`,`querer`,`quer`,`dar`,`vamos`,`ir`,`vai`,`comecar`,`ligar`,`ver`,`pra`,`para`,`play`,`escolher`,`abrir`,`que`,`com`,`de`,`em`,`fazer`,`nao`,`mas`,`aqui`,`procurar`,`mostrar`,`deixar`,`continuar`,`passar`,`saber`]),Cm=new Set([`tocar`,`ouvir`,`soltar`,`por`]),wm=new Set([...Sm,`se`,`ter`,`como`,`@quando`,`meu`,`parente`]),Tm=new Set([...G,`tocar`,`pra`,`para`,`ouvir`,`aqui`,`carro`,`so`,`muito`,`gps`,`em`,`de`,`com`,`que`,`ter`,`por`,`denovo`,`fonte`,`telefone`]),Em=new Set(`video.musica.moda.som.artista.album.aquela.essa.isso.outra.algum.qualquer.indiferente.antigo.pouco.coisa.chamar.nome.so.todo.recente.ultimo.bom.baixei.de.com.que.em.eu.mais.por.lista.meu.cantar.eh.ser.ultimavez.legal.elogio.pra.ter.prox.tocar.agora.falar.fonte.ritmo.relaxar`.split(`.`)),eh={pagodinho:`pagode`,pagodao:`pagode`,sambinha:`samba`,sambao:`samba`,forrozinho:`forro`,forrozao:`forro`,forrobodo:`forro`,rockzinho:`rock`,rockinho:`rock`,rockzao:`rock`,popzinho:`pop`,funkao:`funk`,bregao:`brega`,tecnobrega:`brega`,sertaneja:`sertanejo`,sertanejos:`sertanejo`,sertanejao:`sertanejo`,caipira:`sertanejo`,modao:`sertanejo`,"moda de viola":`sertanejo`,"modas de viola":`sertanejo`,"musica de crianca":`infantil`,"musicas de crianca":`infantil`,"musica pra crianca":`infantil`,"musicas pra criancas":`infantil`,"musica de ninar":`infantil`,"musica de amor":`romantica`,"musicas de amor":`romantica`,"musica da igreja":`gospel`,"musicas da igreja":`gospel`,"musica de igreja":`gospel`,louvor:`gospel`,louvores:`gospel`,eletronico:`eletronica`,gaucha:`gauchesca`,gauchesco:`gauchesca`,vanera:`gauchesca`,vaneira:`gauchesca`,vanerao:`gauchesca`,bailao:`gauchesca`,classico:`classica`,romanticas:`romantica`,romantico:`romantica`,romanticos:`romantica`},th=/^(nacional|internacional|raiz|universitari[oa]|antig[oa]s?|brasileir[oa]|gospel|pop|romantic[oa]|das antigas|brabo|pesado)$/;function nh(e,t,n){for(let r of e.tags){if(r.idea!==`@genero`||n(r.from)||!r.name&&e.tags.some(e=>e.to===r.from&&z(e.idea)))continue;if(r.name)return{name:r.name.name,from:r.from,to:r.to,likeness:r.name.likeness};let a=e.words.slice(r.from,r.to).map(e=>e.plain).join(` `),o=eh[a]??a,{to:s}=r;for(;s<e.words.length&&th.test(e.words[s].plain);)s++;let c=W(e.words,{from:r.from,to:s}),l=e=>t.genres.find(t=>i(t)===i(e));return{name:l(c)??l(a)??(s>r.to?c:l(o)??c),from:r.from,to:s,likeness:1}}return null}function rh(e,t,n,r,a){let o=n.filter(e=>e.from>=t.from&&e.to<=t.to),s=e.tags.some(e=>e.idea===`album`),c=e.words.filter((e,n)=>n>=t.from&&n<t.to&&!L(e.plain)).length,l=o.filter(t=>t.kind===`artist`&&!(t.partial&&t.to-t.from===1&&c>1&&I(e.words[t.from].plain))).slice(0,6),u=o.filter(e=>e.kind===`title`).slice(0,10),d=o.filter(e=>e.kind===`album`).slice(0,5),f=t=>a[t]?Em.has(a[t].idea)||a[t].idea===`@genero`:L(e.words[t].plain)||e.words[t].plain===`?`,p={artist:void 0,work:void 0,score:0,loose:1/0};for(let n of[void 0,...l])for(let a of[void 0,...u,...d]){if(!n&&!a||n&&a&&n.from<a.to&&a.from<n.to)continue;let o=0,c=0;for(let r=t.from;r<t.to;r++){let t=n&&r>=n.from&&r<n.to?n:a&&r>=a.from&&r<a.to?a:void 0;t?o+=(t.likeness-(t.partial?.08:0))*pu(e.words[r]):f(r)||c++}if(o-=c*.9,(a==null?void 0:a.kind)===`album`&&(o+=s?.3:-.3),a&&a.likeness<.8&&(o-=.3),n&&a){let e=a.kind===`title`?r.tracks[a.index].artist:r.albums[a.index].artist;o+=e!==null&&i(e)===i(n.name)?.5:-.4}o>p.score&&(p={artist:n,work:a,score:o,loose:c})}return p}function ih(e,t,n){let{words:r}=e,i=e=>{var t;return(t=n[e])==null?void 0:t.idea},{from:a}=t,o=null;for(;a<t.to;){var s;let e=i(a);if(e===void 0&&!L(r[a].plain)||e===`so`&&i(a+1)===`pra`&&i(a+2)===`~`)break;if(e===`musica`||e===`moda`||e===`aquela`||e===`chamar`||e===`nome`)o=`title`;else if(e===`artista`)o=`artist`;else if(e===`album`)o=`album`;else if(r[a].plain===`de`&&a+2===t.to&&!z(i(a+1))&&!/^@(?:artista|genero)$/.test(i(a+1)??``))o=null;else if(e===`de`&&((s=r[a-1])==null?void 0:s.plain)!==`tal`||e===`com`)o=`artist`;else if(e!==void 0&&!Em.has(e)&&r[a].plain!==`tal`)break;a++}let c=a+1<t.to&&i(t.to-1)===`cantar`&&r.slice(0,a).some(e=>e.plain===`que`),l=c?t.to-1:t.to;if(c&&(o=`artist`),a>=l)return null;let u=W(r,{from:a,to:l});if(u===``)return null;let d={text:u},f=-1;for(let e=a+1;e<l-1;e++){let t=r[e].plain;if(!/^(do|da|dos|com)$/.test(t))continue;let n=r.slice(e+1,l),a=n.filter((t,n)=>z(i(e+1+n))).length;(a>=2||o!==null&&o!==`artist`&&a===1&&n.length===1)&&(f=e)}return f>0&&o!==`artist`?(d[o??`title`]=W(r,{from:a,to:f}),d.artist=W(r,{from:f+1,to:l})):o&&(d[o]=u),d}var ah=e=>e>=.93?1:.45+(e-.8)*3.5,oh=/^(?:eu|voce(?! (?:escolh|decid|qu[ei]|sabe))|vou|vai|sei|nao|deixa|quero) /,sh=/^(?:do|desde o) (?:inicio|comeco|zero)$/,ch=/^(?:mas (?:nao|sem) |(?:que|porque|pois) (?:a |o |minha |meu )?(?:eu|gente|nohs|patroa|mulher|marido|mae|pai|filha|filho|esposa|vo|turma|galera|pessoal|ela|ele) (?:gosta|adora|ama|curte|pediu|quer)|(?:que|porque|pois) (?:a )?(?:eu|gente|nohs) (?:quero|queria|vou|estou|esta|gosto|adoro|amo|curto|preciso|mereco|vamos|quer)|(?:pra|para) (?:a )?(?:eu|mim|gente|nohs) \w+[aei]r|que eh? (?:boa|bom|linda|lindo|otima|otimo|top|massa|demais)|e (?:depois|em seguida))\b/;function lh({words:e},t,n,r){let i=e=>{var n;return r(e)||z((n=t[e])==null?void 0:n.idea)};for(let t=n+1;t<e.length;t++){let n=e.slice(t,t+5).map(e=>e.plain).join(` `);if(!r(t)&&i(t-1)&&(ch.test(n)||sh.test(n)))return t}return e.length}function uh({words:e},t,n){let r=e.findIndex((e,t)=>n(t));return r>0&&!/^d[aeo]s?$/.test(e[r-1].plain)&&!t.some((e,t)=>!n(t)&&e&&(Cm.has(e.idea)||z(e.idea)))?r:0}var dh=/^(bem|muito|meio|que|pra|para|porque|pois|enquanto|hoje)$/,fh=({tags:e,words:t},n)=>/^(minha|meu|eu|to|estou|a|o|ja)$/.test(t[n].plain)&&e.some(e=>e.from>=n&&/^(estar|gostar|amar)$/.test(e.idea)),ph=(e,{from:t,to:n},r)=>{let{words:i}=e;return r!==void 0&&r.likeness>=.93&&!r.partial&&(r.kind===`artist`&&i[r.from].plain.length>=5||r.to-r.from>1)&&i.slice(t,r.from).every(e=>L(e.plain))&&r.to<n&&(dh.test(i[r.to].plain)||fh(e,r.to))};function mh({words:e},t,n){var r;let i=e.findIndex((e,t)=>n(t));for(let e=i-1;e>=0;e--)if(Cm.has(((r=t[e])==null?void 0:r.idea)??``))return e+1;let a=e.findIndex((e,n)=>{var r;return Cm.has(((r=t[n])==null?void 0:r.idea)??``)}),o=a>=0&&t.slice(a+1).some(e=>z(e==null?void 0:e.idea))?a+1:0;for(let n=o;n+1<e.length;n++){var s;let e=(s=t[n])==null?void 0:s.idea;if(e!==void 0&&Cm.has(e))o=n+1;else if(e!==void 0&&!wm.has(e))break}return o}var hh=/^(?:natal|ninar)$/,gh=/^(?:musicas?|modas?|clipes?|cancao|cancoes|hinos?)$/;function _h(e,t,n){var r,i,a,o,s,c,l;let{words:u}=e,d=u.find(({plain:e},t)=>{var n,r;return hh.test(e)&&((n=u[t-1])==null?void 0:n.plain)===`de`&&gh.test(((r=u[t-2])==null?void 0:r.plain)??``)});if(d)return{query:{text:d.raw},sure:1};let f=U(e),p=e.tags.filter(e=>e.name&&/^@(artista|titulo)$/.test(e.idea)),m=t.filter(e=>(e.kind===`artist`||e.kind===`title`||e.kind===`album`)&&(p.some(t=>t.name===e)||af(u,e))),h=e=>p.some(t=>e>=t.from&&e<t.to),g=mh(e,f,h),_=((r=u[g])==null?void 0:r.plain)===`de`&&((i=u[g+1])==null?void 0:i.plain)===`volta`&&/^([oa]s?|aquel[ae]s?|ess[ae]s?|minhas?|meus?)$/.test(((a=u[g+2])==null?void 0:a.plain)??``)?g+2:g,v=Cm.has(((o=f[u.length-2])==null?void 0:o.idea)??``)&&((s=f[u.length-1])==null?void 0:s.idea)===`ele`?u.length-2:lh(e,f,_,h),y=Tf(e,{from:Math.max(_,uh(e,f,h)),to:Math.max(_,v)},Sm,Tm,h);y.from>_&&((c=f[y.from-1])==null?void 0:c.idea)===`de`&&(y={...y,from:y.from-1});for(let e of m)e.likeness>=.93&&!e.partial&&e.to>=y.to&&e.from<y.from&&((l=f[e.from])==null?void 0:l.idea)!==`tocar`&&e.to-e.from>=2&&(y={from:e.from,to:e.to});let b=m.find(e=>e.to<=y.from&&e.to-e.from===y.to-y.from&&u.slice(e.from,e.to).every((e,t)=>e.plain===u[y.from+t].plain));b&&m.push({...b,from:y.from,to:y.to});let x=hm(e),S=(x==null?void 0:x.by)===`before`?p.find(e=>e.from===x.from):void 0;S&&(y={from:S.from,to:S.to});let C=rh(e,y,m,n,f);if(C.score<=0||C.loose>0){let t=m.find(t=>ph(e,y,t));t&&(C=rh(e,{from:t.from,to:t.to},m,n,f))}let w=e=>[C.artist,C.work].some(t=>t&&e>=t.from&&e<t.to),T=nh(e,n,w),E=T&&T.to<=_&&e.tags.some(e=>e.from>=_&&z(e.idea))?null:T,D=e=>{var t;return w(e.from)||z((t=f[e.from-1])==null?void 0:t.idea)},O=e.tags.some(e=>!D(e)&&(e.idea===`recente`||e.idea===`baixei`||e.idea===`ultimavez`||e.idea===`ultimo`&&!C.work)),[k,ee]=[Math.min(...[C.artist,C.work].map(e=>(e==null?void 0:e.from)??1/0)),Math.max(...[C.artist,C.work].map(e=>(e==null?void 0:e.to)??0))];if(C.score>0&&(C.loose===0||C.loose===1&&ee-k>=4)){var A,te,ne,re;let e={text:W(u,{from:k,to:ee})};return C.artist&&(e.artist=C.artist.name),((A=C.work)==null?void 0:A.kind)===`title`&&(e.title=C.work.name),((te=C.work)==null?void 0:te.kind)===`album`&&(e.album=C.work.name),E&&(e.genre=E.name),O&&(e.recent=!0),{query:e,sure:ah(Math.min(((ne=C.artist)==null?void 0:ne.likeness)??1,((re=C.work)==null?void 0:re.likeness)??1))-C.loose*.1}}if(E)return{query:{text:W(u,E),genre:E.name,...O?{recent:O}:{}},sure:ah(E.likeness)};let j=ih(e,y,f),ie=((x==null?void 0:x.by)===`verb`||(x==null?void 0:x.by)===`wish`)&&y.from>x.from&&oh.test(u.slice(x.from).map(e=>e.plain).join(` `));if(x&&(x.by===`title`||ie)&&!(j!=null&&j.artist)){let t=W(u,Tf(e,{from:x.from,to:Math.max(x.from,v)},new Set,new Set(G)));if(t!==``)return{query:{text:t,title:t},sure:.9}}if(O){let e=j==null?void 0:j.artist;return{query:e?{text:e,artist:e,recent:O}:{text:``,recent:O},sure:1}}if(!j){let t=Tf(e,{from:_,to:u.length},new Set(G),new Set(G)),n=t.to-t.from>=2&&e.tags.every(e=>e.from<t.from||!Em.has(e.idea)||e.idea===`eu`||e.idea===`que`)?W(u,t):``;return n!==``&&_>0?{query:{text:n,title:n},sure:.5}:{query:null,sure:1}}if(/^n?el[ea]s?$/.test(j.text))return{query:j,sure:.3};let ae=e.tags.filter(e=>e.from>=y.from&&e.to<=y.to&&z(e.idea)).length,oe=j.artist||j.title||j.album||f.some(e=>Cm.has((e==null?void 0:e.idea)??``));return{query:j,sure:(ae>0?.9:.6)*(oe?1:.6)}}var K=e=>e!==`unknown`&&!e.startsWith(`off-topic`),vh=/^(music\.play|music\.library|nav\.go|nav\.nearby|nav\.fact\/(toll|time|distance)|app\.open|trip\.name|fuel\.log|remi\.rename-user|weather|style\.set|off-topic|unknown)/,yh=/^(\?|favor|descarte)$/,bh=e=>e.tags.filter((t,n)=>!yh.test(t.idea)&&!ff(e,n));function xh({tags:e}){var t,n,r;let i=e.findIndex(e=>e.idea===`ligar`),a=((t=e[((n=e[i+2])==null?void 0:n.idea)===`meu`?i+3:i+2])==null?void 0:t.idea)??``;return i>=0&&e.slice(0,i).every(e=>G.includes(e.idea))&&/^(pra|para)$/.test(((r=e[i+1])==null?void 0:r.idea)??``)&&/^(@casa|@trabalho|@categoria|@lugar|parente|ele|amigo|~)$/.test(a)}var q=/^(quanto|quantotempo|quando|quehoras|qual|onde|quem|como|porque)$/,Sh=/^(abrir|fechar|pausar|parar|para|ligar|desligar|tirar|aumentar|abaixar|silenciar|soltar|virar|trocar|passar|mostrar)$/;function Ch(e,{tags:t,words:n}){var r,i,a,o,s,c,l;let u=((r=t[0])==null?void 0:r.idea)??``;if(e.startsWith(`video.fullscreen`))return .65**t.filter(e=>e.idea===`~`||e.idea===`~p`||/^(comum|corpo|objeto|parente|evento|pessoa)$/.test(e.idea)||e.name).length;if(e===`nav.nearby`&&t.some((e,n)=>{var r,i;return e.idea===`comer`&&((r=t[((i=t[n+1])==null?void 0:i.idea)===`em`?n+2:n+1])==null?void 0:r.idea)===`@casa`})||e===`nav.save`&&t.some(e=>/^(tirar|levar|ir|vai|vamos|voltar)$/.test(e.idea))&&!t.some(e=>e.idea===`salvar`)||e===`voice/slower`&&n.some(e=>/^(uma|outra)$/.test(e.plain))&&!t.some(e=>/^(falar|voz|voce)$/.test(e.idea))||e.startsWith(`voice`)&&t.some(e=>/^@(artista|titulo|genero)$/.test(e.idea)))return .2;if(e===`nav.go`&&t.some((e,n)=>{var r;return e.idea===`musica`&&/^(tocar|ouvir|soltar|por|mandar)$/.test(((r=t[n-1])==null?void 0:r.idea)??``)}))return .05;if(/^nav\.(go|stop)$/.test(e)&&/^(salv|guard|grav|anot|cadastr|registr)/.test(((i=n[(a=t[0])==null?void 0:a.from])==null?void 0:i.plain)??``)&&!t.some(e=>/^(levar|ir|vai|vamos|navegar|chegar)$/.test(e.idea)))return e===`nav.go`?.5:.1;if(e===`nav.go`&&/^(vir[ae]|dobr[ae]|entr[ae])$/.test(((o=n[0])==null?void 0:o.plain)??``)||e===`nav.reroute`&&t.some((e,n)=>{var r;return/^@(casa|trabalho|lugar)$/.test(e.idea)&&/^(pra|para|ate)$/.test(((r=t[n-1])==null?void 0:r.idea)??``)})&&!t.some(e=>/^(outra|recalcular|trocar|evitar)$/.test(e.idea))||e===`nav.go`&&t.some(e=>e.idea===`chegar`&&e.past)&&!t.some(e=>/^(levar|ir|vai|vamos|voltar)$/.test(e.idea)))return .3;if(e.startsWith(`fuel`)&&t.some(e=>e.idea===`musica`))return .1;if(e===`reading/fuel`&&t.some(e=>/^(abrir|fechar)$/.test(e.idea))&&!t.some(e=>/^(nivel|informacao)$/.test(e.idea))||e===`fuel.log`&&((s=t[0])==null?void 0:s.idea)===`poder`&&!t.some(e=>/^(salvar|@num)$/.test(e.idea)))return .3;if(/^nav\.(go|save)$/.test(e)&&n.some(e=>/^(apag|exclu|delet|remov)/.test(e.plain)))return .2;let d=t.findIndex(e=>e.idea===`ter`);if(e===`nav.nearby`&&d>0&&t.slice(0,d).some(e=>/^(~|comum|curva|depois|la|frente)$/.test(e.idea))&&!t.some(e=>q.test(e.idea)))return .5;if(e.startsWith(`music.play`)&&!t.some(e=>e.name||/^(tocar|ouvir|soltar|cantar|musica|moda|som|artista|album|lista|video|recente|outra|aquela|@genero)$/.test(e.idea))&&(((c=t[0])==null?void 0:c.idea)===`abrir`||t.some(e=>/^(local|rua|@categoria|objeto)$/.test(e.idea)))||/^music\.(previous|next|restart|resume)$/.test(e)&&t.some(e=>/^@(artista|titulo)$/.test(e.idea))||e.startsWith(`music.play`)&&!t.some(e=>J.test(e.idea)||/^(ouvir|cantar|musica|querer)$/.test(e.idea))&&t.some(e=>/^(telefone|bateria|objeto|pessoa)$/.test(e.idea)))return .2;if(vh.test(e))return 1;if(e.startsWith(`volume`)&&u!==`como`&&q.test(u)||e===`chat/praise`&&t.some(e=>!e.past&&/^(tocar|soltar|por|mandar)$/.test(e.idea))||e===`clock.time`&&t.some(e=>/^(chuva|clima|sol|frio|quente|calor|escurecer|evento|parente|assunto|comecar|abrir|fechar|~)$/.test(e.idea)))return .3;if(e===`chat/how-are-you`&&t.some(e=>e.idea===`carro`))return .2;if(e===`nav.fact/next-turn`&&/^(vir[ae]|entr[ae]|dobr[ae]|peg(a|ue)|seg(ue|ura)|encosta)$/.test(n[t[0].from].plain)&&!t.some(e=>e.idea===`?`))return .3;if(e===`reading/oil`&&t.some(e=>e.idea===`trocar`)&&/^(ir|vamos|precisar|ter|poder)$/.test(((l=t[+(t[0].idea===`eu`||t[0].idea===`gente`)])==null?void 0:l.idea)??``)&&!t.some(e=>q.test(e.idea)))return .4;if(e.startsWith(`spec`)&&t.some(e=>/^(abrir|fechar|ligar|desligar)$/.test(e.idea)))return .3;if(/^(reading|spec|car\.)/.test(e)&&n.some(e=>/^del(e|a)s?$/.test(e.plain))&&!q.test(u)&&!/^(que|me|falar|mostrar|ver|verificar|saber)$/.test(u))return .5;if(e===`nav.where`&&t.some(e=>e.idea===`nao`)&&t.some(e=>/^(voltar|ir|passar|parar|entrar)$/.test(e.idea)))return .4;if(t.some((e,n)=>{var r;return/^quer(er)?$/.test(e.idea)&&((r=t[n+1])==null?void 0:r.idea)===`ser`}))return .3;if(e===`remi.call/on`&&t.some(e=>e.idea===`gente`))return .2;let f=t.filter(e=>(e.idea===`~`||e.idea===`~p`)&&!/^(multimidia|central)$/.test(n[e.from].plain)||e.name).length,p=e=>e!==void 0&&/^(corpo|objeto|assunto)$/.test(e.idea);if(t.some((e,n)=>{var r;return p(e)&&Sh.test(((r=t[n-1])==null?void 0:r.idea)??``)})||e.startsWith(`music`)&&t.some((e,n)=>e.idea===`essa`&&p(t[n+1])))return .3;let m=t.filter(e=>z(e.idea)).length-t.filter(e=>e.idea===`~`||e.idea===`~p`).length;return .65**f*.8**m}var J=/^(tocar|soltar|por|mandar|abrir|fechar|levar|ir|vai|vamos|sair|parar|para|pausar|pular|passar|trocar|cancelar|encerrar|ligar|desligar|tirar|aumentar|abaixar|ampliar|minimizar|silenciar|voltar|continuar|falar|calar|repetir|mostrar|procurar|recalcular|querer|precisar|nao|virar|esperar)$/,wh=/^(volume|video|nav\.|display\.off|app\.open|style\.set|remi\.(mute|call)|trip\.end|music\.(pause|resume|next|previous|restart))/,Th=({whens:e})=>e.some(({when:e})=>e.kind!==`now`&&(e.kind!==`day`||e.days!==0)),Eh=/^(ouvir|escuta|gostar|amar|chegar|chega)$/;function eg({tags:e,words:t}){var n,r;let i=e.some((e,t)=>q.test(e.idea)||e.idea===`que`&&t<=1);if(((n=e[0])==null?void 0:n.idea)===`ele`&&/^~/.test(((r=e[1])==null?void 0:r.idea)??``)&&!i)return!0;let a=e.flatMap((e,t)=>J.test(e.idea)&&!/^(nao|querer|precisar|procurar|para)$/.test(e.idea)||Eh.test(e.idea)?[t]:[]);return a.length>0&&a.every(n=>{var r,a;let o=n-1;for(;/^(so|sempre|mais|ja|muito|ainda|nao)$/.test(((r=e[o])==null?void 0:r.idea)??``);)o--;let s=(a=e[o])==null?void 0:a.idea;return s===`parente`?Eh.test(e[n].idea)||n===e.length-1:s===`ele`||s===`eu`&&!i&&/o$/.test(t[e[n].from].plain)})}var tg=/^(estava|estavam|era|eram|foi|foram|tinha|tinham)$/;function ng({tags:e,words:t}){return e.some((t,n)=>n>0&&t.idea===`quando`&&e.slice(0,n).some(e=>e.past))&&tg.test(t[e[0].from].plain)||e.some((t,n)=>{var r,i;return t.idea===`falar`&&t.past&&((r=e[n+1])==null?void 0:r.idea)===`que`&&/^(parente|ele|~|pessoa|comum)$/.test(((i=e[n-1])==null?void 0:i.idea)??``)})?!0:!e.some(e=>q.test(e.idea))&&t.some((e,t)=>t>0&&tg.test(e.plain))}var rg=({words:e})=>e.some((t,n)=>{var r,i;return t.plain===`ter`&&/^(pod|dev|quer|ia$)/.test(((r=e[n-1])==null?void 0:r.plain)??``)&&/(ado|ido|eito|isto|osto|erto)$/.test(((i=e[n+1])==null?void 0:i.plain)??``)}),ig=({words:e})=>{var t,n;return((t=e[0])==null?void 0:t.plain)===`nao`&&/^esque(ce|ca|cam)$/.test(((n=e[1])==null?void 0:n.plain)??``)&&!e.some(e=>/^avis/.test(e.plain))},ag=/^(voces|falem|parem|calem|fiquem|desliguem|abaixem|sentem|olhem|deixem|venham|entrem|saiam)$/;function og({tags:e,words:t}){if(t.some(e=>ag.test(e.plain)))return!0;let{from:n}=e[e.length-1]??{from:0};return n>0&&/^(filh[oa]|mae|pai|menin[oa]|vo|vov[oa]|ti[oa]|crianca|criancas)$/.test(t[n].plain)&&!/^(meu|minha|seu|sua|[oae]|os|as|d[oa]|pr[oa]|com|uma?|n[oa])$/.test(t[n-1].plain)&&!e.some(e=>J.test(e.idea))}var sg=/ (?:ele|ela|eles|elas) (?:disse|falou|disseram|falaram|dizia)$/;function cg(e,t){var n;return K(e)&&sg.test(t.words.map(e=>e.plain).join(` `))||K(e)&&(rg(t)||ig(t)||og(t))?.4:/^(weather|reading|nav\.fact|car\.|music\.library)/.test(e)&&ng(t)?.25:e.startsWith(`weather`)&&t.tags.some(e=>e.idea===`chuva`&&e.past)?.4:e===`nav.go`&&Th(t)?.6:/^remi\.(stop|bye|mute)/.test(e)&&/ deixa (?:que )?(?:eu|a gente|ele|ela) /.test(` ${t.words.map(e=>e.plain).join(` `)} `)?.4:e.startsWith(`clock`)&&t.tags.some(e=>/^(tocar|soltar|ouvir|cantar|abrir|aumentar|abaixar|desligar|ligar|parar|pular|levar|ir)$/.test(e.idea))&&!t.tags.some(e=>q.test(e.idea))?.2:e===`clock.date`&&t.tags.some(e=>e.idea===`como`)&&t.tags.some(e=>e.idea===`estar`)&&!t.tags.some(e=>/^(dia|data|mes)$/.test(e.idea))?.05:e===`screen/settings`&&/^(tocar|cantar|querer)$/.test(((n=t.tags[0])==null?void 0:n.idea)??``)&&t.tags.some(e=>/^(tocar|cantar|ouvir)$/.test(e.idea))?.2:e===`music.restart`&&t.tags.some(e=>e.idea===`@titulo`)||e===`screen.home`&&t.tags.some((e,n)=>{var r;return e.idea===`essa`&&((r=t.tags[n+1])==null?void 0:r.idea)!==`tela`})?.3:e===`weather.alerts`&&t.tags.some(e=>/^(carro|motor|painel)$/.test(e.idea))?.2:e===`off-topic/car`&&t.tags.some(e=>e.past)&&!t.tags.some(e=>!e.past&&J.test(e.idea))?.4:e===`screen/video`&&t.whens.some(({when:e})=>e.kind!==`now`)||(wh.test(e)||e.startsWith(`music.play`))&&eg(t)?.5:!wh.test(e)||e===`nav.nearby`&&t.words.some((e,n)=>{var r,i;return/^(bateu|deu)$/.test(e.plain)&&/^(fome|larica|sede|sono)$/.test(((r=t.words[n+1+Number(/^(a|uma?|o)$/.test(((i=t.words[n+1])==null?void 0:i.plain)??``))])==null?void 0:r.plain)??``)})?1:t.tags.some(e=>e.past||e.idea===`~p`||e.idea===`ontem`)&&!t.tags.some(e=>!e.past&&J.test(e.idea))?.6:1}var lg=new Set(`sim.beleza.favor.poder.querer.certo.pronto.vamos.ir.vai.mandar.essa.isso.eh.ser.estar.remi.demorar.tudobem.bom.elogio.eu.la.fazer.que.obrigado.agora.isso.ok.aceitar.com`.split(`.`)),ug=new Set([`sim`,`beleza`,`favor`,`poder`,`querer`,`certo`,`pronto`,`vamos`,`mandar`,`essa`,`isso`,`estar`,`demorar`,`tudobem`,`elogio`,`ir`,`vai`,`bom`,`fazer`]),dg=new Set(`nao.recusa.cancelar.esquecer.nenhum.nada.precisar.querer.obrigado.deixar.favor.remi.agora.mais.essa.depois.bom.saber.parar.eu.e.poder.sim.algum.de.silencio.gostar.chega.eh.ser.isso.estar.ainda.errar.esperar.lembrar`.split(`.`)),fg=new Set([`nao`,`recusa`,`cancelar`,`esquecer`,`nenhum`,`nada`,`deixar`,`depois`,`chega`,`errar`,`errei`,`esperar`]),pg=/^(?:(?:ess[ea] )?serve(?: sim)?|(?:acho|creio|claro|logico|obvio) que sim|por ?que nao|fechou|fechado|combinado|correto|afirmativo|pode crer|bora la|por mim (?:tudo bem|pode|sim|ok))$/,mg=/^(?:(?:acho|creio|claro|logico|obvio) que nao|hoje nao|agora nao da|(?:talvez|quem sabe) depois|fica (?:pra|para) (?:a )?(?:proxima|depois)(?: vez)?|(?:deixa |fica )?sem nome|depois eu \S+(?: \S+)?|prefiro nao(?: .+)?|(?:eu )?so (?:queria|quero|estava|tava) (?:saber|ver|perguntando|olhando).*|(?:era )?so (?:(?:por|pra) (?:saber|curiosidade)|curiosidade)|nao quero (?:dizer|falar|responder)|(?:deixa|fica) (?:assim|como (?:ta|esta)|do jeito que ta)|[ao]s? \S+ (?:ta|tao|esta|estao) errad[ao]s?)$/;function hg(e){let{tags:t}=e.reading;return pg.test(H(e))?!0:t.length>0&&t.length<=6&&t.every(e=>lg.has(e.idea)&&(e.idea!==`demorar`||e.past))&&t.some(e=>ug.has(e.idea))}function gg(e){let t=V(e);return mg.test(H(e))?!0:t.length>0&&t.length<=6&&t.every(e=>dg.has(e))&&t.some(e=>fg.has(e))}var _g=new Set(`pra.para.eh.ser.em.de.poder.querer.sim.remi.favor.essa.isso.eu.vai.que.com.e.chamar.me.nome.meu.por.ir.levar.salvar.como`.split(`.`)),vg=new Set([..._g,`gente`,`estar`,`vamos`,`ele`,`trocar`]),yg=e=>new Set(e.split(` `)),bg=yg(`acho precisar ter agora @quando embora dia logo fazer mais prox perto aqui la lado passar voltar navegar destino procurar visitar viajar deixar comecar antes nao quase`),xg=yg(`@lugar @casa @trabalho @categoria @artista @titulo @cor @ordem @num local lugar rua cidade estrada numero comer dormir abastecer encher combustivel xixi socorro`),Sg={place:xg,city:xg,name:yg(`@lugar @casa @trabalho @categoria @artista @titulo @genero @cor @ordem @num local lugar cidade rua estrada viagem viajar assunto mes voltar passar visitar`),music:yg(`@artista @titulo @genero @album musica artista album tocar ouvir soltar cantar qualquer indiferente algum recente ultimo favorito aquela outra tudobem bom`),number:yg(`@num numero litro porlitro moeda combustivel alcool encher tanque abastecer abasteci abastecimento odometro km @categoria @lugar pagar preco nao mais metade cheio ate`)};function Cg({slot:e,intent:t},{reading:{tags:n},candidates:[r]}){return(r==null?void 0:r.intent.id)===t.id&&e!==`city`?!0:e===`place`&&(r==null?void 0:r.intent.id)===`music.play`&&n.some(e=>e.idea===`@artista`&&e.to-e.from>1)?!1:n.every(t=>vg.has(t.idea)||bg.has(t.idea)||Sg[e].has(t.idea)||z(t.idea))}var wg=RegExp(`^(?:(?:nao|ainda|a gente|gente|eu|so|hoje|agora|acho que|vou|vamos|ir|to|tou|estou|esta|estamos|tamo|pra|por enquanto|ah|eh|que|depois|ja|daqui a pouco|pode deixar que) )*(?:(?:a |em |pra )?(?:lugar nenhum|nenhum lugar|canto nenhum|nenhum canto)|sem (?:destino|rota|rumo|gps)|dar (?:uma |umas |um )?(?:volta|voltas|voltinha|role|rolezinho)|(?:passear|rodar|andar)(?: por ai)?|por ai|(?:nem )?sei lah?|nem sei|(?:bem |logo )?(?:aqui|ali) (?:do lado|perto|pertinho|na esquina)|(?:muito )?longe|perto|pertinho|sei (?:o caminho|ir|chegar|onde (?:eh|fica))|precis[ao] (?:de |do |da )?(?:gps|mapa|rota|navegacao|nada|ajuda)|(?:eu )?te (?:falo|digo|aviso|conto)|(?:testando|estacionando|manobrando|olhando|decidindo|pensando|pensar|decidir|escolhendo|escolher|ver|vendo|esperando|parad[oa]|arrumando|brincando|passeando)|decid\\w+|resolv\\w+|(?:faco|tenho|fazemos) ideia|sabemos)(?: (?:mesmo|so|soh|por enquanto|por ai|ainda|rapidinho|nao|ai|obrigad[oa]|hoje|agora|la|onde|direito|pra onde))*$`),Tg=/^(cade|quehoras|quanto|quantotempo|qual|quem|quando|porque|pegar|esperar|esquecer|lembrar|ver|voce|ele|fechar|abrir|ligar|desligar|dar|falar|saber|gostar|amar|entender|frio|calor|quente)$/,Eg=/^(?:senta|levanta|segura|anda|corre|sobe|desce|entra|sai|olha|veja|cuidado|come|bebe|dorme|acorda|traz|guarda|arruma|ajeita|calma|vira|puxa|empurra|coloca|poe|bota|tira|fecha|tranca)$/,e_=({reading:{tags:e,words:t}})=>!e.some(e=>/^(@lugar|@casa|@trabalho|@categoria|rua)$/.test(e.idea)||e.idea===`local`)&&(e.some(e=>Tg.test(e.idea))||Eg.test(t[0].plain)||e.length>1&&/^(parente|amigo)$/.test(e[0].idea)&&!/^(de|e)$/.test(e[1].idea));function t_(e){let{words:t,tags:n}=e.reading,r=e=>{var t;return(t=n.find(t=>e>=t.from&&e<t.to))==null?void 0:t.idea},i=0,a=t.length;for(;i<a&&(L(t[i].plain)||vg.has(r(i)??``)||/^(prefiro|se)$/.test(t[i].plain)||i===0&&r(i)===`nao`);)i++;for(;a>i&&(L(t[a-1].plain)||[`favor`,`remi`,`obrigado`].includes(r(a-1)??``));)a--;return a-i>2&&t[i].plain===`viagem`&&/^(pra|para|pro|ao|a|de|do|da)$/.test(t[i+1].plain)&&(i+=2),W(t,{from:i,to:a})}function n_(e,t,n){let{intent:r,slot:i}=t,{reading:a,hits:o,text:s}=e,c=(e,t)=>({intent:{id:`answer.free`,text:s,intent:e},score:t});switch(i){case`music`:{if(r.id!==`music.play`)return null;let t=V(e),i=r.query;if((t.includes(`qualquer`)||t.includes(`indiferente`))&&t.length<=4)return c(r,.95);let{query:s,sure:l}=_h(a,o,n);if(!s)return null;let u=s.title??(i!=null&&i.artist&&!s.artist&&!s.genre&&!s.album&&!s.recent?s.text:void 0),d={...i,...s,...u?{title:u}:{}};return d.text=[(i==null?void 0:i.text)??``,s.text].filter(e=>e!==``).join(` `),c({id:`music.play`,query:d},.6+.35*l)}case`place`:{if(r.id===`nav.save`&&hf(e))return c({id:`nav.save`,as:r.as},.95);let t=r.id===`nav.save`?xp(a,o):null;if(t)return c({...r,place:t.place},.95);let{place:n,sure:i}=Cp(a,o);return!n||!(`place`in r)||r.id===`weather`||r.id===`nav.save`&&n.saved?null:c({...r,place:n},(.6+.35*i)*(e_(e)?.5:1))}case`city`:{if(V(e).some(e=>e===`aqui`||e===`cidade`)&&!a.tags.some(e=>e.idea===`@lugar`)&&r.id===`weather`)return c({...r,place:null},.9);let t=nd(a.whens);if(t&&a.tags.every(e=>e.idea===`@quando`||vg.has(e.idea)))return null;let n=Ep(a,o)??t_(e);return n===``||!(`place`in r)?null:c(r.id===`weather`?{...r,when:t??r.when,place:n}:{...r,place:{text:n}},.9)}case`name`:{let t=t_(e);return t!==``&&`name`in r?c({...r,name:r.id===`remi.rename-user`?cu(t):t},a.words.length<=5?.92:.6):null}case`number`:return r_(e,r,c)}}function r_(e,t,n){let{reading:r,hits:i}=e;if(t.id===`fuel.log`){let e=am(t,r,i);return e&&n(e.log,e.sure)}if(t.id!==`volume.set`)return null;let{words:a,tags:o}=r,s=a.findIndex((e,t)=>A(a,t)!==null),c=o.find(e=>e.idea===`metade`||e.idea===`maximo`||e.idea===`minimo`),l=s>=0?A(a,s).value:c?{metade:50,maximo:100,minimo:10}[c.idea]:null;return l===null?null:n({...t,percent:Math.max(0,Math.min(100,l))},.93)}function i_(e,t,n){if(/^(?:hein|ha|ahn|oi|(?:o )?que(?: (?:foi que )?voce (?:perguntou|disse|falou))?)$/.test(H(t)))return{intent:{id:`remi.repeat`},score:.9};if(e.kind===`confirm`)return f_(e.yes,t,n);if(e.kind===`choose`)return Cf(t,e.options)||(gg(t)?{intent:{id:`answer.no`},score:.95}:/^(?:repete|fala|diz|quais (?:sao|eram)|quais)(?: de novo)?(?: as)? opcoes(?: de novo| ai| mesmo)?$/.test(H(t))||V(t).every(e=>/^(qual|que|eh|ser|e|opcao|ter|remi)$/.test(e))&&V(t).includes(`qual`)?{intent:{id:`remi.repeat`},score:.9}:hg(t)?e.options.length===1?{intent:{id:`answer.pick`,index:0,text:null},score:.9}:{intent:{id:`unknown`},score:.6}:null);if(gg(t)||e.intent.id===`nav.go`&&wg.test(H(t)))return{intent:{id:`answer.no`},score:.95};let r=n_(t,e,n),i=e.slot===`number`&&s_(t)<=1||e.slot===`name`&&a_.test(H(t));return r&&!i&&c_(t)?{...r,score:r.score*.5}:r}var a_=/^(?:(?:a gente|eu|nohs|ela|ele|essa|o nome) )?(?:(?:to|ta|estou|esta|estamos|tamo|pode|quero) )?(?:(?:indo|vou|vai|vamos) (?:pra|para|pro)|(?:colocar?|botar?|poe|por|chamar?|salvar?|se chama|eh)(?: de| como)?)(?: \S+){1,4}$/,o_=/^(nao|sim|mas|e|de|virgula|litros?|reais|real|centavos?|km|quilometros?|n[oa]|deu|eh|foi|foram|era|eram|custou|paguei|gastei|coloquei|botei|abasteci|marca|preco|valor|total|certo|verdade|gasolina|etanol|alcool|comum|aditivad[ao])$/;function s_({reading:{words:e,numbers:t}}){return e.filter((e,n)=>!t.some(e=>n>=e.from&&n<e.to)&&!L(e.plain)&&!o_.test(e.plain)).length}function c_({candidates:e,reading:{tags:t,words:n}}){if(n.length<3)return!1;let r=e.reduce((e,t)=>t.intent.id===`unknown`||t.intent.id===`off-topic`?e+t.score:e,0),i=t.some(e=>e.past||/^(eu|ele|voce|nao|estar|ter|que|esquecer)$/.test(e.idea)||J.test(e.idea)),a=n.length<7&&t.some(e=>/^(@casa|@lugar|@categoria|perto|lugar|local|rua)$/.test(e.idea));return n.length>=5?r>.6&&(i||!a):i&&r>.8}var l_=[`falar`,`mostrar`,`ver`,`saber`],u_={"trip.end":[`encerrar`,`fechar`],"trip.name":[`chamar`,`salvar`,`por`,`trocar`],"nav.stop":[`cancelar`,`encerrar`,`fechar`,`parar`,`para`,`desligar`,`tirar`],"nav.go":[`ir`,`levar`,`vamos`,`navegar`,`comecar`,`vai`,`calcular`,`rota`],"nav.start":[`comecar`,`ir`,`vamos`,`navegar`,`rota`],"nav.reroute":[`recalcular`,`trocar`,`calcular`,`rota`],"nav.save":[`salvar`],"nav.nearby":[`procurar`,`mostrar`,`ver`],"fuel.log":[`salvar`,`abastecimento`],"fuel.compare":[`verificar`,`mostrar`],"display.off":[`desligar`],"music.play":[`tocar`,`por`,`soltar`],"app.open":[`abrir`],"screen.open":[`abrir`,`mostrar`,`ver`,`escolher`],"remi.call":[`desligar`,`ligar`],"remi.rename-user":[`chamar`,`trocar`],"remi.help":l_},Y=(e,t)=>({intent:{id:e?`answer.yes`:`answer.no`},score:t}),d_=/^(trip\.end|nav\.stop|display\.off|remi\.(mute|call)|music\.pause)$/;function f_(e,t,n){let r=V(t).includes(`nao`);if(function(e,t){let n=u_[t.id]??(ln.test(t.id)?l_:[]),r=V(e).filter(e=>!/^(poder|favor|remi|sim|nao|e|eu|voce|agora|querer|precisar|essa|me|isso|ja|sera|ainda|logo|ele)$/.test(e));return r.length>0&&r.length<=2&&r.every(e=>n.includes(e))}(t,e))return Y(!r,.95);if(e.id===`weather`&&t.reading.whens.length>0&&t.reading.words.length<=5){let{when:n}=t.reading.whens[0];return n.kind===`day`&&e.when.kind===`day`&&n.days===e.when.days?Y(!r,.93):{intent:{...e,when:n},score:.9}}if(e.id===`weather`&&!c_(t)&&V(t).every(e=>/^(em|de|nao|la|sim|@lugar|cidade)$/.test(e))){let n=Ep(t.reading,t.hits);if(n)return{intent:{...e,place:n},score:.9}}if(t.reading.whens.length>0&&t.reading.words.length<=2)return Y(!1,.85);if(d_.test(e.id)&&/^(?:nao )?(?:continua|deixa (?:lig|toc|rol|assim|a )|mantem|segue)/.test(H(t)))return Y(!1,.9);if(hg(t))return Y(!0,.97);let a=t.candidates[0];if(e.id===`fuel.log`&&e.litres!==void 0&&!((a==null?void 0:a.intent.id)===`fuel.log`&&m_(a.intent,e))){let n=t.reading.numbers.length===0||s_(t)===0||V(t).includes(`odometro`)?cm(e,t.reading,t.hits):null;if(n)return{intent:n,score:.9}}if(gg(t)||V(t).includes(`outra`)&&V(t).every(e=>/^(nao|querer|outra)$/.test(e)))return Y(!1,.97);if((a==null?void 0:a.intent.id)===`chat`&&a.intent.topic===`complaint`&&a.score>=.6)return Y(!1,.9);if(/^(trip\.end|nav\.stop)$/.test(e.id)&&/\b(?:cheguei|chegamos|ja chegou)\b/.test(H(t)))return Y(!r,.88);if(a&&a.score>=.4&&a.intent.id===e.id){if(m_(a.intent,e))return Y(!r,.9);if(a.score>=.6)return{intent:a.intent,score:Math.max(.88,a.score)}}let o=h_(e,t,n);return o?(`name`in o&&`name`in e?i(o.name??``)===i(e.name??``):m_(o,e))?Y(!r,.88):{intent:o,score:`name`in o&&!r?.75:.88}:null}var p_=e=>typeof e==`object`&&e?Object.entries(e).flatMap(([e,t])=>e===`id`||e===`where`?[]:p_(t)):typeof e==`string`?e===``?[]:[i(e)]:typeof e==`number`||typeof e==`boolean`?[e]:[];function m_(e,t){let n=p_(t);return p_(e).every(e=>n.some(t=>t===e||typeof t==`string`&&typeof e==`string`&&(t.includes(e)||e.includes(t))))}function h_(e,t,n){let{reading:r,hits:i}=t,a=V(t);if(e.id===`trip.name`||e.id===`remi.rename-user`){let n=a[0]===`nao`&&a.every((e,t)=>t===0||vg.has(e)||z(e)||/^(?:@.*|local|lugar|cidade|rua|viagem|assunto)$/.test(e)),i=a[0]===`trocar`&&/^(pra|para|por|de)$/.test(a[1]??``);if(r.words.length>(n?6:4)||!n&&!i&&(a[0]===`nao`||c_(t)))return null;let o=t_(t);return o===``?null:{...e,name:e.id===`trip.name`?o:cu(o)}}let o=e.id===`music.play`?/^@(artista|titulo|genero)$/:a.includes(`rua`)?/^(rua|@num|numero|comum|@lugar)$/:/^@(casa|trabalho|categoria|lugar)$/;if(!a.every(e=>o.test(e)||e===`~`||_g.has(e)||/^(nao|musica|artista|album|aquela|algum|qualquer|indiferente|outra|mais|perto|prox)$/.test(e)))return null;let s=a[0]===`nao`||a.some(e=>/^(pra|para|ate|em|de)$/.test(e)),c=a.includes(`~`);if(c&&!(s&&r.words.length<=5))return null;if(e.id===`nav.go`||e.id===`nav.save`&&e.place){let{place:t,sure:n}=Cp(r,i);return t&&n>=.9&&!(c&&(t.saved||t.category))?{...e,place:t}:null}if(e.id===`music.play`){if(a.includes(`qualquer`)||a.includes(`indiferente`))return{id:`music.play`,query:null};let{query:e,sure:t}=_h(r,i,n);return e&&t>=.9?{id:`music.play`,query:e}:null}return null}var g_=/^(?:(?:animad|agitad|movimentad|embalad)(?:inh)?[oa]s?|dancantes?|alegres?|empolgantes?|vibrantes?)$/,__=/^(?:(?:calm|lent|tranquil|sossegad|leve)(?:inh)?[oa]?s?|relaxantes?|suaves?)$/,v_=/^(?:mais|bem|muito|meio|tao|pouco|algo|uma?|umas|uns|som|musicas?|musiquinha|modas?|coisas?|clipes?|videos?)$/,y_=`(?: |^)(?:pra|para)(?: (?:me|eu|nohs|gente|a|nao|ir|pegar|cair|na|o|dar uma))* `,b_=RegExp(`${y_}(?:animar|agitar|acordar|dancar|despertar|cantar junto|levantar)(?: |$)|(?: |^)(?:pra|para)(?: (?:eu|mim|me))? nao (?:me )?(?:dormir|cochilar|dar sono)(?: |$)|^(?:anima|agita|me anima|vamos animar) `),x_=RegExp(`${y_}(?:relaxar|descansar|dormir|acalmar|sossegar|desestressar|relaxada)(?: |$)`),S_=RegExp(`${y_}(?:viagem|viajar|estrada|rodovia|rodar|dirigir|passeio)(?: |$)`);function C_(e){let t=e.map(e=>e.plain).join(` `),n=t=>e.some((n,r)=>{var i;return t.test(n.plain)&&v_.test(((i=e[r-1])==null?void 0:i.plain)??``)&&e[r-1].plain!==n.plain});if(b_.test(t)||/(?: |^)(?:musicas?|som|algo|coisa|modas?) (?:bem )?(?:pra|para) cima(?: |$)/.test(t))return`lively`;if(x_.test(t))return`calm`;let r=[...e].reverse().find(e=>g_.test(e.plain)||__.test(e.plain));return r&&n(g_.test(r.plain)?g_:__)?g_.test(r.plain)?`lively`:`calm`:S_.test(t)?`trip`:void 0}var w_=e=>e===null||!(e.artist??e.title??e.album??e.playlist??e.recent),T_={kind:`now`},E_={kind:`day`,days:0},X=(e,...t)=>e.tags.some(e=>t.includes(e.idea)),e1=(e,...t)=>e.tags.find(e=>e.name&&t.includes(e.idea)),t1=({words:e},t)=>w_(t)?C_(e)??(t!=null&&t.genre?function(e,t){var n;let r=e.findIndex(e=>t.endsWith(e.plain)),i=((n=e[r+1])==null?void 0:n.plain)??``;return r<0?void 0:g_.test(i)?`lively`:__.test(i)?`calm`:void 0}(e,i(t.text)):void 0):void 0;function n1(e){let t=e.tags.find(e=>e.idea===`@pct`)??e.tags.find(e=>e.idea===`@num`);if((t==null?void 0:t.value)!==void 0)return{value:Math.max(0,Math.min(100,Math.round(t.value))),from:t.from};let n=e.tags.find(t=>t.idea===`metade`||t.idea===`maximo`||t.idea===`minimo`||t.idea===`todo`&&(X(e,`aumentar`)||e.words[t.from].plain===`total`&&!X(e,`abaixar`)));return n?{value:n.idea===`metade`?50:n.idea===`minimo`?10:100,from:n.from}:null}function r1(e,t){var n;let r=((n=e.words[t.from-1])==null?void 0:n.plain)??``;return/^(em|mais|uns|menos)$/.test(r)?X(e,`aumentar`,`abaixar`,`mais`,`menos`):t.value>0&&t.value<=30&&X(e,`aumentar`,`abaixar`)&&!/^(pra|para|pro|ate|no|na)$/.test(r)}function i1(e,t){let n=n1(e);if(n)return!r1(e,n)||X(e,`maximo`,`metade`,`minimo`,`todo`)?{id:`volume.set`,percent:n.value}:{id:`volume.step`,direction:t,amount:n.value/10};let r=e.words.some(e=>/^(pouquinho|tiquinho|tico|pouquinha|tantinho)$/.test(e.plain)),i=X(e,`muito`)&&!X(e,`estar`)&&!e.words.some(e=>e.plain===`demais`);return{id:`volume.step`,direction:t,amount:r?.5:i?2:1}}function a1(e,t,n){let r=nd(e.whens),i=X(e,`vai`,`chance`,`sera`,`maximo`,`minimo`,`ir`)||e.words.some(e=>/^previs(ao|oes)$/.test(e.plain)),a=X(e,`estar`)&&!e.words.some(e=>e.plain===`estar`);return{intent:{id:`weather`,when:r??(a?T_:n===`rain`||i?E_:T_),aspect:n,place:Ep(e,t)},fit:1}}var o1=({words:e})=>/\bate agora\b|\bja (?:rodei|andei|fiz|fizemos|rodamos|andamos|dirigi)\b/.test(e.map(e=>e.plain).join(` `));function s1(e,t){let n=e.words.map(e=>e.plain).join(` `),r=t.exec(n);if(!(r!=null&&r[1]))return null;let i=n.indexOf(r[1],r.index+r[0].indexOf(r[1])),a=i===0?0:n.slice(0,i).trim().split(` `).length,o=a+r[1].trim().split(` `).length,s=a;for(;o>s&&/^(por|favor|remi|ai|agora|ta|esta|mim|pra|gentileza|obrigado)$/.test(e.words[o-1].plain);)o--;for(;s<o&&L(e.words[s].plain);)s++;return s<o?W(e.words,{from:s,to:o}):null}var c1=[/^(?:remi )?(?:poe|coloca|bota|salva|grava|deixa) (.+?) como (?:o )?nome d(?:a|essa|esta) viagem/,/viagem (?:de |como |com o nome (?:de |da )?|(?:vai )?(?:ser|se chamar|chamar) |(?:se )?chama |eh (?:pra|para|ate|a|o) |pra |para )(.+)$/,/destino (?:dessa|desta|da|de essa) viagem (?:eh|vai ser) (?:pra |para )?(.+)$/,/nome (?:de |da |do |como )?(.+?) (?:pra|para|nessa|nesta|na|em) (?:essa |esta |a |minha )?viagem/,/nome (?:dessa|desta|da|pra essa|para essa) viagem (?:eh |de |como |pra |para |vai ser )?(.+)$/,/(?:indo|viajando|vamos) (?:pra|para|ate) (.+?) (?:anota|marca|salva)/,/viagem (.+)$/,/nome (?:de |da |do |como )(.+)$/],l1=[/(?:chama|chame|chamar|chamado) (?:so )?(?:de|por) (.+)$/,/nome (?:agora )?(?:pra|para|eh|de|como) (.+)$/,/(?:chamo|apelido eh|apelido agora eh) (.+)$/,/(?:eu )?sou (?:o |a )?(.+)$/,/(?:chama|chame|chamar) (.+)$/];function u1(e,t){for(let n of t){let t=s1(e,n);if(t)return t}return null}var d1=e=>X(e,`nome`)?.8:.2;function f1(e){let t=e.tags.find(e=>e.idea===`@app`&&!e.name);if(t)return{name:W(e.words,t),known:!0};let n=e1(e,`@app`),r=U(e);if(n){var i;let t=n.to;for(;((i=r[t])==null?void 0:i.idea)===`~`;)t++;return t>n.to?{name:W(e.words,{from:n.from,to:t}),known:!1}:{name:n.name.name,known:!0}}let a=/^(abrir|querer|precisar|usar|por|ligar|comecar|mostrar|aplicativo|favor|remi|em|de|pra|para|me|voce|poder|sera|ir|vai|eu|sair|mandar)$/,o=0,s=e.words.length,c=t=>r[t]?a.test(r[t].idea):L(e.words[t].plain);for(;o<s&&c(o);)o++;for(;s>o&&c(s-1);)s--;return o<s?{name:W(e.words,{from:o,to:s}),known:!1}:null}var p1=e=>{let{tags:t,words:n}=e;return t.some((e,r)=>{var i,a;return e.idea===`artista`?((i=t[r-1])==null?void 0:i.idea)===`essa`||((a=n[e.from-1])==null?void 0:a.plain)===`mesmo`:e.idea===`ele`&&/^del[ae]s?$/.test(n[e.from].plain)})&&!t.some(e=>e.name)};function m1(e,{artist:t,title:n,album:r,genre:i,recent:a}){let o=hm(e),s=e1(e,`@artista`);return(o==null?void 0:o.by)===`wish`&&s!==void 0&&t!==void 0&&!n&&!r&&!i&&!a&&e.words.slice(o.from,s.from).every(e=>/^[oa]s?$/.test(e.plain))}var h1=e=>e.words.some(e=>e.plain===`ultimas`)&&X(e,`tocar`,`por`,`soltar`,`ouvir`,`mandar`),g1=({tags:e})=>e.some((t,n)=>{var r,i,a;return t.idea.startsWith(`@`)&&(((r=e[n-1])==null?void 0:r.idea)===`menos`||((i=e[n-1])==null?void 0:i.idea)===`ser`&&((a=e[n-2])==null?void 0:a.idea)===`nao`)});function _1(e){if(X(e,`visual`,`tema`,`cenario`,`cor`,`brilho`,`tela`)||e.words.some(e=>/^(clar|escur)[oa]$/.test(e.plain)))return`appearance`;if(X(e,`voz`,`microfone`)||e.tags.some((t,n)=>t.idea===`remi`&&!ff(e,n)))return`jarvis`;if(X(e,`combustivel`,`abastecer`,`abastecimento`))return`fuel`;if(X(e,`carro`,`motor`))return`vehicle`;if(X(e,`informacao`,`historico`))return`data`;if(X(e,`demonstracao`)||e.words.some((e,t)=>t>0&&/^(grav|escut|ouv|sab)/.test(e.plain)))return`system`;if(X(e,`versao`,`sobre`))return`about`;if(X(e,`som`))return`system`}function v1(e){return X(e,`diagnostico`,`falha`)?`diagnostics`:X(e,`consumo`,`media`,`instantaneo`)?`consumption`:X(e,`combustivel`,`tanque`,`autonomia`,`nivel`)?`fuel`:X(e,`informacao`,`motor`)?`readings`:void 0}var y1={vermelha:`vermelho`,amarela:`amarelo`,roxa:`roxo`,branca:`branco`,dourada:`dourado`},b1=new Set([...G,...`em de pra para com que tela painel garagem carro tema cenario visual cor aplicativo todo gostar mais bom so denovo aqui la hoje @tema @cor @quando`.split(` `)]);function x1(e,t,n){var r;let a=((r=e1(e,`@tema`))==null?void 0:r.name)??t.find(e=>(e.kind===n||n===`any`&&(e.kind===`theme`||e.kind===`scene`))&&e.likeness>=.9);if(a)return{intent:{id:`style.set`,what:a.kind===`scene`?`scene`:`theme`,name:a.name},fit:e.tags.some(e=>e.from>=a.to&&!b1.has(e.idea))?.6:1};let o=e.words.filter(e=>od(e.plain)).pop();if(n===`accent`)return{intent:{id:`style.set`,what:`accent`,name:o?y1[o.plain]??o.raw:null},fit:1};if(n===`any`)return{intent:{id:`style.set`,what:`any`,name:null},fit:1};let s=s1(e,n===`theme`?/(?:tema|modo) (?:de |do |da |pra |para |pro )?(.+)$/:/(?:cenario|ambiente|fundo) (?:de |do |da |na |no |pra |para |pro )?(.+)$/),c=s&&!/^(d[aoe]s?|pra|para|novo|outro|carro|garagem|tela|aplicativo|atual|ativo|por favor)\b/.test(i(s))?/^(antes|antigo|velho|que (tava|estava)( antes)?)$/.test(i(s))?`anterior`:s:null;return{intent:{id:`style.set`,what:n,name:c},fit:c?.9:1}}function S1(e){if(X(e,`musica`,`tocar`,`som`,`album`,`artista`))return`music`;if(X(e,`gps`,`rota`,`navegar`,`lugar`,`destino`,`mapa`,`@casa`,`@trabalho`))return`nav`;if(X(e,`clima`,`chuva`)||X(e,`tempo`)&&X(e,`sobre`,`ver`,`saber`,`com`,`de`))return`weather`;if(X(e,`carro`,`motor`,`combustivel`,`abastecer`,`abastecimento`,`viagem`,`conectar`))return`car`;if(X(e,`sistema`,`tela`,`aplicativo`,`tema`,`ajustes`))return`system`}var C1=/^(?:e |mas |ei |oi |remi )*(?:como|de que jeito) (?:(?:eh? )?(?:que )?(?:eu|a gente|se|faz|faco|fazer|posso)|coloco|boto|ponho|troco|mudo|aumento|abaixo|diminuo|ligo|desligo|salvo|guardo|cancelo|encerro|paro|pauso|repito|registro|anoto|ativo|desativo|apago|tiro) /,w1=/^(?:telefon|disc|cham|avis|respond|mand|envi|escrev|atend|retorn|convid)/,T1=/^(?:music\.(?!what|library)|volume|nav\.(?:stop|save|voice|start|reroute)|fuel\.log|trip\.(?:end|name)|style|display|remi\.(?:voice|mute|call|rename))/;function E1(e,t){let{id:n}=t;return!T1.test(n)||n===`music.play`&&t.query||!C1.test(e.words.map(e=>e.plain).join(` `))?null:{id:`remi.help`,about:/^(?:music|volume)/.test(n)?`music`:n.startsWith(`nav`)?`nav`:/^(?:fuel|trip)/.test(n)?`car`:`system`}}function e0({words:e},{playlists:t=[]}){let n=e.map(e=>i(e.raw)).join(` `),r=n.search(/(?:^| )(?:playlist|play list|lista|pleilist)(?: |$)/);if(r<0)return;let a=`${n.slice(r)} `;return[...t].sort((e,t)=>t.length-e.length).find(e=>a.includes(` ${i(e)} `))}var t0=({tags:e})=>e.every(e=>/^(eu|gente|precisar|querer|ter|abastecer|comer|encher|combustivel|alcool|tanque|agora|remi|favor|aqui)$/.test(e.idea))&&e.some(e=>/^(abastecer|comer|encher)$/.test(e.idea));function n0({tags:e}){let t=e.filter(e=>/^(grande|ampliar|pequeno|minimizar)$/.test(e.idea)).map(e=>/^(grande|ampliar)$/.test(e.idea));return t.includes(!0)&&t.includes(!1)?t[t.length-1]:null}function Z(e,t,n,r){let a=e=>({intent:e,fit:1}),o=e.indexOf(`/`),s=o<0?e:e.slice(0,o),c=e.slice(o+1);if(/^(trip\.status|nav\.start)$/.test(e)&&t.words.some(e=>e.plain===`viagens`)&&X(t,`vai`,`vamos`,`ir`))return a({id:`screen.open`,screen:`trips`});switch(s){case`music.play`:{if(p1(t)){let e=t.tags.some(e=>e.past)&&!X(t,`tocar`,`ouvir`,`por`,`querer`);return{intent:{id:`music.play`,query:{text:``,sameArtist:!0,...X(t,`recente`)?{recent:!0}:{}}},fit:e?.3:1}}let e=e0(t,r);if(e)return a({id:`music.play`,query:{text:e,playlist:e}});if(g1(t))return{intent:{id:`music.play`,query:null},fit:.55};let{query:i,sure:o}=_h(t,n,r);if(c===`any`){let e=i!==null&&(i.artist!==void 0||i.genre!==void 0||i.album!==void 0||i.recent||i.title!==void 0)&&o>=.9,n=t1(t,e?i:null);return a({id:`music.play`,query:e?{...i,...n&&{mood:n}}:n?{text:``,mood:n}:null})}let s=t1(t,i);return s?a({id:`music.play`,query:i!=null&&i.genre?{...i,mood:s}:{text:``,mood:s}}):{intent:{id:`music.play`,query:i&&m1(t,i)?{...i,ask:`which`}:i},fit:i?o:.8}}case`music.what`:{let e=t.tags.find(e=>!/^(remi|favor|poder|eu|querer)$/.test(e.idea));return/^(tocar|por|soltar|ouvir)$/.test((e==null?void 0:e.idea)??``)&&e1(t,`@artista`)?Z(`music.play/name`,t,n,r):a({id:`music.what`})}case`music.pause`:return{intent:{id:`music.pause`},fit:t.words.some(e=>/^segurar?$/.test(e.plain))&&t.tags.some(e=>z(e.idea))?.3:1};case`music.next`:return{intent:{id:`music.next`},fit:X(t,`qual`)?.5:1};case`music.previous`:return h1(t)?Z(`music.play/any`,t,n,r):a({id:`music.previous`});case`music.resume`:return lp(t)?Z(`nav.go`,t,n,r):h1(t)?Z(`music.play/any`,t,n,r):X(t,`tocar`,`soltar`,`por`)&&!X(t,`continuar`,`voltar`)&&(e1(t,`@titulo`,`@artista`)||X(t,`chamar`))?Z(`music.play/name`,t,n,r):a(t.words.some((e,n)=>{var r;return/^(?:mus|som$)/.test(e.plain)&&/^(?:umas?|um|uns)$/.test(((r=t.words[n-1])==null?void 0:r.plain)??``)})?{id:`music.play`,query:null}:{id:`music.resume`});case`music.shuffle`:return a({id:`music.shuffle`,on:c===`on`});case`video.fullscreen`:return a({id:`video.fullscreen`,on:n0(t)??c===`on`,...X(t,`video`)&&{of:`video`}});case`music.repeat`:return a({id:`music.repeat`,mode:c});case`music.library`:{let e=e1(t,`@artista`),n=(e==null?void 0:e.name.name)??s1(t,/(?:musicas?|tem|albuns|discos|coisa|alguma) (?:do|da|dos|das|de) (.+?)(?: (?:eu tenho|tem|voce tem|tem ai|temos))?$/),r=n&&!/^(biblioteca|carro|celular|album|musica|tocar|lista|playlist|fila|novo|pen|cartao|usb)/.test(i(n))?n:void 0;return a({id:`music.library`,about:c===`all`&&X(t,`album`)&&!X(t,`musica`)?`albums`:c,...r?{artist:r}:{}})}case`volume.set`:{let e=n1(t),n=X(t,`abaixar`,`menos`);return e?r1(t,e)?a(i1(t,n?-1:1)):a(e.value===0?{id:`volume.mute`,on:!0}:{id:`volume.set`,percent:e.value}):{intent:i1(t,n?-1:1),fit:.5}}case`volume`:return a(i1(t,c===`up`?1:-1));case`volume.mute`:return{intent:{id:`volume.mute`,on:c===`on`},fit:X(t,`sem`)&&!X(t,`som`)?.3:1};case`nav.start`:return lp(t)?Z(`nav.go`,t,n,r):a({id:`nav.start`});case`nav.go`:case`nav.nearby`:{if(s===`nav.nearby`&&lp(t))return Z(`nav.go`,t,n,r);let{place:e,sure:i}=s===`nav.nearby`&&(ip(t)??ap(t))||Cp(t,n);if(!e)return{intent:{id:s,place:{text:``}},fit:X(t,`destino`)&&X(t,`trocar`,`outra`)?1:.45};if(/^pel[oa]s? /.test(e.text))return{intent:{id:`nav.reroute`},fit:.7};if(s===`nav.nearby`&&!e.category){let n=rp(t);return n?{intent:{id:`nav.nearby`,place:n},fit:t0(t)?.95:i}:e.where!==void 0||X(t,`perto`,`prox`,`aqui`,`@categoria`)||X(t,`ter`)&&!e.saved?{intent:{id:`nav.nearby`,place:{...e,where:e.where??dp(t)??`here`}},fit:i*.9}:{intent:{id:`nav.go`,place:e},fit:i*.7}}return{intent:{id:s,place:e},fit:s===`nav.nearby`&&t0(t)?Math.max(i,.95):i}}case`nav.fact`:{if(/^(time|distance)$/.test(c)&&o1(t))return a({id:`trip.status`});if(c===`speed-limit`&&X(t,`dar`)&&X(t,`rodar`)&&!X(t,`limite`,`velocidade`,`aqui`,`rua`,`estrada`)&&!/\ba quanto/.test(t.words.map(e=>e.plain).join(` `)))return{intent:{id:`car.reading`,reading:`range`},fit:1};let e=/^(time|distance|arrival|toll|traffic|radar)$/.test(c)?_p(t,n):null;return a({id:`nav.fact`,fact:c===`time`&&t.words.some(e=>e.plain===`chao`)?`distance`:c,...e?{place:e}:{}})}case`nav.voice`:return a(c===`on`&&X(t,`radar`)&&t.tags.some((e,n)=>{var r;return e.idea===`se`&&((r=t.tags[n+1])==null?void 0:r.idea)===`ter`})?{id:`nav.fact`,fact:`radar`}:{id:`nav.voice`,on:c===`on`});case`nav.save`:{let e=vp(t)??(X(t,`morar`)?`home`:null),n=e&&(X(t,`trocar`)&&!X(t,`aqui`)||X(t,`por`)&&!X(t,`aqui`,`essa`,`como`,`salvar`));return{intent:{id:`nav.save`,as:e??`home`},fit:n?.6:e?1:X(t,`@casa`,`@trabalho`)?.1:.5}}case`reading`:return c===`odometer`&&o1(t)?a({id:`trip.status`}):c===`fuel`&&t.numbers.length>0&&!X(t,`litro`,`km`)?{intent:{id:`car.reading`,reading:`fuel`},fit:.3}:c===`range`&&X(t,`km`)&&X(t,`chegar`)&&!X(t,`dar`,`poder`,`rodar`,`combustivel`,`tanque`,`autonomia`,`sobrar`)?Z(`nav.fact/distance`,t,n,r):c===`average`&&X(t,`agora`)&&!X(t,`media`)?a({id:`car.reading`,reading:`instant`}):a({id:`car.reading`,reading:c});case`spec`:return c===`tank`&&t.tags.some((e,n)=>{var r;return e.idea===`ter`&&((r=t.tags[n+1])==null?void 0:r.idea)===`em`})?a({id:`car.reading`,reading:`fuel`}):c===`engine`&&X(t,`giro`)?a({id:`car.reading`,reading:`rpm`}):a({id:`car.spec`,about:c});case`car.faults`:return a(t.tags.some(e=>e.idea===`abrir`&&!e.past)&&X(t,`painel`)?{id:`screen.open`,screen:`cockpit`}:{id:`car.faults`});case`trip.name`:{let e=u1(t,c1),n=e&&!/^(?:(?:a|essa|minha) )?viagem$/.test(i(e))?e:``,r=X(t,`salvar`)||t.words.some(e=>/^(?:renome|nome|batiz)i?a?r?$/.test(e.plain));return{intent:{id:`trip.name`,name:n},fit:n?1:r?.8:d1(t)}}case`fuel.log`:return{intent:im(t,n),fit:X(t,`encher`)&&!X(t,`salvar`)&&!t.tags.some(e=>e.past)&&t.numbers.length===0?.6:1};case`weather`:return a1(t,n,c);case`weather.alerts`:return X(t,`chance`)&&!X(t,`alerta`,`perigo`)?a1(t,n,`rain`):a({id:`weather.alerts`});case`weather.route`:{let e=vp(t),r=e?null:Ep(t,n);return a({id:`weather.route`,...e?{place:{text:``,saved:e}}:r?{place:{text:r}}:{}})}case`screen`:{if(c===`video`&&X(t,`tocar`,`soltar`,`por`,`ouvir`)&&!X(t,`pra`,`para`,`trocar`,`pular`,`pausar`,`parar`,`desligar`,`abrir`,`tela`))return Z(`music.play/name`,t,n,r);if(c===`video`)return{intent:{id:`screen.open`,screen:`music`,part:`video`},fit:X(t,`trocar`,`pular`,`pausar`,`parar`,`desligar`)&&!X(t,`pra`,`para`)?.3:1};if(c===`apps`&&t.words.some(e=>e.plain===`carmotion`))return a({id:`screen.home`});let e=c===`settings`?_1(t):c===`cockpit`?v1(t):void 0;return a({id:`screen.open`,screen:c,...e?{part:e}:{}})}case`app.open`:{let e=f1(t);if(e&&X(t,`fechar`,`sair`,`desligar`,`encerrar`)&&!X(t,`abrir`))return{intent:{id:`screen.home`},fit:.8};let n=X(t,`abrir`,`aplicativo`,`usar`,`ligar`,`comecar`,`chamar`);return e?{intent:{id:`app.open`,name:e.name},fit:e.known?1:n?.85:.3}:{intent:{id:`screen.open`,screen:`apps`},fit:.5}}case`style.set`:return x1(t,n,c);case`remi.help`:{let e=S1(t);return a({id:`remi.help`,...e?{about:e}:{}})}case`voice`:return a({id:`remi.voice`,...c===`louder`?{volume:1}:c===`softer`?{volume:-1}:{speed:c===`faster`?1:-1}});case`remi.mute`:return c===`off`&&X(t,`silenciar`)&&!X(t,`remi`,`voz`,`falar`,`voce`,`nao`)?a({id:`volume.mute`,on:!1}):c===`off`&&X(t,`denovo`)&&t.tags.every(e=>/^(poder|falar|denovo|voce|remi|favor)$/.test(e.idea))?a({id:`remi.repeat`}):{intent:{id:`remi.mute`,on:c===`on`},fit:c===`on`&&X(t,`menos`,`pouco`)?.7:1};case`remi.bye`:return{intent:{id:`remi.bye`},fit:X(t,`logo`)&&X(t,`vai`,`ir`,`vir`,`rodar`)?.3:1};case`remi.call`:return a({id:`remi.call`,on:c===`on`});case`remi.rename-user`:{if(X(t,`nao`)||t.words.some((e,n)=>{var r;return/^(para|pare|parar)$/.test(e.plain)&&((r=t.words[n+1])==null?void 0:r.plain)===`de`}))return{intent:{id:`remi.rename-user`,name:``},fit:.2};let e=u1(t,l1);return{intent:{id:`remi.rename-user`,name:e?cu(e):``},fit:e?1:d1(t)}}case`chat`:return a({id:`chat`,topic:c});case`trip.end`:return X(t,`falar`,`mostrar`,`ver`,`saber`)&&!X(t,`encerrar`,`fechar`,`parar`,`para`,`cancelar`,`silenciar`,`chegar`)?a({id:`trip.status`}):{intent:{id:`trip.end`},fit:X(t,`silenciar`)?.75:1};case`off-topic`:{let e=t.tags.every(e=>e.idea===`~`||/^(?:pra|para|de|e|em|com|remi|favor)$/.test(e.idea)),n=X(t,`rota`)&&X(t,`salvar`)||c===`phone`&&e&&!t.words.some(e=>w1.test(e.plain));return a(o<0||n?{id:`off-topic`}:{id:`off-topic`,about:c===`car`?`car-control`:`phone`})}default:return a({id:e})}}var r0=12e4,i0=({last:e},t)=>e&&t-e.at<=r0?e.intent:null,a0=[/^music\.(?!what|library)/,/^volume\./,/^nav\.(go|nearby|start|stop|reroute)$/,/^(screen|app)\./,/^style\./];function o0(e,t,n,r){let i=i0(t,n),a=i!==null&&a0.some(t=>t.test(i.id)&&t.test(e.id))&&JSON.stringify(i)!==JSON.stringify(e);return t.expecting||a?un(e)?{intent:e,score:.75}:null:(e.id===`nav.go`||e.id===`nav.start`)&&t.guiding?{intent:{id:`nav.stop`},score:.6}:t.playing&&(e.id===`music.play`||e.id===`music.resume`)?{intent:{id:e.id===`music.play`&&e.query?`music.next`:`music.pause`},score:.55}:r?{intent:{id:`remi.stop`},score:.7}:{intent:{id:`unknown`},score:1}}function s0(e){switch(e.id){case`volume.step`:return{...e,direction:e.direction===1?-1:1};case`volume.mute`:case`music.shuffle`:case`video.fullscreen`:case`nav.voice`:case`remi.mute`:case`remi.call`:return{...e,on:!e.on};case`music.repeat`:return e.mode===`off`?null:{...e,mode:`off`};case`music.next`:case`music.play`:return{id:`music.previous`};case`music.pause`:return{id:`music.resume`};case`display.off`:return{id:`display.on`};default:return null}}var c0={motor:`coolant`,agua:`coolant`,bateria:`voltage`,combustivel:`fuel`,alcool:`fuel`,tanque:`fuel`,nivel:`fuel`,media:`average`,consumo:`average`,instantaneo:`instant`,autonomia:`range`,oleo:`oil`,pneu:`tyres`,marcha:`gear`,giro:`rpm`,turbo:`boost`,velocidade:`speed`,odometro:`odometer`,admissao:`intake`,exigir:`load`,fora:`outside`},l0={modelo:`model`,ano:`model`,motor:`engine`,cilindrada:`engine`,potencia:`power`,torque:`torque`,marcha:`gearbox`,tanque:`tank`,portamalas:`trunk`,medida:`size`,pneu:`tyres`,aro:`tyres`,consumo:`consumption`},u0={distancia:`distance`,km:`distance`,tempo:`time`,quantotempo:`time`,quehoras:`arrival`,chegar:`arrival`,pedagio:`toll`,radar:`radar`,transito:`traffic`,limite:`speed-limit`,curva:`next-turn`,rua:`street`},d0=/^(tocar|ouvir|por|soltar|abrir|levar|ir|vamos|navegar|cancelar|encerrar|fechar|ligar|desligar|procurar|mostrar|salvar|trocar|chamar|falar|abastecer|abasteci|recalcular|misturar|repetir|pausar|continuar|silenciar|querer)$/,f0=new Set([`music.next`,`music.previous`,`volume.step`,`nav.reroute`]),p0=/^(?:remi )?(?:nao (?:eh|era|foi) (?:essa|esta|isso)(?: (?:musica|nao|ai|que eu (?:pedi|quero|queria|falei)))*|(?:eh )?(?:a )?musica errada|errou(?: (?:a|de) musica)?)$/,m0=[/^(?:salva|salvar|guarda|registra|chama|chamar|nomeia|bota|poe|coloca)(?: ela| essa| essa viagem)? (?:como|de|por) (.+)$/],h0=new Set(`e.em.de.pra.para.que.qual.quanto.como.ter.estar.eh.ser.eu.gente.remi.favor.algum.agora.ja.ficar.vai.com.sobre.nivel.temperatura.pressao.carro.aqui.la.ate.muito.saber`.split(`.`)),g0=/^(estar|certo|beleza|sim|ok|bom|entender|elogio|aceitar|tudobem|obrigado)$/;function _0(e,t,n,r){let i=i0(t,n),{tags:a,words:o,whens:s}=e.reading,c=a.map(e=>e.idea),l=c.indexOf(`e`),u=l>0&&c.slice(0,l).every(e=>g0.test(e))?c.slice(l):c;if(u.length===0)return null;let d=(...e)=>u.some(t=>e.includes(t)),f=u[0]===`e`,p=u.filter(e=>!h0.has(e)),m=(u.length<=6||f&&p.length===1&&u.length<=9)&&!u.some(e=>d0.test(e)),h=w0(a,i,t,o.some(e=>e.plain===`uma`));if(h)return h;let g=(t.playing||i!=null&&i.id.startsWith(`music.`)||d(`uma`,`outra`)||o.some(e=>e.plain===`uma`))&&u.length<=5&&!d(`falar`,`voz`,`voce`)?C_(o):void 0;if(g&&p.every(e=>/^(uma|outra|mais|muito|musica|som|ritmo|devagar|beleza|bom|algum|coisa|querer|por|tocar|agora|essa|relaxar|comum|~)$/.test(e)))return{intent:{id:`music.play`,query:{text:``,mood:g}},score:.92};if(!i)return null;let _=C0(a,i)??iv(u,s,i)??x0(u,o,i);if(_)return _;let v=v0.test(i.id)?s0(i):null;if(v&&p.every(e=>/^(nao|querer|isso|essa|mais|deixar|normal)$/.test(e))&&(d(`normal`)||d(`nao`)&&d(`querer`)))return{intent:v,score:.85};switch(i.id){case`weather`:{if(f&&i.place&&u.length===2&&u[1]===`aqui`)return{intent:{...i,place:null},score:.92};let t=nd(s),n=(t==null?void 0:t.kind)===`day`&&t.days===0&&t.part!==void 0&&!o.some(e=>e.plain===`hoje`)&&i.when.kind===`day`?{...t,days:i.when.days}:t,r=m||f?tv(e,p,f):null,a=nv(u);if(f&&m&&d(`estrada`,`rota`,`viagem`))return{intent:{id:`weather.route`,...i.place?{place:{text:i.place}}:{}},score:.9};let c=p.some(e=>!z(e)&&!/^(@quando|@lugar|chuva|vento|temperatura|frio|quente|maximo|minimo|sol|clima|tempo|dia|noite|@ordem|cidade|semana|depois|@tema|forte)$/.test(e)),l=!f&&u.some(e=>e===`vai`||e===`estar`||e===`ter`||e===`quanto`);if(c||!m||!n&&!r&&!a||l&&(n||r))break;return{intent:{...i,when:n??i.when,place:r??i.place,aspect:a??i.aspect},score:f||!l?.93:.8}}case`weather.route`:{var y;if(!m)break;let t=nd(s);if(t&&f)return{intent:{id:`weather`,when:t,aspect:`general`,place:((y=i.place)==null?void 0:y.text)||null},score:.9};let n=f?tv(e,p,f):null;if(n)return{intent:{...i,place:{text:n}},score:.93};break}case`car.reading`:case`car.status`:case`car.available`:{if(!m&&!d(`dar`))break;let e=p.map(e=>c0[e]).filter(Boolean);if(d(`falha`,`luz`,`injecao`)&&e.length===0)return{intent:{id:`car.faults`},score:.9};let n=e.find(e=>e!==`coolant`)??e[0];if(n&&p.length<=2)return{intent:{id:`car.reading`,reading:n},score:.92};if(i.id===`car.reading`&&(i.reading===`fuel`||i.reading===`range`)&&d(`dar`,`km`,`rodar`,`chegar`)&&!d(`radar`,`pedagio`))return{intent:{id:`car.reading`,reading:`range`},score:.88};let r=p.filter(e=>!/^(isso|essa|valor|assim)$/.test(e));if((r.length===0?d(`muito`):r.length===1&&(/^(normal|bom|burro|certo|pouco)$/.test(r[0])||/^(alto|baixo)$/.test(r[0])&&(!t.playing||d(`isso`))))||o.some(e=>/^(perigoso|grave|preocupar|preocupante)$/.test(e.plain)))return{intent:{id:`car.status`},score:.88};break}case`car.spec`:{let e=l0[p[0]];if(m&&f&&e&&!d(`temperatura`,`pressao`,`nivel`)&&p.every(e=>l0[e]))return{intent:{id:`car.spec`,about:e},score:.92};break}case`nav.fact`:case`nav.go`:case`nav.start`:case`nav.reroute`:{let t=(i.id===`nav.go`?T0(e,i,f):null)??E0(e,i);if(t)return t;if(!m||!(f||u.length<=3))break;let n=u.map(e=>u0[e]).find(Boolean),r=i.id===`nav.fact`&&n&&y0.test(n)?i.place:void 0;if(n&&p.length<=3)return{intent:{id:`nav.fact`,fact:n,...r?{place:r}:{}},score:.9};break}case`nav.nearby`:{let t=T0(e,i,f);return t||!m?t:!f&&d(`mais`)&&d(`perto`,`prox`)&&p.every(e=>/^(mais|perto|prox|nao)$/.test(e))?{intent:d(`ter`)?i:{id:`nav.go`,place:{...i.place,where:`here`}},score:.88}:p.length>0&&p.every(e=>/^(mais|outra|algum|opcao|compensar)$/.test(e))?{intent:i,score:.9}:null}case`volume.step`:case`volume.set`:{var b;if(!m)break;let t=o.some(e=>/^(pouquinho|tiquinho|tico|pouquinha|tantinho)$/.test(e.plain))?.5:d(`muito`)?2:1,n=i.id===`volume.step`?i.direction:1,r=p.every(e=>/^(mais|menos|pouco|muito|so|ainda|aumentar|abaixar|depois)$/.test(e)),a=n===1?-1:1;if(u.length<=2&&!d(`mais`)&&o.some(e=>/^(demais|exagerou|exagero)$/.test(e.plain)))return{intent:{id:`volume.step`,direction:a,amount:1},score:.85};let s=u.length===2&&d(`@num`)?(b=e.reading.numbers[0])==null?void 0:b.value:void 0;if(s&&(d(`mais`)||d(`menos`)))return{intent:{id:`volume.step`,direction:d(`menos`)?-1:n,amount:s>5?s/10:s},score:.88};if(u[0]===`nao`&&u.length===2&&d(`muito`))return{intent:{id:`volume.step`,direction:a,amount:.5},score:.88};if(r&&d(`abaixar`)!==d(`aumentar`))return{intent:{id:`volume.step`,direction:d(`abaixar`)?-1:1,amount:t},score:.93};if(r&&d(`menos`))return{intent:{id:`volume.step`,direction:-1,amount:t},score:.9};if(r&&d(`mais`,`pouco`))return{intent:{id:`volume.step`,direction:n,amount:t},score:.93};break}case`style.set`:{if(m&&d(`outra`,`prox`))return{intent:{...i,name:null},score:.88};if(d(`anterior`)&&p.every(e=>/^(voltar|anterior|tema|cenario|cor|essa)$/.test(e)))return{intent:{...i,name:`anterior`},score:.88};let t=u.length<=3?e.hits.find(e=>(e.kind===`theme`||e.kind===`scene`)&&e.likeness>=.9):void 0,n=u.length<=2?o.find(e=>/^(escuro|claro|escura|clara)$/.test(e.plain)):void 0;if(t)return{intent:{id:`style.set`,what:t.kind===`scene`?`scene`:`theme`,name:t.name},score:.88};if(n&&i.what===`theme`)return{intent:{...i,name:n.raw},score:.85};break}case`fuel.log`:{let e=o.map(e=>e.plain).join(` `);if(/^(?:e )?(?:quanto (?:deu|foi|ficou)|qual (?:foi )?o total|o (?:total|anterior))$/.test(e))return{intent:{id:`fuel.last`},score:.85};if(/^(?:(?:apaga|corrige|edita|exclui|tira)r?|(?:ta|esta) errado)(?: (?:isso|ess[ea]|ele|o|ultimo|abastecimento|preco|valor|registro|ai))*$/.test(e))return{intent:{id:`screen.open`,screen:`refuel`},score:.85};break}case`fuel.last`:if(d(`salvar`)&&d(`outra`,`prox`))return{intent:{id:`fuel.log`},score:.85};if(m&&d(`pagar`,`preco`,`real`,`litro`,`km`,`onde`,`quando`,`quanto`,`total`,`local`,`todo`))return{intent:i,score:.88};break;case`fuel.compare`:if(m&&d(`preco`,`pagar`))return{intent:{id:`fuel.last`},score:.85};break;case`trip.end`:case`trip.name`:case`trip.status`:{let t=d(`@casa`,`@trabalho`)?null:u1(e.reading,m0);if(t)return{intent:{id:`trip.name`,name:t},score:.88};if(i.id===`trip.status`&&m&&d(`velocidade`,`km`,`distancia`,`tempo`,`quantotempo`,`maximo`,`gastar`,`custar`))return{intent:i,score:.88};break}case`remi.help`:{let t=S1(e.reading);if(m&&t&&(f||u.length<=2))return{intent:{id:`remi.help`,about:t},score:.88};if(m&&d(`mais`)&&p.every(e=>/^(mais|que|so|fazer|voce)$/.test(e)))return{intent:{id:`remi.help`},score:.85};break}case`remi.mute`:if(i.on&&d(`falar`)&&d(`denovo`)&&!d(`nao`))return{intent:{id:`remi.mute`,on:!1},score:.93};break;case`clock.time`:if(m&&d(`dia`,`data`))return{intent:{id:`clock.date`},score:.88};break;case`nav.where`:if(m&&d(`rua`))return{intent:{id:`nav.fact`,fact:`street`},score:.88};if(m&&d(`cidade`))return{intent:i,score:.85};break;case`music.play`:case`music.next`:case`music.previous`:if(p0.test(o.map(e=>e.plain).join(` `))){let e=i.id===`music.play`?i.query:null;return{intent:e?{id:`music.play`,query:{text:``,...e.artist?{artist:e.artist}:{},ask:`wrong`}}:{id:`music.next`},score:.92}}if(m&&d(`ele`)&&d(`outra`,`mais`))return{intent:{id:`music.play`,query:{text:``,sameArtist:!0,...d(`recente`)?{recent:!0}:{}}},score:.93};if(m&&d(`mais`)&&p.length===1&&o.some(e=>e.plain===`uma`))return{intent:{id:`music.next`},score:.9};if(m&&d(`essa`)&&p.every(e=>/^(essa|deixar|bom|gostar|ficar|querer|legal|elogio)$/.test(e)))return{intent:{id:`remi.stop`},score:.85};if(f&&d(`@artista`,`@titulo`,`@genero`)){let{query:t,sure:n}=_h(e.reading,e.hits,r);if(t&&n>=.8)return{intent:{id:`music.play`,query:t},score:.9}}if(m&&d(`outra`,`prox`)&&p.length<=2)return{intent:{id:`music.next`},score:.95};if(m&&d(`anterior`))return{intent:{id:`music.previous`},score:.95}}return null}var v0=/^(music\.(shuffle|repeat)|video\.fullscreen|volume\.mute|nav\.voice)$/,y0=/^(time|distance|arrival|toll|traffic|radar)$/,b0=/^(car\.(reading|status)|nav\.(fact|where)|trip\.status|weather|clock\.time|music\.what)$/;function x0(e,t,n){let r=t.map(e=>e.plain).join(` `);return b0.test(n.id)&&e.join(` `)===`e agora`?{intent:n,score:.88}:/^(?:assim |agora )?(?:ta|esta|ficou) (?:bom|otimo|perfeito|certo)(?: assim)?$|^agora sim$/.test(r)?{intent:{id:`remi.stop`},score:.75}:/^(?:car|fuel|weather|trip)\b/.test(n.id)&&/^(?:e |mas |ue )?por ?que$/.test(r)?{intent:{id:`remi.repeat`},score:.75}:null}var S0=/^(levar|ir|vamos|vai|querer|poder|navegar|comecar|me|gente|eu|la|pra|para|ate|em|e|agora|remi|favor|@ordem)$/;function C0(e,t){var n;let r=t.id===`nav.go`?t.place:ev(t),i=e.map(e=>e.idea),a=(...e)=>i.some(t=>e.includes(t));if(!r||!i.every(e=>S0.test(e)))return null;let o=(n=e.find(e=>e.idea===`@ordem`))==null?void 0:n.value;if(o!==void 0&&(o!==1||t.id!==`nav.nearby`))return null;let s=a(`levar`)||o===1||a(`la`)&&a(`pra`,`para`,`ate`)||t.id===`nav.nearby`&&a(`la`,`vamos`,`comecar`,`ir`);return s||a(`la`)&&a(`vamos`,`ir`)?{intent:{id:`nav.go`,place:r},score:s?.9:.55}:null}function w0(e,t,n,r){let i=e.filter((t,n)=>{var r;return t.idea!==((r=e[n-1])==null?void 0:r.idea)});if(i.length===2&&i[0].idea===`nao`&&i[1].idea===`cancelar`)return{intent:{id:n.guiding?`nav.stop`:`remi.stop`},score:.6};if(!n.playing&&i.length===2&&i[0].idea===`voltar`&&!i[0].past&&i[1].idea===`musica`&&!r)return{intent:{id:`music.resume`},score:.85};let a=i.filter(e=>!/^(e|remi|favor|poder|agora|que|como|estar|la|eu|gente|sim|tudo|para|pra|ele)$/.test(e.idea)||i.length===1),o=a.length===2?/^(ligar|voltar|por)$/.test(a[0].idea)?a.filter(e=>e.idea!==`denovo`&&!(r&&e.idea===`musica`)):/^(cancelar|parar|desfazer)$/.test(a[0].idea)?a.filter(e=>e.idea!==`isso`):a:a;if(o.length!==1||o[0].past)return null;let s=(e,t=.9)=>({intent:e,score:t}),c=t&&s0(t);switch(o[0].idea){case`voltar`:return r?s({id:`music.previous`}):c?s(c):s(n.video===`fullscreen`?{id:`video.fullscreen`,on:!1}:{id:`screen.back`},t?.9:.75);case`desfazer`:return c?s(c):null;case`ligar`:return c&&(c.id===`display.on`||`on`in c&&(c.id===`volume.mute`?!c.on:c.on))?s(c):null;case`desligar`:case`tirar`:return c&&(c.id===`music.repeat`||c.id===`music.shuffle`&&!c.on)?s(c):null;case`soltar`:case`tocar`:return(t==null?void 0:t.id)===`music.pause`?s({id:`music.resume`}):null;case`prox`:return n.playing?s({id:`music.next`}):null;case`encerrar`:return t!=null&&t.id.startsWith(`trip.`)?s({id:`trip.end`},.85):null;case`fechar`:case`sair`:return(t==null?void 0:t.id)===`app.open`?s({id:`screen.home`}):t!=null&&t.id.startsWith(`screen.`)||(t==null?void 0:t.id)===`nav.nearby`?s({id:`screen.back`}):null;case`denovo`:return t&&f0.has(t.id)?s(t):s((t==null?void 0:t.id)===`music.play`?{id:`music.restart`}:{id:`remi.repeat`},t?.9:.7);case`para`:case`parar`:return s(n.playing?{id:`music.pause`}:{id:`remi.stop`},.88);case`cancelar`:return n.guiding&&t&&/^nav\.(?:go|start|reroute|fact)$/.test(t.id)?s({id:`nav.stop`}):s(n.guiding?{id:`nav.stop`}:{id:`remi.stop`},n.guiding?.8:.85);case`continuar`:return n.playing?null:s({id:`music.resume`});case`comecar`:return(t==null?void 0:t.id)===`nav.go`?s({id:`nav.start`}):null;case`trocar`:return n.playing&&!(t!=null&&t.id.startsWith(`style`))?s({id:`music.next`},t!=null&&t.id.startsWith(`music`)?.9:.75):null}return null}function T0(e,t,n){var r;let{tags:i}=e.reading,a=i.map(e=>e.idea),o=(r=i.find(e=>e.idea===`@categoria`))==null?void 0:r.category,s=e=>a[e-1],c=a.some((e,t)=>/^(rota|estrada|viagem|frente)$/.test(e)&&/^(em|durante|pelo)$/.test(s(t)??``)||e===`frente`&&s(t)===`pra`)?`route`:a.includes(`destino`)?`destination`:void 0,l=a.length<=6&&!a.some(e=>d0.test(e));return t.place.category&&l&&(n||a.length<=4)&&(o||c)&&!i.some(t=>z(t.idea)&&!or.has(e.reading.words[t.from].plain))?{intent:{id:t.id,place:{...t.place,text:``,...o?{category:o}:{},...c?{where:c}:{}}},score:.92}:null}function E0(e,t){let n=e.reading.tags.map(e=>e.idea);if(!(n[0]===`trocar`&&/^(pra|para)$/.test(n[1]??``)||n[0]===`nao`&&t.id===`nav.go`)||n.length>6||n.slice(1).some(e=>d0.test(e)||/^(isso|@(tema|genero|artista|titulo|cor))$/.test(e)))return null;let{place:r,sure:i}=Cp(e.reading,e.hits);return r&&i>=.9?{intent:{id:`nav.go`,place:r},score:.88}:null}function ev(e){return e.id===`weather`?e.place?{text:e.place}:null:e.id===`nav.fact`||e.id===`weather.route`?e.place??null:e.id===`nav.nearby`?{...e.place,where:e.place.where??`here`}:null}function tv({reading:e,hits:t},n,r){let i=Ep(e,t);if(i||!r||n.length!==1||n[0]!==`~`)return i;let a=e.tags.find(e=>e.idea===`~`);return W(e.words,a)}function nv(e){let t=(...t)=>e.some(e=>t.includes(e));return t(`chuva`)?`rain`:t(`vento`)?`wind`:t(`temperatura`,`frio`,`calor`,`quente`,`maximo`,`minimo`)?`temperature`:t(`sol`,`clima`)?`general`:null}var rv=/^(e|como|que|vai|estar|ter|fazer|eh|ser|ja|agora|muito|algum|@quando|la|chuva|vento|temperatura|frio|calor|quente|sol|clima|tempo)$/;function iv(e,t,n){var r;let i=(r=n.id===`nav.go`?n.place:ev(n))==null?void 0:r.text;if(!i||!e.includes(`la`)||e.length>6||!e.every(e=>rv.test(e)))return null;let a=nv(e)??(e.includes(`estar`)&&e.includes(`como`)?`general`:null);return a?{intent:{id:`weather`,when:nd(t)??(a===`rain`&&e.includes(`vai`)?{kind:`day`,days:0}:{kind:`now`}),aspect:a,place:i},score:.9}:null}function av(e,t,n,r){let i=i0(n,r),{tags:a}=t.reading;if(e.id===`remi.mute`&&n.guiding&&a.some(e=>e.idea===`voz`)&&!t.reading.words.some(e=>/^(?:remi|voce|sua|tua)$/.test(e.plain)))return{id:`nav.voice`,on:!e.on};if(e.id===`weather.route`&&!e.place&&!n.guiding&&(i==null?void 0:i.id)!==`nav.go`){var o;let n=i&&a.some(e=>e.idea===`la`)?(o=ev(i))==null?void 0:o.text:null,r=a.some(e=>e.idea===`chuva`);return n?{id:`weather`,when:nd(t.reading.whens)??(r?{kind:`day`,days:0}:{kind:`now`}),aspect:r?`rain`:`general`,place:n}:e}if(e.id===`video.fullscreen`&&!e.on&&n.video!==`fullscreen`&&!a.some(e=>/^(video|telacheia|normal)$/.test(e.idea)))return{id:`screen.back`};if(n.video===`fullscreen`&&(e.id===`screen.back`||e.id===`music.previous`&&/ como (?:estava|era)\b/.test(t.reading.words.map(e=>e.plain).join(` `))))return{id:`video.fullscreen`,on:!1};if(e.id===`weather`&&(i==null?void 0:i.id)===`weather`&&i.when.kind!==`now`&&e.when.kind===`day`&&e.when.days===0&&t.reading.whens.length===0)return{...e,when:i.when,place:e.place??i.place};if(!i||!a.some(e=>e.idea===`la`))return e;if(e.id===`weather`&&e.place===null){var s;let t=(s=i.id===`nav.go`?i.place:ev(i))==null?void 0:s.text;return t?{...e,place:t}:e}let c=e.id===`nav.fact`&&!e.place?ev(i):null;return c?{...e,place:c}:e}var ov=e=>{var t;return((t=I((e==null?void 0:e.plain)??``))==null?void 0:t.idea)??``},sv=e=>e.map(e=>e.plain).join(` `);function cv(e){let t=t=>{var n,r;return J.test(((n=I(((r=e[t])==null?void 0:r.plain)??``))==null?void 0:n.idea)??``)},n=e.findIndex(({plain:n},r)=>{var i,a,o;return(n===`pra`||n===`para`)&&(t(r-1)||L(((i=e[r-1])==null?void 0:i.plain)??``)&&t(r-2))&&/^(mim|gente|nohs)$/.test(((a=e[r+1])==null?void 0:a.plain)??``)&&/^([oa]s?|uma?|ess[ea]|se|quant[oa]s?|qual|onde|que)$/.test(((o=e[r+2])==null?void 0:o.plain)??``)&&r+3<e.length});return n<0?e:[...e.slice(0,n),...e.slice(n+2)]}var lv=/^(tocar|soltar|por|mandar|abrir|fechar|levar|ir|vamos|parar|para|pausar|pular|passar|trocar|cancelar|encerrar|comecar|ligar|desligar|tirar|aumentar|abaixar|silenciar|voltar|continuar|navegar|falar|calar)$/,uv=/ (?:(?:se|quando) (?:puder|der)|se (?:for )?possivel|por gentileza|faz (?:o )?favor|(?:so )?por curiosidade|eh verdade|(?:me )?confirma(?: (?:isso|pra mim))?|viu)$/,dv=/ (?:agora|(?:pra|para) (?:mim|gente|nohs)|esta bom|pode ser|beleza|combinado|homem|rapaz|moco|patrao|meu (?:rei|filho|velho|amigo)|(?:so )?(?:um |uns )(?:minutinho|segundinho|instantinho|instante)s?|rapid(?:ao|inho))$/,fv=/(?:^| )(?:so|por|de|ate|e|ja|eh) agora$|(?:^| )(?:toca|volta|liga|canta|olha|fala|sorri) (?:pra|para) (?:mim|gente|nohs)$/,pv=/^(?=.* (?:transito|pedagios?|radar|radares) ).* ate la$/;function mv(e){let t=t=>{var n,r;return((n=I(((r=e[t])==null?void 0:r.plain)??``))==null?void 0:n.idea)??``},n=e.findIndex((e,n)=>!L(e.plain)&&!G.includes(t(n))&&!/^(querer|precisar|dar|pra|que|escuta|meu)$/.test(t(n))),r=e.map(e=>e.plain).join(` `),i=e.length;for(;;){let e=r.replace(/(?: ai| por favor)+$/,``),[a]=uv.exec(e)??[``],[o]=a?[a]:lv.test(t(n))&&!fv.test(e)?dv.exec(e)??[``]:pv.test(e)?[` ate la`]:[``],s=e.slice(0,e.length-o.length);if(!o||s.split(` `).length<n+(a?1:2))break;r=s,i=s.split(` `).length}return e.slice(0,i)}var hv=/^(?:(?:deixa|posso|queria|quero|vou|preciso) (?:eu )?(?:te |lhe )?(?:perguntar|fazer|falar|pedir|dizer) uma (?:coisa|coisinha|pergunta)|me (?:tira|responde|fala|diz) (?:so )?uma (?:coisa|coisinha|duvida|pergunta)|(?:(?:tenho|estou com) )?(?:so )?uma (?:duvida|pergunta)|muda(?:ndo)? de assunto|(?:agora )?(?:me )?faz (?:um favor|uma gentileza)|(?:oh|olha|escuta) (?:so|aqui)|(?:remi )?(?:eu )?(?:estava|estou) pensando em) (?:aqui |ai |remi )?(?:e )?(?:(?:eu )?(?:estava|estou) pensando em )?(?=\S)/,gv=/^(?:(?:remi|por favor|agora|entao) )*(?:(?:eu )?(?:quero|queria|preciso|gostaria|peco) que (?:voce )?|(?:sera que )?(?:eh|seria) possivel (?:voce )?|(?:sera que )?tem (?:jeito de|como) (?:voce )?|(?:ok|beleza|certo|esta bom|esta certo) (?:entao )?|(?:eu )?(?:preciso|quero|queria) (?=(?:procur|ach|encontr|busc|localiz)))/;function _v(e){var t,n;let[r]=gv.exec(e.map(e=>e.plain).join(` `))??[``];if(!r)return e;let i=e.slice(r.trim().split(` `).length),a=i[+(((t=i[0])==null?void 0:t.plain)===`me`)];return i.length>1&&a&&J.test(((n=I(a.plain))==null?void 0:n.idea)??``)?i:e}function vv(e){var t,n,r;if(((t=e[0])==null?void 0:t.plain)!==`nao`||!/^(eh|era)$/.test(((n=e[1])==null?void 0:n.plain)??``)||/^(isso|assim|verdade)$/.test(((r=e[2])==null?void 0:r.plain)??``))return e;let i=e.findIndex(({plain:e},t)=>t>2&&/^(eh|era)$/.test(e));return i<0||i+1>=e.length?e:[e[0],...e.slice(i+1)]}var yv=/^(?:muito|tao) (?:alto|baixo)\b/,bv=e=>yv.test(e.map(e=>e.plain).join(` `))?[...b(`tá`),...e]:e,xv=/^(?:(?:(?:ih|ops?|opa|ah|ai) )?(?:nao (?:nao )?)?(?:pera|perai|espera|calma)(?: ai)?(?: nao)?|ou melhor|melhor dizendo|alias|quer dizer|digo|me enganei|errei|nao(?: nao)?(?= (?:pr[ao]s?|para|d[ao]) )) /,Sv=[/^(?:pr[ao]s?|para|ate|ao?)$/,/^(?:em|n[ao]s?)$/,/^d[aeo]s?$/,/^com$/,/^(?:[oa]s?|uma?)$/];function Cv(e){let t=e=>/^(?!nao$|para$)/.test(ov(e))&&J.test(ov(e));for(let n=e.length-2;n>0;n--){let[r]=xv.exec(`${sv(e.slice(n))} `)??[``];if(!r)continue;let i=e.slice(0,n),a=e.slice(n+r.trim().split(` `).length);if(a.length===0||!i.some(e=>t(e)||Sv[0].test(e.plain)))continue;if(t(a[0])||a[0].plain===`me`&&t(a[1]))return a;let o=Sv.find(e=>e.test(a[0].plain)),s=i.length;for(;s>0&&!(o?o.test(i[s-1].plain):t(i[s-1])||Sv.some(e=>e.test(i[s-1].plain)));)s--;return s===0?e:[...i.slice(0,o?s-1:s),...a]}let[,n,r,i]=/^(.*\b(?:pr[ao]|para|ate|em) )(\S+) (?:viu |ta )?mas eh (\2 .+)$/.exec(sv(e))??[];return r?[...e.slice(0,n.trim().split(` `).length),...e.slice(e.length-i.split(` `).length)]:e}function wv(e){let t=e.length-1;return t>2&&e[t].plain===`nao`&&!e[t].pause&&e.slice(0,t-1).some(e=>/^(nao|nunca|nem)$/.test(e.plain))?e.slice(0,t):e}var Tv=e=>bv(mv(wv(function(e){let[t]=/^(?:coloca|coloque|bota|bote|poe|ponha) (?=de volta (?:[oa]s?|aquel[ae]s?) (?:musicas?|som|modas?) d[aeo]s? )/.exec(sv(e))??[``];return t?[e[0],...e.slice(3)]:e}(cv(vv(_v(Cv(function(e){let t=e.map(e=>e.plain).join(` `),[n]=hv.exec(t)??[``];return n?e.slice(n.trim().split(` `).length):e}(e))))))))),Ev=/^(meu|parente|gente|ele|amigo)$/,ey={quer:`quero`,querem:`quero`,queria:`queria`,queriam:`queria`,precisa:`preciso`,precisam:`preciso`,esta:`estou`,estao:`estou`,estamos:`estou`},ty=/^(music|volume|nav\.|screen|app|weather|reading|spec|car\.|fuel\.(compare|last)|clock)/;function ny({tags:e,words:t}){let n=e.findIndex(e=>!Ev.test(e.idea));if(n<1)return null;let r=ey[t[e[n].from].plain];if(!r)return null;let i=e.slice(0,n).some(e=>e.idea!==`gente`&&e.idea!==`meu`),a=r===`estou`?/^nav\.nearby/:ty;return{words:[...b(r),...t.slice(e[n].from+1)],worth:e=>a.test(e)?i?e===`nav.go`?.6:.85:1:0}}var ry=/^(querer|quer|precisar|gostar|ouvir|ver|chega)$/,iy=/^(tocar|por|mandar|soltar|abrir|fechar|levar|navegar|ir|vai|vamos|sair|parar|para|pausar|pular|passar|trocar|cancelar|encerrar|ligar|desligar|tirar|aumentar|abaixar|silenciar|voltar|continuar|comecar|falar|calar|repetir|misturar|mostrar|procurar|recalcular|salvar|deixar)$/,ay=/^(querer|quer|precisar|gostar|ver|vai|ir)$/,oy=/^(eu|me|gente|voce|mais|ja|agora|pra|que|de|eh|ser|favor|remi)$/,sy=/^(?:aleatori[oa]|aleatoriamente|shuffle|repeat|misturad[oa]s?|embaralhad[oa]s?|sortead[oa]s?)$/,cy=/^(que|porque|se|mas|enquanto)$/,ly=/^(video|musica|som|gps|mapa|tela|aplicativo|voz|radio|@app)$/;function uy({tags:e,words:t}){let n=e.map(e=>e.idea),r=e=>iy.test(e)||ry.test(e),i=n=>sy.test(t[e[n].from].plain);if(n.includes(`quebrado`))return null;let a=t.map(e=>e.plain).join(` `);if(/\b(odeio|detesto)\b/.test(a))return{verb:`gostar`,then:null};if(/\btempo que (eu |a gente )?nao\b/.test(a)||/\b(chega|par[ae]r?) de (ficar )?(mudo|calado|quieto)\b/.test(a)||/\bpar[ae]r? de (gravar|registrar|contar|anotar) ((a|essa|minha) )?viagem\b/.test(a)||/^(?!nao ).*\bnao\b.* (?:nao )?neh?$|^(?:sera que )?(?:tem|dah|sabe|consegue) .* nao$/.test(a))return null;let o=n.findIndex((e,t)=>e===`nao`||/^(chega|para|parar)$/.test(e)&&n[t+1]===`de`);if(o<0)return null;let s=n.slice(0,o).find(r);if(s)return o===n.length-1&&n[o]===`nao`?{verb:s,then:null}:null;if(/^(essa|isso)$/.test(n[o-1]??``))return null;if(n[o]===`nao`&&ly.test(n[o-1]??``)&&r(n[o+1]??``))return{verb:n[o+1],then:null,stuck:!0};let c=n[o]===`chega`?`chega`:null,l=o+1;for(;l<n.length;l++){if(c===null&&t[e[l].from].pause)return null;if(oy.test(n[l]))continue;let a=c===null||/r$/.test(t[e[l].from].plain)||n.slice(o,l).includes(`que`);if(!r(n[l])||!a||i(l))break;if(c=n[l]===`passar`&&n[o]!==`nao`?`tocar`:n[l],!ay.test(c)){l++;break}}if(c===null)return null;if(e.some(e=>t[e.from].plain===`mudo`))return{verb:`silenciar`,then:null};for(;l<n.length&&c!==`deixar`&&!cy.test(n[l]);l++)if(iy.test(n[l])&&!/^(para|vai|ir)$/.test(n[l])&&!i(l)||n[l]===`querer`)return{verb:c,then:e[l].from};return{verb:c,then:null}}var dy=/^(music\.(play|next|previous|pause|resume|restart|shuffle|repeat)|volume|nav\.(go|nearby|start|stop|save|voice|reroute)|trip\.(end|name)|fuel\.log|screen|app\.open|display|style|remi\.(mute|call)|chat\/greeting)/,fy=/^(music\.(next|pause|shuffle\/off|repeat\/off)|nav\.(stop|reroute|voice\/off)|remi\.(mute\/on|call\/off)|screen\.back)$/,py=/^(pular|passar|trocar|pausar|parar|para|cancelar|encerrar|fechar|desligar|tirar|calar|silenciar|sair|recalcular)$/,my=/^(music\.play|nav\.(go|nearby|start|voice\/on)|app\.open|screen\/)/,hy=({tags:e},t,n)=>/^music\.(shuffle\/on|repeat\/(all|one))$/.test(n)&&(t!==null&&!t.stuck&&ry.test(t.verb)||e.some((t,n)=>t.idea===`sem`&&e.slice(n+1,n+4).some(e=>/^(misturar|repetir)$/.test(e.idea))));function gy({verb:e,stuck:t},n,r){return t||!dy.test(n)?!1:ry.test(e)?my.test(n)||r.id===`style.set`&&r.name!==null:!fy.test(n)||py.test(e)}var _y=`music.play/any music.play/name music.next music.previous music.pause music.resume music.restart music.shuffle/on music.shuffle/off music.repeat/one music.repeat/all video.fullscreen/on video.fullscreen/off music.repeat/off music.what music.library/all music.library/artists music.library/albums volume.set volume/up volume/down volume.mute/on volume.mute/off nav.go nav.nearby nav.start nav.stop nav.fact/time nav.fact/distance nav.fact/arrival nav.fact/next-turn nav.fact/speed-limit nav.fact/radar nav.fact/toll nav.fact/traffic nav.fact/street nav.where nav.voice/off nav.voice/on nav.reroute nav.save reading/speed reading/rpm reading/gear reading/coolant reading/outside reading/voltage reading/instant reading/average reading/range reading/fuel reading/odometer reading/boost reading/intake reading/load reading/oil reading/tyres car.status car.faults car.available spec/model spec/engine spec/power spec/torque spec/gearbox spec/tank spec/trunk spec/size spec/tyres spec/consumption trip.status trip.end trip.name fuel.compare fuel.last fuel.log weather/general weather/rain weather/temperature weather/wind weather.route weather.alerts screen/navigation screen/music screen/video screen/cockpit screen/trips screen/refuel screen/apps screen/settings screen/garage screen.home screen.back app.open display.off display.on style.set/theme style.set/scene style.set/accent style.set/any clock.time clock.date remi.stop remi.bye remi.repeat remi.help voice/louder voice/softer voice/faster voice/slower remi.mute/on remi.mute/off remi.call/off remi.call/on remi.rename-user chat/how-are-you chat/thanks chat/praise chat/greeting chat/who-am-i chat/who chat/complaint chat/love off-topic off-topic/car off-topic/phone unknown`,vy=`de estar ~ que em comum pra essa ser me voce falar ter quanto querer agora poder eu musica qual carro por como meu dar parente ate muito ver @quando mais nao para saber com tela @artista ficar vai trocar precisar gente @categoria tocar e @num ele rota abrir aqui som voltar viagem ouvir combustivel video ligar fazer @lugar ir pelo chegar rodar onde compensar ? mostrar tempo isso local gps desligar todo voz tirar velocidade deixar parar salvar motor obrigado ja abaixar passar beleza estrada assunto coisa repetir nome rua tanque bom km se prox escuta temperatura objeto aplicativo encerrar seu sera sim sair denovo @casa aumentar chamar sem lista la quem silenciar alto levar quando amigo volume procurar pouco oi marcha chuva quehoras pneu clima consumo vamos dia artista @trabalho faltar cabine alcool @titulo outra quantotempo lugar hora algum alerta cade comecar transito album fechar chega maximo baixo anterior destino modo gostar misturar medida aquela telefone gastar devagar corpo preco frio comer recente litro cidade ultimo vento exigir silencio rapido ano mapa elogio burro amar verificar fora distancia grande perto informacao @app oleo radio abastecer caber frente media abastecimento pedagio ou cantar normal limite continuar lado evento virar @ordem ainda real remi avisar pegar nada ajustes radar portamalas garagem usar direcoes ontem entender forte certo bateria inicio so cor luz potencia giro torque pedir mandar admissao agua @genero sintoma soltar bonito pressao ~p cheio comeco pequeno quente painel telacheia curva falha ordem @cor beber lembrar ar tudobem sistema enjoar mexer encher fabrica porhora turbo cenario compra calar player abasteci pular @tema preta calor dentro pronto versao pausar odometro tema soisso historico dormir autonomia escolher calcular funcionar demorar depois vez correr resumo porlitro metros chance cancelar vir bordo visual tchau previsto minimo modelo resposta conectar sol passada pagar cansar quer acontecer nivel fonte neblina cilindrada mes fim ajudar menos reiniciar foto saberes diagnostico socorro viajar aro qualquer sobre @pct automatico perdido policia aberto ultimavez favorito instantaneo acho segundos defesa noite velocimetro guardachuva escrever play embora minimizar gritar perigo baixei visitar quase mistura criador telainicial esquecer errar logo errei equalizador esperar metade ampliar escurecer recalcular navegar desculpa demonstracao saudacao ritmo volante descansar despedida alternativo robo data travar morar microfone internet numero antigo brilho porque recusa desmutar xixi sempre aguentar destaque mas tomar quebrado tutorial nenhum moda estacionei pesquisar carregar indiferente injecao durante apresentar relaxar nocaminho enquanto`,yy=`
!# KS{S¯SË[
!% JUOW²UÀVÃX
!' %RÈXËY
!( 3TIS²TµZÅTËe
!) 7V:S<TSTwLzTËf
!* ÁVÃVÈZË[
!+ 9NASQRwS¿SÊYËT
!, 'Y.U3XDTÂX
!- 3ScT±U²Wµ_ÄTÅTËV
!. ÇSÈR
!/ ³V¶S½SÀZÃ[Å]Ç[
!0 )NM@³Y´ZµX¼[ÃWÊY
!1 4W6U¯T¶RËT
!2 ASBUEVOXPUVVWRmUwT²SÈS
!3 #V'N(V³TÆWË[
!5 #L%T?XEUOM³L´UµU¶TË]
!6 #LDRJTOWQUiNoUÄbËV
!7 #a'T)T*R:R|V
!8 3UDXEXPSWSYRhRmUrSËW
!9 bR¦U¨LÉT
!: %UaYrcÈb
!; µiÅVË[
!< #SeYpT|S£V¨MÅLÊ_
!> 'TAWBWPTWTdS±[ËX
!? <RXG°RÇXÈXÉSÊYËa
!@ ËR
!A 9RVRÀWÂYËS
!B PS¤R¥_¦R³NÆ]ÈWËb
!C ÈVËS
!D 8S³U´]µ[»SÉRËU
!E '[QW³cÆKËc
!F )YDIqRvR{R³gÊRËV
!G %V³[Ëi
!I ¨Y«U
!J %a4T
!K ³]Å[
!L 'hDVaRÀXÊMËU
!M 'R>M¥c¯WÊJËX
!O #SËV
!P /N>VsRwF¥GÈUÉYËY
!Q #Z'U(R)T*_3Y?G
!R ÃXÈTËe
!S 7[>NfRÈYÊTËT
!T #d'I3R6NMRbTeSiS¬SÂZÈRÊV
!U ?Z@[HSKSLSyS¨FÊR
!V uU{W|V¤Z¦S¨T©NËU
!W 8I>RDVNR¨WËT
!X #Z)T8U9S:X;X|V
!Y (c;Y¨m»LÃa
!Z ?Xo[pZ¢T
![ 4S8V´R¼T¾TÃ]
!] >UXVfTsStR£W
!_ 'V)V*T}a¨VÊW
!a :N;TJScS«R»N¾WÃYÊXËY
!b OTV[nRuV¶SÅRËR
!c <Y
!d ?c@TDRMSOSWR´bÊS
!e DRuVvUÀhÈSËS
!f AXBRvIÃcËT
!g ORWZoVËS
!h *N3LDhFTJSWTÈTËU
!i rR
!k #M%T5Td[lI|S
!l C[ucË]
!m 'R¨V³W´SÂVËV
!n /K<WuT®RÈXËV
!o ?X@ZzJ{b¨J¶S
!p ª[«X½g
!q #X)T/V0R7aYU{T³RÁRÉV
!r LU¥R·R¸V¹S»W¼V
!t 9NFSOcUTdRoR¹MÉb
!u %U¬R³p
!v *U.S>ZJTTJaJvU³_
!w 4TYS}U£T¥TÃlÊM
!x bVcTgRhTzJ~SÉV
!y ³RÁT
!z AHD[oVvH³]Ëb
!{ 9Z·]ËS
!| 'g(VdXlKvYÈSËZ
!} À]ÁZ
!~ BREU
!¢ )G*I¨JµWÀSÈ[Ë[
!£ #U'Y>SbTsL¥TµV¶R»EÀXËZ
!¤ .R/V2X@DµaËL
!¥ 3UÂKÄeÅ]
!¦ *L>RESITLWMV¨LËR
!§ >UXasS¨IÉX
!¨ MRÂWËZ
!© BfO]WV
!« 'i>TDW´X
!¬ ½f¾_ÃWÆaÊKËU
!® %JRUdTwlÉZËN
!¯ #N9H¨JÆTÈXÉVËa
!° +I9HpN¤[¥R¨VÅTÈV
!± @RAHTVWSX_p[vR´SËV
!² %T8I9F¥V·X¸Z»a¼Z½MËL
!´ 8S9SVR¬T³TÂV
!µ AJoc´dË]
!¶ *R+U;RMRXIµU¼RÆRËS
!· <XNR¦IÈUËU
!¸ 8dsJ·SËY
!¹ 3V½]¾]Ä_ÅSÊU
!» #Y,T|X¨TÈZ
!¼ ATDIHNaSvGxLË[
!½ %Y3SËd
!¾ :U;X¬K»U¼W
!¿ %N8acI¸SÉUËR
!À ?h@eATLTËV
!Á CNvbÈJËZ
!Â qR¿_ÈTËN
!Ã 8X9U:Z;U½M
!Ä ?JJeËk
!Å )T8R9R:U>TATVWwT³V»WÉR
!Æ µN¹WºSÃiÉK
!Ç 'NMNQ]iVÉX
!È v]zW
!É ORvUªN±iÈV
!Ê >SaZ
!Ë udz[¨W¶YÊI
!Ì :GVd~a¬HÉc
!Í %V?_ÀbËL
!Î bR¬[±S²VÀRÂIÃSËW
!Ï #U3Y5ZÊXËV
!Ð <aARNV¶RÂZ
!Ñ AZXUrN±N
!Ò 'H)K¨U³G¸NÇKÉbËW
!Ó >RXVfVrTsU£U
!Ô %Z7Y@SCS
!Õ 'e(U+YµVË]
!Ö 3[AW±VËU
!× #JJYMZNS¶RÂLÈXËY
!Ø KSMK±b³YÊRËX
!Ú zaÉ[
!Ü ?f±NÅMÈRËU
!Ý )SAKHTM]oV¨L®MËS
!Þ '[-S/X6[
!ß H]pVuLvj¨NËU
!à AWCWWR³c´a
!á 7[gSoZ
!â 9]·U¸V
!ã 'N(d<S¨U¬RµLÉSËR
!ä 'L<V>V?L@_BYyT¨M
!æ #T%S'_ÂYÆ_
!ç ,V-Z@J¨K
!è 0]8IlWËb
!é (]ÈNË_
!ê #S9ScNÈ]ÉKÊ]
!ë Vdoc£d
!ì #U%NGLMR¨IºUÆUÉH
!í 8K9Y³T¾TÈWËS
!î >cdKxLË_
!ï 'M9NRTwZÉTË[
!ð 'I>Z±JËZ
!ñ %V+UTLXM}K«RµU¼RÈUÊWËR
!ò V[jXkUsUtUÉLËN
!ó #H<S>VMUVSnS®VÈX
!ô %[(Z+N7Z
!õ %Ux[
!ö T_cWÀZÁW
!÷ :ZKU³[»S¼S
!ø >SMSOT¹SÂRËU
!ù /N¢WµGÈWËh
!ú #M:M;LCLJRKTLTNSzN{[¨V
!û #Z*JRR³WÀRÂUÈXËU
!ü AN®NÆbËX
!ý HLJKuMwLÇaËa
!ÿ MWSYuUvRxR·WËR
!Ā @NBTFSGVMUÈLËZ
!ā %L0ZkT{VË]
!Ă >VAUBTFRLS
!ă :M~e¥i¨M
!Ą ©]¶M¿NÈSÊX
!ą >T_XcS±N
!Ć #b%X8T9V:Z
!ć >]W]XWtX£V
!Ĉ jTkVÈN
!ĉ 'R:MFRHUyR¨S
!Ċ :FVWnUoR~[ÉY
!ċ ?JsVt[£Z¥N¨U¶T
!Č 8L>RGVMX
!Ď #]%R3Z<N
!ď -V1ZRR}K¼R
!Đ EZLSOZ
!đ %T*a?XvZxR
!Ē .WMYzS´JË[
!ē 8K9N±NÈUÊTËd
!Ĕ DcILKTLWuU
!ĕ <VcKuS²Y³VÊ_ËR
!Ė ASBWTRWWXW
!ė (KUVVKdXÈ[Ë]
!Ę ¥X³T¶RºR¼R½TÅVÉL
!Ě DcFKIIJ[LK
!ě *V8U³]´TµR
!Ĝ vN¥b¨]
!ĝ BNFUÉ[
!Ğ kR¨JÉ]
!ğ JN¦d¨Y©M
!Ġ QYaV¯W¶]ËM
!ġ ?b@SD_KWµK
!Ģ TMaMsUtHvM¢U´VÈUËZ
!ģ ³]µY¶VºSÂN
!Ĥ TVcTxRzR¥S·S
!ĥ -TMSRTaYyN±ZËS
!Ħ >TTYcT
!ħ %U+]JN§d
!ĩ ¯]
!Ī #N%RAIc[¯VÈWËX
!ī gd
!Ĭ %TP[~X
!ĭ h[¤M©_
!Į ³Sµ[¶[ÆW
!į #J%NdalIÂUÊbËR
!İ [Z
!ı 'N)K<S>TAMRWvTË_
!Ĳ #]%Y4RFTTLqR¿SÄNÇM
!ĳ cWÉMÊJËW
!ĵ MTcR¥R°YÂUÈYÊHËc
!ķ <T>V_LaF«Z³YÈR
!ĸ 0W1WHTMTXSjV}NÉMËY
!Ĺ %S+d/S
!ĺ 1aËY
!Ļ <NRa_TwWÈUËR
!ļ YVcUzL~c¨WªT¯S
!Ľ *N0]1b³N¿N
!ľ *JDTKYLTMV³L
!Ŀ TRcb¯NÁWÈW
!ŀ ,X-WbRÀZ
!Ł «L¬U¯c
!ł )J9MJLOMVUÈ[Ë[
!ń %V8N9N>UaUuUÉY
!Ņ -]ÀcËW
!ņ +M9IcT§UÅSÈ]ÉMËX
!ŉ >RZTaXmNtR{X
!Ŋ nX
!ŋ O[ËX
!Ō ZWf[
!ō RLS[wK®]ÂJ
!Ŏ È[Ê_ËV
!ŏ KU³]ËX
!Ő )Z:N|c¨W½M
!ő sf
!Œ 'dËS
!œ ©XªN¬W®W
!Ŕ %RHN¥R¨MªX«T¬YËZ
!ŕ wYÉ]ËS
!Ŗ #RMYcLÉW
!ŗ >R?XANËX
!ř )b*aÉd
!Ś YTÉb
!ś ¬X°Y¶W
!Ŝ ³X´YÆWËM
!ŝ :JqS¢e¥f
!Ş #T>VJM´eÈUËW
!ş Wa
!Ţ JUdX¤L¶]ÆVËY
!ţ AVvWÅNÆRË_
!Ť <TFT´[¶MË_
!ť +V.V/M2NsVµS¼NËX
!Ŧ )NLRORºbË_
!Ũ ONVetTÈNÊK
!ū @U¨IÉdËR
!Ŭ v?wNxIzUÅaÈ_ËU
!ŭ +J~e¨WÅUÈUÉM
!Ů ¥S°]ÆN
!ů %SoU¨M´aÁIËV
!Ű AWuN±dÊV
!ű 7fONÈ[ËL
!Ų ea
!ų 'K)JpF³]´Vµ_½VÂVÊJ
!Ŵ de¶Z
!ŵ %XRNuawKÈ_
!Ŷ (XWNvLwI¢]¨_ËV
!Ÿ >]Ëb
!ż #Z@I}UËV
!Ž >LuayX
!ſ ¢V£T©N
!Ɓ JS¶YÁWÆ[ÊT
!Ƃ 7M9X»YËZ
!Ƅ JLqN®VÊZËe
!ƅ 3LTN«JÈ]ËV
!Ɔ c_©Y
!Ƈ <[>[ÊWËS
!Ɖ mU
!ƌ 7]ELrU¥N
!ƍ VMianUÉY
!Ǝ #N%XJ]ÊL
!Ə ¶NÈVÊ]
!Ɛ 5N{U}MÈYËU
!Ƒ %Usb¯N
!ƒ #jÈ]ËK
!Ɠ UXrNÈM
!Ɨ uR¨N¬Y±U´UÂHÃWËZ
!Ƙ %R~c¨X¯X
!ƙ vZ·NÅLËb
!ƚ »eÈW
!ƛ #Y*c
!Ɯ <R´aËb
!ƞ ¸aÀNËY
!Ɵ zb
!Ơ %U4a¥XÈM
!ƥ §Z
!Ƨ 4M@NMUcVÆcËY
!ƨ 'U>W´cÁJÉXËW
!ƪ bWÈd
!ƫ zN³_ËX
!Ƭ 7f8J9KXX
!Ʊ 'MÁl
!Ʋ bNda¥j¨N
!Ƴ Ã[
!ƴ #cHVINÀZ
!Ƶ )G9N>UwN³MÈZÉcËV
!ƶ >R´gËV
!Ʒ 8V@TLS´a½TÁIËN
!Ƹ #SMhuIËW
!ƹ ÅdÈ]ËJ
!ƺ ²f
!ƻ *bHZ¤LËW
!Ƽ JKÅ_ËZ
!ƽ ½e¾d
!ƾ ¥LÈbÊUËW
!ǀ #d%Y¬T
!ǁ ¥e
!ǃ ³f´[ËM
!Ǆ ;a
!ǅ >iËY
!ǌ ¶l
## LRRM[T¯X¼MÇNÈSËW
#% 8U9S>TARITJTXMcM¶SËM
#' %V4S<ShL«GÈRÉRËS
#( +S/L3X6MdKeSwS¶S¼UÆW
#) %R7N<SOMXUcNjKwR~R²SËW
#* %U<T_FaIdT²JÅTÈR
#+ %T*M>NDRERISST~SÊR
#, #U8R@YdMoU{L~L±RÆRËL
#- IS_RqR£R²U¼R¿T
#. 2S@VBLJM]NcNnSuR}R²M½VÇU
#/ %RÂXÅUÆSÇW
#0 1NKXLNpV¥X°N³b¹RºU»]
#1 #L%X5R6N>VHRgThTlM¢S¥R²MÈNËM
#2 iMjVkV£R¹MÉKËN
#3 3M5S>R¦T§S©S³TµN¼S
#4 ;S<NGRIURRUhvR¨M±_
#5 )R,S-M;R>RMSRR¬S¼U¾T
#7 )S+S3W|]§M¨I¶SÈZËR
#8 3U5U6J
#9 VRYRcSlSzH¨J
#: #W%R0S6M7S<N~S¯TÈM
#; 3NITNNRMSV¶UÀRÄTÈN
#< #S<UTIeUfSiRlT~M¦NËR
#> %N-F9T@ZK[bR{L
#? #Y%U<T>I?LXLaL|N¥[É[
#@ -T@M[SmU}RÀS
#B 3U5NJSQSUT]SuSwR§R
#C wS¢R²c¿S
#D #V%L-S1T9U@W³L´V¸M
#E )N*R8R<NKRQS³T
#G 3T5MHTQTRR]SaR
#I @RcM¥U¨T¬R¯T°V
#J %U4S[R
#K 2T:L<SIRªR«N¼V½SÀUÁN
#M %M_R¢S¤N¦M¬R®V¯SÊT
#O %]+M<MfSySÊY
#P 'K*NLMcNtS¯L³NÊVËS
#Q (S)Z*U§NÈN
#R %N(T;TISURwRÀMËW
#S (I+[CTiRlT|N±VÈZ
#U :N@SAUFRKULWzK
#V #M0R{S|T~R£V¤R¦R©S
#X %V)ZÈZËV
#Y +M;Z<]¼X
#Z #SAVBLELVJoSqRvK~H¨T
#[ #V'V2S´X¼R½V
#] 8LVStRzL£U©N
#_ 'R0T3JbM}R¼NÇN
#c >RBSuU¾M¿RÀNËR
#d <[@TMYpNÊS
#f <N>WCVMSËW
#g )Vm]}S©SÀX
#h *X3JsN|R¦RÅYÈWËJ
#i hS¯R
#j +UXR[S
#l #U%LoUsRzV
#n *NTN®SÈUËY
#o JVzL¨L
#q #M%T/U7N¯MÉM
#r 8L9J;NK_LW¹SºU»M
#s :T{N~M¥R¨R½VÊSËK
#t E_OHVMoZÈNÉJ
#w <NpaqLÃT
#x PTZR]ScVgRhSzL~S
#~ AVBTEVFSwK¨JËS
#¢ %T4T>NcNÁKËS
#¤ 2]¨L
#¦ 8NESST¨JÇNËS
#§ cNjSzL¨N©MÉS
#¨ ³RÀ[Áh
#« 'S<R>LFS±NÈYËG
#¯ %S4T6R<L>T_KaLcN®F¯N±SÂWÈS
#° ¥R§T¬S¯T°R
#² ENTL~L©M¸R¹SÆXÊN
#µ ;RtY¼KÈK
#· #MBSLNNToTuMvMyT¦M¨F±M¶LÈUÉNËS
#» #N'Y4TlNsNÈMË]
#½ 3Y5W³LËT
#¾ ;XLY¼Y
#Ã %J7cËL
#Ç iRË_
#È zW±N
#Ê cSmW
#Ì nVrM~U
#Î %LÀNÈbÊL
#Ï #V%R'M4V6U@NTJ¢NÈKËV
#Ð *N0NBTLNNSqSvNyS{NÅN
#Ò %Sk[lNÈK
#Ó XSsYtT£S
#Ô +R3K4T<SuNËY
#× <UNY²N´I
#Ý MdRS]R¨L¶MËR
#ã >JaS¬VÉV
#ç -V
#è 1WlVËL
#ê #Y<N>VcN¯NÈRÊFËX
#í ¾[ÈRÉ[ËN
#ï RScMwW
#ð >UCUcNÈLËR
#ñ %K'T*W4T;M?SXLpNrM©U«RµRÊM
#ó %V4R<TMSÈN
#õ xU
#÷ #T¼]ËN
#ú #N:M;N@TKTLVzL
#þ 3R5NHRXToN
#ÿ 8NSU
#ą >XcV
#ć XUbN£]«L
#ĉ *LaTcR¨UÉLËW
#Č >T³NËU
#Đ 4MLSO[ÈU
#ē >RHMuL®JÈRËV
#Ę <SJS»[¼XÁS
#Ğ dNkWÈN
#ğ ¨V®UÉN
#Ģ %MsRwLxM¢SËS
#Ħ 8NTWXMcW¾M
#ħ %U+b}N§H
#Ī %T9NONcI|L¯WÈ[ËV
#ı 8NRWbNÈV
#Ĳ #L4W7NTLÇMÈTËS
#Ĺ %T+X
#ļ cSzM¨U¯WËR
#Ľ 1Y
#ń [SaWuWÈM
#ņ ¥V§U¯V°V¶R
#Ŋ nRÈN
#ō #L%T4U6SËN
#ŏ ³N¼aÁNËL
#ŭ TMÈV
#ų ³VÂYÆY
#ż #U4Y|J}U
%# EUOKRRX_cR³SÀZÁHËW
%% 0U1S8Y9ZHYË_
%' #WHU]XcS³T·WËU
%( /NASGRVTXSuRwUÀN
%) -ICTHNSRbRsS©L±KËV
%* 9RuV¥UªV«DÀRÁWÃZËU
%+ 'MHRJRNTOUPTQWrNwS³U
%, 3THXMKoSËS
%- %R8RVR]V_SvR±NÂN
%. HROSTRVRxRªZ«M¹SÃXÊSËV
%/ JK·ZÀVÃ]
%0 8JLT³S·V¸UºSÄXÅWÈI
%2 FSOhPVRJ[R]L±NÈS
%4 JVObPRbT³S
%9 bbÈW
%; DRSRVRWSYSbMuRyR
%< JJb[vMwM¢S£U¦TÈMËR
%> 8M>UOKPWcS
%@ -M8RVR]RbLxV¸SËZ
%A %NHRbY¥WÀa
%C bSuXÀ[
%H #U>WvLwJyS¶VÉX
%J %JHSRR[R]RaRuSwR³R·K¸R¹WÁS
%N <MXc
%Q #J(Z3Y8W¼MËS
%T bfËF
%[ %M8d¥R·W»G
%a JWLIcRdXoVuNÃ[ËU
%b SRUTVUYNZR]ScTwSÈEÉNËK
%d %N<T>GO[oUqS´LÊHË[
%f <GA_HZÃNÊVËU
%g %N<SO]bWqRuNÊU
%h FUJjÁN
%i 7N;SHRPSRR_RrZxS~R²R·N¸R¹SÈR
%j 8S<MBRORbTxR¥T¸VÁRÅR
%l SMoLuTyVËJ
%p ª?«d¯U
%q *J,M-IHWbScMÀXËS
%w YW~L¥UÈL
%{ ASGRHRRWTRUSXRZSxRzR·YÉMËU
%} H[OSÀY
%~ ANHdoS
%¨ #MHWMKRVaRuTÈT
%® QJRXST[S®IÀNÉX
%± >UTXX]pL
%´ %NJTRTbY³R
%µ ;W<Zc[ÈNÉNÊN
%º #T:J;]>VLX]FcY¨N»LËT
%¼ >WAVC[SWwN±MÉN
%¾ :M;dKKLZ¨L
%¿ %L9XPTRRvNËR
%È SIoNvWyU
%Ê >W
%Ë SKUNyZ
%Ì VX
%Î SMbRuaËJ
%Ý <LHTRM]]uM®N
%ß MSSMuUvUËS
%â 8U9IAR_VaSrSsNuMyN
%ë UVVWXM
%ì GKbN¹YÆ]
%í 9ZBNJL
%î sTxLÈRËU
%ï R]wXËN
%õ SKxT
%ö ]TÀU
%ø ºg
%û GNRSTSbS³_À]
%ü 9TAMHVÆSËU
%ÿ SV
%Ā GSMTÈNËR
%ā %L0J1a
%Ă AaBW
%ď ATHSORRUWSyNËT
%Đ EVrV
%Ġ Q]bNmMrN¶LÈNËM
%Ĥ 8UTVbLcWËR
%ĥ ARRTyMzR³UËY
%ı Rb
%ĳ >RRM_MÉLÊIËS
%Ķ ZRaXbL
%ĸ HVIMXZÉM
%Ļ RWSRwS
%ł UUVSrNËM
%Ņ bSÀTËT
%ŕ SUw[ËK
%ŗ ?bbS
%Ţ JVLMb]
%Ŧ O[
%Ÿ #S%N<X>XÉN
%Ǝ Ja¶J
%Ɛ %N>KuVËW
&#' %R
&#( 4SdT
&#) (K|S}S
&#+ ËK
&#, +U2S9TGSdS~KÉS
&#. ÅR
&#0 ÅS
&#1 JR_IÊN
&#3 ¯R
&#5 dS
&#6 BRFMÊU
&#7 +R
&#8 ¯F²TÈUÊR
&#: %V<TLXqTuN
&#< ©R
&#A %R'R+NSR_SxRÁMÇUÉS
&#B 4S6RTS
&#D %T1R3M5L6R@SASoL»NÈR
&#E +N<LCKKVcRªN¬R®T¯R°S´TÇFÊN
&#F KVLL|R§R¸R½R
&#G GR_RÈK
&#K 2R:NIT_RcSxS¢N¼S¾T
&#L GRIKLRMRXMoLyR}T¢T§T®N
&#M NT®RËT
&#N ¯R´R
&#O %R'R4SlLÊT
&#Q %W'W(S)T+X9RQMkN©R®M¯M¼M
&#R IS
&#T #M+YFMeRhXlRÈV
&#U <RARKSLSzL
&#X )TKT{KÊUËS
&#Y <TLU}S¢T£R¥R¦R§R
&#Z ASBLENVKpRvK~H¨S»M
&#[ %R'T6M;S>LLU´S¼R½XÂMÇL
&#_ 3KbM
&#a #T,R-N/TL[TKXVfN{N
&#b %I(R-N<SBMKRRNbRoT|S}N¤RÊT
&#d >SGTMTpNvR|R¢R¥R¦S
&#e %R(R)T*TVL]RdRzT©S±M
&#g %S)T6LARVS]RcUmT}S£LÀS
&#h *V3J~R£U¤RÅU
&#k +MeRsK|R}S~R¥TÈM
&#l #R8MAVzTËK
&#m 2U8UdWµTËR
&#n /M>SqR
&#o JSLTzL¨L
&#p %LKa{H|L«UÈR
&#q %R,R1R2SINKTbS¨M«MµR
&#r {LºRÅKÆSÈT
&#s *T2SKYMS|L~MªMÈUÊT
&#t ERbNxR|M¹SºR
&#u 2NrN|R~R¯T°S³W
&#v 'N*R-R@S¸KºN»RËX
&#w 4UNUpRtY¢Y
&#x hRzM
&#y %R:LERPRuRzR}R¸RÀM
&#z AIoYrRÈT
&#| )VEVcWrT|S¢S±S
&#~ >SAUBTETFSwL¨JËS
&#¤ 2Y¨M
&#¥ %N8L9LISLS
&#¦ %N<SBRKTSS¨K³NÊM
&#§ RUjVzL¨N©N
&#© >RBXnRoSxS
&#ª 4U@RKRpSqR¨RªR«NÅNÈNËM
&#« #E'W6K>TMN
&#¬ ,R3M;N<SESGRKSpR½T
&#® 8M[T_SuIÉS
&#¯ %V+N4R<M>R_KaNkV¦J¨NÂU
&#± +M>ITKXM_LsJtZÈRËY
&#² +N<L>NTL~M¥R©NÆU
&#³ .R4X6N;RbUdM£RªN¬R®R
&#´ 6N9RANIRJTXR_RyU¨X³S
&#µ 2S@UHNvGzU|L£KªL«S¼RËU
&#¶ (R;S?NGHsL¼RËY
&#º (R.S2M<N>NJXWS»SËM
&#» )N¢N¤TËR
&#¼ %M<V>S?RoVwTyR®TÊSËH
&#½ +M3S5V³L
&#¾ %R;WKTVGzN{N¼ZÉSÊL
&#À @XFJ{S}R£R¦SËT
&#Á +MLS_TvS
&#Ã 3N·T¸VÈLËV
&#Ä #MaLcT©S´MÆNÊVËS
&#Å %R·R¹T
&#Æ ATLSXR]RmRqS¨R¸R¹R
&#Ç %SiUÈMËY
&#É <No_vX
&#Í #X%S>SMU}T´MÈRËN
&#Î %RCSvRÈT
&#Ñ ANFSWTXYÈT
&#Õ %_3L5NJNMT¥T°WËS
&#Ö <JATÈW
&#× %N<WMTNS{M®T²N´I
&#Ø %S>TCSKW_TaTvRÈT
&#Ý <LM_RS¨L®M¶MËS
&#ß XM£N¦M¨SÉY
&#á %SoRwR
&#ä <R>W@RqV{N¨KªL«MËJ
&#å %M-T/W:R@LMR{V¥V¨M«K¾N
&#æ }M®S°S»L¼TÇU
&#ç -Z@N
&#è %NjRkSlVmSxL}N~M
&#ê #XzU
&#ë GRbKÈN
&#î RNsR
&#ï RRSTcNwR
&#ñ 'R(S*U/N4VGLXLrM©T¼SËR
&#ò jRsT¹MÉK
&#õ %TËR
&#ö ]VxS
&#÷ #V'N¼a
&#ú #N:M;N@TKTLUzL¨S
&#û 3RGNTE¢IÂTËW
&#þ %J4SARFRITOSRTTTVRYS_U
&#ÿ ,UMRËS
&#Ā <LoR
&#ā %V+KËT
&#ă oU~X¢K¦M®N
&#ą ±N
&#ĉ *KaR¨S®SÉLËX
&#Ċ nXoRÉT
&#Č <M>SËT
&#ď ARGRIRWTuN
&#Đ 4MLROUrRÈT
&#ē %T>S@MHMqSuL¤N®J¿UÈV
&#ė %RGRKNtV£L¯MÊW
&#Ę %T;M<RJS·R¸R»W¼[ÁRÄRËN
&#Ě <XJUÊT
&#ĝ FW
&#Ğ %S+LkU¨NÈM
&#ğ cN¨U®SÉ_ËM
&#ġ :M@RK[{L¨NËL
&#Ģ %TwLxL¢RËR
&#Ĥ TKuMvJwRzU~LÈUËZ
&#ħ %T+Z¢M¤G
&#Ĩ %S4RlN¿XÊM
&#Ī 9NTMXU_JrLªU«V¯UÈTËR
&#ī +NgR
&#Ĭ PUÈM
&#ĭ ¤NÈT
&#Į uNwT¶aÊNËL
&#į %W6NDMKadR³NÂN
&#ĳ RLXL_LaMc]wLÉMÊN
&#Ĵ %U+Z6K<NANMNÂMÉZËI
&#Ķ UMZV_S
&#ķ %SFIGJXZ_N¢TË[
&#ļ %NcRzM¨T¯V
&#Ľ 1XÈN
&#Ŀ cV¯NÁM
&#ŀ ,X6NK_
&#Ń %N>MÈKÊZËN
&#ņ *LHNNM¥T§S¯T°TÅSÈK
&#Ň ~L¤N¯R°T³V
&#Ŋ nUÈM
&#Ō ZT
&#Ő }Y¨XËN
&#Ŕ %S4S¨LªN«h
&#Ŗ <NETRJcLÉ]
&#Ř eU¤K
&#ŝ XL£X
&#Š #M~M¤L«N¬W®U¯X°WËR
&#Ť >UGMwSyUÃM
&#ŧ %SbYoS}N¢NÈS
&#ũ lZ
&#Ů ¥S°X
&#Ų eSÈMÊN
&#ų ½SÂYÆX
&#Ż %KXS_RÀNÈM
&#ż 4S|J}SÈV
&#ſ ¢S£R©N²VÈN
&#ƀ #T<SpZuRËS
&%' #S
&%( QR²V
&%+ <R¨T
&%- QNcTiS
&%/ ·V¸TÀSÃX
&%0 LR
&%1 (R5S6S:R<XOMQNoW{R³R¼RÈK
&%2 O_
&%3 %RPR
&%5 :R³X
&%6 CR
&%7 #T(S/R8X9SJNoK|U
&%8 IVJUOUQXSSdShR¤RËK
&%: #W(U+R,R/R0M1S3L:RLNrR}U~R¬S±T
&%< LRbSrRÆJ
&%? 0MJRÃKÆM
&%A OTÀRÁF
&%D 'N*W0L1T8M9T<NHSLRMRWR}M·N¸T
&%E #N*X8R9T;SAMLT«T·VÀN
&%F <RJNqS¨_³X»RËM
&%G <LJSPRVR]RcSºN
&%I 3SJNVMXL¥TªW
&%K 0V1R9]UR³YÆH
&%L (SRMSMoMuXwSyT|R~RÀG
&%M <SHJMU_SpN}R®R¯Z
&%N (U1R9S;SBRCTVSXVwN¥S·NËM
&%O AREMIS
&%Q (X+R,R3Y8UQN}M¼N
&%U AUBLHXMRcSuIvNyT{RÀMÆM
&%X 8X9R;RÆLËT
&%Y (T3N{R¨_ÊL
&%Z 8NARJMVNbRoauLvIyU
&%[ 8W¥R·T
&%_ +T1S3J9N}U¨RÈR
&%a 9RJULSdWoUuN»MÃYÊS
&%b USVT]RcRoSwRÈH
&%d <R>KOYoSqRyR}R´MÊGËT
&%e 7M;UDSHWLRRRVUYNsTuTzS}R£TªRÈM
&%g %N<R>SOXbUcRqRÊT
&%h JfVMhL{S|R~R¨R©TËR
&%k 3S5TRMuTwT~R¦U§U±U
&%l 8MMFSEuUzR¥S
&%m 0T3T8Y9]>F¥W¯T
&%n 3L<RHXqRuVvKxL©NÇN
&%o ;JJWLUNT{VµM
&%q )R*J-IHVYRcM£R¥VÀT
&%r 8L;NLU·X¸R¹TºR
&%t 8N9MEXOSURÉI
&%v %U>T³R½SÈNËL
&%w JMNZYUqW{M~L¥T
&%x 1N9NHIOIPTRS]TbTcSdTwN
&%y JRPRSRWRXS¥R·SÁIËK
&%z ATXS_RoRvMÊLËU
&%~ #KHUIWvLySÆL
&%¥ 8K9KIS³NËV
&%¦ ERIWSR
&%§ 7M8J9M>]RSX]ÁN
&%© JTVSY_xS
&%ª (R4NAMLSVM][~RªR³VÀNÆNËR
&%« 8LDYGSON¬RÈS
&%® QJSUwR®IËS
&%¯ <SJK±SÉTËY
&%² 8NTN³M·VºR
&%³ (T*N.M/S3N8R:S;MRMXVcXvLËS
&%´ 9SJURRbU¥cªS
&%µ -S;V<X@UCRJMcZÈNÉNÊN
&%º #S;Z>[LT]FcX¨N»NËR
&%» ,R3M5SHTJN¤T¨SÈJËZ
&%¼ >RAUCUHKSXuU±M¹JÉX
&%½ 3WÃMÅSËU
&%¾ ;aLWbKËb
&%À <[>MARcUoLwG£SÉN
&%Á aRcYuLyZÈL
&%Ã 8SOLËY
&%Å VZXa³N»S
&%Æ 9R;SENLR]SaRcUoRvRyS{R£R³S·TËL
&%Ç %T9NQa
&%É Cb±T
&%Ê 8M9MaY
&%Ñ #]ARWRXVYNrNuNÉN
&%Ö 'NbLo_ËM
&%Ø CROR³MÈUËT
&%Ý <MHT]X®NÊT
&%ß MSSMuUvUÉR
&%á 8M9NEVOMgRhU
&%ê 9SÈKËX
&%ë UUVXXM
&%î RMxLËS
&%ï RZSUwVÉV
&%ò URVRXGsd
&%õ 9NSKxW
&%ö %R]UcU
&%÷ KLL_Ëe
&%ø O_uJºZ
&%ÿ 8MScuWvZxW
&%ā %M0I1g¥M
&%Ă AaBV
&%ą RK_UcW
&%ĉ 'LHWyYÈZ
&%Ċ UMVcÆMËN
&%Č BNGUMS³N·M
&%č bNcSÃJÈMËX
&%ď ASHRRUWSbVyNËS
&%Đ 9MEVOYrT
&%ē 3N7HHMOLuNwM®NÈVË[
&%Ę AS³T·K¸SÀbÁT
&%ě *R8S;M>JWNcN«VËX
&%ĝ 9NBNFW
&%Ĥ 8]TTbNcUvM¥S
&%Ī TN_LcUªV¯KÈM
&%Ĭ PY
&%ĳ RM_NcYrNwMÉLÊI
&%Ķ 9MULZVaTbMËU
&%ĺ 0f1E8N}NËN
&%Ļ RUSRwT
&%Ņ bTÀTËT
&%Ō 8MZV
&%Ŕ HMIM¥dªA«T
&%ŗ >K?aANbSËV
&%Ś YX
&%Ţ JVLMb]
&%ů ´FËd
&%ŵ uayVÈN
&%ƀ #V%]<TXWËL
&%Ǝ Jb¶J
&%Ƣ >X?MAa
&'ķ %U4U<X@U¢S¬MÈN
&(' ÈS
&(1 4S5VTNVN_L¯S
&(B dV
&(G IRdX¶R
&(I 0R1S3S¤R
&(L #RDTXRmVxS²N³MÀS
&(M 'R6NQUTHaIÆNËV
&(Q (W3_4SÀN
&(U MScTÈMËJ
&(X #R)T3Y;S|S
&(Y (U/S¨S¬R²NÊM
&(Z CSyU£L¶T
&(_ *R1R9N§MÈZ
&(g EUcRm[}UÊ[
&(l %S)RASsSËN
&(q #V)SIMxT¥RªV¬RµR
&(r 9K¥S¸S¹RÅWÆW
&(s 'L)R:S@RRNwI|L¢M¨RªN¼NÈNÉMÊRËT
&(t ?MdU~MÈW
&(w %RMNYSsMvN}W~L£R¥XÊJ
&(¦ %RDTI]wNÂN
&(§ >RJNr[ËN
&(ª *S?MLToNpN{S¤RÈTËN
&(® 8MIM[U_SdX
&(² ¥R²N·R¸R¹RÀR
&(³ %R(TcTdMnMuVwRÈNËM
&(´ 3R6NªTµ[ËV
&(µ ,M-RoT£L¤N²MÅNËR
&(º %S,S-M;WLR¯R³MÊV
&(½ %R<N~MÅVÈM
&(¾ :S;XoN¥X¶SÀMËK
&(É #N%RCWoV
&(Í #R%R*N<U>L?RCUJNMSpSÈNËN
&(Ý ÊWËW
&(ê %R9W«NÈTÊRËC
&(ñ (U*M+R/R<R@MtS¢M£L¼T
&(õ xVÈS
&(ø ¹TÂcÅJËT
&(Ć ©UÈZËR
&(Ĕ DRIMÊNËR
&(ė #M%RdNÈUÊU
&(Ę >RCRrM¨S³S´S¶R»RÆ]
&(Ġ iYmW¯TÈN
&(ķ 4R<RrKÈWÊU
&(ņ ¶TÅiÈB
&(Ŭ #N_MfUvRxLÈMËY
&)% -KIV
&)' ÈR
&)+ 0SGRKRWRËM
&), *M0V7W8N9GERJS}L£R¯U²X
&)- DRkR
&). <R>S¦S
&)/ 4XJJXMdRqRtRÈX
&)0 4RxR»X
&)1 jKÃMÉH
&)2 aRjUsT²SÈR
&)3 0R7T:R<T®W¯U
&)5 'L7SFR¶R
&)6 sRuN
&)7 7T|T©Y
&)8 DYHSQRSTaMiKmTtNyR©J
&): 7RÉS
&)< 9NhM«N¯S¶KÊNËR
&)? .L9MGRXSxK}N¶KÇMÉNÊRËR
&)A %N0T1NHVQRXUaRwSxSÈV
&)B 0S3R4I¢L
&)D 0U>U@V}M
&)E ,]-D>N@TMUdV«W¶X¸JÉIËR
&)F %N>[BRDNqS¯T¶N»U
&)G 5R<SÈN
&)I 0SVI{S|R~S¦R§R±V»V
&)K 8K:UHRXRwR»TÅS
&)L (TJMXNjS©S
&)M 7UTN}R£R¤T¦U
&)N <ZWS©SËK
&)O <SISJR£SÈJ
&)Q .S5M<SxM©UËT
&)U >UFTGSHSyU{R§LÉJÊN
&)X %Y7R8U:V
&)Y +R1T<YJM¦S¬V
&)Z GSqUvNyY¢RÉK
&)[ ,R-S<LÈNËV
&)_ %M*R|K©X
&)a *Y7LdX{Z©SÈT
&)b )S,RSTnSwRÉT
&)d 'N<UqR¶N
&)e .M/T7N8R9UGTHSQRXM[R_RdTnSsU~L§R¯R
&)g OUVWYRhLuRwR©WÈK
&)h #M<S>TFTJNNV{S}U¦V
&)k 0RHSyR¤R§S±RËR
&)l UXyV
&)m *N0W7Y8N9J¨SËS
&)n {L²MËS
&)o <TKRNR{R¶R
&)q -R0XHTYT}K£S¬SÃX
&)r :NKR¼TËT
&)s 'N<N@NBMKYkN{N¨TË]
&)v %R<S>SHRINWS»V
&)w <T>XHLNSYRqR{MÈUËM
&)x ?NPW[TbXcRdTzK´NÀH
&)y .R/M0T7SWRbS}M¯R²T
&)z RRXZYS©RÈL
&)| %S(N<VlR©R
&)~ ALYNoSyS
&)¤ .X/T
&)¥ ¨NËa
&)¦ %M*NtR
&)§ >TrRtTÉI
&)© >LJRVXWT
&)ª %U+R/R4E7T>UNRqRËM
&)« 'KDSWRËV
&)¬ .M/R8T:N<RkSuSyM|R~R»R¾U
&)® SS[SÀNËM
&)¯ 7L<U>TBLcSÈV
&)³ 4T:SXRkMwRySËR
&)´ #N%Z<UuLyV¨U¬TÊM
&)µ %R;RGTXMs]vRzR¼MÈKËR
&)º KWMSW]
&)» %T4V6RHRËS
&)¼ %K8V>SDJJN
&)¾ :SKV»T
&)À >TcU}R
&)Á >XCMuLvKyWÈLËS
&)Ã %R8SËV
&)Ä #M%SJVxN{J~N©T
&)Æ .N/R4N:M<R>RJTKTuTyRÂNÈN
&)Ç QV
&)É C]±S
&)Í <S>RCTyR
&)Ö AWbMoRÈR
&)× #L3K5L>U©NÅXÉWÊWËS
&)Ø ÈTËT
&)Ý %L)V:NuLÊX
&)á %V7U8NONwRÉV
&)å 0RVM{R¬R
&)ç ,[
&)ë GStY£R
&)ï >KwVÉM
&)ò ONXRnTËM
&)ô 7_9M¢S£IÈTËM
&)õ %V©MÈRËS
&)÷ :TKR»S¼M
&)ú <UJUNRÈM
&)þ HUbVwVyU
&)Ć #V%U7X9K
&)ĉ HRaTuNËR
&)č >IDVWUbNcZ
&)ď 1W}L
&)ė U]VNtWÈT
&)Ě <WFLHRbS
&)Ğ kUwMÉMËV
&)ğ lS¦R®bËN
&)Ĩ 4T»g
&)ķ %R<RFRXWcV¢UËN
&)ļ cXdS
&)Ľ 0Y
&)ŀ -WbV
&)ň <N©Y³R¶VÈRËM
&)ů DJMVoS¢N´MÈLË]
&)ű #N7Z8N9L
&)ŵ uYy]
&)Ŷ <a>LvLwJ¢TËS
&)ŷ <W>MGTONsXËN
&)ż #WÈZ
&)Ž HNuTyZ
&*% cVªR
&*( bR
&*) 8S_L|R«JÇM
&*+ ©R
&*, 9SpS
&*- dT¿T
&*. bRÆRÊT
&*/ vNÁSÄVÅVÆRÇRËS
&*0 ¥S¹TºTÈV
&*1 ENHTMTiL¶WÃZÇU
&*2 5RUSWYgRiHjRkRÈX
&*3 %R±S¶IÊW
&*5 <RbXvS¼UÈLËK
&*6 £R¿RÊS
&*7 %U'S*R8T|WÈYËK
&*8 3N5W>JBLDROMURXL[RgIiRjRlKmRnRrS£LÄTÈ_
&*: %X<[®V±VËL
&*> MSvT·RÈSÊU
&*? RR¼M
&*A CU¹SÁZÃTÅMÆMËU
&*B CRFSrT{R±T
&*D -T2RMUºR»SÉS
&*E %R-R8NdRµW¸R»R¿UÉN
&*F >NÉRËU
&*G ARCR_SaScSdSvR±WËN
&*I 0R¥R©TªY«Z°c±R
&*K 0T1K8TuXwT¥V«V¬RÈM
&*L CTuSvZ¢R£R¦T
&*M @S{R|R¢R¦R®R°YËR
&*N bZ³M¶LÊW
&*O %S>SCXFJlMzM
&*Q #R%Y(R3MxM
&*R ASDRcRdRtS¶S
&*T 0S3S>LAKBMFMMRRLcUzL®MÈSÊSËR
&*U >S@VFRH_LT{T¨N¼MÉNËT
&*X *R7U8[9V;WÊL
&*Y +S{S|U¢R¦V¼a
&*Z >RCRq[¢_¼N
&*[ #S%X,S8U·VÃJ
&*_ 0V1J}[©X
&*a #N%U0RLSOMcW¬MÈTÊZËM
&*b ,RRNSRVRYNcYoR|S£NÅSÈ[ÊR
&*d C]MSÊT
&*e %R:S@RBMMTQRYMdTnSÁSÈV
&*g %TANETOLfRoS¢RÀ[ÉV
&*h >]FS{R£U¤RÅNÈIËV
&*k |S~W±UÈY
&*l 3T8L@LARMMSJoSuTyU
&*m 9RCJdT¥R°TËR
&*n <SBSuS¿V
&*o Jg{Y
&*p 2S@UONcMªY«S¾NÊR
&*q #N,T/R6S7R:VINªTÀUÃKËW
&*s 'L)S2T:RLT«SÈLÊT
&*u .R:S{U¬R®T³T
&*v >XRMTKbNËX
&*w NSqT¥cÈM
&*x _TcTgRhT~X
&*y %W*S;TCU{S|R¥U
&*z AMp[±U³NÈR
&*| GRlW|T~R¦S¬VÈRÊN
&*~ FNHYuMyRËU
&*¥ qX¨N¿X
&*¦ <WBTGTHT~NÈMÊJ
&*§ >JBMRVWYXKjTtTËU
&*ª #R%V4TCNjTrS§R©NªS¬S°R³RÅLÊL
&*« <[>NBN}NËV
&*¬ #R%R<RGSvR¥Y©RªRÈM
&*® >NR_[SdVpMÉN
&*¯ %[_LkVÆMÊU
&*± CRTJ_NaLpZËW
&*² %R1NvMwJ¥W·R¹RÊR
&*³ <RcVkUuSvRyS§S©RËL
&*´ :R>N?TJVRR¥_«K³MÂMËS
&*µ <SGUzM{N¢M¦NËZ
&*¶ %S;[FM¼VÈNËR
&*º #U.T>NJXKK{M¯U»RÁTÉLÊHËX
&*» ,S5T6S>SHUMW|Y¨T¶MÈGÊJËG
&*¼ %NBRHMuWyS{WÊR
&*½ vK}KÈT
&*À <R?MFIvR{S|S¢S¦TËU
&*Á >UDR_RpMzK£M¾]ÈW
&*Ã 7R8X;dÈN
&*Ä %U<RJMdN´LÈR
&*Å 8WÊRËc
&*Æ %R;RCS¥S¿RÃJÈNÊ[ËM
&*Ê 8M>ImRpLË]
&*Ì UUVLdXnV~SËM
&*Í %VC]GR±MÁMÈT
&*Î >NCRuT±[¿MÁKÂLÃV
&*Ø 3TCSERXMrMÈ]
&*ß pZvX¨K±K
&*ä >RBRNRqRuLyU½NË]
&*å ,U0RdJ¥LªR«KÈbÉL
&*æ #J%YMT®T°UµN¼U¿UÂKÆNÇR
&*è dZ£NÁMÅJÈTËR
&*ê %NzSËU
&*í %_9X>JÈJÉXÊVËK
&*î >RRLdU£NÈRËT
&*ñ +S;V<STK°MÊLË_
&*ø <VMY¹RÈMËW
&*û #R3S;LTK¢LÅNÈSËT
&*ă dZoS¢M
&*ĉ HYaZ®RÈMÉM
&*ē %W>TqT©R¶N¿XÅM
&*Ģ %STN¢TÅJËU
&*į %V;NÊX
&*ĳ >ScHËW
&*ķ %T>I@VFI_N«XÊT
&*Œ 'J(S<SË[
&+' ÊS
&+( 4T¶U
&+- nRqS
&+/ ¶UÈM
&+1 >SBRxRzSµV
&+2 <KGSnR
&+3 #S~R§R´N
&+8 6RDSwSÈR
&+G GRQR
&+I ¥R§S
&+L {S|U£R¤S©S¬S
&+M %W7R_S¬T¿RÉR
&+N .R/MKSXUaRiR»R
&+Q %R4U<RQN}S±NÉS
&+U MR§M¨M
&+X 7R:S|bÈN
&+Y +S<SMR¤S¬S
&+Z #RbUqSyU
&+_ (Z}R§N
&+g #V6NEUÉUËL
&+l <FuTyT
&+q #R0U:R}K¯TÊS
&+r 'NLS·S¸R¹R
&+s *R:U<T{N¥SµN»T
&+t ETOVxT
&+w }R¶TËT
&+¦ <R?MBSHR{N
&+§ #M%SAKWVXY
&+ª #S*K?RLRqRvN§R¬U´N
&+« *MALFR
&+² CNJM·S½MÊVËV
&+³ kR|S~R§S©T¹NÊN
&+´ ANbSzR§T¬[³WËN
&+µ 1R@RANGVtS{L¦N¨S
&+º <L>LHMMRWUvT»RËZ
&+Á +N/T>SLR_TsSvU°N
&+Ä %X>WMRyS´NÈL
&+Í 'T?SyR¨NÊD
&+Ö 'M<H>SASWVXNsRËM
&+Ý <LHUMUÊSËJ
&+ê #K%V)NzU
&+þ %L3TPRQU[R
&+Ć #]7U9R:T¥N©TÈH
&+Ĕ DTLWuV¼NÊN
&+ƈ #U*N<X@SGUuSÈN
&,% 8UBMHMMTOMQMURªR¯S¹NËR
&,' MRÂV
&,( 3UJSeSiR¥R
&,+ +S9L§NÂLÉM
&,/ 'R+S,S.R0R:RHN±R½N
&,0 3UJRÈU
&,1 3V>TFRYRgRhRiRlT
&,2 ESUSgT
&,3 +T.U0R:RoR
&,5 'R)T+R,T0S2SESqR
&,6 %U'T(N:SDU¢SÂK
&,7 3WAMÈUÊK
&,8 3XERJVVMcReSlXmS
&,: %M+X.V0S1R<KNSfUrM¬UÈR
&,< 'R+R9RMRNS¨S
&,? +SDRFRIRKSaNqTªT°RµRÉV
&,A #T'VALHNVT¯SÁMÂTËS
&,B ,SDRNReRiRoT¥M°S
&,D #R9RrRËY
&,E 'cDM¬R®R¯R¶SÆTËR
&,F .M2V@TpTvV{MÅRÈVÉV
&,G JRwT¥M±RÈL
&,I 0R¨[ªXÂLËR
&,K 0S2R8ZFTIR¬YÂN
&,L .[9TmVvSËL
&,M 'VMT¬R®R¯W°T
&,N 2RERNSQNdRgRiR¨NªR²L³L»X½L
&,O 9WKSpRqN¢RËS
&,Q %L'Y+U.d3U
&,U @VBIGSHVMV¨NÆK
&,X 3]7S9T:S
&,Y (T*R+XJLNL¬TËS
&,Z #R@SBNoSpRqT¢L£LÂK
&,[ 'R+U.Z2U
&,_ )T*U+S0S1T}L¨SÂL
&,a *X.b/GcYÈLËS
&,b )SJNURnVoR¨R
&,d .TDZ
&,e 7S@RHYJMMJcWªN¯UÅUÈJ
&,g ERYTmU¢W
&,h *S>RFUKLLNNT¥V±KÂMÈW
&,k 0R1NUSeToXwS¢NÈT
&,l 'M.V3TMLoSËT
&,m .M0R1N2V:N¯YËL
&,n 0NqSÈaËR
&,q .R/X0RHMxSÈNËS
&,r 3KKa{NÅb
&,s '_2X:SwN
&,t FTHMINONU[ÈS
&,v )V2WpWqJ
&,w NRqXÈUÊ>
&,x fWgUhSÈL
&,y 0R@VDTERdSiS¥UÁMÂN
&,z %L'f(NvMxL³LÁKÈNËT
&,| 'W.VvV}N
&,~ 'IETFTGSHNIYMR«NËR
&,¤ .c
&,¥ 3_ITÅV
&,¦ *MDMEVIWMT¨MÂMËS
&,§ WZËN
&,© JSURoT¢UÈN
&,ª 'S,U@RHNIRNS°T
&,¯ .N8MvRÈMÊVËX
&,³ +R2S8R@RuTvS
&,´ ?c@MfR¬U¯S³MËL
&,µ 3SMYÈMËS
&,º (W.U¯UËK
&,» /Y@JHaMXlN¨L¶LÂN
&,¼ .N7N8TDMWUxKËY
&,½ .H3cÅU
&,¾ pY¥VËZ
&,Ã 8V9U:RËJ
&,Å 8R:TVW»MÉSËT
&,Æ 'T*U.S2TJSVRqUÂN
&,Õ #]'C+a3NDGMTËY
&,× DNNY¯S
&,Ý #SHMM[RVbLËT
&,ß MRpXÉIÊT
&,æ 3R;M¬R®R¯SÂSÄLÈU
&,è lUÈNËX
&,ê #F%NÊLËh
&,î dZoX¥KÈR
&,Ć 8T9VÈh
&,Ĕ D]JKNKËW
&,Ġ ¶UËN
&,ħ +a§J
&,Ĩ .a
&,Ī cZ~NªUËM
&,ņ 9LÂLÅXÈRËK
&,Œ '_
&,ť 'Z+N.T¯UµNÃN
&,ƒ #LÈZËa
&-/ ~JÂUÅV
&-1 %T5_ARMRWSXScTuNzL}S±WÃMÈN
&-B 5RBRiRrS¥M±S²S
&-I 1RË]
&-L 'N/N<RENMNWRXMkSuUwV
&-M >RMT_S£R¯W±NÆM
&-Q %V3Y9NÇMËS
&-X 3gÈNÊRËW
&-Z <JoSqT¶RËU
&-_ *TkNÆNÈ]ËX
&-l AS±I
&-r 3L¥R¼RÅc
&-t cNoU³N
&-§ jS
&-® 9M®JËS
&-² %V+NÀTÅVÆJËW
&-´ ´bµZ
&-¾ :KoMpM¥YµN¶UÀNËY
&-ô sR¢RµTÅNËS
&-Ĕ DZÈV
&-Ō 8Mfa
&-ť #L%Z³NÀLËT
&.' JVÇRÈS
&.( IR¤R¾SÃL
&.- dR
&./ ÄTÇV
&.1 4R5RbShR
&.2 ]ShR
&.3 %R5S~R¾S¿RÃE
&.5 ESbRºR¾UÃR
&.7 #U3S
&.8 6R
&.: %S,S<UrS¯TÈU
&.< ÊM
&.? )N°RÃI
&.A %RCSOSVS]SwR»RÁVÂMÃT
&.B #T
&.E )M-T2R@RGN¸S»S½Y¿V
&.F ?M@TJN§R¬SµN¸[»X½W¿T
&.G JR¿L
&.I 0R1RªW
&.L %RHRTVcNmTyS~T¤M§TÇNÈL
&.M 'RHNNW®V¯U°U¿T
&.N 2S9R@TTRbViR§R©R¸S½TÊM
&.Q %T*S,V3SÈUËS
&.U ?VASBN§M¨L
&.X #W*R8R9V:TÊN
&.Y %T*R?ML]¾X
&.Z BNCRoWyS¢S
&.[ )M¥R½S¾UÃY
&._ 'R0UJL©RÈY
&.e LRORsS¥MÀLËW
&.g )RVRÀ_ÉV
&.h DSFRJRsS§RÅRËR
&.k §R©K
&.l uTvR¥SËL
&.q ,T0S6RbS¥V¯R
&.r KRLT·T¹RºR
&.s ;S<T@XMX{M¨UÊS
&.t ERFRORxR
&.v )S-S.S?K»Z½]
&.w JMNRYRpRÈRÊIËV
&.x PRfShT
&.y -R3R?UpRwT³T·RÁR
&.| %NwNË[
&.¤ #N2R¨NËW
&.¥ IXJNLNVNqSÈT
&.¦ >SESHRIVSSÊK
&.§ XUjTrT
&.ª ?VFLIRLTpR{M«S°S
&.« <RBNDUFSOLËM
&.® %MRRST
&.¯ )M8N9NcR¦NÈSÉRÊT
&.² >NLNwK¶L·S¸R¹SºR»SÀRËV
&.³ 6N>NkUuR©UµSÈM
&.´ %R1S9R?TAMIRZR[R_RfR¨SªRÂM
&.µ 1T2U<RAMoRtSvNzT{L´RÆL
&.½ cL¥U¿SÄRÈRÊ_ËD
&.Á 7NCRFLLYWR
&.Ä #SJ]{N³MÈT
&.Æ *T<TqS¸R¾SÃLÊR
&.É <MCS±YËS
&.Ê aYmS
&.Í %V?SvMyRÈZËI
&.Ý HUMS]RµIÈEËZ
&.è 0S8MXLaLdUjUÀNËN
&.ê )N9S<M>RÈXËS
&.þ ORPRQS[R]R
&.Ă <RASBRLX³NÈN
&.Ċ OMVVoR~U
&.Č GXMU
&.č CNQS±S²RÃJÈNËV
&.ė UUÊKË_
&.Ě DRFJINbRuLvRyRËX
&.ĝ BMFRËY
&.Ķ 8NZT_RaS
&.Ź Ç]ËM
&/' ·TÂWÅR
&/Y ¦R¨S²MËT
&/r {L
&0' ºRÈRËT
&0( PLnR¥SµR¶T
&0- ISxLÇM
&0/ µV¹RºSÅS
&01 %R)U4VfRlR¼TÈK
&02 ËT
&03 KULS¸R»V¼V
&05 'NµS¶S¼Z
&07 #J%R3X4_5RLM¶UÈK
&08 DSPRÀNÈLÉN
&0< 4U5R³S
&0? vRwR´N»RÀN
&0A 8G9ICR·R¸SºR»V
&0B 5RJRQVZR_SdRsR
&0D µW·V¸U¹W
&0E KV»a¼MÆTÈL
&0F KULIpT³X»_ÈM
&0G ¶TºN
&0K %L4M8MBSPR]RzR¥X³N¼W
&0L IKLYMMRNTRXNjRvRwR³N´MÈN
&0M ¥b¬L°M±N¶T
&0N RR³SºR»YÈN
&0O )U_R¥Y¼TËU
&0Q #L3Z±N¶Y
&0U ATFRHRKWLZcRvNyS³N¼N
&0Y DMLU¼fËS
&0Z AToRpXyR³H
&0[ %R)N5SKWLN·VºT
&0a ;M?LLaXRdR»LËM
&0b @NKVnVÅRÊZ
&0d )SJNWRuNÊWËR
&0e %RDRMNsS´N¶R¸R»VÈL
&0g VRYRyRÊZ
&0h %N>VFRJTL[sR
&0k 3L5XARBRPLVRaScRsS~R£M
&0l uUyR
&0m )S3RbReNµ_ÅLÆSÈK
&0o ?MJRKRLb
&0q 'M4SYV³SµYÃV
&0r LS·M¸N¼U
&0t FSOTVM¹XºWÀM
&0v KUpW³S´L»X
&0x PSRU
&0y wR´dµS»RÁ?
&0z _R¨N±SÈLÊUËT
&0¦ BRERKXLf³K
&0ª ¨NËW
&0« DUÈNËN
&0® RR_RÀN
&0² ¥[¹RºRÊN
&0³ )NWSdL³S·R¹S»V¼N
&0º LX»iËS
&0½ xN¿YÅe
&0Á >MDSWS¾WÈLËT
&0Å 8M9MºZ»b
&0Æ )R>R[RmRpRµR·R»S¼T
&0Ç QU
&0É CRoR±X
&0Ø %RCRKT±V
&0Ý HVMIÊX
&0ê 9SÈYËG
&0ñ µd¼[ËJ
&0÷ :LLW³M»U¼SËL
&0ø ¹dºW
&0ÿ ·dÈMËM
&0Ć HLMNÈHËb
&0Ċ ONV[nSoS~KÀN
&0Ę rM³N¶U·S¸VºS¼VËL
&0ě LUML³L»RÈJÊRËV
&0Ĥ vM·cÈS
&0Ĩ %N6R»RË_
&0ī g]ÈM
&0Ĭ PT~V
&0Ŝ >L³S´G»XÊGËZ
&0Ƃ 9M»]Ëb
&0Ƌ bZuTµTÅ[
&1' 4W5RÇR
&1/ 4RÃIÅRÇWÈJ
&1B %VFR¥RÈL
&1L #R(RHROM³L
&1M 'R>WMSTK_EaKË[
&1Q #U%W'L+R4TbNqNzN±MÆN
&1Y %R+N<WLR§R¨V¬M¼SËN
&1Z #R%R<N>R?RAUoKuMyX¢TËN
&1_ (S}cÈW
&1r 8M¥X¶R»RÇNÈNËL
&1t EIF_HMOLdUÃMÈJ
&1Ý HT
&1õ xW
&2' BTGTUVkSoUÈ[
&2( >MAROUVTaUnToS
&2- ETmUuM
&2/ OR¢T£T¥M¶LÅWËa
&21 XRlRÈU
&23 _RgS±KÈN
&2B oR²S´N
&2G AR±MËL
&2L <NATGUXNaXjUkYwZÉNÊJËH
&2Z A]oYuN¢UÈM
&2g ORW[oX¢R
&2l AWoVsVuK
&2t OMU[oZxTÈM
&2w Yh¥MÃLÈN
&2¦ 4N<KBYERGWSTÈK
&2§ WSja
&2ª ERjX£R
&2® OMSSUKwY®J
&2µ GYoRs_ÈYÊN
&2ô AMBMXMsb¢W£K
&2ĝ FV
&2ĭ 4NhVÃN
&2ķ EMOMW[X[YM¢XËG
&2Ō ZV
&2Ƒ s_
&3' %U<S©TÈN
&3- %S(MNS²R³TÅNÈMÊR
&3/ »T¼U
&31 %TËM
&3B %N5R~R¢S¥R¦R©R
&3I {S~R
&3L ¬RËY
&3M qR¥V
&3Q #R%S*T-R.R3N6M|MÀMÈVËL
&3U ARGSHRyR{]
&3X :VHNmN
&3Y %T9M;[<S§R
&3Z %RAT~N¢X
&3_ +U0R}V
&3g #TWR¢TËT
&3l %MARuR
&3q #R%N,V0S3M5T6RYT{UªV¬R
&3r LS¥R°K¼Y
&3s 'L*S,N-R2R;SKRLM|L¢M¨VªN½RÈN
&3t 8NFROTºR
&3¦ <S@RETIRSR
&3§ >WWSoN³M
&3ª %SAM¾RËR
&3® [S
&3² »R¼a
&3³ (SVMWTXNvR~R¥S¬T³N´N
&3´ )R1R_T§R¨RªN¸NË[
&3µ ,M-S;T@RzR£L¤N¨W¼KËN
&3º %R'M(Y-N:Z³]ÉMËT
&3ñ *N+Z<R@N}J¢N£LµM¼VËR
&3ô #M%W(Y+K>N£W®N¾M
&3÷ %N:Z»[ËL
&3þ 3R5MXSaR
&3Ĩ .U6R:N>X»W¿T
&3ś (N¬S¯H°W
&4% USwW
&4' %V<SUSÈLÊR
&4( 3SDVrTµR
&4) *M.N0T>LDMOTtRyRËS
&4* %S;U>TÈL
&4+ DS§SÃTÊS
&4, *J+R.RDHpTÂMÈNÉUËV
&4- DRORuRwT¿R
&4. JTUR
&4/ sMtT³RµS
&40 TR±W¼S
&41 (R4R:S;R>RARcSxR®RµN¼R
&42 TRUh
&43 %RBR
&45 ?V´W¼U¾T
&46 %UDTJStSuNËN
&47 %T'R)T+R/S:SxL|R
&48 RRUTwS±UËU
&49 RRWRzNÊR
&4: 0RrTtU}M¯Y
&4; 3RZRbX
&4< pRtTzR³N¿UËR
&4> <T>UERTR]N¯S±RºNÃVËT
&4? DRtRzS³MËR
&4@ ?VVNoZtR
&4A %X'RHVºS
&4B BRDRTTwR»R
&4D #X%S'V)L-R>REU¬M
&4E %N'U)N-U;SKS¬N³RËX
&4F -R@XDVENwSÉTÊS
&4G %N@SBSwR
&4H #N>SXJrYuS¶S
&4I 'N1RªU»S
&4K BRQRRRXRZT»U
&4L XKbUuRwS´]
&4M %N7RHMNX|R°R
&4N 3R<SuS}R
&4O #S*NJUoR
&4Q %W3V<R}R~N
&4R #S3R>RBTDSGSMTTSZS¨N
&4T 3RHNNMRVUWwMÂN
&4U )K?T@[AR
&4W 8N>RATOMuSwS¨RËU
&4X %N)S*S7R9S:R;T|R
&4Y *T;T§R¨RËW
&4Z ARpTyR¨NÀM
&4[ #S'V(R)N¾VÃV
&4] UNXVoRtTzN
&4_ )V*T0R1R}U
&4a ;W<N¥R©X«TËT
&4b %N<RDXSRUZZRwTÊX
&4d %M9S<U?[DR§S
&4e )SARBNCMDVSNURªR³I´a
&4f ARCUyRËT
&4g %U3RHRZRxNyR©S
&4h *MDcJWaLÅKËX
&4i 5N<RERMRPUUUtT}R¢R§R«RÈL
&4k 3RORuRwUzR
&4l ARËN
&4m :]³S´TµV¶R
&4o )N<S@bKR{R¨N
&4p )T:Z@VËS
&4q #Y)R1S6T7S¨MËM
&4s )S1S:X@W£N¥R
&4t EROVVMxR
&4x RRbT³MÀMÉV
&4y ;RTR]RaStS±RÃN
&4} %T>RBRDRORpRwR±S
&4~ ARERHSWNtRyRÆN
&4£ #S%N'TDUZS¥TºNÈL
&4¥ IWLNUN¿V
&4¦ >NMUST
&4§ XYrS
&4¨ >RCSrS
&4© UYoR
&4ª >T?RCSHLMTXMjR»UÆN
&4« <SDSGUoN
&4¬ OTUSXS_SbR¥T¼S
&4® w[
&4± >Y@UXMpU
&4³ #S)RUNpNvT»T
&4´ %NQRSSTRXR]RuNxRªM
&4µ 1W;StYzS´Z
&4¹ >JhN©[³RÊT
&4½ 3S¿TÅLÈNËc
&4¿ 8RGSvNzS·S
&4À <S>N?T@RcSvS¥M§R
&4Â >M@StSuT³S¿T
&4Ã :S;ZËc
&4Ä %N4N<N>UJYcSvNËZ
&4Å (T9T>R?MCMtS³T»MËR
&4Æ %LRRXR_S|S~S©T¯N²R³SÀM
&4Ç QY
&4È CNvY
&4É pN±c
&4Ê 1N>SaV
&4Ë uZvS¢N
&4Ì 8MUeoM
&4Í >X?ZpUËL
&4Ï 3e°N
&4Ó +N>SpMsStT¶N
&4Ú XScRz_
&4Ý HdoR
&4á EXONwW
&4â ATTRURaTyMµN¸S
&4ä :M<R@ZASpNyN
&4ë UYoS
&4î >TGWoRsT£R
&4õ %UxV
&4þ BRGRITORZRvR
&4ÿ %N,S1SMRSZ¨N
&4ą _[
&4Ċ VboS
&4Đ EZHM
&4Ē DSMS´N»MË]
&4Ĕ DZËS
&4ĝ FX
&4ĥ BSURuNzS
&4Ĭ PT
&4Ś YY
&4ş W_
&5' %TvS©S¯RËN
&5( 4REVdU¤S¶Y¼N
&5- 'S>R?R¿Y
&51 %T'N?M@RFSYS|R¢R¥R¼R
&52 ?ME]FRWWnW
&53 -RfRµT
&58 4R5SEYFTXN¢R¤W¯U
&5: #R%TfWhN
&5G RSWRXNdSfUnTrN
&5I 0R1S§SªT
&5L #M<RTSwR¬SËL
&5M 'TNR~N¯R°R³R
&5N 3S5N<U?SfM¬R¼RÃM
&5Q #S%T*_?N}N~M
&5U *J<S@SFRLUpM¨N
&5X )R7T9R:R;S
&5Y ;SLS
&5Z *MASbNpTqR¢S
&5_ (S)V*Y0S1RpN
&5g >NEXRUWRrM}S¢R
&5q #T,T7S:S¥R
&5r 9JLR{J¹R¼T
&5s :S~J¨U½R¾M
&5t 8L?JEaUSxR¹W
&5w NTvT
&5¤ /RµW
&5¦ %L<R>MLSpNtS
&5ª 'R*R+N4RLRTN]RpU½S
&5³ ÂM
&5´ 8S:UVR¬T³VËY
&5µ ,N-R;RvT~M¦M¨T´Z¼S
&5º 'N,R:U<N>MHNMRWVvV´N¼MËV
&5¾ :X¥T
&5Ã %S9U;T½N
&5Ä #R%S<S>UXNcSvR©R´MÈMËK
&5Å 9V>RAR³U
&5ñ *UtR£MµZ¼M¾X
&5ø EY¹V
&5Ĵ %R*_7L}S
&5ŋ E]OJ
&6' 5R©R³U¿R
&6+ zR{S¬N
&6- OSrS¶R¿UÄUÆS
&6. 9SLSsSÄU
&6/ >R
&60 HNOSuJ¤J¥T¬M¶V¿NÅMÆR
&61 4T5S6SENWRÈL
&62 OSoR
&65 KRfR´K¶S¼M½RÅK
&67 #S%S¶TÂM
&68 5S6SDTOTQUiMrRÈVÊM
&6: %R
&6< YRsR{R¿TÄLÈRÊM
&6? +R2RsR{TÇM
&6A %R'T3S9S>RJNLUbRÂM
&6B rRuK{S£RËR
&6D #U%N'S1TºRÇN
&6E #M>NANGMMRsR¿RÊM
&6F )T<U@RJMKVuM¤N¨T¶R
&6G <N¿LÄR
&6I %NcN§R©U±SÅN
&6K 8RDNoZuS¥W½R
&6L #MDUHRmS¤R±M³M
&6M 'R¥Y¶R
&6N 4R9S>NXS¿RÊTËR
&6O #M%R'M5R@RCRQSzJ|M³TËV
&6Q %W-SMNTNsN|M¶VÀMÇL
&6Y #N(R<[DLLS¨S¼N¾RÊK
&6Z %SARGRYNuN¢T©N¶T
&6[ %S'R´N¹NºU
&6_ }RµN¶NËR
&6a ;RLT©R¶V¼LÈKË[
&6b >DDRVToR¢UËT
&6d )RËR
&6e <TOKVRXMsV¢U¿N
&6g oV¢TÊU
&6h >RJTNRaN
&6m )S/N1R:SªRËV
&6n CRMR¿SÄNËR
&6q )UKR£R¥W
&6r ¥X¹R¼MÈL
&6s 'L*R:SKRLMÈUËR
&6v %R)VJTWR´N½UÈR
&6w %SJLNVrNsM{N}U¥TÊN
&6y JRORVUsR{T¤S§SµRËL
&6z #N%RDRoR£R¨N
&6| %V<VLVrMvR}SËR
&6¦ %SDUISËJ
&6§ %MsRÆMËY
&6© JRWU
&6ª #N'RAMLSMUXSzN§RÀNËT
&6³ %R(RXRdLwR{R¢R¶RËL
&6µ %R@SoTzSÈN
&6¼ <T>YAXyR{VÈJ
&6½ 5R¿JÄ_ÅL
&6À <W?RFJcV
&6Á >UDRXMpNsSuNySzL¾TÈHËR
&6Æ 4R5R7R<TLROSXNaR{R}S¢R£RÈM
&6É #N%RCUoYÈL
&6Ö NNoXsStN³N
&6Ø %R<KCWEUKROTWM
&6æ #V}MÇSËU
&6ê 9VÊJËT
&6ñ #N<T@M}NµUÊLË]
&6Ĕ DSKUËM
&6Ě #N%R<XDVILwR³KÉM
&6Ġ aRfVrM©S¬R
&6Ģ %YCNxN}M~M¢WÀM
&6Į dL¤M©N³XÅNÆVÊTËI
&6į #M%VDHKZÇM
&6Ń JNzKÄRÈSËb
&6Ƒ %W
&7' %R,V4U8S|SÂV
&7( *T/N3S4T9SÂX
&7+ +S7R:S|VÂKÊNËR
&7- /R3[;RËY
&7/ %R(R:RÂNÈU
&71 4Y
&72 %N3W4_ÀNÈM
&73 #U%V)S/J4R|W§M
&75 #R'R)R:T¶R
&78 3g4[
&7: #V,T©R®M
&7? #W%R/S9R:S
&7B /R4X:R;S|]
&7E 'Z)V*T-T8]ËH
&7F )Y+T-W2V7T8K|Y¤K±N
&7G #K3a4T5T|M
&7I |r
&7L 'S)K|f
&7M 'p
&7N )R+R,S:S|SÈN
&7Q #R.RPKvM§L©S¯M¼M
&7Y (e*f+U§M
&7[ #V%R'M(N2Y4R8R>NLL]N¾M
&7e 'R(S*[5R7U8R9N¯N
&7h %SJL|o
&7l )b.W/K3TuN±KËM
&7s 'X)c.N2V:V
&7v (M)a*Y-U2T|R
&7w %RÈfËN
&7y )T+R/S3T|U³MÈM
&7| %T'd(R|S
&7¤ .]/W
&7¥ 3p8M9L
&7ª )T*R/R4U:U;T
&7« 'e
&7¯ #J%V4T©SÈRËH
&7³ #V)R*N.S
&7º #T(U)c:J
&7½ 3Y5c°L
&7Ä #e%T©W
&7Å )S8U9V:Z³J
&7Æ %V'S(S*R;SWN|VÃN
&7Í #V%W
&7Õ 'Y3K5NËL
&7ê #ZÊDËU
&7ñ %d+R4T
&7Ĵ *bvMÈN
&7Œ '_ÈU
&7ř )d±I
&7Ŷ (d
&7ƃ +f
&8' 5TJSRNaJmTrRÈ[ÉR
&8( 3U5UHSTRXS[RaR
&8- 3S
&8/ 5UVRXNdXsR¢R¶WËS
&81 5W6WfU¯V¶ZËU
&83 3SµN
&8B <NDSFSZR
&8G ANDRXNrRsS¢MÈN
&8L DZENmYwVËN
&8U %N<XAUFTGSuKÈL
&8Z BIVGocsMyR¢U
&8_ 'NÈk
&8g EUme
&8l AUoUuR±EËM
&8t ?NOUcNoTwKÈS
&8¦ BRDTEWIWSUwN
&8§ jXsU
&8® QMSSiJuMwV®EÉR
&8² %NÅ_ÈV
&8ô sa¢TµV
&8Ġ aKm[rN©N¯V
&8ĭ hbÈS
&8Ř eZ¤N¥S
&9# zH¨M
&9% -L8M?IQR]RbUcS
&9' VVcWdV~S®TÈR
&9( >RENdYeWiUmSrS
&9) -MXRhMzI®R
&9* >UHRvS~T¦WÈS
&9+ dSnSvUzN~R¦T
&9, HJeXiSËR
&9- VTZFfRiR
&9. RRVSeShR
&9/ 5RORdTtT¦T½RÃLËR
&90 RSVRYRb_ÅL
&91 HXcRlVzFÃMÈX
&92 YYgUlV
&93 >XeR¦]®T
&95 JNRS]TdVfSnUvZzNªS°R
&96 >RYRrSuM¶UÈTÊL
&97 #V%U4d|H¦N
&98 eVlSnR
&9: #RrStT~V®[¶S
&9; :R]SaRbh¦R¶R
&9< ZLeR¦T
&9> <MATbTdTvW
&9? TRaMhSmR°R¶S
&9A :LHXVYbW¹KÀNËS
&9B TVVRYR]NbU¦U
&9D WUÈb
&9F )I¦[ÅSÉeËG
&9G VS]RdU
&9H XRcXfV
&9I ¦pªT®J
&9K ORRSULVUWTYU]V¦VÈL
&9L bUmZrM¦YÀKÈU
&9M ¦Y®Z°U
&9N ]RbVÈSËL
&9O VReViSlNmSzN½RÈLËT
&9R OSRRVSWR]S_TrR
&9T fNÈMËb
&9X #_%S*N;LAN|ZÉK
&9] XRbNfatR
&9a #XcMdZoU©VÃMÉe
&9b VT]SbUnU
&9e VM]SbSdSlTnV¶MÅNÈIËT
&9f <L>ZHTWTÈKËL
&9g ORYYbVmU©TËM
&9h >UWN~R¦UÈe
&9i gTiRmS¦SÈ_
&9k OSRSVS]SdSeRlM~U¦dÈI
&9n <N>eASWR®YËN
&9p Ég
&9q YVbj½R
&9t OdUVbN¹HºIÈVÉ]
&9u >S¦]®YÈV
&9w YT¶VÈU
&9x fk
&9y ORRR]TeRiS|T¦R©M
&9z RWYY±MÈW
&9| cXdXlI¦W±MÈWËM
&9~ VXYNbW
&9£ bUcReR
&9§ XTjTlKËS
&9© JMY[
&9¬ >RRRVUeRlStR
&9® Rq
&9´ ORb_f]
&9¼ >_JN®RÈI
&9¾ :Z;JbKËc
&9Æ RRVUcRfTjRËL
&9Ç %Sid
&9Ê m[
&9Ì 9NVdbNnT~N
&9× >WNN®cËL
&9è lk
&9ë Va£N
&9î Èn
&9ï RcwBÉW
&9ò UMVRYNnS
&9ó ARVYYN®S
&9ö 9NTU]cbMcR
&9þ RTTSbg
&9ă ~W¦IÈN
&9ą >S_WcT
&9Ċ VSnW
&9Ġ iVmU
&9ī ga
&9ĭ h]
&9ĳ c_mNËL
&9Ļ R_ÉY
&9Ŀ cZ
&9Ņ bhÀI
&9Ŋ nXÈN
&9Ř ek¥F
&9ŧ bd
&9ũ lY
&9Ų eY
&9Ŵ dg
&9ž fe
&:' %Y,V<U©Y¯YÉV
&:( %R(Rr_
&:+ %R/S¿SÊS
&:- 'N3NaTrXsU¬V¶R
&:/ #R+RhKtU¿RÄL
&:1 #U%W(R4M6M7R>RXKrKsT®RÈMÊK
&:2 aesW£M
&:3 +S-R0R:R>_VKtL~R©R¯R
&:B #R-SaRsS{T¯TÀMÈL
&:G %Y>JfTrWsU±UÈM
&:I 0RVL{T|X~Y¢S£T¤T¥V¦T§U
&:N ,R.R>bXNdMhMtM¯S±R
&:Q #E%S'J(X+W,V.R3L©N±M
&:U <YLZ
&:X #S7XLS{M¼M
&:Z #V¢T¶SÈM
&:_ 'R1S|L}[©R®N
&:q #V,U/R:VËX
&:r 'NL[{L¥b°L
&:¤ .[/_
&:§ XKr_tTÆNÈLËY
&:ª #S(R-S1RtS¯TÀMÈU
&:³ hMqR¬S
&:º ,]-H.R>LKSLLWZtM
&:¾ %N:[KR
&:Ã 7Z
&:ñ %c+X1S
&:ô %T([+J7Z
&:÷ :dKV{N
&:Ć #[JMÈX
&:ė tYÈVËL
&:ś #J¬Y
&;# 4MSSVR[R|RÈS
&;% bRÀT
&;' <RHXÈZ
&;( bTwRzR£K¶TÀRÄR
&;) 8L<S[RfS|R¦S
&;* uX{RÀ[ÈY
&;+ <RPS¯SµX¿TÈJÊN
&;, )S,S3RIWMRNR¥S
&;- uT£LµYÀR
&;. RRaRÄT
&;/ ¶UÀYÄV
&;0 µX¶SÀR
&;1 'R8SXKÈI
&;3 qRyRÈNËN
&;5 @RENqSwR³VµV¶SÈN
&;6 <SXM[RfTtNuNyS¶ZÄSÈS
&;7 #R'R)R,R3Z4K:RoM|R¶UÈK
&;: %RN[XMfU¶U¿SÈNÊK
&;< oT{S¢M¤S¥M¦R¶UËM
&;> 'S*R8RNRRR}M¦RµT¶UÈJ
&;? HSPRXSuT{T¤NÈVËH
&;A 0R3NARHSyNÈMËV
&;B 4NUS{T~S¤S¥S©SËN
&;E %SµM¶U·S»S½R
&;F )TyR¬K³S¿XÄN
&;G <SYR[S£NÈN
&;I §SªR
&;K 3RuUwR³RÈR
&;L (RSMbSuUySÀ[
&;M 'UMS¤N¯R°R¶V¿XËL
&;N 3LASISwS¥R³S¶R»S
&;O +N<SANIRSToS¯S³N
&;Q #R%X'L+TbNqNªN±MÆM
&;R 3RBR£M
&;T %R3RM[baÂLËK
&;U ?TARLRuLyS§N
&;Z ofyR¶S
&;a #S,T«R¶]¾RÈJ
&;b #T<UtL¬H¶VÈU
&;d %S<T>N@RMTuMyXÈM
&;e %W:R?NSNuZÀIÈKËN
&;g DRHRVRbTuR£J
&;i %R3T?SNRPSYS[SbR
&;l SJoLuSyRËS
&;m HL¨V³R¶UÈLËX
&;n <RHVMTqRuXyL®S
&;o @TJM{R¶ZÈN
&;p )RªR½TÈMÉM
&;r 8MLR¥Y·RÈI
&;s :V@R¢M»TÈZ
&;t ESOZoM
&;v )U-T@S}K³VÈXËJ
&;w @MNSbNoMqStI¶_
&;x b_
&;y 8RPSWS]R~S«RµS¶R
&;~ 3JFSHW
&;¥ %R3VIUÂK
&;§ XatU
&;ª 3U>LHNISÈW
&;¬ 'S(S,R:R]R¤R
&;® QJRSSUwS®NÉT
&;² <NuI¥SÀc
&;Æ ]SbRwRyRÀV
&;Ç Q[ËV
&;Ê a_
&;Ì UU
&;Î SNueÀX
&;Ý %RHVMSËT
&;ä NWuMyX
&;õ OLuMxT¶NÈU
&;ö ÀV
&;ÿ SRuX
&;ą RN_V
&;Č GX
&;Ġ fR¶iÀN
&;Ķ ZRaXbM
&;Ţ xL¶iÈV
&;Ŵ dFoN{N¶kÈN
&<' ¢RÊS
&<( YReT
&<- ËU
&</ vM£T¸SÄT
&<1 6LARlS{R¤R¦R
&<2 YRgU¦LÈTËL
&<3 3K5SsM|R¤RªR®R
&<5 qT¢R£R¨N«R¯R¾RÊNËL
&<7 4U9S|W¶T
&<8 ENeRlT¢VÄY
&<: #VNR®T¯V
&<A %R0RISVUÃUÉM
&<B 5SHRrS¦R
&<E ;SQR»R½R¿RÊN
&<F )R-T>T@S¥T³SÊR
&<G ORVTWRZS±RÄUËM
&<I £R¦TÊLËS
&<L <RRNTUyR¦SÊL
&<M 'SNR¬S¯R¶S¿SÊMËN
&<N ENMRZTaRpR¢R£T¦R»R¾NÉL
&<Q #X§K
&<X 7S9R:R?NÊV
&<Y %S;S¥S¨T®RËN
&<Z ¢T¿R
&<[ %R'R4N¥U½U¾SÈN
&<_ (R0R}R§M¨S
&<e LRQSVSpS¨N±R³TÈNËR
&<g #RYTcRºNÉKËW
&<h sRvNwM¤S¦ZÅN
&<k 4T5T6ReSsJzR¦UÊVËL
&<q ,UHNMR¥X
&<s ;R¢I¤M¥Z¨SÊT
&<t 8NOUoV¹SÈNÉNËM
&<w MNqSvN¥Z
&<x oSrMÈN
&<y %T+RcS¢T¤S¥R¦R±SÁLÊMËJ
&<¥ ¿XÄTÆL
&<¦ MT}N~MÈNÊL
&<¯ ±TÈRËR
&<³ #S%M.S/NRMvSwT®R¯NµN¼SËM
&<µ 2S3L:M{N~M¤N¥M¦M¨S¼VÆMËX
&<½ %T¥[ËH
&<¾ :UpR¢L¥V¼UËK
&># 'RBSKRbS
&>% GNPU
&>' 8Y9TbWºSÉX
&>( 4RCSKNdU
&>) 9R<VWSqT
&>, 'S*R+R,S:RDREVMSfSlRÈJ
&>- 4S<RDRERMRZRµT¿TÉT
&>. %T¶RÃVÊNËS
&>0 'M¶UºT
&>1 %R'R;RARMRvR}N¥R¦R¶NÇN
&>2 ESPTWWlSwT
&>3 %R'N)R>TXN£RªR·L
&>5 %S(M*S8N9T>S@SEN©NªR·R¼R¾R
&>6 fToR¿S
&>7 #V*R/M;S±L
&>8 4RERJRXLdRlNsW¶S
&>: #R%T0R<NKRfW«M¯T
&>< )R,T0MHMzR¦R
&>? 'R)T8NHM·RÉNÊU
&>A %TORUSzRÀNÃTËN
&>D %S8WEWWS
&>E 8TºTÆMËU
&>F %R)R-NBMKW
&>G <JBRGSWRXN]RlRsUuR~N±R
&>K #M1RLRTRaRxR¤R³U·N½RÂN
&>L GRWRXNoNuXwRÊR
&>M 'U°SÆM
&>N %R,TCRHNfSlRqS¢N±S»S
&>O *M3S8SESfRpR²TµRÊN
&>Q #S%U*R.RMN
&>R %R'RQRtU±SµR
&>T %R8N<L?NMXWYlTÈNÉW
&>U %S?XHRÉH
&>X )T9VHMºN
&>Y *RLS{M¨UËS
&>Z ?VASBMÉH
&>[ 5S8R·VÃU
&>_ %N'R*X¨R
&>a *R/R<R?RDN{R©T«RµNÈLËM
&>b @NBNKRWVoS¶YÈMÊR
&>d 8MEVWVqR{SËS
&>e %N'T*R7RKMLSXRbRpS¨NµS
&>g %R6MDNEVQRRRWZ}R
&>h >YLRWW
&>k 3M5S|R~T¢R¤T¦T§R¶U
&>l )_CWoRËZ
&>m 0R:RdN¨RªR°R¶R
&>n 0L<SBTWRud
&>o ?]@RLSzNÉE
&>q %N0TKXb[}L±N³K·NÆIÈIÊRËW
&>s 'N0N1R2R:R¨SµM¼R
&>u /S0RKS~R¬S³S
&>v )V>X@XKNÃN
&>y ,R8V<MARQSWRXRbRiMÁI
&>z 'T<URRWMoU±Z¾RÈMËM
&>¤ µj
&>¥ qd
&>§ WVjSsX
&>© WWoR¢R
&>¬ #N?UCTGTuN¥N¯T¶U¾RËM
&>² ·TÊXËL
&>³ 8SCYKRWXvRwSËM
&>µ -S;R@RGSvU{L¤N¦M¨V«R¼MÈN
&>¶ %SLRµU
&>º .R:M;SKTLNWVvU{N
&>¼ 8N>RWXwR
&>Æ 'SHR«R®R±N·RÊZËN
&>Ö <N>RA]
&>ħ ?_
&>ř )_|M
&?' %RÁMÇKÊR
&?( <R²R
&?+ ÈVÊT
&?- BRGJXRaNuRwR¬RÅRÈS
&?/ ÃKÅSÇT
&?1 ¥SÃNÇbÉJ
&?2 5RBTÈaËH
&?3 %T¥T·N
&?5 <R>S¨L¹N»R¾RÃM
&?8 BRJRWSwRÈ_ËH
&?: %T¥R¯RÉH
&?B 6R<UHTTR]MsR°R»M
&?G %RAUGSQSWRZT_R±R³RÈSËJ
&?I 0T¢R«U°SËH
&?L <RJLRMyS¢R¦S
&?M ¢R°d´NÈL
&?N ?NENKRZS_TbS¥R°SµN»R¾N
&?Q %T)S9R<R
&?U ?R@RGTLT{RËN
&?X )S8TÊW
&?Y ¬RËc
&?Z ?U¨S°N
&?_ *R+T0R§M¨S
&?g %RoTËZ
&?l )SARCRoSuSySËH
&?q %T,S:VYR¢N¨N
&?r ¥[·R¸R½NËJ
&?s 'R;R¤M¥L¨WÈUËR
&?| <FMTcR¢T±RÁMÃLËY
&?¦ FRMR}NÇJ
&?² <L¶J¸V¹R»SÉMÊT
&?³ %T.S/NLRRMkUwT¬NËK
&?µ 2S:M@R{N¦M¨U¼TËV
&?½ 3R¿RÈaËD
&?¾ #M:VKU¼TËI
&?Å #T%M8S:S¯N³M¸S¹SËT
&@# [R
&@% PRvLxRyR
&@' BRGRHR¯S
&@( 'T6S?RARQToS´N½RËS
&@) >RXRvR
&@* >TBRGU´MÀRÈR
&@+ (R+S/S¤S¨R
&@, pS¨RÈS
&@- ARBReSwRÅR
&@. VMÇT
&@/ 7R¸UºS½RÇRËU
&@0 VM·S¸S¹TºT»S¼RÈW
&@1 6T:RQNWRXNiSvM
&@2 ASBUGSPRoW´I
&@3 -RKR
&@5 9SfSpR¹R¾T
&@6 %N6VJRXNtRzN¢R´N¾S
&@7 *U,T.X/M3S4U7S9R´NÈR
&@8 3RJT]RmS¶RÈM
&@9 AUUTVRfS¦SÉR
&@: (R,S7TtR{S~R¯T
&@; HRNRSSyTÄR
&@< #R)MNSORVMgRoS|T¤T¸R
&@> *R?SAUBTCSfRrNuN¯R·RÃR
&@? BSHRªR°R¸SÁN
&@A 9UFSVSXM´L·RÁSÂVÆR
&@B %R+R6RARDRaS}S£R¤R¥R¦T
&@D <S°UµN¶R·T¹U¼MÈR
&@E QR®S³M´TµT·S»U
&@F 2U<SKU¤S¨R¬U³N¸SÈS
&@G 3SARGSHSVRcSyR
&@H )R2SFTYUfSrTyS³NºTÉSÊNËK
&@I 1V|R}V§T¨T»T
&@K .S2U:M;R>RBRGRSS£S¥RªSÅS
&@L (SGRvR¤U§T
&@M %RMRNRQS_S¬Z®X°SÈR
&@N 'S1R<TASCSVTaScS³I¸S»V½R
&@O ANBMDROSeRuS¢S¨S½S¾NÉR
&@R %TARDSMMWU]RaRxRzRËN
&@T +S<KQNRSVSWSYUcSiS
&@U <]AUKR
&@X 3R7W9U:W;U´MËM
&@Z ?LAUoRpUqR¢RÊM
&@[ #T%T-R7LKRLS{N·T½T
&@] VRW_oSrS
&@d <TETGTHSWR¹N
&@e *S:R>TORVN£RÀRÁWÊT
&@f WXoVvS¶M
&@g HSWUuN}R¢R
&@h JMW]}R£S¤S¥R´NÃSÅSËS
&@k QRVNvS{T}T¦V±T´N
&@l AVCSoTy]
&@n <SATBTGSWRqNyR
&@y #S3R6R@RPSWR]R´RÁR
&@¦ %LASGVITLNÈNËM
&@§ <L@NBMWaXRjRËM
&@© >TBVOS~N¢R
&@« 'K<TDVFSGU´SËM
&@¬ (S,R<SGRUSoRrR¾T
&@³ %N7S>MWXuS¬R¯R³NËR
&@¸ 7f8L·S
&@¹ qV³M»U¾S¿RÇNÈSÊHËS
&@¼ 8S?YBTGSWRvNyW¨J
&@À <S?T@RATBN}RÊN
&@È y[
&@Ë @MCTvTy]zR
&@Í %R?UyRÈR
&@Ñ #S>UBRWRyN
&@Ö <N>VAa
&@ä AZBSWR
&@ë GVVNoV¢RËS
&@î >SG_XNsSÈGËN
&@Ā BTFTÈL
&A' %U9V]S¥RÂUËU
&A( %R3NªRÁRÂNÊSËR
&A+ %U8R9SFSHRzRËN
&A- BR¯RÂVÅKÆUÈKËR
&A/ »NÀSÁR
&A1 %RHVXZÈTÉM
&A3 3R8RRRbUxR
&A5 .S8S>S¥SºRÃV
&A7 'R8T9TÂH
&A: %S'K0[1M9T}MËK
&A? %TISVTxR
&AB %S+M.M8NATCTORQRWSxRºM
&AG %N8LCTOTQRRRVVXMZSbSxRºL
&AI 0T1R¥c«L
&AL %[AcCUvRxYÆJ
&AM MS¯YËI
&AN 9WVTbN»e½M
&AQ #S'T.RÁMËY
&AX 8V9SËI
&A[ ÁNÃ_ÅN
&A_ +N0VÂNËX
&Ae >NbS¶MÀRÁRÈWËK
&Al AZuJÂKËT
&Ay 0SCUHSSR[RxR¥RºTÁb
&Aª %V'S+M.M0M1T9R·R
&A« 8J9MANDUFXÀN
&A´ 3RIRQRzR¥a
&AÝ #S]ZÁNËT
&A÷ #WËY
&Aø OXº]ÂS
&AČ 8M9NALGY
&Aĺ 0Z1F8L
&AĻ RXSTÁN
&B' bS}R©UÆVÈN
&B/ 4T|T~S«RÇNËV
&BZ <RBMyU¢_¨R
&B_ 'L*R+S}YÈU
&Bþ CSTS_RcSuRyR¢N
&C# %RsSwSzR
&C% VVcVuRwTÀU
&C' %Y]NvTwTËT
&C( %RrY²SÈR
&C) *LrUxR¢M£R¨NËR
&C* pMuUÈWÊRËR
&C+ <RwS¿RÉY
&C, qSuUwT¢U£T
&C- wR²R¿S
&C. <RLI²R¶N¿SÊ_
&C/ %TMRÀZÅNËb
&C0 uRwUxU²S»T
&C1 %S4LuXvRÊUËT
&C2 3So[wSyR¢T²T
&C3 #N+N.S<V>T¢S¼N
&C4 bNqRxRzT
&C5 %U<SMRvX¿SÈK
&C6 'M>TqMzR¿VËR
&C7 #L%_'U(M)TÈNËL
&C8 QTXRiG²T
&C9 >TCNORRRYS]SbVcRrRvT®S
&C: rXtU¿RÈVÊ[
&C; HTbRuV
&C< >NQRqKrR³M¿UÊLËT
&C> CRMRVTfMqRtUuXvUËN
&C? rRuR²R³KÈM
&C@ <THRYSrSvSwS¢T´_
&CA %V'U.MHUÀWÁJËU
&CB US]RwTxR²S
&CE ´TµM»Z¿WËW
&CF <RqSuRwY²KÈY
&CG rRuSvRwUxS²UÈJ
&CH cMrVuVvMyNzT¬W°JÈNËV
&CK 3RFRPRYRuXwRyR
&CL uWvT
&CM AMTJ_MaKÉ_Ë_
&CN >VTM_NvT³N»ZÊKËR
&CO >TSM¢UËZ
&CR CNbNcSsRwTzS²R
&CT CNNNWMYTcYoNÈIËU
&CV uTÈaËR
&CZ %L<SqSuJyU¿Y
&C[ +M.VuR»T¼NÈX
&C] %No[sS´NËU
&Cb uUwT¢S
&Cd <T>VMRvWËS
&Ce %H)VMY´]ËK
&Cf CbwS²NËZ
&Cg 3MDSIS]RvRwR¢U
&Ci <S>NYRrRuTËU
&Ck uUvUwTxR~N¢Y´M
&Cl oNu_zR
&Cn %R²KÈVËS
&Cq %N.TYRtNvJwLËd
&Ct OUoWwDÈL
&Cx bWcYuNwNÀJ
&Cy HSwU²S³N´T»TÁGÈL
&Cz vT´V
&C| #N%R(N.RvS¬S´MÈUÉV
&C} EN]RvR²SÀV
&C~ <SHWuJyW
&C¨ rVuZvUÀTÈIÊN
&C© oY¢UÈM
&C® [U_RbNwb
&C² %NLNtM¶J»R¼NÀVËY
&C³ u_vSwWÈM
&CÈ v]
&CÉ CLoN±NÈ]ËW
&CË uaxS
&CÍ ÀZË]
&CÎ %TÈU
&CÚ za
&Cá %MoTwg
&Cï wa
&Cõ xY
&Cþ bNuTvVwX
&Cč ²[¿N
&Cē >MÈLÊ[ËX
&CĨ %[.R´RËJ
&CŎ %YÈMÊZ
&Cű wh
&D' #S%W-R9R@U¸R
&D( /N>TrU¶W
&D+ %T<T@TBMETWRXM¸R
&D- %S'L3K4R5N>SrT¬RÈSËS
&D. 'S)M-U2SERMR·R»R½R
&D/ rN¶W½S
&D1 4RFRM[´SËY
&D2 >[BTW]XM
&D3 )S0N@T¥S
&D5 EY³R
&D7 )W*N5LËG
&D8 >VMKrV¬UÈW
&D: #T'H0T1R3N8WRM}J¥R°RÉZ
&D< #N4R8S>R¢dµR¸S
&D? %T0N4RµR¸RÈW
&DA #R%R'L8T9WËL
&DE -R2R@Y»W
&DF <R>J?N@YMK½U
&DI 0S}N¥bªL
&DN 2Y@RLS½R
&DQ #X'L*S+T<S>N
&DU <W>K@VMU
&DX #M8eÈRÊN
&D[ )Z5NKU½S
&De <ZBTFRKSMG³N¹RÈXËG
&Dg EUWWÉZËN
&Dy )R0S9RBS³N´]ÁE
&D¤ 2]µRËN
&D³ %RMSkLËV
&DÃ 8k9RºNÊM
&DÕ #Y'TºJËV
&Då %L,M-X@NMa¬M¹M
&Dç ,G-_´M
&Dñ %]0M1S
&Dø EVMW¢S¹XÈT
&DĂ <U?NAKBJ
&E' -R@SKRµRº[½R¿U
&E( CLdUsU~N¬R»R¼N½U
&E+ -S8T<N@UKR®R·RºYÆM
&E- #R%L9R³U¶J¿ZÅNÆZ
&E/ ³X·W»TÆZ
&E1 ;ZsS´UÊSËS
&E3 'T-S0G1U<K>JGCKWLNMT»S½S
&E5 #L8V@R«Sº]
&E? +M>NKS°S
&EB CKKRLTQR«X·N¿SÆNËV
&EG ¶]ÆUËX
&EI 1TdT«U°R
&EM @RQU³_´GËN
&EN 0H1TKVLJ³]´S¸U
&EQ *h³MËS
&EU @WKXËS
&EX 'V8V;d
&E[ 'T)U8[KS·V½[
&Ee cSdZªK¿M
&Er KS·R»X¼KÆT
&Ey )R³X´VÁKËI
&E| 'WMUÆN
&E¤ 2]µR
&E¥ 3L¿RÂNÆKËX
&Eª %S'SANKRLU¯R¿TÆM
&E² %N·T»[¼JÆR
&Eµ ;e
&Eķ (L³kËL
&Eŀ ,g-A
&EŜ ´UÆVËN
&Eų (NµJ½_ÂJÆ[ËR
&F' <UKX©R¬TÈRÊV
&F( 8NDScNvS¶UÅSÈY
&F+ )R2S8MvSÈMËN
&F- +U>N@SEMqZwR¢N§N¶XÅKÊSËL
&F/ 8LDN³R¶X¿TÅNÈF
&F1 )U7R<T¬M³R´N¶V¸R½RÃN
&F3 )W7R9N@T®R
&F5 'L)T,N2R8M<RDN¨R©N¬S½R
&F8 >LBVDZuSÈXËK
&F: #M%L(S7YqJ¬X®S¶R¿X
&F? -RARÊV
&FB )R7U>U@SBNJNuR{N¶U
&FI %L(N}S~R
&FL (R<W@N{U|U~R£T¤T¦U§S©T
&FM %Y'N7V|R~S¬S¿T
&FN -R<WDLKS¬M³R»M
&FQ (S)g<Y>L}M
&FU @ZKYÊN
&FX )f7U¥NÈMÊT
&FY +R<SMV{S¤S¥R§T¬V
&FZ pZqS»L
&F_ (Z)a
&Fq )a/I2YKV³N½R
&Fr @MKZ{N¶R»ZËM
&Fw p_¶SÊM
&F| %Y)V}M¢R©V¬V
&F¤ /M2j
&F¦ <X@RBSKXLL
&F« 'Y*MDN
&F´ )_¬Z³U
&F¾ :K;K»L¼c
&FÅ )_³W
&F÷ ³J¼a
&G' 3RcTrRwS
&G- 4NIR¥M²SÄSÈR
&G/ ÄT
&G1 4U5UlSÈM
&GB ARQRYTZRrSwR¢M±U
&GL <LMNXRbRmRuSvT¶NËN
&GQ #K%Y3U4TÈNËK
&GZ /NASCUENoRyS¢K³N
&Gl uR
&Gt 8METFR
&G§ WVXV³N
&G® wS
&GÝ H]RSoS
&H# *R2RJRKUXWvLzV{J
&H% #T>RXTvLwJyR¶SÉT
&H' #T%S0TrR¨S¬X°NÊRËR
&H( %R?L@SWTbScSrWÈX
&H) *NWUcRuS¨R©R
&H* %V;UJRcT¶TÉKËT
&H+ )T2TBNHMbRcRtRyR¬SÈNÊSËJ
&H, 9R@VWT¶LËU
&H- LRcTqLtS¢L¬R³V¶RÀRÆF
&H. #W%U)R2S;R<M?J@SFUKTLNbSdS³NºRÈX
&H/ 2S³T¶RÀSÂN
&H0 ºSÄUÆTÊS
&H1 4RLSWXYNbT}NÈI
&H2 VSWRYVaR£T
&H3 @SdTyR¬S°TÊYËI
&H5 'N)T2S;S?MWTb[rMuN³M¶T
&H6 )RWSfSµSÈ[
&H7 #V(M)R*W4R©S¶UÂKÊK
&H8 4RcVr_tMÈJËN
&H: aV¬dËM
&H; 0RLSbUfR}N¬T¶TÀKÄS
&H< #S9N;R>UJNLUuS¶R
&H> sNÈNÊVËR
&H? *UJNLSfS°Z³N¸N
&HA >RHSÀRÁNÉTËS
&HB %TcSdSuMyS³RËM
&HD 8M9U³MËN
&HE %T'N³]·M»MÆU
&HF 2U>R@SKULL³T½X
&HG dTfRrTvNyTÄ]
&HI %L0S¨WªX°VËN
&HL %e9[ÇNÈGËS
&HN >SbR³N´NÊWËL
&HO >SÈIÉWËS
&HT ?NbWcSfZËR
&HX 9U;TLVÂK
&HY *U;Y{N¼U
&H[ #R%UºRËI
&H] tR
&H_ *]0W
&Ha ;[dY
&Hb >MVSWR¶NÈSËS
&Hd WUyWËT
&Hg %RWRYNfWÁNËL
&Hi @T£T°RÀVÊSËT
&Hm *NbS°T³X¶UËV
&Ho 'NJSLa{M¶VÊI
&Hv )V?L³X
&Hx >Sb[cSdWÀH
&H¤ 2_BK
&H§ WUrX
&H¬ %TbRrS½Z
&H³ >RcY¬S½RËJ
&H´ %a)L¨Z¬U°K³UËH
&H½ ÄUÅIÈ[ËS
&HÃ 9X;VËN
&HÜ %a?JMNvNÇNËK
&Hë rL£U
&Hì #N9a;NºUÉM
&Hï wMÉbËI
&Hò V]
&HŅ %NbV
&I' 0U|U}R¥X§SªR«Z
&I/ ½J
&I1 §S
&IB 3R«]ÈN
&IL }R§R¨U
&IM %N}T~T£R¤T¯U
&IY 1S}S§W¨Y
&IZ ¢m
&I_ .N0U|K}]
&Is )M@X¢L¥G¨_ªF«V½M
&IƘ ~]
&J% UT[R]S
&J' ÈT
&J( (RCRÂSÈR
&J) CRyS©UÊV
&J* %RÊR
&J+ 9LDS¥RÊR
&J, %L)R.RgRËR
&J- <RZSaNdRuRµN
&J. ¿RÃUÊV
&J/ ·R
&J0 %ELUVR±T·R¹YºR»TËR
&J1 4Z]RxR
&J2 %JOMUS]RgRhToRsR
&J3 %R6R
&J4 %X_R¿R
&J5 <R¢R¼N
&J6 OTsRuS£R³RÄSÊM
&J7 'L.S/L2V|R©RÂT
&J8 %HSSeSjRlRÈS
&J9 %MRSeRfTgRhUiT®RÈS
&J: %W3M:S<RNRfSqRsS{K}L©T
&J; #R4LARISQR[UaRvRySËR
&J< iS¢T£S¦UËU
&J> %R)U?SERONRSZS°SËN
&J? 7R<Y>MuR©S¯R°T¶N
&JA %R9SFSOSURºV»NÁRÆU
&JB %S6UtR
&JC %W4KqRrRtRuR¬W°LÈT
&JD %W-S>R@RES°SµM¹V½U¾M
&JE -U8R@SDNKR«T¸SËR
&JF -T7R9M@RKR|U~R§U»RÈV
&JG %GBTDSHRORQT[R_TrRwTyR±U
&JH *R;T>LWTbTwN£R¬U°RÉVÊS
&JI %E0T~T¤R¥S§T¨RªS«S¯T°R
&JK %H2R>RIRJUQSuRwR£R¥R½U¾SËJ
&JL 4M<SCRuTwTxS|R¥S§S±MÈTËN
&JM %SNU~R®V¯T°T
&JN (SDRISYRpRuR´N¸T½S
&JO %R4R<RARISJVcMÅSÆNÉSËS
&JP <]AMtUËN
&JQ %W+S-R.S0T4JdNzN}S
&JR %SDSMRZSvSÈW
&JT #U%K]RfSlT©KÈRËT
&JV %F6Z|T¢S¤T¥SÊS
&JW 4YERISJRSToSvMzS¶R
&JX %T7T;T|RËS
&JY %G(S+S;TLW|T¤R§U¾S
&JZ #N%IARCTpXqT¢W
&J[ %S,S5R³N·R¾S
&J_ %I'U)V+R0V©T
&Ja %M)M,T.R;TJR«X¬N¼TÊL
&Jb 'N)R9S@RwT¤S
&Je )R>SONVRdSsRÅTÉRËT
&Jg %THROSYRoVËS
&Jk %N4T6T<RRSdS{S~T¤U¬S
&Jq #M%I,T.L/V0R:RYSbT~M¥R¯UÃS
&Ju )S.V0S6N8R}NªU¬X°T
&J£ 'S4XcMÈUËR
&Jª 4R<M>NER]TbRtVÅLËM
&J¬ 2R:R?UVR_R¼T½N¾S
&J³ #N%R)S*M,N-S4T6M:MCTkRyR¨N©S¬T¯MËN
&J´ %Z9S?RORSRbSfT
&J» /U4SMN¤T
&JÞ /RËV
&K' 0R<T¤S¬T³M»R½S
&K( %N;T<RJNuV¥R¬R¾SÂM
&K+ 'HyRzR³TÈNËV
&K- 1R:KJNoU}S«S³R¾SÃNÈM
&K. YR½R¾SÀS
&K/ 0R8R:L;RJMªR³R»TÂJÅR
&K3 0RYR½S
&K5 )RQR«S³R¾UÂN
&K7 )V2U8Y9W|ZËM
&K< NRORaRvN¤R¥b»RÃM
&K? 0R2SLS¬S»R
&KA 1U3SBRQUTSURWRXR[S_RaRvNzS½N
&KB .SGRPRQRWRxS¢M
&KD >T½SËe
&KE 9U³M·N½f
&KF 2X»I¼Z½VËN
&KG 8NQSYTuSxR
&KL uSwYxRÀM
&KN 9RHNoR{R½YÂM
&KO 8R9RHKo[zT§R
&KX 8W9W:T;V
&KY (N;Y¬W»J¾U
&KZ AUyS¢VËU
&K[ ¥S½U¾X
&Ka ;XTLcT»J¾fËL
&Ke ;VFSLTuR§R»N¼RÈNËS
&Kh <WFR{S|R}R~R£T¤UÅR
&Kl AXzR¥WËN
&Km .[0R9VJbµN
&Ko ;MKHLd{Y³N»J
&Kq YT¥Xªc¬M½L
&Ks .L2_ÂMËV
&Kt 8K9NEXOWoLxW
&Kv .K2Z³K»H¼Y½RËM
&K¤ .R
&K« 'NBMDSFSGVËU
&K´ ASERHTPRXR[RaSzS¬S³MÂN
&Kº )X:V;V>S³K
&K¾ ;ULS¨N»d¾M
&K÷ LT³U»Z
&KĂ <M>SBZGS
&Kď FTORTRUSXRaSzR
&L' %STSuTvU©Z¬W±M
&L/ %R1NMSaRhN¦R©SÀSËW
&LB TSjRpNuRvVxS©N¬S
&LZ ofvMyZ
&M' %UQT®S¯X°VÈJÉTËU
&M/ 6N¯R¿UÆMËM
&M_ 'h
&Mr ¥s
&MŮ °]
&N' <RKV©S½SÈMÊS
&N( ÉM
&N- 9WKTLMNRWU¢R¿VÂNÅH
&N/ ÉMËN
&N1 #RWR_NfRlSuRyMzR}R¥T»SËN
&N2 >NRRWSXS]RaYtKwLËL
&N3 'RARLRXR{N¥R¦R
&N8 ERHSXNaNgRmRoNrS¢R
&NB QRYS{S¥S©R«R
&NG <L
&NI 1T£RªR«T¬R
&NM TK¥UËW
&NU ARKY{RËN
&NY ;S<VMS¨S¼SÀM
&NZ ARuNyS¢T¥M»X
&Nª >NCNKSLRXb¦R»R
&N³ bZ
&NÁ >HWbXKËS
&NÄ #N<U>LMRËW
&Nþ %L3R5NORVRXU]RbLwSyR
&O' <W>REKJSËR
&O( eR²T¾SËS
&O+ #RÊK
&O- <UOSaNeRfSiSlMmRÈN
&O. 1RCS²T´M
&O/ *N;R¥S¾UÅVÇWËN
&O1 )U4ROMXScTlRoTzSÈNÉKËV
&O2 OZoU¢S
&O3 #S>K{S±R¾SËS
&O5 #R?R¼S¾U
&O7 #S)R9UÈN
&O8 5RDUENGRISJUOVdNeTmRÈN
&O: #U%U<L>S
&O< ARBREMNSQRfRwR«NµL¼RÊLËM
&O? BRENoRrM²TµM¼RÊN
&OA ASCVOVzS¥R³NºMÆNÇSËR
&OB *L±R²R
&OD -T9T¸R»R½NÈU
&OE -TsT³R¶N½]
&OF %NARDSvS©S¬N½V¾NÈM
&OG <NARISoTyS
&OL (RCYDRHVyT
&ON IRORXWtN~R¥S»RËU
&OY #K%S*T1T<R¬MËX
&O[ %R(RuR»R½T¾V
&Oa #S;SANoR}NËW
&Od 9S>REROUvR
&Oe 7TGROSVNvNyS±N»SÈXËL
&Og #UoW¢U
&Oh >WJW¥TÈNËI
&Ov JX³R½TËY
&Oz >N@SASoSxNÊN
&O| <XGRcSvNyR}N©S¬NËL
&O© JVoS¢T
&Oª *LMRXV¨MË]
&O´ %M<XJVbSfNzTËM
&Oµ @SoZ¼MÊN
&OÀ <V>U¦R½NËL
&OÁ ANCT_SvTzN°NÀNÈJËU
&OÉ CYoVvR
&P# #K'MGMLNTM_ItR¥M¯MËT
&P% >U?IBMRMlSsRvMËU
&P' <VÁMÉU
&P( WRÈT
&P) #T'MtTxN´N¸KËT
&P* <UTM_MËV
&P+ <VÈZ
&P, 9M<NÈX
&P- BHÊTËT
&P. (L<T>SsYÈS
&P/ #R<StTÁNËR
&P1 >VWSËR
&P3 <V>W
&P4 9M>UcSt]ÉN
&P5 <T>WtTÁM
&P6 #N'N<SINWRcVsT
&P8 >WBMcNsW©N¯NÊdËK
&P9 >cATBS
&P: <NtS{NÈMËe
&P< <K>SRMtRÉZ
&P> <WBTÈRËL
&P? <]aL¥LÉV
&P@ <SaNÊR
&PB <S>UsZtRËN
&PC ¢N¨N´NÈ_ËR
&PD (HAJBJÈMËS
&PF (N<Y~N´NÈ[ËI
&PL %SGSMMÈIËc
&PN %S<T>XFSWUcS
&PS lWta±KÈL
&PT >McTlUËR
&PU <W>VËK
&PV >N±MÈdË[
&PW 9M<V>S
&PX #f%[7N>MÈN
&P] >SWUrM
&Pd <Y?NARGS
&Ph >d¢M
&Pk >]s[
&Ps >KcMÈJËi
&Pu >JtWxM¯KË_
&Pv <T>SWSËI
&Pw HLtXÈe
&P| (L<]>NLNÈRËV
&P¨ >RcTÈS
&Pª <U>RLNXNtS{N¢MÈWËI
&P« <Y>ZBNÈN
&PÀ <Z>GARbNc]
&PÄ >TGNcM©M
&PÉ Èi
&PÊ >baDÉNËT
&PÙ >XGNÁN
&PÛ >[
&Pß >LÈcËc
&Pã (H>WGMËV
&PĂ <T
&Pč <M>HWUbNc]ËK
&PĻ >NRLÉbË]
&Pő tVËJ
&Pŷ <W>Jt[ÊIËI
&Q' %]+S,WZNkNÁLËU
&Q/ #T'R,R|N}SÀLÂL
&QB 'R3V8R~M¥N
&QL #V%]4N|M®NÀNËI
&QY %R(S*_+J3N§M¼N
&Q_ .N7N}_©W
&Qq #X,U-R¯M´N
&Qô %S(_
&R% uR
&R' [R
&R( JRaRyR
&R) JTÃT
&R+ 9SaSqN
&R, %N>RETOLdR¥L¯TÅVÉLËT
&R- QRaRdR¥N
&R. 3SxRÁRÃRÈT
&R/ pNºSÀ]ÆR
&R0 ARcRsRºR
&R1 4S>UvS¶R
&R2 BRsRwRÈS
&R3 'R+T3T6R[S¯K°Y½SÀN
&R5 :R>S?SnS~S«R·M»R
&R6 (R<MCRISÄRÇT
&R7 %T3U4S9M:X
&R8 AMISeRoTÈS
&R: %W(R,RfRwNÈU
&R< *R;NHS©RÂR
&R? %R*R;N@NDRHRORVRtT
&RA %S3R8LAUCRORaSÂU
&RB 3TGRQSbSrT}R«R
&RD #S%S'RAR³J´T
&RF +N2RuT§T»RÈSËV
&RG [RËT
&RK PRwR»R
&RL 9MXNaMmTxSÀW
&RM %RTK_R°Z³S´N
&RN /N0S7N8R<S>RBRXM«S´SµR¾R
&RO >TJSOS[RoSuSyRÈM
&RT %R'M]VfRlT
&RU *L<R?SARHTKRÀKËM
&Rb +R/R?T¨R«RÈS
&Rd ESTLvR}RËS
&Re /R:TMVhR|R¨NÀSÈN
&Rg #R3RQRXSzR
&Rh DWLSsR¤RÅSÈTÊNËL
&Rk 4RuR¤S§RÊT
&Rl 'NARSM
&Rn /LMTuRËU
&Rq 1TYR¨MÃY
&Rt EUOWxS
&Rx ONPSZS
&Ry %R;RCRWTXU¤RËM
&R~ <SuMyT
&S# 'N(K+TeRlR±TÈR
&S% 7R8MC[YUlS¦SÈNËM
&S' %R<S¦UÊUËT
&S( (T+RCRELINWNtRwTÈY
&S) 7S8S9SANCTlUwN{N¥K¦R
&S* %S(R8R<UBRlUwR¦UÊSËR
&S+ +R7X<SETMNkStV¦R
&S, 'T+W.K8K9KEWfUlU
&S- aNfXlTm[wRËR
&S. 8MeRkR¦R¿GÊcËU
&S/ (S+R7T8R9JtSwT¸NÈHËS
&S0 eTfRÈc
&S1 %SCSWNYWiU¦S®NÈV
&S2 BRDLGTYYgUiXÈd
&S3 %W7[@SfR¦TËM
&S4 7S8S9M<TENbWwT
&S5 %S(S+N7R9LEaMMtS
&S6 'N+SYSËV
&S7 %R+].N7V8K9K|M
&S9 YTbLfd¦YÈLËM
&S: 7X<RwM±KÈRÉXÊT
&S; bW¦V®NÈL
&S< %R<SONeSfXlUÈJÊJ
&S> 9LEVGRtS±UÈU
&S? %N+R7T<RmT
&S@ 'L7UCSGR¥M±RÈRËS
&SD %T@UMMÈT
&SF 7Y<RBR¸NËW
&SH %SYUfRtW£NËN
&SN (TC[
&SQ #N%V'W+W.J6NZMmLÈLËJ
&SR (S9StW
&ST YUfXlSÈNËW
&SX 7Z9S
&SY (_+]tM
&S] tc£M
&Sg ONYSbRfVmV
&Su 7YrNtYwNÉVËL
&Sz 'J±_ÈIÊSËU
&S| lWrR±aÈLËM
&S} 7V8L<SCRaMfUmSÊN
&S~ <cBUGSML{NÈL
&S¦ <_@RARBSËJ
&S© WMYV
&S³ CSWMkYËN
&SÃ %U*M7U
&SÓ rRtY±LËN
&SØ >]ÊZ
&Sò ta
&Sù %bËM
&Sė (KANtXÈKËR
&Sť 'S+K.KÈX
&Sƕ (MÈd
&T% 8M9LHLTWXH]WaMb]cSiNrNwIÈR
&T' *H+R1RTWVT]WzNÂWÈR
&T( 3U6GQWaIeZmUnRzKÀLÊT
&T) #N+T0S3G5L<HCMFMRUYTbRlR§N«N
&T+ #N%S+V<NMTQTaNbRcRnR§HÉTÊRËT
&T, 0R3WUV¬]ÂL
&T- 6MELQKUNVVXMZIeTfUiT£M¬R®N
&T. 0R3UJMYR]UaLbSfRhR±NÂS
&T/ %NUSWReSfTiR¬T²N
&T0 TS¿NÈMÊRËS
&T1 3TMSYSgShSlUÃKÈMÊR
&T2 VUYVgVhRlW£JÂNÈH
&T3 #S%R0S3RRR]TgR«NÈVËN
&T5 #R%N+RTTVNYTbWnWpNzM
&T6 #LRSzL¬RËT
&T7 #Y%R'HBM
&T8 3Y6MELaHiYmXoLÂKÈTËT
&T: #U'J+U0R§I¬SÈV
&T? %R0STRVWbRnS¬UÈNËN
&TA 1RVX]XbXÂN
&TB +R0STR]RaMfSiRmRpM«NÈV
&TD #aWU
&TE #KQVµKËY
&TG %X3RRSURYR]ScReSfTgSiS
&TL CLT]ËT
&TO #L%S3SQTVSbVzKËR
&TQ #S'K+XÉUËW
&TY +[§I¨K±JËb
&Tb TLiMnX
&Te %SRSYMbSnRËV
&Tg VSWTYWbVfSÉM
&Tt EKoMÈd
&Tz YX
&T© Y_
&T´ XMb]fg¬SÂMËJ
&TÁ zMÂNÈJËc
&TÝ HJ]]uM®NÊU
&Tæ %U3WxNzMÂZ
&Tĺ 0[1GÈMËR
&U' *L<Z>S{U¨NÊR
&U- )N>TARBNMScSyS©NÆMË]
&U/ )M@SARMTËN
&U1 HUMRuHyTÈR
&UB FSHRyS{[
&UG @VATFRGTHSyR³M
&UL FRHSuKvNyV
&UM <NHLMjËU
&UX %N:I;L<L?M@NKVLZ
&UY LcMh¼N
&Ul A]ya
&Uq HJ{b
&Us @bKSLN
&Uw <Y@LÈSÊ]
&U´ ?hASyS
&V# 4S6XsM~T£SÊR
&V% #N4TDTJMSLXM[SjVuV~V¥N¦U§R
&V' 6T|R¢R§R©fÊU
&V( 6WDRPL[R~R¨S¶SÆM
&V) #R'N0SDMXS[RhL{S©VËS
&V* ~R¢R±TÈSËS
&V+ 0S1NDTVNXNhN~S§R
&V, 1NDKMN|LÈVÉSËW
&V- %RDYXN[R¢S¦R±M
&V. ~T£S¤T¥R§UËS
&V/ {R}R£T¥T¦S
&V1 #N6SDVjT¥R
&V2 XMj[
&V3 PLVM|S~T£R¤R¥R§S©U
&V4 DLUKVMuT~T£R¦R§S©S±SÉUËW
&V5 DWXNhL¤V¦RÉN
&V6 DWVN{S~R¢S¤N§S¶VËL
&V7 %Y4V<N|i©M
&V8 DR[V¤XÈM
&V9 4ShN{T~X¦eÈNÉT
&V; #MRMVM[U|R~S¦R§R©T¶S
&V< VN|S¢V£S¤R¦RÊUËM
&V> 1NhM}T~R¤R©T
&V? 0R>NVN~S£RÈNÊY
&V@ 6R<SuR|W¢R¤U¥V§T
&VH ¨S©IÉLËa
&VI >M|R£S¥S§V©NËN
&VN £V§T©UËN
&VX |gÊU
&VZ #X¢h©N
&V] XNjSsH~X£X©K
&V_ 1L}_
&Vm 0U7N¨ZËL
&Vn uT{K±EÈ_ËY
&Vo <UJN{a
&Vx [Y~_©K
&V} #SDRRN}S¢S¤V¥R¦T©S
&V§ Éj
&V° hN¤X©S¶S
&V» #a4R|X¢MÈM
&VÌ ULVM~jÉK
&VÒ (KÉRËY
&VĜ ¥V
&Vğ <N¦X©NÉT
&Vĸ 0XËK
&VŐ |U}X
&Vŝ ¢Z¥L©N
&W# >SARBSvNwSzW¶R¼N
&W% #T9W:N;KIRRMcRvRwRyR¥Y¹LÉZ
&W' 'N4S5S<N>TASBTcU¥T¿TÈMËR
&W( 4N5T>TDYHYIVWT¶S
&W) 3VAVDKETvMzT
&W* 8N9T>SCMFV¥S¿S
&W+ >VESzU
&W, 'S9WIRJRcTpY¨KÅTÈL
&W- BWJRNRWSwT¿S
&W. *L3S<RDRFRwR¶RÅS
&W/ #R4UNSuR¥R¨SªR½S¿SÅMÇM
&W0 BRFTJWwU¶R¹NÅWÈLÊM
&W1 4V5S>RBSFTHVWRcRËM
&W2 BZEaOKkLoSwRÈYÉRËM
&W3 <S>RMUªS
&W5 #T>RE[pTªR¶U¹N
&W6 4L5SATDUNd
&W8 5V>YEUIZJWwVÉX
&W; ESoWyVËM
&W< LNNXoRvSÉM
&W> >TARBTEU¶RÉNËX
&W? BRDRwUËU
&W@ #SASDRISNRoYvR
&WA :NHSwS¥X¹LÂNÈVÉRËT
&WB >S?NATHSJTyN¶S
&WG >RARBTERFScRuV
&WK BYJUNVuUwN½M
&WL >RFSWTuTvSyK
&WM >SJNNR°X
&WO <S>RAUIUoUvR
&WR <SBSXM¥R³LËS
&W] >ZWRXIrN
&Wa cczNÉNËK
&Wd CNDbEXMYËK
&We 0N>YDLHVpXvMzR¨N
&Wg BNE]WNoWËL
&Wh FVJa
&Wi 5T>TESXLoSpTrN¨K´N½SÅRÈJ
&Wm #X°S¿NÂMËT
&Wn %N>WBV¿U
&Wt EdFTOL
&Ww HNNevM{N
&W~ BTENHVIYMN¨MÈN
&W¦ 4NBTHWIW
&W© WNYNoZËM
&W± >TWUXLpXÈNËM
&Wá Eb
&WĂ <T>R
&WĐ EZ
&WĔ DZ
&WŖ #U½RÉX
&X' #W%T7R8V9TÊ[
&X/ #R)R7R8R
&XQ #Y)J*S´NËM
&XY *U;e{L
&Xq 7d:Y
&Xr 8N9M;LLU·V¸X
&Xs :gKWÈT
&Y' (WL]¬b
&Yr ;MLZ{J¼d
&YÃ ;h
&Z' CTp[q[yR
&Z/ *NpUqT
&[' %Y2Y4_6N½RÃT
&[( 4[¼N½W¾W
&[+ 4R·WÃR
&[- %T,R4Y]N½SÂNÃRÆL
&[/ ·U¼WÃRËU
&[3 #S%T6LÈS
&[5 #R´R¾]ÃT
&[8 4Y5UÈM
&[? KSÃHËV
&[F ½l
&[N 'S)N.R6N;S»X½]
&[X #Z8U
&[Y %R9M;U¾j
&[q #S%N,T.S¥Z½Z
&[r ;N·R»R
&[v ³L´d½c
&[| (Z.Z
&[² »S
&[Í #Z%Z6LOLËM
&[ñ +X¼R¾X
&]# 8MVRzL£T
&]% 7L8MXVsVzNÊM
&]' >SWWfUjTrTzN~WËN
&]( WZrUsXtR~R
&]) jR£V
&]* VRWUjSrR~T£dÈMËT
&]+ <NfStS~T£U
&], UNWWfRjTrU
&]- >Rf_
&]. fS~T
&]/ >ScRpMtU~S
&]0 XW
&]1 XafUrNtL£S
&]2 WVjTsU
&]3 >W£U
&]5 VRfd
&]6 fR~R£SËS
&]8 VVjUrXsXÈM
&]: >UfUtbËT
&]; VXX_fYtM
&]> VSWZfV
&]B VSXY£T
&]D <RBNrRÆNËW
&]G >KVYXXfRrS
&]I XN£j
&]L >JXZjS£X
&]N VSWS
&]O >RzN
&]R VSXVrT
&]h >aXK£ZËL
&]i XKrk
&]k VRXSsI~T£Z
&]± /M>aWX
&]³ CKWb£R³G
&]º >fWUXLtM
&]Á /IWdXMtNËU
&]Ì JNVf
&]Ñ WSXa
&]ë oS£Y
&]î 8NXLsb£TËW
&]č >KWUXMfRr[
&]Ż XX
&_' %J(S0V1R©ZÊT
&_Y *]+R1W§I
&a' #T)LcRiM©VÈYÉWÊT
&a( *R9U;RcX{R©R«S¶T½N
&a+ *ScR©SÈJÊY
&a- *N;S?UDNcRiL{K«S¶U½N¾RÈR
&a. %S/S©UÊVËS
&a/ ?SdU©S¾RÃSËZ
&a1 #S,T;McToVuN©R«S¾SËM
&a3 #N;S<NLRcR«XÈNÊT
&a5 ;V?U«T¾S
&a7 *i.U
&a< cRÊRËY
&a? cS{R½N¾UÊZ
&aF ¬TÊd
&aI 0TcK«m
&aN ?RcT{N©R«R¾RÈKÉNÊU
&aU <R?aL]
&aX #W*R;]LT{H
&ar L]¼cÈM
&ax ANcZdSoSÉg
&a¤ /d
&a¯ cKÉXËY
&a² ¼_
&a½ ÊaË_
&aÃ ;o
&aå ,T/S0Y1MVM¥S«M¬RÈSÊN
&aç ,]
&aĆ #cJM©RÈS
&aĘ ¼]¾c
&aĪ 8NTJXT_McX¯M
&b' <RORcXuR|R¨RÈT
&b( DYuV¶V
&b+ #RÈSÊT
&b- <SDSENJMnU¯R±R¶R
&b. MRZRÈR
&b/ #R,R<R¶bÅV
&b1 #U>WVJnY¢SÈY
&b2 VVnTwR¢T
&b3 MRoSÊUË[
&b5 <SMRWTcRnV¶V
&b7 )W,U|RÂNÈRËS
&b8 ENIMSSgToWuLÈTÊLËM
&b< #M,SKRYRnRsRwR¶U
&b? ,R>TKUuRwR¼L
&bA <N]SwLÈXÊLËU
&bB bZoR
&bE sXµR¶HË_
&bG SRcSnSoT¶U
&bL uYwZ¶N
&bN ,S¢SÈb
&bO #S>GBNoU¢RËT
&bQ #T%W(T
&bU <_M_
&bZ AN¢XÈT
&bv )]<M>YKX
&bz RSYUuN¢SÁNÈM
&b© JMOWVRWWoW
&b¯ ±RÈcËN
&bÖ bNoWsW
&bò V_nT
&bŨ nWÈL
&c# %RBRqRwW¾M
&c% 0UBRCSHTRLwSxS
&c' wRyRÊVËS
&c( 0RCS¿RÂNÊRËN
&c) uTwTxR{J
&c* 0R4SATRLbNuVwRxS
&c+ *J<SBS
&c, WVqTvR
&c- RKwR¿WÈRËU
&c. BRqRwS¶N¿Y
&c/ >S¿TËU
&c0 BSCRGS¿RÅNËR
&c1 >RAWBSCRFRGRuSxRËK
&c2 AWB[G]wSÈR
&c3 %S<T@RHR
&c4 <TJM¿VÊU
&c5 %T<RARWS±N
&c6 %RBUCTOLyS¿T
&c8 4SBUMLRLwR
&c9 <LAUHSWR®W
&c: <ZWSqU{J®SËX
&c; @NHVxRÈS
&c< OMkMÉMËY
&c> %R0K8NBU
&c? BTOMWSËV
&c@ *MGRyU
&cB @RGRuTvNwR
&cC ?NwSÊNËL
&cE <K@[¿SÊUËK
&cF *L<WBSuV
&cG BUHRuSwS
&cH %W4RWRuSyN©SËJ
&cK 0U8NB[wU¾N
&cL vR
&cN <RCWwR
&cO (MBVCSON±N
&cS %RCaWMËK
&cT 0S<IWTËc
&cU <V?JyT
&cW %LBXvT
&cZ <NATqYËM
&cb w[ËN
&cd <SGSyR¶L
&cf HYWTvR¶N
&cl <LuTyT
&cn @SATCTFRGTWSwM
&co <a?J{K
&c¥ <NqU¿UËN
&c§ WW
&c© B]UNËL
&c® wc
&c³ CRvVwSyK
&c¼ uTvSwSËL
&cÀ <WAR
&cÈ vU
&cË uYvS
&cÐ <JNMqV¿XËK
&cÖ <MA[
&d' <W@RGR§SÈIËS
&d( )RERJMÊV
&d+ ERqR
&d- %N?SCRDSOT¶NÈLÊR
&d. %R<S>L?RCSDUHRÊS
&d/ ;N<R?R@RqR{R¢SËV
&d1 GRMXWSÅN
&d2 <LEYGcOWWVÈK
&d3 ;N<S@T|R¨N
&d5 ?_EXWR´T
&d< DRWR¶MÊN
&d? )R<V?N@RGRWRvRÈMÊR
&dA C[OkÁNËJ
&dB %NCT{V
&dD @[EVMM
&dE @_CM
&dF 'T)R<RMNqS}R£U§UÊNËN
&dG CTDTMMWRySËM
&dL <N>NGTWSyTÈN
&dM @STK_GaIËc
&dN <Z@R
&dZ .SOMoXqR
&de ?NGTMXyTÂL
&dh %VD[ËN
&d| 'N.UGRySÈM
&d§ >WWSXNsNtK
&dÄ %L>IMUvIy_ËT
&dÍ <L?fJMMSyS
&dø <SEWMNOaËL
&dĒ DhËG
&dĚ <RHXvRyVÈM
&e' ¯T³RÁS
&e( *S;RHRcRxMÅRÈU
&e+ %R'R(N*S7S>TKMLUpR¥NµR»RËK
&e- *UVNnR±R´SÅR
&e/ %S'S7RMRVTsM¶NËR
&e1 :RHRSNdVlTnSwNzU
&e2 ARBUOUVTXNlSnSsW£R
&e3 GMLWMWSNsS¢R¤R©K
&e5 *R7RLScRpU¨K¯SµSÈU
&e8 4RERHTPRQNTSeRgRhRiSnTxTÈH
&e: 7Y<LsU¬S®MËU
&eB 7NHSTRbRcRsSvR{S}R¢SÆNÈN
&eG 4SHSMNQNVSXRiSyR
&eL %ZM[SL®NËM
&eN 4T>RQNiS¢R·R»S½N
&eU <W@SHRKS¨NÈLËM
&eX %M)X8S;V
&eY %X9KLV¬M
&eÍ GSJMMaSHpZyS¨NÀMÈN
&f# CTHSMRpT
&f% <IA]HUÊU
&f' <YCSHSWRzU¶MÈKËS
&f( #MBLWTpRzNÊWËR
&f) <VARBNWS
&f* <WCRÃJÊSËY
&f+ ASWSzR
&f, WVxNËR
&f- <RASBLoSzT
&f. <V@RASCRpR¶L
&f/ <U@TASMRpT¢N¨N²N³N¶LÀMËZ
&f0 BRCR±NÊSËU
&f1 FTMWWTXLzT
&f2 ASBUo[wV
&f3 <[@SWRvNyR´L¶NËJ
&f5 @UBSCSWU³N
&f6 >UuNÊR
&f; <b>KHZyU¶NÈI
&f> @RBMWaoSËK
&f? WUËW
&fA 8NAUCWHSÁLËM
&fB ASCToSpR
&fG <XBKCSWS
&fH >MHSWV
&fL <LwV
&fN <XBLpSvR¢NÊN
&fO @RAWBKxNzMÊK
&fT <MBLCFWWYMzN±MÊTËT
&fU )L@_pLËL
&f] >NWdXLrN
&fd <K>WCRWN
&fl CYuHyTËL
&fo @]pL
&fv @ZWT³NÈN
&fz @dAUuNvNxLyNÊMËR
&f± pZ
&f³ 4NMSwTyV
&f¼ BLWVyS
&fÁ <N>SCZvNyWzJÀNÈNËY
&fÈ ybzW
&fÉ <LCiËS
&fË CiÃN
&fØ Ch
&fß @VCNpevJ¨JËN
&fä <HAVBLCTWR
&fŰ Cf
&g' %TEWcUmX¢SÈNÉNËV
&g- OSbRcUmUÈKËY
&g1 %M<MBSENOLYXoYqRuNÃN
&gB bUmR¢S¦L
&gG ORRSmT
&gL mVËk
&h' <U>V¥Y©UÈU
&h( #N>RrM}T¥TËK
&h+ >TDYWTsS~R§S¨V
&h- >SFRJSrK¥RÈTÊM
&h/ fNÃ]ÅZÈMËY
&h1 >]DZXK{SÈJ
&h3 *S}R¢U¦R
&h5 >[DW¥S´N»NÂNÈR
&h: #NsY}TÈYËR
&h? >U¥TÈS
&hB VM{V|W~V¢R¦W§T
&hG DUFRJ[LMsR
&hM >[_I¥X
&hY (N*RDLLS¨c¼N
&hZ ¢g
&h_ *U}f
&he *N<UDWFT¢Y
&hv JWÈY
&hw JNNW{NÈW
&hÊ >iaE
&hĔ DXLZ
&i# hT®S
&i% -NJRPRQRZR_S
&i' %RmR
&i( JRrZ
&i) #M,R/N8RHUKRWS{R¥R»SÈR
&i* %S>RCNpSÈRÊR
&i+ /RBT¤R§R©R¸RÈIÊS
&i, .R:LÈS
&i- >TJSÂRÄU
&i. LMOSvS¦R¸R¾TÃRÇSËN
&i/ 9RºS»NÀTÄRÇR
&i0 nR·U¹RºU»UÈRËR
&i1 5R?RFRYShUiWrMuMxRzVÈN
&i2 6RBSUSgUkRÈU
&i3 %S|S}T
&i5 ;R>T@NpV¤S°RµR»M¾V
&i6 VRWS_RmRrM¢S
&i7 'V(V,T.T9R|TÂVÈJ
&i8 5S>TQTeRlSrZ
&i: ,R.R/S1R8RKRrV¥R®RËR
&i< 3N5R6T<SeS|R¢R¤S®R¿SÄUÈR
&i> :R?SKSMNWS{N}S¤M¦R¨S°R¸R¹S
&i? :S@RPRoR¦R°T²SºRÉN
&iA #M8T9SXSxS¶NºUÁSÆRËS
&iB 7SfM{T|R}V¦R±V
&iD #N)N8V@TrT³R¶R·T¹U»L
&iE 'T)N-S®R³R´RµR·T¸RËR
&iG HRJS[S_RuSvR¶SÄTÈM
&iI 1S{V}R¢U£R¥U§RªT
&iL %RkSmUrLuUwR{S|R¤S¥S¦R©RÈL
&iN <R>KWRgRuT£T¨N´T¸S»R½U
&iT QSURVN]RbVgRhSiRÀN
&i[ %R'U)L+R,T4S·V¼K¾SÃN
&ib #N%M(S)R:RZSlLnRwS{R|S¢T¨R½RËM
&ih >XDTFSJS_MrI~SÈTËR
&iÆ )R0R9S;SUR_MbRiSxS¬R³R»RÀJÃI
&j% USZRyR¸RºR
&j' %VkRÈT
&j) 7SFSuM¯T
&j* ¥S¦TªS®SÈRÊTËU
&j+ #RRRyR¦R§V
&j, .SpSqSªS
&j- 3RERIRaMwS
&j. ?TLRMR¾RÃSÇR
&j/ ¶T¸S¹S½TÄRÇUÈS
&j0 RR¥RµW·U¹SºTÆRÊR
&j1 4U5R6U>SfNhRiTwR®R±RÈUËN
&j2 UUWSYRZRiRkT£R
&j3 }T½T
&j4 %U3T:R?SBSUTyR
&j5 %R*M:M@RET¾RÃS
&j6 5M6U<RARDSJKLRQRfRiNoRtL£R¨T¾RÄUÈL
&j7 +S,V2R4R8U|TÂR
&j8 5VZRaM
&j9 aNdRfUiSlRmVtN¦V
&j: ,S7TtR¬V¯R
&j; 3RDRHRNTVM[RuRvRyT¶SÈR
&j< #N3N?RNU|U¢SÄT
&j> /RRRWTaRqR¤SµT·RËN
&j? 'S2U<M?SARGNQR[RfRuM«R¸R¼R
&jA 8V9SAMOVSSXRwN¹TºR½NÁWÂMËT
&jB >RRRVNeR}T¢R¦S
&jC DRVMuUwTÀUÈU
&jD #S9T¢T¬R·UºR»U
&jE .M9R;TvM¬R®R·S»RËS
&jF <S>NMR{S¥S¨S¬T³S¶RÈSËJ
&jG <MASHRQRRRUS]RgRoRzUÄS
&jI 0W1T|R}L£S¤UªR«V°R
&jK .W2S9R<NBT}RªR»U¾MÈU
&jM 'NNR_S¤S¥R¬T®V¯T°UÈM
&jN 9S@NWN]S_SaSoSzR»U
&jO #T>SBRJTaNmNwM¥SËW
&jV PL{S|V~S¢S£T¥S¦X
&jY (S+R-S;TLR¦S§T¼VËT
&j[ %T4SKVLL¼S½TÈR
&je 7R9R>ULTMSOTSNdR©S
&jh JLLT}R¥R¨TÅYÈVËM
&j} *M0R;RaRdShRpNwR¢N¨R©R¬W¯S³RµS·R»S
&jÂ #L%R?S[R{R~R¥R¨R«S¬N¸R¿SËN
&jÆ *R2R9R:NARKROSVS_SyR¨R«R®RµR¼RÀMÃI
&k' 5RJM~UÈNÊ_ËU
&k( 3TPLVNd_|S¢S¶RÊV
&k+ 5NQRsM¥R©JËR
&k- 3N4R5S>WBNdWzS|S~R£R¥S
&k/ VLdRËS
&k3 %R4LaRsSuS~R§R®RÈN
&k5 #R;N<RVNsM|S~R¢R£RÈN
&k7 4d|c
&k? 4MuNzS|R}SÈKÊS
&kB 3N5TGRHRWRcSwT|T¥R¶R
&kG 4T5RaRdSsSuTÈKËM
&kI >LVM£T¤R¥T
&kU <TAV{_
&kZ ASoUyS~N¢h
&k_ 0S|L}bÊL
&ke QRdU¢Y£R¤S¥S
&kq #N0S4X5V6V{]|M}N
&kx PSRRZR_R~X
&ky 0R4M~R¢T¥R®R±UÁKÊL
&l' <LuWyR¢MËZ
&lB yR¢N
&lL )NDHuSvWyWËH
&lZ 8N9NA_yXËM
&lq .W/K¥[ÃMËR
&m' 9SbX¥U¨S°SÂX
&m( 'M+R3VªTµWÇM
&m+ 7R:RbX³TÈSËS
&m- 3WJSbWdS²M´WµTÂUÆTÈM
&m. )R0R3T8RbSdSªRµRÈKËU
&m/ 'N+R0S1S2S7R8R9R:UªR³TÅNÆN
&m1 ANbUzN¨U³SÂNÊRËR
&m3 '])M+X0U5N¯S°W³S
&m5 1R2R9S¨S³T´MµUÆM
&m: %M+U7V°X
&m? °YËX
&mA 1S8TAJ¥UÆJËR
&mB /N0V1LdR¥NµSÈMË[
&mD %N'U)M°Tµc
&mE 'Y¶RÆfËZ
&mF )W2R7R8LvY³YÈT
&mI 0V1R7N¥T¨T©NªN«K
&mM %N'R¯Z°]ËN
&mQ )S+W3ZËZ
&mh Jf¥_
&ms .N1S2R:Y¨X
&m¤ +N.U2RµX
&mÅ )S8U:ZNN¨I³L
&n' *N>VHR®RËT
&n( qS©KÂNÇMÈY
&n+ *J0N<VBRGS{M®R
&n- BSqR²K¿WÄNÈR
&n. >YJN®S¿T
&n/ <SqS¿UËT
&n1 >VuSyLÊMËS
&n2 B_G[ËL
&n3 <U@R®T
&n5 <UARWRqT¿S
&n8 >RBV©LÈaËM
&n: <TqS{K¦N®Y
&n< ¶K¿T
&nD >b@SMMuS
&nE <L@SDM¤N¿WËX
&nF *N<XBUqU{N®U
&nL <RuYwLÈHËU
&nM ¿RÈi
&nU <[>T?L
&ne %L>RMcyRÁN
&n¥ qV¿VÈN
&nÄ %M<Y>UaLyS©M
&nÍ >[yVËM
&nĂ <M>c
&o' :M<a?SLRzN«L¶WÈMÊN
&o( ;NKR¶V
&o+ <R@R{Y³M
&o. ?UKS{S¨M¶T
&o/ @RKSLS
&o1 Ja
&o3 L_zL{S
&o5 ?T@SJR¶T
&o: %H<]LVzL{S
&o? <RLRËI
&oD @[µN»K
&oE K]
&oF @YKR{U
&oI {h
&oX ;NKWL_{NÊM
&oY ;JL[zM{a
&oa ?[JVLX{V
&ok {f
&or KVL[
&os 'N;N@SKZ{N
&ov @bKY{J
&oº Ki
&o¾ :JKkLX»N
&o÷ :GKeLYËN
&p% -SLM«Z¯RÉK
&p' )GKRzMªX«N¬N¯R¾NÈWÉZÊM
&p( 0N2S:SKRLL|K¢MªZ«RËK
&p+ 2R@SÈS
&p, )U@TKVªU¯XÈN
&p. 1U;S¥S½W
&p/ 0M1S@R|M~N¥R«R»S½_¿NÀLÁMÅL
&p1 ½TÈMÉM
&p3 )R0N1R:R@RLL|L¢MªU½V¾HÀM
&p5 0N:V@R|M¥R«RÉN
&p7 )e:XÈT
&pI @Rªg«T
&pU @_KY{M
&pX :gKW
&p_ )l}K
&pm :[ªW¯T½NËN
&po @[KZ
&pr KX»m
&px cTªNÉd
&p¤ 2h
&p¬ ¨R»R½VÊNËU
&p¾ :F;l
&på -U1Y:M;Y¥T¬NÈS
&pç -j
&pê ½IÊSËd
&pĘ »[½[
&q' ,W/R0RYSªTÃaËS
&q/ ,R:S}M¥TªRÀW
&qB #R0R3K5W6S:RYV{T
&r' LV¥b·TÈZ
&s' )S2U:S;T@UÈS
&s/ )R;N~L¼[
&s_ 'H)h}M
&sr Ki»j¼M
&sÃ :h
&t' E[ONUU³L¹TºSÈT
&tB EROZoNxR
&tr ¹]º[ÈN
&u' ,X©T«N¬]®R¯_ÉV
&u( <T£R³YÀL
&u) 7R{R®VÉT
&u+ -S/X1S7R8N9R¯Z
&u, .e0R8S¬Y³NËM
&u- )R-R>MKSTS¢R§S¬ZÈUËK
&u. %Y.T0S1R8N9R:R¬R®T°RËN
&u/ 7RKRcM}R¶TËT
&u3 .SKRdN~R¤S§S°R
&u5 .N/R?N¯R³X
&u6 £R¥R©SËY
&u7 )Y,T.S8R|W
&u< {T|S®U
&u? <T{R¬R°W
&uB |S~T£R¦R©TËR
&uD 0V8YRMwH¥U°RÉZ
&uI {R|S}U~U¢S¤S¥T¦U§TªR°S
&uN %N/R7R<U¦R³SÀMËN
&uQ #T%YËK
&uX .N7U8S:[
&um %M7U8U9R°Y
&uq #V,T/R:VªX¯T½L
&u¤ .W/a
&uº )Z,R-N:XKT
&u¼ 8X9T:N>W{VÈM
&u÷ :eKW
&v' )R2SJ[WSµN»UÈM
&v( *Z@SHY
&v+ )R<N>UÃNÈM
&v/ *T³S¸N»R½VÃL
&v1 )U-T>U@RWS}L³S
&v3 )R<W>[´K
&v5 )R-R2R@U³U´WÈK
&vL WSvXÈMË[
&vN <S>[WS
&vQ #M)I*Z.U
&vU <N@eËV
&vX )h*_;L¨N³N
&v_ )k}J
&vw >Xp_qJ
&v¤ /M2d
&vº .ZWTµNËN
&w' <SNUqSvS}R¥U
&w- 3LoM¥N¶W
&w/ 4SNRYTqR¥VËN
&w1 4YHJqS¶KÃMÈb
&wZ qe
&x' ]bcYfSgS~Y©L
&x( 8N[UcUdXfUgU
&x+ ZRbT
&x- fRgR
&x/ HMMM]RdY
&x1 cUfTgVzJÈJ
&x2 OJP[]VfThS
&x3 8N~T³MÈM
&x8 PR]RfWhRËM
&x? PS]RoSÈN
&xB PTbRdR~T
&xG 8NHMPRRRZR_RdS³NÈM
&x® 8LRl[S
&xą RN_W
&xī g]
&xĭ hW
&xĳ >TRLcYËI
&y' GMKNMRdR¤RÁX
&y( 6SVSzS¤S§R²R
&y+ 'R-N7S>SORRRpS£R§S¬RµR¶RÁN
&y- BSVSXR±R´[¶R
&y/ %R-R.R/M<R{R¥R§R¨RÁY
&y1 %U6TGLMRzR±W´UÁLËM
&y2 5SARVRwS²RÈN
&y3 %RjRrRuR~S±R
&y5 *S.R/M;T<R?T{R¥RÁJ
&y8 XS[RwR
&y: (S+R/N1S9S<R{S}R©S¯SÁF
&y? %T+R4NJRcS¦R¨R±T³R´LÁEËV
&yB %U<RERQRVRXRiN~SÁLËN
&yF @MATBM§U³N¸S½T
&yG 3TRRaUjRrS|N³WÁN
&yN 3RRR_RaS¨S»RÁM
&yX 7T8R:R;SKS¸SºN
&yY -SLR|R§R¨T¬RÁKËN
&ye FSHS»SÁ[
&y´ TRfT¥R§R³Y´W
&z' AURTYU³dÈMËL
&z( #L%T(NAMYRvN£S¨NÀRÊW
&z+ 'R@R¨N³S¶NÃN
&z- ANoT±U³NÊN
&z. <RASRR_SoS±R¾XÀTÃNÈN
&z/ 'S>NRRvRÃNÊSËW
&z2 AMYXoW£HÈM
&z5 'R2R;XRVpS¾[
&z? ;RAS_RpSvW¨M±T
&zG #N@URR³_ËL
&zU )L@c³N
&zZ @IAJoUpT
&zg RUYVoTÀS
&zy ;RYS_R³Y´X
&z| _RrR±TÈVËN
&z© WIYUoSÁN
&{# ¥RºXÈRËV
&{% ARRVURZSwN·X
&{' 1]¸RºTÉXËS
&{( 1R9]¸UÉT
&{* 1M7T9WÊM
&{+ 7aËR
&{, 9U¨LÅJËV
&{. IRRS
&{/ 7SGR·a¸R
&{0 RRcNº]ÈNËR
&{1 9aÈMËT
&{4 8N>NAS·S¸RÉS
&{5 %N1S9V
&{7 7R9WËW
&{> 9_CRxSzR¸S
&{@ 7f9LZT·N¸SÉR
&{A 9TIRPRQRUTVNXR_RaRzR·W
&{D 9d
&{F 7d9F
&{I 1i9F¥U«M
&{K FRIRORPRQRTSXSZRaRxR
&{X 7R9U
&{_ 1s9H}J
&{m 7W9Y
&{r ·R¸eºY
&{t º]É[
&{² ·W¸XºR
&{Ã 9U
&{Å 9V¸TÉR
&{í 9IÈNË]
&|' <RcU©V¬VÉSËU
&|( (XdVrN}RÆLÈY
&|+ %Y*R|S©U¬WÉS
&|/ <RMSdZ}R¬SÆNÈN
&|1 'Y*S<U>M}NËL
&|3 (Y.S<WGMrSÆN
&|5 %S'W*Z<R}JÁNÃNËU
&|I %M|S~R¢T¦RËN
&|_ (S*U}X±M´MÈX
&|e <L>VGULMrSvKyZ±MËK
&|l <NyRËc
&|º (YÊI
&|É }HÈgËL
&}# %RTRhR¥R¯SÆN
&}% #R'KHUXRwS·R»N
&}' #T6R<SdR¬T¯SÈJÊN
&}( %R:RIRVR
&}) )T*S.N7RISRN[R¯S
&}* %S8R:R;RCTvRwR©T±S¶TÀLÃNËK
&}+ <SbT
&}, #T*R,R3S9RISJRpR¢M¨S½N
&}- >RVTmR²R¶R
&}. %R>SuT|S¤R±S¹S
&}/ ?R¨R¹NºR¼RÀV
&}0 µRÀY
&}1 8SMShSuNvTzN¶S¾RÃMÈN
&}2 4R@NASORVRYSgRhRsRwR
&}3 -R}T§R³R»RÈN
&}5 bb³RÀL
&}6 6R>RoRrRtN³R
&}7 #V%T'N(R)T.M/U4R
&}8 HRITJRORXRoSrR
&}9 OSTRVTbTlRvR
&}: #U'N(T7RqR~T
&}; 3T8SINaR³RµU¶TÀG
&}< 4N;S<S?ROTVTeRtR¥SÀNËN
&}> *S>R@SbUvS¯SÀN
&}A #Z%M'J8TRNXSwS·SºT
&}B 3RCRPSvRwR~S
&}D #X'J0N1S8SMZµR
&}E -S8L¬T®R³T·TÆL
&}F #M'S)U-R7R@RARBN}M£S¤R§R³W
&}G 6SCRQTWRXSsRuSzS±R²R¶S
&}I 1SªU»S
&}K )R3R9R:L;SQRxR{R¤R¥U«R»S¾S
&}M JMNT{R¬T°R
&}N %N'R:R>R?S¨RªR¯SÆN
&}R HRÀ_
&}a *S;R{R©S¬T¶R¾VÀNÈL
&~' HcMRbMÆMÈJËY
&~( #RI[uNÈL
&~+ #TBRERbVySÊN
&~- >RAKESVRnN¬NËS
&~. EUISMT
&~0 #NHSISYNyTÀNÈM
&~1 AXFRHXoSyS
&~2 AXBYVSYNnS
&~3 ESMYyRºH
&~5 <R>RHRoSyR¨N
&~6 IYoTuL
&~8 >SEZIYwL
&~G ARHS
&~L uMyVÈU
&~O %SIUoU
&~b AMnVoS
&~e GSMf
&~g <RESHWVVWNYKuS
&~l ye
&~t EaFUON
&~¥ Id
&~Ä 'H<RMkºN
&~Ö o]
&¢# 4R}NÁMÅT
&¢% 3N9LANOK³MÀRÆNÈRÊRËR
&¢' %TxM¯T³JÁ[
&¢( #NcS³J¶WÀUÅUÊW
&¢) BKYV¯XÀL
&¢* %T}M~M¢N¯XÀCÈT
&¢+ )KÈSÊYËR
&¢, 'KcUÅWËR
&¢- %RRN¨M±L²KÀS
&¢. )LHFµW¶SÅTÈTËR
&¢/ µR¶TÁ]ÊR
&¢0 CM~NÈUÊV
&¢1 %T>LYSÁNÅXÈX
&¢2 OLYVÈY
&¢8 ÈZ
&¢: %T?MBK¯U³MÈTËS
&¢; %S¶RÀa
&¢< %S¯WËY
&¢E µMÈNÊTËZ
&¢L %NÀYËW
&¢b ¶VÈV
&¢z 'NYTÈIÊSËV
&¢¨ µa
&¢½ ÈZ
&£# %R4U_SzR
&£% IRTRbScSÀS
&£' #R'RDRcV¥UÆSÈR
&£( dT¶TÆX
&£) IRcRÆNÊM
&£* #RcRÆVÈL
&£+ #V3RARERRSXNdSfS
&£, #VbMxR¥N²SÈN
&£- #R5RIRSRfRrRsM¥R²RµXÈM
&£. DR
&£/ 4R¶_Ëa
&£0 #J»NÂMÈYËT
&£1 %N4Sc[yM¶_ÆJÈLÊLËR
&£2 ERPSQN²R
&£3 #W>SkS¶T¼L
&£5 #R'RdUrN¥R¾MÈNËT
&£6 %R<SbRoR¥T±N¶SÈM
&£8 LNsMµY¶a
&£: #d%R'[ËL
&£; ASFSRSTRVTbTwNyNÀ]
&£> ETXMcTfS±SËN
&£B #S%M4S]RcSdSvR¯MËR
&£G #L%U3R>NBRFRYRbRdRkSÀN
&£H cbvNyRÈLËN
&£L DMHSvTÀWÈMËN
&£Q #['[>MËL
&£T QNRRTRVScViSnRÈKËI
&£Ɗ %K¨N¿NËb
&¤' 2T¯N³NËa
&¤/ .R/U2S6M
&¤Q #M*N.c/L2NµK
&¤q )N/a
&¤s .L2g
&¥' 3Tq]¿[ÄRÈL
&¥( IUÅ]
&¥+ IT¿Y
&¥- ÆI
&¥/ ÄV
&¥8 ISÂJÄ]ÅT
&¥: qc¿V
&¥B 3S9NIU|M¢N
&¥F <N¿XËS
&¥G ITÄX
&¥M %MqW¿YÄNÈN
&¥Z %Rqe
&¥¦ 8NI_LT
&¥² ³MÀMÅ]ÆM
&¦' <ZGSHRMRtS~MÁNÂNËR
&¦- %R>NBRDSET¼N
&¦/ <S>M?NDTLRMUSRpNtS
&¦1 DSH[¨NÇLËY
&¦B ARST
&¦G DSESISSSbN
&¦® Sq
&§' XTjSzN¨KÁNÉZ
&§1 >RXS
&§B %NXXjRtR
&§L >RXMjZpNËN
&¨# IRÀWÁb
&¨% HWMLRVVRuR³SÀVÁLÈR
&¨' %T3M<NwNÀTÂRÈRËS
&¨( %T<NrVÂXÈTËW
&¨) 3H>XHScTvRÈ_
&¨* #S<SM_ÂMÊRËR
&¨+ #S%TJNbSuR|N®MÂMÃZÈUÊN
&¨, #]3SMJrSÂKËX
&¨- %TvSÅJÈS
&¨. #S%R3SORRSVRZS®N³RµSÃR
&¨/ IN®N³SÀXÂXÃWÅJÊM
&¨1 5M>VMeuRÃHÇMÈTËM
&¨3 #U%WHRMSmN®MµR
&¨7 *LËZ
&¨8 3RMZrZÈbÊD
&¨9 #]VRbRrRÂIÈX
&¨? *NMSQSTRYRaRvSzRÂaËN
&¨A +NÂVÃSËR
&¨K ISQRTRXT[R®M³[
&¨Q #]%R*L6NÁN
&¨U ARHVMfËR
&¨Z #YAUËW
&¨] re´N
&©' B[OIYSnSÁNÈM
&©( 4L>LBYJ_VRYL
&©+ >SBU_S
&©- BRJSNNWRnSoR
&©1 >LBSVNY]
&©2 BUWSYT~H
&©5 ?MWZ
&©g ULVSWV¢S
&©ò U[VYnR
&©ŋ EROUWJYNxT
&©Ũ UVYK
&ª' %TIRMSjR¤N¯SÆ]
&ª- #S3S<R>RMRµS½S¿RÅJ
&ª/ %R<NLRvN»R¿RÅW
&ª1 %SFKjTÈK
&ªB ¨R³RÆR
&ªQ #S'R(S-U3L8S©RÀL
&«' <V>VFVGR®SËS
&«- 'M<RÈVËU
&«/ GS}N®VÁLÅMË]
&«2 >ZONÈRËN
&«3 'T<N>SDVoN
&«8 >UBMJLÈWË[
&«G %N<MDWGV
&«L ']<R´NÈN
&«_ 'b
&«ĝ FR
&¬% #R%SORRRdRvRwN¢R¾RËN
&¬' 8S<RrR¥S¯RºTËK
&¬( >RCR¥W²R¿RËL
&¬+ GSNR|R¯S
&¬, 'U.TIRNSeRoS¨R°SËS
&¬- #TQR]SeS²UµS¿SÀN
&¬. 0RpRªR½RÃZ
&¬/ 7T¥S·RºT¿RÃ[
&¬0 XRvS¥YºS»T¼TËM
&¬1 %N'S(R,R4R:RlRtNzN¤R¯S
&¬3 _R¤R½V
&¬5 %N(R8T?R¼R¾W
&¬6 ,SMR¥X¬R³N¶R
&¬8 5NESQRVNZSaNjS¯UµSÈN
&¬B %L4R<SIRJMKSNSZRpS¤S°S·NÆL
&¬E ·R½b
&¬G 3S5NGTQR]R_SkRoRrR
&¬I 1R~R¨S©SªS
&¬K BR«S»R¾k
&¬N %R7R>T@RISbS´L¿TÅNËM
&¬Y (U¼R¾c
&¬a #L,T.S0R{T«R¬N¾a
&®' [RÈBÉaËT
&®B %LRS
&®L uNwY
&¯' c_kSvY³HÈU
&¯( 8M·NÂRÆbÈVÉRÊRËL
&¯+ %R)M8N9N>SÉS
&¯- #N%R1N9LBMRMkR±WÆMÈZ
&¯/ ®NÆNËZ
&¯1 %K4W>V®LÉJËT
&¯2 k]ÆNÉM
&¯8 RMkXlMwN¯MÈZÉKËH
&¯: %X+N<NBL©S®JËX
&¯? %RcS±UÈY
&¯³ k_ËI
&°# §S©S¬R¯S
&°% (N¤_§R¨SÁNÈN
&°' (N¥T©ZÈY
&°( /M¤R¥R¶UÁNÅ]
&°) ¤]
&°* vL¤Z°V
&°+ ¤Y§S°S
&°, 9L¤L¥R¨[ÂKÅVÈV
&°- ¥W¶RÅd
&°. ¤S§R°R
&°1 ¤Z¥V¨R¬S°T
&°3 /M¤V¯V°V
&°5 ¥R
&°8 ¤Z¥V
&°< ¤S©R
&°? °c
&°B JN¤a¥T®R
&°F )N¤[§T¶S
&°I ¤d
&°M ®R¯RÈ[
&°Y ¤Y§W
&°h ¤Y¥ZÈM
&°k ¤d¥U
&°p ¤J¨dÈNË[
&°µ ¤N¨a
&°» ¤]
&°Û ¤g¥T
&±% >UTWX]
&±' ARCUXM_MÈVËZ
&±( +K/]CSWRXSzK¤M²NÈU
&±+ #M%S+K/VWYtRËM
&±, /LARCUpT¨SËM
&±/ %R0N1R>T@U
&±2 >NASW_XHËN
&±3 %R0N1S>NpVtR¤M¨T
&±5 @Rp_³M´VµN
&±< >RCRpYtR¢NÊM
&±U @d
&±Z /FATC[p]
&±o @d
&±z pRvV³N´_ËH
&±Á /a>LCUWVpGzN
&±É CXpKÈZ
&±Ñ #L%TW_XKpN
&²' <JTLtN·]¸T¼S
&²Y JN¼bËd
&²r »T¼S
&²t ·N¹UºUËM
&³' #R4W<SvU©S¯R
&³/ ÂN
&³1 #N4SCRMTcMuXyL
&³L >NWLXVvUyS|RËN
&´' %ZbS¨V³HÂ_
&´/ ³TÀ_Ë]
&´® RbSSËL
&µ' ;RGUvS~N£N¨NÈ]ËU
&µ/ ,M-T;UpMzS|N¢N£N¥N¦M¨VÆMËT
&µI 1VuM¥L¨SªI«T
&µ_ }N¨f
&µ¾ :K;Y¨G¼Z
&µĽ 1d
&¶% +S9NXH¥N«Sµ[ËU
&¶' %S1Y;U©RµUÂNËS
&¶( %R(Y/V;R«TµN¼R¾W
&¶+ *R1R<RMRµW
&¶, %N'T+a1T>SÂN
&¶. *S<WµV¼Y¾RÈNËS
&¶/ %T*R;SLTµK¼V¾S
&¶0 LTµe¼[
&¶3 (S+Y«RµN¼W
&¶5 *VLRMR«UµW¾V
&¶7 (L)L*Y+XÂN
&¶: %Z([+k1S
&¶B +W;RLS}K«S³L¼M¾RÆX
&¶E 'c+E2NµR
&¶I 1U«f
&¶Q %R(X*T+ZgNËS
&¶X )M*];SÊN
&¶Y *T1S;T¾S
&¶[ (T+T¾W
&¶_ +S1]
&¶a *X;U¼R¾V
&¶m +W´LÂNÆTËR
&·# #N+NBVLNoRuMvM¦M¨GÉNÊR
&·% CZyR±JËW
&·' #N%U4RASBRcNÇW
&·( CRoWuTÂLÈT
&·) %S(NkK|M®MËS
&·* ARBR¶GÈYËR
&·+ %R<UAVGRWUuMvKyU{L
&·, N[WSÈKËS
&·- %U?NBSN]rN¨N¶SÈSÉS
&·. <SHSNR±N¶LÇ_ÊT
&·/ %L<RNRÇ]
&·1 4SBUcMoTyUÈRÊL
&·2 <MA]BSkKoUÈ_ÊMËG
&·3 %S<Z>SuSyN´N¼MËE
&·; HRNUrNuRyT¶T
&·< <TFRNS¶TÈN
&·> BVW[uTËJ
&·? <S?NBSCNFSGTHS{L
&·@ >SAVHSWUXNÇRÈN
&·F <b?L
&·M %S<MNd¶T
&·W NcÈR
&·d %T>U@RGTWTuMyS¶LÈN
&·f >RBMWRÃI
&·w NY
&·À <X
&·Í <VCS
&·Ö <NAYNN
&¸# 0UGEsK¥S¹SÈRËW
&¸% 0T7S¹RÉVËI
&¸' 0_7SÈNÉXËR
&¸( 0R8T¹RÈNÉT
&¸+ 0R7Z¹RÉU
&¸, 8dÈL
&¸. 0SONÉYËI
&¸/ 0T´N·U
&¸0 8M¹aËU
&¸5 7U8U·R
&¸7 7T8eÈU
&¸> 8b
&¸A 8d
&¸D 8]
&¸I 0e8N¥W
&¸X 8VÈW
&¸_ 0e8K
&¸m 1M7T8[
&¸q 7i8H
&¸r ·k¹Y
&¸t OK¹bÉ]
&¸² vMwN·c
&¸Ã 8S·U
&¸Å 8X·S¹UÉR
&¹# ©R¾R¿Y
&¹' ©]¿[ËU
&¹) %R<N©[¿RÊF
&¹* ³S¾W¿WÊX
&¹+ >RqR½R¾SÄNËT
&¹, 3RIWqW
&¹- 3V>TÄXÅN
&¹. >RIR¿]ÄSÊS
&¹/ qS³XÅ]
&¹3 %M(L©J³Z¿XËE
&¹5 >SqW©T½V¿ZÊK
&¹6 ³S»R¾RÄUËI
&¹; 3bIVÄ[
&¹< 3Nq]¢L©S¿VÄMÊM
&¹? ¾T¿RÈRÊFË[
&¹E ³h¿TËJ
&¹N 3N>THNIT©K³L»VÊW
&¹Y Êe
&¹Z qj
&¹a ¾mÊKËN
&¹ª 3SÅZ
&¹Á ¾e
&º' :UKSWUvR¯S³NÉMËV
&ºL <NGKM[ÊNËW
&ºQ ,_-IcM
&ºX :Y;W
&»' %T/S4V6VMTÈRËL
&»( ,T4U<N¨V
&»+ 'S,R/TMU¨R
&». /V3J5U6RHTMS
&»/ 'J,X/R4T¨WÈLËU
&»1 #N%R4Y6RHVÈB
&»5 ,W5R>TMR|U
&»7 )L4aÈS
&»: #[%M/SÈW
&»< #S,R6U|V¢RËR
&»Q #_']ÈK
&»Z #_>R¢RÈU
&»q /T4V6RMM
&»¤ /d
&¼' %L<X@TRNSXWSÈK
&¼( >SCTDGJMaUuRvNyRÊT
&¼+ +K<R@TM[WRyT{S§VËL
&¼- DJaVwR³NÅLËU
&¼. ?VSV§S
&¼1 HTMSXNuLyU®RÇHËT
&¼2 ATBYSUa_kSËL
&¼3 9X@R{TÈMËN
&¼: 9TaS®TÈNËR
&¼< <RGRHRuLwRyT§R®T
&¼? CSGRHRuLyS§RÇHËR
&¼B >RSTyR{Y
&¼L CRWRaXyT
&¼l yYËN
&¼É C]oT±M
&½' ¥R¿UÈb
&½- 3TÄW
&½/ 5S?KÅ[
&½1 5b¥TÅN
&½G 5RÄVÅNÈRËa
&½ƅ aKcMÅRÈTÊN
&¾' %R:S;VpS¬N¼SÁNÊL
&¾/ :V{M»R¼X
&¾X :a;NKT
&¾Z :Cpl¶T
&¾r :AKWzL{L¥U»b¼LÀN
&¾s :<;eKFL]
&¾Ã :c
&¿# ARCRGR_RaLsMvNzR»[ËX
&¿% %M8I9cPUvN·@¸]
&¿' HSPRaLvNzRÆNË]
&¿( #N3K9RTRrN·UÈU
&¿) 8RHUPT¼S
&¿* 3T8N9UQTÁMÈSËR
&¿. 3NPRRTVR·T¼T
&¿/ ¸hÁL
&¿0 RS·i¸[
&¿3 8[9MPUVRrNËM
&¿5 8T·T¼UÆN
&¿6 VS·X¸KÈMËL
&¿: 8i9J
&¿A 8T9Y¸R
&¿D 8WrN·ZÈUËM
&¿K 8F9[GRQRTRXR[SaRËN
&¿N 9[TRVRZS·R¸J¼T
&¿X .N3M9TËU
&¿r .N¸a»R
&¿x 9LPaRS·M
&¿® 9MRUXM_SËW
&¿² ¸j
&À' <Y>W?LARvRËS
&À( %S<SAUwK{R¦S
&À+ §RÉM
&À- >M?SAWcSwYËI
&À. %R<U?U@RGL´N
&À2 <M@NAjBM
&À5 ?Z@UvU
&À< XN}N£TËT
&ÀF ?J@[{R}R¢R¦S§S
&ÀN @ccTwS{R
&ÀY <[?IL[¨M
&À¯ cNÊWËZ
&ÀÖ <LA_
&Á' 2N<L_TcSµNÀNÈVÊN
&Á( (NWXsX³N¾S
&Á- ÅMÈS
&Á/ pN¶N¾WÀMÈJË_
&Á1 /R<NFLWY¾RÈKËS
&ÁL WVXMuLyT´NÊL
&ÁM _]ÈM
&Â# #N;L[RqR¢N¨R¶R¼S
&Â% cR{R~S¥M¸RÆN
&Â' <S>R³RËR
&Â( <TcRoR¨R²R
&Â) 7T<UDRhM{R²RÊMËR
&Â* %R@NrR¥R«T¿RÂNÃTËT
&Â+ 3R5M:R?T_RcRqRwR{R~R¨R±SµRËM
&Â, MR¥MËR
&Â- 'NoR¿UÈSÊRËV
&Â. )R3T5KDRVRvR~S¿TÂNËT
&Â/ 0RERtR¸SÆN
&Â0 4RDRVRvR±S³RÊR
&Â1 6R<UuR}R¥R±RµR
&Â3 %S>RQR°R
&Â5 *NpSqRvR«TµN¾R
&Â6 >SDRfRoS~S¿S
&Â8 DSQSoS±RÈUËN
&Â9 cRfRtRvR©S
&Â: %U1R<RhMqR
&Â> WSqRzR²RµRÊN
&ÂA %T8S>RJNRRaRÂNÃVËJ
&ÂB 8N<WQRrU©M¯R
&ÂE 'S;SKSµS¿R
&Ã' %S(N1N7R8X9S¸R
&Ãr ·W¸Y
&Ä' %V<_yRÈNËR
&Ä( 4NbNcUvT¶NÀMÆNËS
&Ä/ >RvS©RÈT
&ÄB %]1L<RJRcTËL
&ÄU >RM_ËN
&Ä_ >L}G©YÈh
&Å' #T0K9RVUXS»RÉSËY
&Å( (T)RºSËR
&Å+ %R:T>TAS³R
&Å/ tR³T
&Å1 (T8W9R>RXUtT
&Å3 #T>ZtRºS
&ÅX )S.N8U9S:RËM
&År %N8M9K·T¸X¹T
&Æ' <UVS«RÈNÊSËW
&Æ( )U0S>RJS]RbRdReS|N¢R²RµTºRÂN
&Æ+ ATqS¦R©RÊ]ËM
&Æ- 3R5R>RESVU¨M©R¿RËM
&Æ/ 0S<L>SQR|R~R¶R·U½TÃMÆN
&Æ1 5T<L>UiTlRvRxT£R¥R±RÈN
&Æ2 ARiUlRnSvN£TÈN
&Æ3 #N%R+RATLS{S|V~S£RÈN
&Æ5 %L*T<L>THRfRnS©S¯NµN¹S¼T½S¾RÃL
&Æ8 <NESQRTRUS_TiN
&Æ: %S-S9R<RWMXNfRqR{R~R©U¯N
&ÆB 'R1SGRHTLRORXN£R¥R¨S¯S·R
&ÆL |R¦T§R©T¬NÊM
&Ç' ¶NÈUÉS
&Ç( #LQT
&Ç- #N%SQSiR
&Ç1 iWÈR
&Ç2 icÈT
&Ç8 ia
&ÇM Éd
&Ç® QGËj
&È# %S+KCLzT±N
&È% SIoNvX±L
&È' uMzc
&È( <NMMvS¥MÈNÉMËX
&È) ®T
&È* %UyU®WËV
&È+ <K?NLNyUËL
&È, 'Jv[±KËS
&È. *NvSzU
&È1 LNza
&ÈL vWËM
&ÈU y_
&Èd vLyf
&È~ vNye
&ÈÉ ve±N
&ÈË uLva
&ÈĚ vKy_
&É' <NCYoWvL³NÈW
&É- >M±YËT
&ÉL ªN±HÈa
&ÉZ ?MC_oXpK±KÈN
&Éµ oc±JÈJ
&Ê' mW
&Ê( mYËT
&Ê- >SmU
&Ê1 aWmKËV
&Ê2 aTmS
&Ê8 aRmY
&ÊB aZËH
&Ë# CTvUwSxS
&Ë% SKUN]MuTySËR
&Ë' pNuXvTyUÈL
&Ë) HNvSyT¶TÊMËV
&Ë+ uRyS
&Ë0 uTyRzR¶R
&Ë1 uKwXzSÈNÊMË_
&Ë3 uTvUyR¢N
&Ë8 CRuUzV
&Ë; SKuUvV
&ËG yS
&ËU uKyk
&ËZ uHvKyh¢M¨N
&Ë~ HMuIyb
&Ì# bNoR
&Ì% VX
&Ì' UUVMbLnT~SÉY
&Ì. USVS
&Ì0 nWrN
&Ì2 UVVNÈNËN
&Ì8 VSnToRÉN
&ÌB 8NURVSXN
&Ìk dS~a
&ÌĊ VRÁNÉV
&ÌŊ nb
&ÌƓ 8LUZ
&Í' <X>TMTyS
&Í/ *K<W?TMRpV¨MËN
&ÍB 0R<S>NCU}VËN
&Î% SMbYu[ÆNÇL
&Î' %RSNuSÃRÈVËR
&Î( ELvR¨K²X
&Î) %Rb[vM¬S²V
&Î+ %S<MuV¬T±RÃVÈTËL
&Î, %U.T²R»LËV
&Î- %T>NELwR±T¿NÀUÇN
&Î. JIbRuRÂNÆM
&Î/ (K.R¨J¬TÂNÃWË[
&Î0 9NbRuR»MÆMÊNËS
&Î2 ²]È_
&Î6 %YbTuNÈS
&ÎL >LDKuX²M´MÈV
&Ï# #S%S'N6RTJËT
&Ï% 3a8L9MÀNÅNËV
&Ï' %[5TÊZ
&Ï( 'L3R5U
&Ï* %T3N@N¢KÀMÈZÊSËN
&Ï, #Y5MÈZ
&Ï- %S'M3W6R@MËU
&Ï. #L%R3[5S8M
&Ï1 5b
&Ï7 #Z%R'M3KÈMËL
&Ï8 5R
&ÏD #V%X3L4V5M6S°NËI
&Ï[ #U5f
&Ïk 5b
&Ï¥ 3Z
&Ï» 5k
&Ð# *NBWLNqSvNyS{NËS
&Ð% BNCWuLyWËX
&Ð' *NBSNSYNoSËW
&Ð( Åd
&Ð) ARBNHNqT®M¿UËS
&Ð+ <YAVqNvMySÊU
&Ð, 'K@NN]ËV
&Ð- BSHNNVqN®M¶TÈT
&Ð. NRqTyS¨N¶R¿RÅN
&Ð/ BRNUYN¥N¶KÅ[ËS
&Ð6 CSoS¶SËU
&Ð; NVyW¥M¶Y
&Ð< ASNT¥M
&ÐF <ZÊWËM
&ÐM <NNe¿RËK
&ÐW NgÅNËI
&Ðw <MNV¥N¶S
&Ñ' >RARFU_LpL±MËZ
&Ñ( BUrMÈR
&Ñ+ >RFR_RtNÈS
&Ñ. BRWR²NËN
&Ñ2 @MATB[±L²GÈX
&Ñ7 #k%TWMÉLËJ
&ÑA A[FTGT
&ÑZ AcpM
&Ñl Af
&Ñ© AIBV_V
&Ñ« %N>UFWÈSËK
&ÑÖ WX´N
&Ò# jNk]lNsN¹Y
&Ò' (NjNkV³I¹RËT
&Ò) ?VkV¸NÇLËW
&Ò* kTpN¨SÇNÉ]ËN
&Ò+ #N)MpNzN{N¨TÉU
&Ò, )N8L9L¨U
&Ò. )MzL¨HÉSËW
&Ò0 ¹qÀNÉA
&Ò9 kUlNÉ]
&Ò> ?ZzK{N¨VÉS
&Ò? ¨G¹SÇLÉV
&Òr ¹hÉL
&ÒÅ 8N9K¨L¹WÉSËM
&Òß Ë[
&Ó# 8NELrR£RÈM
&Ó% 8K>XELJJXSrSsR£RËS
&Ó' >SJNXTf[¶NÈM
&Ó( >WJMXTsT£SËK
&Ó) JNsVtS£S
&Ó. #K>SfRrX¶M
&Ó1 XdfT¶M
&Ó2 AMXcsV£b
&Ó5 fdpMsR
&Ó6 fStR£U
&Ó9 XTfa
&Ó: >RfRt]
&Ó; +N>MXYfYrM¶LÀM
&Ó] XGrisNtG
&Ói JMre£RÈN
&Óî sd
&Óč r[ÂN
&Ô# 4RBSGKÈSËU
&Ô' %R4U8RtVÁM
&Ô( #I%R6X7R9N@R
&Ô) %H7W8Y9Y¥L©W
&Ô+ %T7]8M9L<M>NCTLN¥K¶SÈHÉN
&Ô1 4TÈcËV
&Ô2 %N6bDKÈXËJ
&Ô3 %b4R7W¥S
&Ô7 'T*K8L9K|K¥N©UÈMËV
&Ô8 6_BTXNlNrRÈR
&Ô: %T+M0S7TwKÉW
&ÔM %I7T@f
&ÔQ %V'V6F©W
&ÔR #N6R7L8UGLt[vSÈK
&ÔX #M%H7YÈKËT
&ÔÞ 6[
&Õ' #Z%S'N+T<N¥W¬V®T
&Õ+ %M'R(X+S|M¥S®SµT
&Õ1 'L¬R®TÈTËa
&Õ3 (U+VJJMT¥T©M°W
&Õ5 #T<S@NµWºM¼L
&Õ: 'U+U¥U°R
&Õ? ¥U®S°cËJ
&ÕQ 'X+X.M}N
&ÕU Mb
&ÕY 'E(i
&Õ_ 'f+R1R}I
&Ö' 3S<KAXHJoXÈNËM
&Ö( oSsZËN
&Ö1 3YsSËS
&ÖZ ?IASoV
&Ög bJod
&×' %M3J5K<XMRÉ_ÊWËK
&×( ?MJV´N¶TÅWÇK
&×+ >Y¶WËW
&×. <TJZ
&×1 %U<N>bML´M
&×8 Ji
&×: #L<[ÈWÉ_
&×< JT´M
&×M Na®X
&×w <MNe
&Ø' AXLSOS±VËN
&Ø( %T+MCVLR_SvTªMÈS
&Ø- CRES_RvR±]ÈN
&Ø. 3TCSJILR±S´TÈL
&Ø2 ?MATBNCSE]O[VLWIYM±HÈN
&Ø3 %V>MASBNCRLROTrNÈNÊN
&ØB )R±X
&ØF <RKUvT±A³aËL
&ØG ARCUOS±X
&Ù# %T4YbRvS
&Ù' %U4U>VHSaRvNzR
&Ù) %N4R<N>UGScW
&Ù* FRcSzN~LÈ[
&Ù+ >TMTvN¶UËN
&Ù. HRvLzS|N}R~NÈRÊS
&Ù0 #G%N4RHR~NÈ]
&Ù1 4RHR¥R
&Ù3 #U4McR}W¶T
&Ù9 bRcTzIÈS
&ÙB %VJNvM}UËN
&ÙW #RFVHUËK
&Ù£ #U4R>RbR¾N
&ÙÄ #U<LMVvNËN
&Ú# KVLVXUcSzR{M¨N
&Ú% 8M9LKRXRz_
&Ú' KRLRÁNËW
&Ú( cUuMÂNÊTËW
&Ú) c]zRËF
&Ú+ :NLSzW{LÉR
&Ú/ KSLS{MÊTË[
&Ú1 cXzT~K
&Ú6 uNzNÊTË]
&ÚW z[ÉLËK
&Úa ?MLRXYcUzE{N~LÉW
&Úl z[
&ÚÙ cT~M
&Û# <L>VENLa~R¢U¥R©S
&Û' ;N>VFR|U¤W§R©a«NËN
&Û( ;WhM{R|R}U£R©S«R¼R
&Û* >RFR}R¢T£R©R«M±ZÈZ
&Û/ @NhM¢RÃe
&Û5 ;V|S}R~R¢S«R
&Û7 |hÈU
&Û9 ~R¦g
&Û< vK|R¢V£T¤W¦X®KÁNÈNÉMËR
&ÛI ¦R§R«m±R
&ÛZ >S¢b
&Û_ }j
&Ûr L[¼j
&Ü# %_+M<RcYÈM
&Ü' %Z+Nc]©ZÁMÈR
&Ü( %R+L/W©WÈUÊNËT
&Ü. +N?UvS©V±NÈMËR
&Ü/ +U?T§N©TÅMËT
&Ü5 #V*L?V§N©U
&Ü7 #S%J'N+g§K
&ÜU <S?X
&ÜZ ?YANoUÈL
&Ü_ +i?M}KÂNÈTËR
&Üo <U?a
&ÜÉ +K?KoUvTÈ]ËM
&Ý' ALMboW
&Þ# 'S-T
&Þ' #L%X/S6V
&Þ( 3Y6T
&Þ) %U-T/T3V<N
&Þ, 3]
&Þ- 3d
&Þ1 6ZËX
&Þ3 -U6Z
&Þ8 3Y6S
&Þ: %Y
&ÞM 'j6C
&Þk 6_
&Þ¤ /h6H
&Þ» 6a
&ß( pT{N}M¢L¤N¥M¦N¨ZÈKÊV
&ß+ ?N@TpRuMvR}N~L£M¥N¦M¨TÉKÊRËW
&ß/ 0N1UMSpSuL{N~N¢N¤N¦M¨ZÈNÉKËM
&ß1 @SHdvN{N¤M¨RÉK
&ß5 0M1U@RHRpYuMvL{N}N~M£N¥N¨UÉM
&ßZ @Npc¢L
&ßn ¨M±IÈaË]
&à# )V-S0M>J@TKSLM
&à' 2Z<TARÊNËU
&à( #M%TCWEMÈXËW
&à) <UAVCRWYtM
&à, 'k2U@UÈV
&à. %R?M@UCRENWS±M¼TÀN
&à/ %R)V,M2T<V³YËL
&à0 KULHWR±M³TÈKËY
&à5 'S)V2R³U
&à6 #L%T<LATCYKUËM
&à7 )f2W³N
&àK .N2V³J¼X
&àO %U+N>MAXCWuNËK
&à¤ 2k
&à¾ :I;N¼e
&àÉ Cj±E³N
&à÷ #X³D»N¼a
&á' %U7JEWÉW
&á- EWgUhSoWÀN
&á8 gVhXoTwXÀN
&á: 7e
&áX 7a9L
&át 8M9NEXOKoYÈU
&áÃ %Z7Y
&â# 8NASCRISRRWTaRcRrW®X
&â% 8haRrRsNuNyN·b¸<
&â( RSËY
&â* 8XATHRRRTSaTuNËS
&â/ ·cËU
&â0 3S·Z¸i
&â3 %T9_aS¾N
&â: 8K9l®V
&âA 8]¸K
&âD 8L9Y¸XËR
&âK 8Z9JFRQSTR
&âu 8J9f
&ã# <KCSGM¬UÉT
&ã% (RuN¬U
&ã( <K>X¬UËM
&ã) >VuN¬RËS
&ã* >JCXaUªLËS
&ã+ ¨[
&ã3 (W<M>TËN
&ã7 (e
&ã: (Z¬T
&ãI (L¨j
&ãQ (]+N
&ãY ¨T¬W¾L
&ã[ (_¾K
&ãf <I>Yyb
&ã| <e>LËM
&ä% 'NuMyUËN
&ä' <[>RCTNTËK
&ä) >WATCUWRyV
&ä+ BWWS
&ä, <M@XNVqYÈNËT
&ä- <Uq[ËW
&äM <g
&äl Ab
&å' ,R-R1T4N@N{TªS¬[
&å+ -R¥T¨L¬U
&å3 ,]¥R
&å: ,V0SVM{R¬TÉV
&åI %S0T1U¨NªX¬M
&å´ ¬i
&åµ ,K-[1Z¥W
&æ' #L%T'U(U<NMR¬T¼RÊRËR
&æ( #YBMzM¬TµH¼U¿WÇM
&æ+ %W(W<L®S°SµM¼SÂMÆIËT
&æ. ®S¿SÇUÊN
&æ/ µH¼U¿SÆUÇd
&æ7 %L'R3IÆKÈ[Ëa
&æA #K%SÇZ
&æE 'Z¬R®R¯R°R¼NÆ[ÇM
&æM %M¬S®S
&æ[ %S'L¼fÂJÇJ
&ç7 ,U
&ç: ,Y
&çE ,F-l
&çF ,M-g
&çQ ,]
&çs ,H-g
&çv ,M-e
&è' kR}MÈ]
&è1 0SlWËL
&è2 lcËK
&è8 'NkRlRxL~LÊN
&è< XLaNjUlU
&èg mg
&è§ XLjn
&èÊ aKmp
&èĞ k_
&é# %W3NcN}R¢M
&é% #L(S3NBLHNcL}S»LÉJËY
&é' %W4NBM¬T®NËS
&é( #V3NMLcUvL}R±NÈK
&é* %W¯L
&é- 3M¬TÇM
&é/ xLÇMË[
&é0 %d±NÇMÈL
&é3 %b(RuKvM}R»MÈNËE
&é9 #T*JcMlM¯NÉKËk
&é: #R%U(U?MML¬SÈNËK
&éQ (Z?LÈNËN
&éT %U¬bËD
&éY #M(d>N
&ê1 %S>RJNcNÊ[
&êQ 9RÊFËa
&ë2 GUUWoW¢R
&ëA V[ËT
&ì% 'NGKuN¹[ÆUËR
&ì' %M>MuM¹TºSËS
&ì( #UrNºU¼M¾N
&ì, #S'N8K9WbN¨KËT
&ì- Æd
&ì/ ¹dºJÆY
&ì0 ¹[ºb»N¼N
&ì5 #UºZ¼M
&ìA 'N¹]ºNÆR
&ìD #R'L8K9RMXº]
&ìE MT
&ì² ¹f¼N
&í# %R>M~J¾[ÊT
&í% 9_JNRMµUÈT
&í' %S9V>MvUµN¾R
&í( ·RÈbÊT
&í< 9URM·R¾RËT
&íX %M9bËA
&ís ÊUËY
&î' <MGYÈT
&î- dXsR¥K
&î2 >MGVoSsVÈ[ÊN
&î8 sWÈV
&ï( wJÉXËc
&ï: %MBMÉSËd
&ï< )NÊNËY
&ïL wdËM
&ïN wd
&ð# >V
&ð% >]JMwL
&ð( JNÈaÊR
&ð* >_ÈSÊRËM
&ð+ ³L·NÈ_
&ð- <L±JÅNË]
&ð3 #N>e@LSK
&ð> >eËC
&ðv >KËb
&ðÍ >_
&ðŗ >HËa
&ñ' 1UpNsMµRÈSÊT
&ñQ %Y(U*S+V.L
&ò' fNjVnRrNtVËM
&ò. jRkRsStU
&ò1 XTkTnSÈR
&ò2 URVTsTÉN
&òw >Nta
&ò§ jZ
&ó# %V4R<SMTÈN
&ó% JbÇJËV
&ó' %T<V>TBRJR®SÈN
&ó( >UJXVR
&ó) #L4NJVVRnT®RÈR
&ó* %S*N<WBSGRÈK
&ó, >WJ[VT®NÈN
&ó- >VJUÇKÈJËS
&ó1 %K>XGRÈNËN
&ó2 ARBRGSJNVTYNnVÈMËN
&ó8 'K6R>SJXÈMË]
&ô' %L_RsT©MÊYËR
&ôZ ¢[
&ö' ]MbLc]
&ö- #M%S]RµL
&ö. ]TbLxV
&ö0 TU]RbNuN
&ö2 ]cxW
&öA 8M9N]VxS
&öx ]b
&ø' %M<WESMKuI¹UºSËR
&ø/ MRºhÂUÅL
&ø² ºgÀN
&ù# 3SeX£R²M
&ù' £RÂMÈ[
&ù( 3ReU²Y
&ù) 3LÈT
&ù, 3WYM¢Y£U²X
&ù- 3SeS
&ù1 5LYNÅ_ÈVËN
&ù2 3N5MYN¢V£UÅYÈZ
&ù8 3ReYÊN
&ù9 ee
&ú' 0M<YJV{R
&ú+ zN{XÈN
&ú. ;N@NJX{S¨TÈN
&ú3 @RNR{W
&ú: <ZLU{U
&úB {U¨RÆM
&úI {W
&úU @X
&úY ;NKNLV{V
&ús :L@VKT{A¨Z
&úµ {I¨_
&û% GNRSbS³_À]
&û' <N>YTL¿MÂRÈW
&û( %S*MIKÂXËU
&û+ #U>UJMbX³V
&û- ÂXËR
&û/ ÀYÂ_
&û3 #]*M3S³SÂG
&û: #aÂLÈV
&ûO #Y3NbRÂNËY
&ü# >UAKHRuMySzX¨N®NËR
&ü% 9ZAMHUÆRËT
&ü' 9J·SÆRÈMË]
&ü( 'S3L·TÆXÉM
&ü, #V']3J9KHHMXÆK
&ü- 'X3K·T¿N
&ü/ MRTTzTÆe
&ü7 'fÆM
&üU 'KHSMXÆK
&ül <MAKuRy_zVÆLËG
&ý' %U¬X¯RÇN
&ý( #U%RJKÂUÇRËW
&ý, ¬TÂbËU
&ý- %SÈT
&ý. %YÇ[
&ý/ #N%XÇh
&ý6 #X%R¯SÇV
&ý7 ÂaÇIËT
&ý: #U¬VÇJËJ
&ý? ¬TÇ9ÈUËc
&ýŹ ÇXËN
&þ' VS_RaTb_uNvSwRÈN
&ÿ+ %N©N·WËW
&ÿ. ,SST¨S
&ÿ2 RNSXÈN
&ÿ® 8LS]
&Ā% 8K9NBYGSMTµZ
&Ā' <NBZFTGSÈL
&Ā( BS¢NËU
&Ā+ <N>SBXFToR
&Ā- >NFTGRMS
&Ā. BUFRGSMSoS
&Ā8 >TBRoT
&ā' 0d1X9N¯L
&ā- %TkX}NÈS
&ā3 #L%R0W
&ā8 oUÈY
&āA 1[9MÁM
&ā_ 0bÁNÈU
&āt OKoc
&Ă' %M>VBWFS
&Ă- >SBbÈMËI
&Ă1 >UFR
&ă( :LdX¥S¦M
&ă1 dW
&ă3 ~X¦N
&ă8 daÈN
&ă< :N¥d¦N
&Ą# %JÈKÊX
&Ą' 4R©MÈRÊY
&Ą( ÀNÈWÊXËE
&Ą) %M>NxN©UÈYÉM
&Ą* %M©S«NÊYËH
&Ą+ ¤N©YÈJÊS
&Ą0 ©FÀMÊbËK
&Ą: %M©c
&ĄV ©V
&ą8 RL_ZaNwN
&ąB _W
&ąM >W±NËS
&ąh >e_G
&Ć' #N%WJI|N©[ÈT
&ĆM Èm
&ć# <M>RbNsS£[«L
&ć( >RWUresV
&ć) WWYMrTtS£L
&ć+ <NWTfUtR£RËL
&ć1 >XWYXNYNfV´NËM
&ć6 ANfTrTsTËR
&ćH fVrW
&ćN WSX_´M
&ć] XJfRrRË_
&ć± XHtb
&Ĉ# jXËN
&Ĉ) lWÈS
&Ĉ2 jUkSxMÈXËG
&Ĉ] jZ
&Ĉ§ jbËJ
&Ĉ¯ k]ÆNËL
&Ĉ³ kYËR
&ĈĞ kWËL
&ĉ( HVaR¨TÈTËM
&ĉ+ #M']HSyR|N
&ĉ1 BRGRHSuKyWÈM
&ĉ2 B[ab
&ĉe >SBZGSHV
&ĉµ cR¨AËd
&Ċ8 VWoY
&Ċt VJoh
&ċ# ¨Y
&ċ) %MaNsW£X
&ċ3 sJtS£V
&ċB £Z¨T
&ċI £[
&ċV £W©N
&ċk £_
&ċw tb¶V
&ċô sa
&Č- %NBMGSËX
&Č1 <N>RGY
&Č2 GV
&Č3 BMMc
&Čº GEMh
&č- DVsR²VÅTËK
&č: rZ
&Ď# #L%[TNÈK
&Ď' %_5L<NÀNÈKËT
&Ď( #J3]5LBNÈNËV
&Ď* #V%_5NÂNÈI
&Ď+ #R*NTNÈ[
&Ď. #L%V3R¯NÈTËZ
&Ď3 #_%SJN
&Ď7 %KÈa
&Ď½ 3i
&ď' %N(J1cRTTRVR]MaS©N¬L¯K
&ď+ -R1S}J¬X¯N
&ďI 1b¨N
&ďY -]¬Y¼W
&Đ2 4MOKÈd
&Đ8 E_
&Đt EYON
&đ# *T+M<SpN
&đ0 %R*MDRvTµh
&đ5 *T?VµX
&đ7 *[
&đ_ *Z0T
&đĒ *KD_
&Ē' <bËV
&Ē( <WDWcRËN
&Ē+ <ZDRcWzX´MÉVËH
&Ē- <ZDT
&ĒĔ ËT
&ē' 3NÊZ
&ē( <M>TrN²JÈV
&ē- 7L>SqTwN®N±J²L¿TËW
&ē? #M%W@M©SÊRËM
&ĕ# %S<SQRXKcJuNÉGË_
&ĕ' 4N<VQMnS´RÅMÈ[ÉW
&ĕ) <V>JDLVMnSÈVËR
&ĕ- uR²R
&ĕ1 4LÈWËV
&ĕC ²a
&ĕ| <ZQIÉ]ËG
&ĕÇ QTÉXËK
&Ė# %SAWBJXSjLÈSËM
&Ė% BRRXTRXWoNvLË[
&Ė) #NBNXTjNÈV
&Ė+ %T>LBTuK
&Ė1 %R>MARBTXWYN
&Ė2 ASBSWW
&Ė> CWWV±TËN
&ĖA %WAXRTÈN
&ė' <N>MdUtVÁNÈTÊW
&ė- bLdatSÄMÈS
&Ę' %S³S·R¹R¼S½SÀRÃWËM
&Ę/ 8N>S¨T³SµR¶M·S¸TÁNÅY
&Ęr »W¼R
&ę# <L@NEMFUIKK[ÊSËE
&ę' FSzV¨NÊXËV
&ę( DN¨KÈNÊa
&ę. <NLTONvMzR±NÊW
&ę1 >TFIMMvLzX
&ę6 EMLRON¨MÊRËU
&ęª >TFKLSzW
&ęÁ >VCLFLLS
&Ě( #R>RD_IHvRwM³NÊU
&Ě/ %S<RDSIMMRvIË]
&ĚU %L<YHVMRËC
&ě( #M%VdX»SÈLÊR
&ě/ »UÆU
&ěE )R*U8SLSdR«U³R´VµR»S
&ě[ %N)W8Y½NËN
&Ĝ# ¤N¨V°K
&Ĝ' ~N¶UÈXÉU
&Ĝ) 7Y¤N¥Z
&Ĝ+ 7YpN¥Z
&ĜI ¤N¥Y
&Ĝh ¤L¥a
&ĝ1 FWLW
&Ğ2 kb
&Ğ8 kVlKÈN
&ğ+ ¦[
&ğI ¦_ÉK
&ğY ¦Z¬L
&Ġ' fWiSrR©Z¯S¶R
&ġ0 KTL_
&ġ3 LZ
&ġE KiLL
&ġ[ KTL[
&ġ« D_
&Ģ' TLrNxNµMÈUËT
&Ģ( %YÀNÈWÊS
&Ģ2 ¢dËK
&Ģg ¢[ËH
&Ģ½ ÅNÈeËF
&ģ( 'S¶SºSËN
&ģ, '[(L³IËW
&ģ/ ¶[ºXÆW
&ģE 'Mµ]ºY
&ģz 'R(N³W
&ģě µVËS
&Ĥ1 vFwRxWyNzZ
&ĤD ¥T·YÉV
&ĤL TVxYyMzW
&Ĥõ ¶NÈXËT
&ĥ# %R+LCRGUMRSRzTÀS
&ĥ% RWUSyNzR³UËU
&ĥ) -SHTRXËL
&ĥA 3RHSUS
&ĥK BRCRIRPRQRSRTRXSYSxRzR
&Ħ# 3N5N8N9NcV¾MÂNËW
&Ħ% 8K³N
&Ħ2 TX]MÈN
&Ħ9 %RT_
&Ħ; TZ
&ĦG TWÆM
&ħ+ ¤M§X
&ħI +M§f
&ħY %R+]¤I
&Ĩ' %_Æ]ËW
&Ĩ/ #M4R¿UÆbËG
&ĩ# >NcM¬K¯TÈT
&ĩ, 'L¯TÈNË]
&ĩ3 #N¬I°W
&ĩ8 cM~N¯TÈY
&ĩ: ¤M¬M¯X
&ĩM ¬H¯T°R
&Ī( cX~NªUÈM
&Ī- cX~MÈTÉS
&ī' ÈaËM
&ī2 +NgUÃM
&ī8 gZÈS
&Ĭ2 PS
&Ĭ8 PVÈM
&Į( dN¤M³Vµ]ÆWËS
&Į+ ¤L³NµS¶V
&Į/ µcËK
&Į1 µX¶[
&į' %]³NÂTËT
&į( %XDMdYÂLÇMÈN
&į+ %R>NdRlM¨N¾NÊV
&į/ #T%T8Rd[ÂMÇNÊIËZ
&įA %FÂnËM
&İ% 9M[V
&İ4 [Y
&İ; [Y
&İ® [S
&ı# 8N<RRYÈT
&ı% 8NRYcWvR
&ı2 RRwLÈ[
&ı; R]
&Ĳ# #M+N4VTLÇMÈY
&Ĳ% %S1J9JË[
&Ĳ' #S%R4T6R
&Ĳ- #R%M8KqRËc
&Ĳn %ITLqU¿WÄNËS
&ĳ' aMËW
&Ĵ' #W%]*K6NÂNÊNËU
&ĴX #V*Z
&ĵ% <MHNSNcYubËT
&ĵ( 6RIJÂ_ÈMÊMË_
&ĵ3 ¤N¥V°cËL
&ĵ: 'K¥V¬X°_ËK
&ĵD %S4T°X
&ĵI °a
&ĵu ¬X°b³NËK
&Ķ2 ULZ[aN
&Ķ8 ae
&ĸ# >U³LËT
&ĸ% HSIMXYÉMËS
&ĸ) *L0]}M©LËL
&ĸ2 j_ÈMËN
&ĸ§ %MjTtYËN
&Ĺ# %T+R¤M§U
&Ĺ+ /R¤L§V«N
&Ĺ7 +[§N
&ĹI §_«N
&ĹY +X/U¤L§T
&ĺ' %K(M0[1_8L¯MÈTËK
&ĺI 0R1]
&ĺ_ 'L+I0U1V8LËN
&ļ( YWdWªU
&ļ1 YWcVdVzJ~N
&ļI ~a
&Ľ_ *N0W
&Ľs 0L1b
&ľ( (N>NDc
&ľ0 %SKTLd³LµM»NÈJ
&ľ8 Di
&ľ| (MMh¨KËN
&ľ« 8MD]
&Ŀ1 %RcW~N
&Ŀk cY
&Ŀº cLÁe
&ŀ3 ,U-X6N
&ŀ: ,U-Y
&ŀQ ,Y-W
&Ł# %S«L¬L¯X
&Ł) ¯Z
&Ł3 ¯X
&Ł: ¯b
&Łq %U¯T
&Łu ¬R¯Z
&ł# #N9MÈ[Ë[
&ł% RNUSËU
&ł2 UbÈT
&ł9 USV]¦NËN
&łA V_rN
&Ń. JNÄUÈSÊVËM
&Ń/ %MÄ[ÅKÈJËV
&ń# %M[VaUuVÁNÈM
&ń% %N[RuSÀN
&ń' aUuT
&ń8 [VuWÈM
&Ņ/ %N-TCMÀWËS
&ņM NN°TÈb
&Ň' 'N2]¬W®T¯KÁN
&Ň, ']2T¬R®S
&ŇM 'L¬W®U
&ňE 'N³[´I¶XËW
&ňG ¶]ËG
&ŉ( <N>UXMaSmLrTsVÈN
&ŉ6 >SXNaJsSËX
&ŉ§ >UrRsUtY´N
&ŉÁ XLshtH
&Ŋ2 nSËM
&Ŋb nX
&ŋ2 EWO_ULxR
&ŋg ETOUWLËV
&ō# %T4S6SHNMN®S
&ōM 'G®V
&Ŏ' %V>U±NÈKËU
&Ŏ) <YARÈNÊSËM
&Ŏ1 >SARÈNÊW
&Ŏh >iRNTK±MËK
&ŏ# >JKV¼_ËM
&ŏo Ki
&ŏà ³B¼bÀN
&ŏí ³hË<
&Ő+ #N%T|]}R
&Ő3 #N%S|W}R
&ŐI |a
&ő( sRtT¦N
&ő6 #M%RsUËN
&őw sCtf
&Œ' (X<XËI
&Œ3 ([<W>L}LËK
&œ) %M}L©S®U
&œ: }M©V¬R®]
&œM ¬a
&ŔI ¥UªU«V
&Ŕs ªK«e¬N
&ŕ% STwY·NÉ]
&ŕ( ¨NËa
&Ŗ% >HEYOJRLÉTËT
&ŗƇ 'M<Y>VCN¢M±N
&ř_ )c
&řs )>*o
&Ś¾ YLÉb
&śM 'J¬R°S¶U
&Ş+ #[>TJM´NÈUËN
&Ş3 #R%S>f´GËL
&Ş5 #R>T´[ËM
&ş# BJWY
&ş% 8MW[XN
&Š. #drS®T
&Š/ #b¤N«M¬U®R
&Š3 #NrR~L¬R®S¯X°R
&š# %NBTÈR
&šU <UMT
&š¶ Mn
&Ţ( dTrN¶XÈYËK
&ţ/ ÅNÆh
&ţ2 AkËL
&ţA AVÆ[ËR
&Ť1 >TFVGLÃM
&Ť6 <MtKÊTË_
&Ŧ% OY·N¸NºUÃK
&ŦA LTO]
&ŧZ bMoe¢L
&Ũ2 UVVXnTÈN
&ũ2 lWÈV
&Ū# vU¨NÆLÈNËN
&Ū1 <NuNwVzV
&ū# -S3L@XKL
&ūU @Z
&Ŭ' %ZfXvS
&ŭ# TIÈSËV
&ŭI ~]
&Ű( ARC_rNuN
&Ű8 AWuL±[
&ű8 7Cwf
&Ŵ% da
&ŵL uZyT
&ŷ2 %NGSXNscËU
&Ÿ% #W%M<W>d
&ŸT >IË]
&ź( HY¶N¼NÈR
&ź) HTÈZËH
&Ž1 u[yU
&ž2 fUÈV
&ſ( _M£R²cËR
&ſ2 UMoN¢W£U
&Ɓ. <VMSrS³N¶UÂMÈS
&Ƅ< ®bÊT
&Ɔ' #NcS©_ÁM
&Ɖ8 lJm]
&ƌ) 8U9X
&ƍ- iY
&Ə1 ENFTÈb
&Ɛ% %N>KuVËW
&ƒ7 #KÈYË]
&Ɣ( %NXUÀMËY
&Ɨ¯ #N%V±hËC
&ƙN va
&ƚ0 »[ÈMÊR
&Ɯ3 <e>MËN
&Ɲ_ 1Y}L
&ƞE >N¸[ÉM
&Ɵ1 %RzY
&Ơ( %b¥T
&ơ' <d
&ƣ: td
&Ƥ½ ÅVÈXËG
'# zS~UÂXÈS
'% %W0S1R9GALJTRMTNYRbR¯RÈVËX
'' %]4T<W©TÈUËR
'( 4M5[;R>MDSHN]JcRrR³a¶J¾MÀIÆKÇNÈJÊTËU
') #N%S4UH]XV{DÈSËS
'* %SMS¥S«IÈYÉUÊX
'+ >L©V¶VÈVÉTÊW
', DVMVpSÂdÈU
'- JVdesN¥CËX
'. %R¯S¿NÃVÄTÇiÉUÊN
'/ 4N5NºX½RÀRÃUÈMË_
'0 MKµW·N¸R»WÈJÊXËR
'1 5_6T>S~LÈW
'2 %M<NAMBTOTUMV]XMjRoR²SÈKËI
'3 *S,R3M5T:R<D>NGMKSMR_R|R¥R«RµL¼T½NÈNËa
'4 %T<UDVUXpR¨N¯XÈMÊS
'5 #M4Z8R@SNRbS¤W©M¯SµR¾KÈN
'6 4L5[>THNINaLnNoS³K½VÂNÈH
'7 #R%J)W3R4RAN©YÂMÈYËM
'9 >RJNfSlT¦VÂMÉVËX
': #S.L/U<NJNrRsTtR¯i
'< 3M4N5T9V>LJLgSpLqT|T}R¢L£R¤R¥R¦T®RÄRÅMÉT
'> 4]ARBUjTºTÈNËK
'? *R1N8KÈTÉNË_
'@ 0S5RBRVRpRyR¤N«VÆR
'A 9]VX]ZÂWËW
'C <T]JcRvUwUÈRËW
'D 'L1S8J<H>WBLHS³N·R¸RºT»VÁMÈU
'E 'R@ZLSTN´M¶K·M¿SËU
'F (R7R<T>I´NÈUÊ]ËK
'H #XFSrZ¨[©KËR
'I <N>L{S~R¢R£T«i°T
'J 4M>L¤M¯R±M³RÅSÈXÉRËS
'L #N<KHSTTsN¨SËX
'M %N'L<NNLQT¬S®V¯T
'N KRLLQSXRcS³X¸RºM»R½RÃMËI
'O %SJZXR²M¾SÈHËU
'P <NBNaLtSÈVÉeËK
'R %Y4W8L©RÃLÊR
'S %X8J<RÈLÊ]ËW
'T *GMSQTzN¶NÂgËU
'U ARKXÊ]ËL
'W 'M4W<N>S¥WÇMÈHÉMËX
'X #L:R;TÊXËZ
'[ (M.T8V¼S½V¾SÃYËL
'_ %J©bÊY
'a #M/R;RcTdR©S³NÈNÊIË[
'c %_4R6S<DuNyRÈSÊU
'd <N@SETGROUÂMÈM
'e >WLUMS©R¯a¶NÁRÈMËR
'j %SOMZSdS¥R«S¯SÂRÅRÊU
'l 3S<JARuGvTy[ËS
'm )R:SJM¥XÂVÈRËT
'q #V0V>MYW}N¥VªV½M¾NÃNË]
'v .S<LJ_ËT
'y %S-R<RcS¯SÁd
'} #N%S'N6T<RcRkMmRvSzM¬S¯U
'¤ .W/R2TJLMN¯N³MµXÈMËD
'¯ )NjNv[±S³HÅLÈcËG
'° (M>N¤M¥W©NÈaËT
'¶ %U1S©T¼RÆRËW
'¼ 8MËd
'Å #W%M0K8KVW©N¯NÉVËV
'í %R0M9U>MµNÈYËJ
'ñ %L/R4M<M?RMTpMsM¾RÊUËX
'ö ]Cc]
'û %N<L>YTKqN¿LÂRÈU
'ĕ <YQI´TÈLÉZÊM
'ė <MdTtXÁMÊUËG
'ķ <[@VFR¬MËK
'Ɔ #NcA©cÁN
(# 4S>SIRcRiW²ZËR
(% (S3SªU²[³SÉRÊT
(' 4R5UCRJUoS~MÅRÈY
(( %T5SIT¤TµW¶WÅV
() <W>LHRrZ©TÊSËT
(* %S>UbTuVÈTË[
(, 'S(N>RHRJNMMNSVU¤NªM¬VÅZÈT
(- ITcSrS²RµYÅVÈY
(. DSJNaLb[mRpMxR¤V²TÅRÇMÈR
(/ µX
(0 %YKSµU¶W
(1 #V4]5S6SBSWWYMcTÆN
(3 #S<S¬R¶R»R¿SÃNËS
(5 'T+M-R4TdY¦NªR¶]¼C¾NÈS
(6 %UuM¤KÆTÇK
(7 'V3b4_ÂcËJ
(9 ELOMQRbVdUebnM¦R
(: VMr]sU~R
(< #M9S>NBMÆNÈRËV
(> CRMRWXXLdY¶[ËS
(@ *R4S<R>MERQRrR¤SÂSÇNÊLËR
(E #UVNd]~M¬SËT
(J %N+NCWIRJRQRbR±R³RÂWÅRÆS
(K )R0N1R;Y>SBMDMKSuT»K¾T
(L %M/M9NMRWTXTaRzN|R¨R³M´SÀVÈMËT
(M >NHMJNNSTHaI¤S±MËc
(O 4UANELIRaN¥V²RÆMËR
(P ~NÈVËT
(Q 'K(Z.R6NË]
(R +M<R]NcR²T¶SÈRËW
(T BMQSzLÀMÊS
(V #MDV[U|U¨WËJ
(] >TfMrbsN
(_ )RÈe
(b 'ND_VMnXÅTÈU
(d <S>MÅNÊTËR
(f >MWYXMoTÊW
(g #SmhsNÈNËI
(i BTJRreÂS
(j 3S4R6RBRCVDRdTgR¨RÂRÈR
(l ASBNdNoSub±MËM
(n >RMR©KÂMÇMÈVËX
(r %N9J¸TÅ]ÆZ
(s *R.N2S:S|L¢M¥SªN½SÈMÊS
(t ?MEWO[
(u /T:R<Z¯MÊLËU
(v )I*[H[ÈT
(x fd©N
(| (b<U>MDM|R}SËN
(~ Ih
(¢ RNcTÅ[ÈZ
(£ 4NdT¶]ÆZÈM
(¦ IbÂN
(© JcYM
(¯ 8M·NÆfÈTËM
(° ¤bÇN
(± +K/cXS¤M¨SËM
(´ RS§SµRËf
(µ ,M-T2RoTsR£M¨U
(· #N<NÂKÇMÈMËa
(Ç #LiR
(Ê mc
(Î uNvS¨K²]ÈRËU
(Ï %N5_
(Ñ ARBR
(× JZÅXÇKËS
(Þ 3X6V
(ð >JCNÈRÊSËY
(ó J]
(õ x[
(ù 3ReU²YÈRËL
(û Âl
(ü 'SÆd
(ý %SÇaËS
(ă d_
(Ē <WDYËL
(Į ³RµM¶YÆU
(ŕ Ëf
(ź HY¶N¼NÈSËR
)# (IAMuRwT{S|R¬V²RËV
)' <X©Y®S¯YÃRÉY
)( JUrF²WÅSÈ_
)) {R©S¬RËh
)* #N'M4U7T9K>F_HlRvM{T|R¢S£S®WÇKËU
). #K.R0S7R:RDNuS{S¦V¯R¾UËW
)2 7L8MPS²ZËW
)7 #U%U)R,S4TËR
)8 3VDVIVJMQUiKsStN
)9 4U5SHNXSbUcVdRhKmSrTtSzH©W
)< <T¦J¯YËY
)@ #N-S.S3N4R8RHUXRjRvNyTËU
)C *LDMuTvVwUxS¢N¨MÈJËU
)I 0RVI{S|S}R~T¦S§R±V»V
)J %M(R,M/R<S?MpRsSuHyVÊZ
)P #T'M<WcRtUxN´N¸K
)R 7T9M<SuR©MÈTËW
)S 7X8R>NwM¥K¦UÈU
)U >XFTGTHTyV§LÉJÊN
)W >ZvMzUËK
)X %Y)T8X9R:]
)Z ?SGTbMqTvNy]ÈMÉJ
)] XNsW£S
)_ *[0R}KËS
)c uYvVwUxS
)i #L(R)R-T8R:SmRqRuNyS|R£R»SËR
)j ,R-R7TXRsTuMyR¬R¯S»R
)n HS®R²M
)o <[?RNS¶S
)r .NµN¼TËU
)x ?M[T]SbYcTdUzK´NÀH
)~ >TALYNnRoSyS
)¢ >MYXÀM
)¤ .X/U
)¦ IRSSÈU
)§ >XjRrTÉI
)« 'I<MDSWSË[
)¯ >KkKËT
)· (NkK|M®MËU
)» %V4X6T¿NËX
)¾ :RKV»T
)¿ 8XPU·N
)Ã %Z7G8ZËM
)Ð <UASBLHN®MËX
)Ö A[ÈU
)Ø ±@ÈVËU
)á 1N7[ÉV
)ä <N>WASCUWRyW
)å ,S0RVM{RÉR
)ó %N4M>TGRJWVRnT®S
)ô 7a9M¢S£I
)÷ :TKR»S¼M
)ú <WJUNRÈM
)Ą #N%M>NxN~NÈY
)Ć #Y%VÈU
)ĉ HSaUuN
)Ğ kUwMÉMËV
)ğ lVËN
)ļ cZdS~H¯N
)Ľ 0W
)ŀ -VbV
)œ %M}L©U®T
)ƌ 8V9W
* ÈRËT
*# %T+IJS~S£R¦S°SÈV
*% *N8V9LPRQSb[vSwS¦N«S±RÁKÃMÊSËZ
*' 8S<W¥T©YªN¬TÅNÈT
*( %W9TARBNHIcWfMvE³Y¾LÀLËZ
*) 8W:J;MHRxNzR«J¯S±T¿UÉNËV
** %e'RcZ¿WÁIÅBÈYËU
*+ <W>HÈRÊYËR
*, 8R9SHMMTWSkN|M°V¶NÈ]ÉSËW
*- <LRKÈ[Ë]
*. %V3R>N¼XÇRÈaÊS
*/ ,N4S:R@R³R·S¼S½RÀTÃMÇKËU
*0 MMnS³RµT¶U¹S»SËR
*1 5V<NgT¶RÃMËW
*2 'N3SBTUSWVXKYTjSÈKËM
*4 %XQRÃRÅMÈJÊXËU
*7 )T,R-S/S|SÂUÈRËK
*9 >fQMvaË]
*< 8N9WbMqRvL£T¦W®R½TÊR
*> ,S-NWRjTuR¤U·aËM
*? %V(T/R<S@RDRRSkRoS¯R¶TÈUËV
*A CWXLÁbÃVÅNËS
*C cSvSÅMÈRÊXË[
*D -V2SMXWTwN¸RºR»RÈVÉTËK
*H 4R;Y>SFVbWºRÉIËW
*I #NªR«e°RËN
*K RLUSVNuYwW¢N¥]½SÃNËN
*L uUwRyTÈKËX
*M 'R>NML¤N¯X³TËR
*O >RFHOSzL¾TÅLÊMË_
*P >XLNTMXN_MËS
*R %Z;RBNCRÁMÃV
*S <RTNlRuMwSÊZËT
*T BLMWQRUR]NuNzM®LÈ_ËT
*W 9XCKFUcRËZ
*X :R;e
*[ #Y%R)S8M;N¾RÁNÃUÅNËL
*e 9RHSrN¤NªRÁVÈKË[
*m CI°Z¶NËY
*¢ %U}NÀCÈTÊR
*¯ %ScSkSÅN
*± /S>STK_NaLpVËS
*¶ %U*T;MFNrN¼UÈNËX
*¼ BSJNuSySËW
*¿ 9bËN
*Î >MCU±_¿MÈMËS
*Ù >XcX~MËN
*ß HTpWvS±LÈWËL
*â 8[HRRRaS
*ê 9SzTÊUËL
*ð >]ÈUËF
+# #S%M(F8SXN£T¨K¬Z¯M¶SÃR
+' <U©S¬[¯T³NºUÊ]
+( (T3NALbK¨X¶_ÅMÈX
+* #_%KAKBLuNvS|R¢S£T¦V¬RÊXËI
+, HNMSNSrUÈN
+/ %SÃSÆN
+0 %U'L´N¶]¹RÆUÊV
+3 %W'M7R9N>WLRWNXM¦S¯S·N¼S
+6 #N%XAYBN{W
+: %W.R/Nf]¯S
+< (N+N<WAKONcMqN¨NÈWÊY
+? #T³NÈUÊU
+@ %R(T+R/R<TAR|R¤U§SÆNÉRËL
+B %M3V5NHSQRRSWRaTdV¢T§R
+C <N>SENvMwUzSÉ]ÊVËS
+I }S¢R¨VÊN
+J (N+S0S3S7T9J<U>RANER¤S¥R¶S
+M <R_V¤K°S¶T
+O #R%SÊMËC
+P <gÈK
+Q %W'J*N+W3M4ZQMiN}V±MÈM
+S %M7_ES¥N±NÊW
+T #N%SÉVÊSËV
+V 1NDXhM¶SËT
+W DTNRzZ®N
+Y *R1NËZ
+Z #X*NbYy_¢MÈZ
+[ 4X5R8[·R»I
+b ;N>UVFWTnX¶RÈTËU
+c *I<XBSJNyR
+d %MASEXWR¶R
+f ATMRWX¶NÁM
+g %R6MDNEVWR
+h DXJNWT¨Z
+j (N.R/S<UVR§Y¨M®S±M·R»NÈR
+n *J<XBT{N
+v )U>U@U{MÈK
+¦ <V?MARBSGSÈL
+« 'V*MAMFRËT
+± #L%S@SW[{N
+· <[?MAVBSGRHRuMvKyW{N¶NÈL
+Ð <VATYNqLvLyTÊU
+Õ 'W(X|L
+ð ³LÈZ
+ÿ %NSK©N¯N·YËY
+ĉ #M'aHTyR|N
+ħ %R¤M§R
+Ĺ /S¤L§V«N
+Ş #[>RJM´NÈUËN
+ƈ #W*MGVbWuVÀNÈLËM
,# %N+a.N3S@MDSKUMN¤NËM
,% #T.S3S9W:SER¯S±RµNÆMËN
,' /R:RE_WSdTiRwN¬R¯U°W¶RÈM
,( 'R9KDNTRlRoM¢S¨R¶KÆYÉN
,) +T.R7RcS~N¯NÈ[
,* >RANoRp]qV¯CµYËT
,+ '].V3TJSeR§K½N
,- 'Y3_IRN_¯SÆMÊNËK
,. 'S(R)S?S@RpMqX¥NªSµMÊN
,0 ¶KÈh
,4 'V:SESITXSeRÈLËS
,7 'U.R3TAKÈUÊKËS
,9 #RHJVTYSfUiUmRËT
,? )L:MKV¯KËY
,@ 'R.L3R:M@RMRNRURfTlSpU®SÂR
,C *NoGuUwV¢W£U
,E 'hÁNËN
,I ¨[ªXÂLËS
,J %M+R@UMRURqU¬RÂMÈS
,P 9MÈ[ËT
,U @VBIGSHVMU¨NÆK
,W 'X.S3RIRJScTËK
,X )S7U9U:V
,Z #R@SBNoTpRqU¢C£LÂK
,] W_
,_ )T*U+S0S1T}K¨SÂL
,i #R'N:L@SUUpTqR¯RÈR
,j 'L)R*R:M@SUSlRpSqU¨R¬SÊN
,r Kd{N¥UÈM
,t EMOIU_
,x ]NgWhUÈL
,~ 'HEVFUGTHMISMS«NËS
,¢ 'JµNÈTËT
,¦ DMEYFRMU¨MÂLËT
,§ W[ËN
,¯ 'J.N8MÊVËW
,° 9L¤M¥R¨[ÂLÅVÈT
,¶ 'S+c
,º (W.SËN
,» .L/[MclN¨L¶LÂN
,Ã 8V9U:RËJ
,Î %U»LÁNËX
,Ï #ZÈb
,Ò )N8L9L¨UËR
,× DLN_ËT
,Ý M_RW
,ä <N@]NWqNÈM
,ï 'KwKËf
,Ğ 9MkUÂNÉYËJ
,ņ 9LÂLÅXÈRËK
-# <MIVaLdaw[~NÅU
-% 3S>LRRTRZRwNyR|R²T¸RÆVÈNËR
-' 5RVW¿bÅRÈW
-( DRORoR¶R
-) -NDVTRvR¿MÀSÈMË]
-* XN±R¿]ÀRÅIÈU
-+ DTVHbLnYqXzS~R¢JÀN
-, IXJWQTcReViL¥R²SÆXËT
-- >NRNgRuTµRÁTËU
-. 'R3N<TbLfRiSlSµN¾NÀSÃRÆRÇSÉS
-/ ?J@RsM³XÀSÅ[ÆHËX
-2 BSDNEYFRaHjT±M²XÈU
-4 3WPUQRUTdTiN±T
-6 #R?NDN¿JÄZËX
-7 %S.M/T3[8R:SÂT
-9 ;NdUeT~LÅYÈUÊL
-< ELNTeZoUwN¢W¦NÄX
-? CM¿NÅZÈT
-@ ASBSeRiSwU¢RÀRÄMÇSÊRËM
-A 3NBR¯R¹MÂZÅKÆVÈKËR
-C rS²Z¿YÈX
-D #L%U3K4R5M6R>SrU¬SÈTË_
-F )Rq]¢M¨RÈSËI
-J %M3R5R>SdTgSuR®S²R´SÅRÈR
-O OReZzN½RÅZ
-S >JaJfYtSÈSËT
-T ?NDNMTe[ÉSËU
-W 3VBVITJaNSzSÊN
-Z +Mo[¿XËN
-c ¿]ÈSËM
-i 3N<T>RJRQS²S³R´RÂSÄRËR
-m 3UJY²M´ZµWÂ]ÆXËM
-n qR¿[ÄNÈWËN
-t OScM³NÈU
-¢ ¨M±L²JÀU
-¥ %L3XÄU
-¨ %SrRvSwRÅMÈUËS
-« FRÈ]
-® SSuNwS®J
-° ¤LÅb
-² %X+N»NÀWÅVÈM
-Â qR¿[ÈXËL
-Ç iU
-Î %YSNµN
-á 7MEboS
-î >KdKsVËT
-ô XNsT¢SµUÈR
-ö #M%S]RµL
-û ÈJË]
-ü 'V3L¿NËR
-ý ÈT
-Ā >NGSMTÈSËU
-ā kY}NÈT
-ē 7KwN±K²M¿WÈTËT
-ĕ uT²SÈR
-ě ³eÆD
-ƍ iZ
.# %R)R3LHNRSYTgRlRzU}M~K£R¦M¬N®S¯U¸NºR¾LÃR
.% 3U9N>LFSPRQSRRTNXSZR]ScNÀUËS
.' JhLV{N~SªU¼NË]
.( 4T9RbR¯RµK¼UÃRÆRËS
.) .N0RXMjRrSwSyU{M|S}M¦T«M®S¯R¶S¼T
.* FJba~R£HÄ]ÆZÊZËR
.+ %R'L(S,S1S8M<R@NBTJLVR~R¨S¯S·RÂN
., #M.W1S2R9UHNIShRiRoNpVqR¥N¨U½N
.- 3SBMGTIRdTqSsR¥M±SµRÈS
.. TRcM{M¶R¿RÃUÆSÇUÊT
./ #N4N5TµS¶S½TÀRÅUÇK
.1 %N5SFT]ShV{NÈV
.2 BNERURWSsR²R
.4 @RBRPRTRUXVN´R¼[ËS
.8 BRERZScSgRÈN
.: <hfTrStN©M
.; 3TIMNSSRaTqRuSÈMÊN
.> %Y8LbSoSuRwM¶UÊMË_
.@ %N7N@RBSHSLN½R¾UÃSÄUÈHÊRËY
.B #c%a6M>W|I±RËV
.[ ½U¾VÃYËS
.a %U+N9SÊ]ËU
.k #X4J>SVL{S¢R£R¥R¦W±W¶XÈL
.s <ZM[NN{MÈN
.¢ ~Nµ_¶XÅWËN
.¬ ½TÃa
.¹ ©D¿aÄT
.À %R<W?V@RGK´N
.Ä J_{MÈY
.ę <NLSONvM±MÊW
.Ń JNÈTÊaËL
.Ɓ <VMSrT³N¶XÂMÈS
/# 4W7T;F{L¨R¯T¼[ÅVÈM
/% ·W¸YÀ]ÃZ
/' ¶cÁTÅ_Ç]ÈS
/( %R)M*R4N9N¥TµV¸R½RÂMÆLÇSÈLÊNËZ
/* dRvJÁcÄRÅgÈMËS
/- ~DµH¹NÂ]ÅgÆUÇR
/. }MÃ]Ä]ÆZ
// 8N9M·S¸UºT½TÃN
/0 µY¹SºV»W¼XËS
/1 4XµRÃGÅUÇYÈJËR
/3 #V'N.R7RLRMRªS®RµU½M
/5 ËN
/: #T+R:R>NKRdNhMqRsNtT
/> )V*N,S?RdWqSuN¢N®RµSºR
/A ·T¹HÀTÂaÆY
/E #NAKKR¬R®R°RµM¶LÆgËS
/F )V@WDM³U¸R
/G QR
/J %L(S4U9NdS¶S·T¸RÅTÆS
/K :LJL³R»U¾UÂLÅX
/L %RMShN{R¦R©R¬RË[
/M 'S6MNR¤R¯SËN
/Q #S%S+U-R.RMN|MÀMÂL
/V #R}S¥SÈNËS
/Y LR¨T±N²MÀNËY
/[ +M·Z¼V½Z¾RÇN
/a ?T{N©UÃTËW
/b #SKR¶ZÅX
/i (U/R:RMN¤L¦SµN¹SÀUÅSÆTÇRËM
/k VMdU{R¦R°NËV
/p -R0N1S:ULNdN~M¥R¨R
/s 'L)T,N0N@SÈN
/u .RcK¤RÀNË[
/v )S/N2S>G³W¸N»S½SÃM
/w NSqT¥TËM
/y ºR½SÁj
/´ ³RÀaËb
/µ -R@RoL£N¦M¨TÅNËY
/¹ 3N³RµM¿UÀLÄVÅX
/Ä >SvUÈZ
/Í *N<S?TpW¨MÈNËL
/Ú zBÊTË_
/Ń %MÄSÈJËW
0# MLPRbhuUµS¼RÅbËX
0% ERORVRwR³M¶R·M¹VºR¼T
0' »SÈh
0( 4[>MAHHLITPInTxL~SÊWËT
0) :MASIRxS²S»]ÈMËS
0* LXaLwR¹S»RÈdËN
0+ AMµS¶U·VÈJÊWËY
0, 3ZpT¥N³N»U
0- 3RDSLTMNQRuNvRzT³S¹T¿aÅGÆL
0. ³IµIºR»[¼jËb
0/ %S'L³]·M»GÄXÆWÇNËM
00 OSoM³@´Z»iÊN
01 %N4REMcRsSvR
02 3K5R6REROTQNlSsR
03 5T6RDRyR±SÈN
04 KS³RµY¼[Ê]
08 ERPSÀNÈLÉM
0; uTµMÀc
0< 4YJR|M´NÈ]ËG
0@ KRLROSTS±S³N·R¸R¹R¼MÅRÈ[
0A 8G9H·U¸V¹T»Y
0C xT²S³M´V»VËS
0D 9KµY·T¸R¹WºU»S
0H %KºSÄVÆUÈJÊVËT
0J LSOSQSRRVU±R²SµR¹R»R¼KËS
0R ERIN[RzR»RÈRÊN
0T #NTUXN]RfRÊY
0U HSKZL_cR³M
0h DIFRJYL]sSÈM
0i DSLROSPSUSZShS¸S»T¼LÈR
0l AR
0m JNbUdU¥MµYÅIÈKËV
0q 'L4T³Yµ[ÃXËN
0t EUO]VLxSÀL
0¢ CM~MÈa
0£ #NÂLÈU
0¦ K[Le³K
0« DTµNÈNËM
0¶ µa¼X
0½ 3UxN¿LÈVËJ
0¿ ·d¸b
0Á >MCUDSvR¾X
0Å 8K9L·R¸R»f
0Ç Q[
0Ì VX
0Ø CR±W
0â ·_¸bÀN
0ê 9RÈZËI
0ì ¹_ºc½N
0ø ¹hºU
0ě LU³N»TÈJÊRËX
0ġ KTLb
0ľ %SKWLc³LµM»M
0Ŝ ³V´E»Y
0Ƃ 9M»]Ëb
0Ƌ bauT¶TÅ]
1# %Z4bXUcSÁMÆMËM
1' 4X5_>YiJzSÇdÈd
1( %T*N<_>VDSTKVIXJ_HbVgTnWrNtL³L
1) 7NXTYS]UbNjJuSÈWÉNÊS
1* EMHUJRiJ{L¶]ÃbÇ]È_
1+ 4X6T<N>[BUDNWIlSzS´NÊS
1, 3[gVhTlS
12 5MBSINOLYWiWkSoVuMËL
17 4U5Y
19 QMfVhSiXlWËU
1; 'R8SXDÈI
1< gSlW¦M
1? ÇjÉIËS
1@ %SHTQMWWiS¥RÇTÈR
1A HWXRÃNÈUÉL
1D FS´TËf
1J 4hxU
1O %N)XÈNÉMËc
1P 'N>_GKËT
1W 4L5UBWÈXËM
1] X[rM
1n <M>fÊMËV
1£ %N4T>McbÆIÊJËY
1» H]¶SËN
1È LNvRyV
1Ë uKwXÈNÊMËa
1Õ 'FMR¥R¬S®UË]
1Ö 3SAMoXsTËV
1× %U<M>]MN´N
1Ù 4RHSMR¥R
1Ú cZzV~KËM
1Ý HZ
1ĝ LX
1Ū <NuNvLwVzY
1Ž u[yU
1Ə ENFTÈ_
2# AXBTOJZT]TgThXjXoW£I
2% OYXSsS²ZÈT
2' USoUÂKÈYËZ
2( >LARVRXWYSaRbNgSsXuNÆNËZ
2* ARDRFRPRW]XT¢N£I²RÈU
2+ >UATBKETOUPRVUmS
2, VTYUgXlVnT®NÈL
2- ATEROYVWaSoUsSuL±RÈT
2. 3S5SASWTXLZS]UhWoRÈS
21 4gXYkVlb
24 3SASPTUWXSmRoN
25 UNVMWWnW¶N
26 4ZEKOboS£R
27 %M4aÀNÈN
29 OTUVVUWUYUbMlUnS
2: acsV£M
2> ATBXERWUjUsU
2J AVGRURXS]RgUiRoS²S
2L @NGXaXjVkUÈVÉNÊIËK
2O O[oU¢R£VºN
2S 9NWMY[ËN
2T VZWTYVlT£JÈK
2Z oM¢c
2] XXjVo[£N
2b UXVVWToR¢VËM
2g OUVRYVoX¢Y
2i AUBRERURiRkRÈd
2j FRRTTRVRYS]RgRiTkSwM£R
2x ]_hT
2z %Nof
2© BVWRYS~H
2® SRULVNwX
2¯ %NkW
2µ GZsVÈ]ÊM
2À <L?NAeBM
2Ç QIicÈT
2Ê aX
2Î ²aÈY
2Ñ <L@KAYBXsNtN
2ë OMUSoR¢T
2î >KGYoUÈVÊN
2ò ALjVkTÉN
2ö ]bxS
2ù 3N5MÅYÈ_ËM
2Ĉ jWkUÈIËK
2Ė BW
2ī +NgSÃMÈT
2Ĭ PS
2ĭ h]ÃNÈK
2ŋ EWO[UL
2ũ lWÈV
2ž fTÈV
3# %T3R;RQR¥RÊYËL
3' %e0T¯XÊ[ËU
3( ³R¾SËE
3) ,U7]:]<S>J{V¬M¯S
3* %X>UxN{R¢R¥R§R±T»WËR
3, '_0X}M
3/ µN¶T¼d½U
30 )W:MKSLT³Kµ[»JÆWÊVËR
37 #g%S4S|U
39 >M¦]®a
3< 3L5TsK|V£S¤T®W
3@ 6M<VXR®S¯R°S»T½RËM
3B %G5S6R{S|R~S¢U¥S¦U
3D )W,M<J>J@Z¬M
3I %N¥UªY°Z
3J %c)R-T8N9R@SaR}R
3M <S¥Y¯R°SËR
3V PLVN~S£S¤T¦R§R©U
3X %J7X9S;SËM
3Y %T<X¬L
3[ #X%['R+U,R6L¼TÈU
3d ;M<UMR¨NËS
3q ,Uª]¬U½H
3r KSLU¥[°J¼R
3v <Y>Y´J
3| .U<[GNMWËL
3¹ qS©HÊX
3Õ #N%R'[JMMR¥W©M¬TÊN
3þ 3S5MHRQRXR
3Ď #_%UJN
4% #S;SDTHSUUxTzS¿MÊNËL
4' %b<UËN
4( 5SDWIRMLaNiSmSwSµS¶R
4+ 4LDVMNUTZRwRxT
4- %L<RwU´W¿X
4. %M3N5RJRXNjRwS¿XËM
4/ 'R+R4M:SHNJRONoR{R¥S©R¸T»L¾N
41 %J(V3N4SMRbNcStT±S
42 4SAVBMHNOUUMVRWRlToN
43 #R%N)T4S;R@NXS{R¦U¬T³N·RÈNËM
44 ;SISQRUXvUwV¯L
48 >SITSTVSaMmSwN
4; %LQUURµS
4y ;RTR]SaT±S¾RÃN
5# +R?S@VdV{M§N³R´M¶L»J¼S½N¾UËR
5% 8U9V>V¥S³V·KÆMËN
5' 9S?RaNdUpRv[³RµR¶NºWÃRÈW
5( /TdM¤T¯SµXËW
5* ;YYRpRv]©T«R¯RµR½RÈNËN
5+ <N?TEMWY¨S¬T³MµT
5, 'W+T3LETNSpMqT
5. ?TbWµR¶Y¾TÃZ
5/ 8M9N¶U·U¸S¹RÃNÈKËY
50 'LµR¶_ºR¼dÅL
51 %V4J<SCNhNqN|S}R¢S©R®R
53 <S>TLRMS|R~R¼R
55 'T)R*R;V?RWRbMpT¨M¹R¼R¾XÃH
58 <RQLiToMpN¢T¤R¬R¯TµRËN
5: #R%SfXhN©R
5> #R(N)R,R0N9U<T>T?S¤R©M
5B 3RARHRQRVR
5E ,R@S«T½R¾L
5F )Z,M2R@UDMKR{J³R½S¾N
5I |R¢S£R¥T§V¨V«T
5J ,M-R/T8R>R?R|T©R«R¶T¹N¾T
5K )S.T8R|NªR³V»T¾ZÂM
5L <RwS¬T
5M 'U@RMSNR|R~N¯U
5Q %T*d}I~MËM
5V DWXNhM¤T¦S©RÉN
5Y ;TLT¨R
5[ #V4X5T8W¾YÃV
5a ;W?VLR«U
5b @NKRMSULVNWUnY¶Y
5d ?_EYrN´U
5g >ME[RUWRrM}T
5h >TJNfM|R}S~T£T¥X»MÂMÈKËN
5i )S*S,M-S5S9S;R>SRRfSpUrM}N¾T
5j )R,R0S9R:J;T>RWRºR»R¾T
5k 4K;NVNsM{S|X~T¢S£S§RÈM
5p 0N:W@R|M¥SªU»R½RÉN
5s :R~J¨U½R¾M
5u .N/R¯R³X
5v )T-R2S@V³W´VÂNÈK
5{ %N1T7R9X¸T
5| 'Z*Y<S}LÁMÃMËS
5¤ µe
5± >R@Rpa³M´WµK
5µ ,N-R2RvT~M¦M¨U´Y¼S
5¸ 7U8U·R
5Ä #R%T>YXNfN©S´MÈMËL
5Û ;V|S}R~R¢S«R
5Ü #V*L+S?X§N©U
5ß 0L1U<N@Rp[uMvM{N}N~M£N¥N¨VÉM
5đ *T?T@NµX
5Ĵ %R*_7L}S
6% ASIRJVNROSURcErN¨RµTÊR
6' 5RDUJToZ¥S±JÈTËT
6* 'R>Y{S¿R
6- %RCM·S¿fÄRÊR
6. JVqMsTÄXÈMÊK
6/ %TBMzL¶T¾SÇVËS
60 3MbMdLuJ¤J¥]¬L³Z¶Y½XÆX
61 %J4X5T6S>KfR¤RÈLËT
65 'M>TJMOMWUdTfTuM´M¶Y¼JÅJÈR
6: %UrTsRtV}S¶SËT
6> >RfW¥M¶W
6B {T£R¦S©SËU
6E >MANGMMTsT³X´NÊK
6N 9S>IXTÊUËV
6R <IORtM¶SÄTËY
6V DWVN{T|R~S¢S¤TËK
6b DWVUoS¢VÈUËK
6d )T<RDUOU³M
6f <SASONoSuNyTzL
6g oY¢W
6w %VrN}V£V¶T
6z YMoT£R¨N
6¹ »T¾UÄV
6æ #V}MÇTËV
6ý #U%S¯SÇS
6Ĕ DSKUËM
6Į ¤M³ZµNÆYÊH
6ŉ >SXMaJsSËW
6ő #M%RsVËM
7 )R
7# %R+W4_9L|I©R®L
7% 'T*R.N/S3U8T9ZÈL
7' #X%X,_2WÂWÈJ
7( %V(X)T2RBLMN|J
7) -U7Y8M9I|WÈSËN
7* %]'V*[3]AL|DÈHËL
7+ #a%M)T9H:RÂIËU
7- 'R3XÂNËU
7/ #S%S4]ÂNÇNÈb
71 4_
74 #V'R(M)U*S3R4N:R|S
7J #T%L'L)N*N4Y7S:SÂS
7v (L)Y*_
7y #S(M)S*R.N/S3S|V³M¶RÈM
7¨ #Y*JÂV
7¶ %N(L*S+YÂN
7º #M%R(Y,X.T>NËN
7Ô %W*J4S|M©UÈR
7ü #N'gÆJÈN
7Ŷ (d
8# bNe]iSmV²R
8' 5UJXQMRLÈX
8( 5KFRGRHUIRORRSTSVRXUYRZRaSmNoM´MÈK
8* 5RDSERUSVTaMeTmSoR¢N£M¤RÄRÈV
8- µW
8. 3V6SBSERFSJRUSeRhSlSÈVÊLËN
87 3Z4dÈK
89 ecÈfÊE
8< OSWUXMjNoUÄXÈYËF
8C rW²EÈg
8P >]cLrMÈY
8] XSrc
8g maÈN
8i eRfRiSmSraÊR
8j 4N6SIRJRSS_SfRgSiTlRmS¦M²S
8l AVoTuRyR±JËL
8t ?MORwNxRÈW
8x dMf[ÈSËM
8~ If
8¢ ÈU
8¥ 3VISÂIÄSÅU
8¦ DTId
8¨ MZÈUÊI
8« >SFRGRHNMNËW
8® QMSRiJwU®GÉW
8° ¤a
8Ç QRiY
8Ê aRmY
8Ë CTuUvS
8Ì VRnRoU
8Ï 5ZÈK
8Þ 3W6S
8á 7MEWwd
8è 'LdTjRkSlRxL~LÊM
8î sVÈV
8ó 'HJ_
8ù 3VeVÂNÊN
8Ā >TBRFRoT
8ă daÈN
8Ċ VWoV~M
8ĩ cM~N¯TÈY
8ĭ hTÈT
8Ř eV¤N
8Ɖ mS
9 bR
9# %T*K+LbRÉ[ËY
9% -K8K;N?IQTRRbWcUiL³M
9' EMHZOHVc®S
9) HTQRVRYRiM¦T®cÊN
9* OUdXgXlJ®SÈHÉ[
9+ <MHSOS]ScRiSmRzNÈJÊS
9- :MVSZEeZfYnUË[
91 VMYWgRiTlWnX
94 >SORRUUIVVWR]UrSÉSÊTËR
95 UNdUn_¦J
9; RUYT]U
9> <K>MW[dWlJ
9@ :LA_BDVSeRfS~N
9C >UCNORRSWR]SbRrTvTËN
9T fMÈMË[
9g VUW[bUfV
9i :NVUYNg]ÊM
9y bSlR|T¦S©L
9z RWYYÈM
9´ b[f_
: #U%R
:# #U%S(V+X<TLRuNÈU
:' %X,R0R<c©]¯a
:( #Y%[(W3L<SsJÇNËN
:) %K/R0R7W:T©X¯TÈUÉX
:* %[±ZÈZ
:+ #Y'X+S/a7T<I{R¬R®S´L
:, #L'N+X.Y0T1S9S<LNTÈV
:. %RqTrRÈh
:7 #[%Y,V/R§N®L
:9 bM¦R®]¶V
:< #U|M}S£S©N®W¶T¿S
:@ #T%N7SfSoMtT}T~S¯TÈU
:D #T+S8YËY
:I 1S}S¥TªX¯S°Z
:J %['T+G<W@MNSqTrR{J}L
:S <St[ÈZËM
:T +X0T§H¬WÈVËL
:X #]7X{M¼M
:] >WXLfRsRt_ËT
:_ 'N0S1R}Y
:e %N7W<LsV¬T®NËX
:j #R(RrRtW|R}S©R®S±RÉRÊN
:m %M+U7V°YËN
:n <Z>K{KËT
:o KX{]
:q #Y%K,V/S:W¬RËN
:¢ BK³MÈWËV
:¤ .U/]µN
:¥ qb¿S
:¯ +MBLkNË]
:» #Z%L/VÈE
:Ó >TfTt_
:Ô %Z+LwKÉUËS
:Õ '[¥W°N
:Þ %Y6N
:å ,VVM¬VÈNÉY
:é #V(W?MMLËK
:ï BMËd
:Ć #U7XJN©RÈS
:œ ¦M©T®b
;% HT³UÀU
;' :N@NMTcJxM{M¶U¿LÂKÈ]ÉN
;( HSMNNNbY¯RµUÀ]ÈI
;* HIMV{U|S¦TÈV
;- INNN£KµX¶SÀSËN
;. #R<RLRSNXRoN¢UÀSÄXÊN
;/ ¶SÀUÄVÅU
;0 µa¶W¼TÀNÈN
;3 %S9R:RLSMTXMbM~R£S¤S¥N®S´N¼RËL
;6 <TKNbMuN¬N¶WÄVÈZ
;: #T%VXMfV¯RÈLÊK
;< <NN_¥N
;A 'N3NASHUyMÈLËX
;B 4L@MVM{V|T~T¥U§R
;K 3SQRYRuTÈR
;L (RSMbToRuXÀX
;M %N'V@R¤N¬R®R¯T°TËL
;Q #X%W'L+TqNªN±MÆM
;V #M4NVM|R~S§R©U
;b #UtK¬I¶VÈYËK
;g BRDRHSPRVTuS£J
;p )RªR½UÈMÉM
;w NNbMoNtK¶d
;ª 3W>LHNIUÄNÈX
;· <MNb
;¹ 3eIYÄM
;Í #R%MÀjËL
;Ð N_
<' #R<JTNlR|R¢T¤W©JÄRÊ[ËZ
<* %U5R6R>KOR}R¢S¤T¥XÄTÈKÊJËX
<7 ,T4X|[¶T
<9 ZLeRfTgRlR¦ZËW
<Z pRqV¢[¨E
<_ }]©N
<t 8MENO]
<¢ %S¯WÈMÊNËa
<¥ ¿XÄUÆL
<¯ cNËb
<° ¤U©S
<· NV¶VÈN
<» #W,R|_ÈN
<Ð NV¥M
<× <NJ_ÊU
<í %I9URMËU
<ï )NÊNË_
<Ƅ ®dÊF
=n0 HR©R³RµiÃbË|
=n1 #R³U´UÁUÃ[ÆSË[
=n10 'N6UGRONZS{N¬R³M¾KÆNÈMËN
=n2 ËT
=passado oUtTª7«R´SµSÁUÇ?ËX
=s2 %R<S¯SÈS
=s3 %YÈYËS
=s5 %ZÈLËL
># AXBRÈMÊSËZ
>' %R8g9YÉcËX
>* ±SÈcÊ[ËV
>/ %U;R<S³R·R¼R
>2 >NBVWTXNuLwXÈS
>@ 8T?RoSuNÈT
>B JRbW
>S CJtT±WÈT
>f <X>NWVËK
>l )aCXuJË]
>n <Mui
>{ 1N7R9YÉN
>¥ qf
>Ò ?ZzK{NÉV
>ħ ?a
? ËX
?# .R/N3R4T9R:LGBKZ¢R¤K°[»K¼NÇNËR
?% 0L9R;R>RBLERÆKËW
?' %YpRrR«RÁLÇDË[
?( 5RAKBNDSJTQRYSeRmRuMyS²UµT
?) 3S<X²R¶JÇJÉIËR
?* %U)T+M>ThNvR|N¢N©T«RÁLÈNÉKÊTËZ
?, 'U8R:TMRaMdSmRpMqT°WÆNËJ
?- #M1MBRDRaM²R³NÁMÃMËc
?. #R<R?REUiRwR£R²T¹NÊF
?/ %S)S-R0R>SASaRuN¶N¸R»S
?0 >NHRINJRLT´M·U¹SºV»SÀMËW
?1 6G>R?SFRcRkSoRuRwRzR{S¢NÃJÇKËY
?2 5SORhRÈJ
?3 (R)M:S<N>TASGRQR¤R¥N¨RªRµN·MÈM
?5 (S.N2S>RWNoR¨L¯U¶R¼N½R¾SÃL
?6 +S2SNShR©NµRËI
?8 <NBSJSWSsRwR±RÈK
?: +TqS{R¯R±S
?> 'S)U,RHMbRzR©R¾RÆNÊMËJ
?? %X6RÁMÃFÉHËZ
?B 1R3SISQSTTYS]LbNdRgRwS
?E #N8R>NKR³TµS»RËS
?L %RCLJLRMwS¢R£R¦SÈNËV
?N >T?NCRENMRWRZT_TxR±N³SµN½R¾NËM
?R %U*S6R;MBRDSHRVRZRuSªRËL
?V 0R>NVN|S~U£T©SÊL
?Y (S;S¨W¬U¼SËI
?h >VJR¥VÈLËL
?k 4LQRVNzT|U}T~SÈN
?u -R.R{T¯T
?w qW¨NÈGËW
@# 'N(M<T?MARLRPT]SbN¦NÁNÈVËJ
@% 8LARBSPUTVWRYRZS_SbTuKÀTÆN
@' +R9R<W¯T¿RÈSËS
@) -N4S<M?RdRwRxSyU§S®R¯R»RÀR
@* %S<UVRWT¥R°R´NÈS
@, 'R*N.X2R8S:SIRpR§N¨T²R´NÈTÉM
@. )RJNuSyL±L´SÀVÇWÈM
@2 USWRog´EÈMËN
@4 )S>SEJHSVMoctTwKxSyR£N
@6 DMINJUKSoR´N¶S»T¾SÈUËM
@7 'R(N*V,S.S/K3R4S:S´NÂM
@C YTvSwS´e
@P <ZaN
@S 7WCTWN¥LÈSËU
@c *L<TBSGRWSyZ
@f <K>TBTLNvTÊLËR
@n <VATBTGSWR
@¦ %LASGVÈMËM
@· ?NAUHSNRWVXMÈM
@¼ ?ZBUGSWSvNyX¨J
@ä AZBTWR
A# %T+MºRÀSÁKÇW
A' %Z8THSVMbL¥[¹SºRÀKÁKÂTËX
A* %S8SHRXT¯T¹VºS»MÈJ
A+ FTGRbSxRzT³NÁNÆSÈTÊNËM
A9 HfÂN
AA %LOUÂeÈNËa
AC 'SxRÀ_ÁMËX
AJ %YOT·S¸N¹SºS»MÀNÂNÆS
Ay 9RARCUQRVR[R]RÁ_
A{ 9L·]
A¿ 3N8T9Z·M¸XÂM
Aâ 8X¥L·T¸H
Aì ¹WÆT
Aï RSSYÀLËK
A÷ #VËZ
Aø OVºZÁNÂTËR
Aā 1[9MÁM
Aĺ 0Z1F8L
AĻ SXbNwSÀMÁNËR
Aŕ SWwTÀMÉRËM
B# YRbbdZ
B% ERHRORSTXTyS£NºN
B' %VbXwT}R~W¢S©]ËL
B( %M3U4R6RcReSrU¦S±RËJ
B) %SHLIVba©U
B* %N<SFRiRsR{V¤R¦R±UÈY
B+ *NRRZRhS¥N©L²T
B, +R1MFRVSdSuRwN
B. 5VJUPSXR_S}SµSËM
B1 4WoRsRzRÈM
B2 @NBSFSGRiRoR´NÈN
B3 %N4S5TBTCSZS]R±T
B7 #R%N4[|b
B8 ?NDSFSQRzR
B9 b[¦g
B; 'NHSUSVNbSoTwR¢L
B< 3K5T<XEM|S}R¢S£T¦Z
BI «b
BR 3TGRVRWR_R~M«SÆR
B_ 'K+T0R}]
Bl ATuU¢M
Bª %R¨R³RÆR
BÌ 8NURVX
Bă %T*MdN~V¥NÈM
C ËR
C% %_<RRLoRwS¶JËK
C' %YtRuR²SËK
C) %TtUuTwN¢L²KÈU
C* #M%XuZËJ
C+ #M%RTS[ScSvTwSxR£NËM
C- wT²d´T
C4 bMqTxSËM
C6 <NtJË]
CC uY²_ÈS
Cq %N.TvJwLËZ
D 1RÉS
D# #R%S5N8YKN¢SºT
D' #X%TMSuR¢U¥TºSËV
D( #N%S)M/L4N8UMS³L´TµT
D* %R2NMRµT·S¸S¹RºR»S¼NËY
D+ #L%S'N-T>S@TFRHRrTÈLËJ
D, 2SËV
D. µN·R¹TºU¼N½T
D0 ³I»a
D7 #U%S-R4N
DS 9RÈX
DX #K8eÊN
D[ #M%M'R)a
D¿ 8WrN·ZÈUËL
DÅ 9UºU»MËT
Dâ 8M9X¸XËR
Dì #R'L8K9SMXº[
Dñ %_
Dø EVMW¢S¹XÈT
DĂ <U?NAKBL
DĤ ¥T·YÉV
Dĵ %S4T°X
E ËW
E% #N*X8S;TLU«T³S·W»LÆN
E' 'SQSµRÀLÆVËW
E* %T-UANJNdZºS½SÉNËZ
E- #S%H'K³X¶J¿VÅLÆa
E. -V8R¶N»R½U¿WÆRÊNËS
E/ ³]·X½M
E0 L]³YµN»eÆJÈL
E1 ;[dS´VÊSËR
E3 'V)R-R0G1U<K>IGCKWLKMTµH»U½W
E5 #J8_µKºf
E> #N8WµL·XºY»J
ED (N-S2T@YËX
EG ¶_ÆVËR
EM 'T³c´GËM
EN 0H1T@RKULH³[´T¸U½T
E[ %V8T·V¼M½_
Ed @_CN
Em ÆgËJ
E¤ 2a
Eæ 'Z¬R®R¯R°R¼NÆ[ÇM
Eç -Y
Eģ 'K(NµcËR
Eň ³]´IËZ
EŜ ´>Æm
F )T7R³T
F# 'M(K-S>EKTLLpRvS}H¬R¸SºM»S¼S½UËY
F' %T)_<X©U¬VÊV
F( *NDYcM~L¨X¶ZÅVÈ[ÊN
F) )R>_wR|N¯T
F* {R|R}R£S¦SÈRÊS
F, )YKV{MÉZ
F7 )d|X±N
FH 2U@SKULL³U½X
FI %L(N}S~R¥R
FP (M<eÈMËI
FS 7dÊM
Fc *K<WBSuV
Fm )_³YËJ
Fn *N<[BUqR{N®R
FÅ )Y³Y
FÐ <[ÊUËM
G# 3R5S>ROS[Rd_ÄTÈN
G% 'M/N<MAMBRHRJROTRTVSXRuRÄW
G' BRHVPTYSZRÈ[ËS
G( 4W5RISrT²SËV
G) <RHLIVnTuS²UËM
G. DR
G0 3TbSxR±TºM
G1 4R>NEMFTJTWRsRzS±R¼NÃN
G2 OSgR±MËN
G3 6SIRoT±W
G8 sR¢M
G9 RTbTcVdUuN
G; <URNSRVR[TuR£NÄR
G< OWVS¦NÄVËM
GG %N3R5N7MARJTQSVSXRvSwV
GN 3LATBRCRIUQR]R¢M
GR 3S5MBRFSQRVR[TaSxRzR~MÀN
Gb INbTcRoRwS¶d
Gk 4T5RQRaRsSuUÈK
Gl AVuTvS¨N
Gt 8MEROXoKxR
G¥ 3RITÄUÅN
G® _SwT
G½ #NÄZÅMÈ[ÊNËB
GË CRuSvR
Gň ¶[ËH
H yS¬S
H' #W%X0V;SÊXËX
H( WWYNrZtJ
H* %TJUcX¶VËT
H, 'N*R9R@WWW¶LËX
H/ ³X¶SÀVÂMÄTÆS
H2 BNX[Y]aS
H7 #T(M)R*WJN¶UÂKÊK
H8 ratMÈKËN
H9 bXdT¶RËX
HA >THUxRÉVËH
HJ %R;T>NbRfS©NÉRÊRËT
HS fWtRÈTËL
HT %R?NbacUËS
HX #R9T;TLVÂK
H] fVtU£S
H_ *[0VËN
Hm *MbT¨R³Y¶UËW
Hì ºe
I 1SªW«V
I# %M+G{T|T}S~T¢U£V¤S¦SËU
I% ~S¥XªW
I( +M0S}MªU»R
I* 0X}M¥T§R¨RªT«]ÈIÊNËL
I+ #M{T~R¥R¨T«R°R
ID ¥aªL
Ia «_
Ip ¨KªV«b
Iã (M¨g
Iď 1]
IŔ ªk
J %Z
J# >RRRXRbNzR¨M¯SÇUÈR
J% #NCTURYS[R]RbScRyRªS·SËL
J' %R>RÉRÊSËR
J( 4N6TAMBTOSdSsR~NµR»RÀSÆNÇN
J) #L%Z0R1R4XHSTSrS}N¤S¯R
J* %WAMbRdSpR±WÅSÈM
J+ %WRRaN{SµRÉS
J, )U.X9RCRGReRgTlRpTÉR
J/ %J)R@SµR¶T·SÃSÄSÅTËR
J1 6S]UgRlT
J4 %[3RQRURZR_VuR
J6 %N4N6RDSOSXNsNtN³T¶MÄSÊNËR
K# <MvS{R¾]
K' <X¥V³L½U¾SÂNËV
K) 8K:UMNXS³R»UËS
K* )R0X1J8VuW¬RÀMÈJËU
K+ 'G<VPRTRËf
K. ¥S½U¾UÃM
K< NT£U¤U¥N¦TÈM
KA 1X8Y9TBVPRvM½M
KW @NJYNUwM½MËU
K[ .S½U¾W
K{ 9NDRERFSIRORPRQRTSXSZRaRxR
K¤ .R
K¨ ISQRTRXT[R®M³[
K´ ASERHTPRXR[RaTzSÂNËM
Kº )X:V;V>S³K
K¾ :M;YLT¨N»a¾L
K¿ 8M9RGRQSTRXS[SaRËN
Kâ 8U9KFRQSTR
K÷ LU³T»a¼R
Kď FTORTRUSXRaSzR
Kĥ BRCRIRPRQRSRTRXSYSxRzR
L ËS
L% RMSLuYwTyVÀGËK
L' TXmUuWv[±HÈUËW
L) (UJLxM|R¢R©YËY
L* CYvfÀTÈU
L+ 'U<RhN{T|V£S¤T¦R§S©V¬T
L- 'M<UENuYwXÀJ
L. <MCNHTJMTXXScKyT}RÀTÈMËT
L1 %J4NFROMuR³LËR
L> <NGRWToNuZwSÊRËS
LF (S<T@M{U|U~S£U¤T¦U§T©U¬R
LK uTwXxRÀM
Lb uYwZ
Le %[M]SL®NËJ
LÈ yT
M 'STN¥R¯S
M# 'VMSNX}J~H¤K¯YËV
M' ¬R¯XÉbËT
M) 'N{R}S~R¢S£S¤T¦V¬S®L³RËN
M* @X~L¤E®T°fÈNËR
M+ %]|R¢R¬[ÉVËN
M, 'bMS¥X¨MÈU
M< <NNL¶T¿UÄNÊL
M? °h
MF %['N|S}R~S¬Y
MU HNMd
M_ 'd}L
M¥ %Mq]¿XÈM
M° ¤HÈj
MÇ QHÉe
MÔ %N@g
M× NW®Y
Mä <_
Mĩ ¬H¯R°T
Mś ¶V
MŮ °U
N >R
N# >Z@RXSaRb]vR©I´UÉMÊW
N( ³TÉMËN
N* 2R>S{S|R}T¢T¥T³N¸RËZ
N. 2T?K@Xb_»S½Y
N0 9SKTLI³]»UÈL
NB FRIR{T|R¥U¦R©S«R
ND %M)N@XKN»Z½V
NG <M±R
NK 9U³K½Z
NM TK_R¥VËX
NV £S¤T§T©VÈNËN
Nv <T>YWT´N
NÄ %K<V>MËX
Nþ %L5NORPRQRVR]RbJuRyR
Nć >TWTXY´M
O ËT
O% >RATELIUJTOTÊN
O' #S+N<N>WHKaMmNoVvL¥RËV
O( 9ZHKINJJvKÂKËa
O* #M%W<T>UÊT
O+ #R;N>[WT
O1 %J4W5R<W>JXSÈN
O5 #Y8N>YCS´N¾K
OL %NC[DTGTHXSNuMvLyV
Oz @TAToUÊN
Oà %S+N>M@NAXCXWRuNËK
P <T>fwJ¥KËT
P# #I(M9N<XBNrMvN¢N¥LÁKÉS
P% ?MBMRLsTÉNËb
P' #R%W<TBS
P) >YËU
P- <X>JBIRL´NÁMËW
P4 9M>UcSÉMÊUËR
PD AKBJÈL
PP >UcMtVËM
P¨ <X>ZËD
P« 'L<V>R
Q #Z%X
Q# #U(U*T+YÁN
Q' %VÁLËc
Q( #_(V3G4KMNQNsNÇM
Q) %I,S.R3R5L©WË[
Q* %W*KxMÈRËU
Q+ #V)R3S<]>MQMiNÀNÇNÈN
Q, #M%G+X.a3U§N
Q4 %L)T*Y3Y
Q7 #W,S8NPKvM§L¯M¶S¼MËN
QJ %U(R+J.T}U
QT +]ËK
QX #[*N9M´NËL
Q_ *T+S}Y
Qq #Y,U-R´N
Q¶ *Z+g
QÔ %U'W
QÕ 'Y+V}N
Qç ,X
Qé #S(V?LËI
Qê #L9RÊGË_
Qô %X(Y+N
R# #R4R@SERMMXNdSuR°NÇRËR
R% ORVRzR©R¸RË_
R' %V4TtSÃNËR
R( 0RdRrS²R¶RÈT
R) >TIUXLwR£R²SÉN
R* %WARMNVS~N´N¶VÀNÊMËU
R+ <RBNuS¹RºNÀNÈKËS
R- BS]McRwL´RÃSÅSËW
R. IRJVXSaRbMcSmTuUÊN
R/ #R%K4R5R<S¬S¸SºR½R¿RÀd
R2 5R6RANBUVRYS
R4 >XDYM_URVNcMÆM
R8 3R5NALQRSRVRXRaSiNoRsSÈR
R< #T5R<N¥R¦RÂM
RS (T<SBRVNtX
Rl <NARSNuR
R® RSSS[TÉNËN
S 7TÈS
S# 7R<W@RARtWÈMËM
S' #N%U+L|M¦[ÈHËX
S) AFtc{MÈWËM
S* %S(TBSkRlStRÈMÊKËZ
SD ÈZ
SS 8R9SAMrRÃMÈdÊJËc
SØ >[ÊZ
Sò t_
Sė (KANtXÈLËR
Sť 'S+K.KÈX
Sƕ (MÈe
T Ëc
T# %H+_YS²N
T% 8M9LHJQRTXXH]XaMbTcRiMrNwIÀNÈT
T' 0M1LUTVYgTzM²NËY
T( ?LDMaLmTÊU
T) #H%N+U0UFMRRVT§N«NÈbËM
T* 3Z<N>JAJRJ_MgW¢M±NÈV
T- %R8NUMVXXLZIfYnVuL£L®MÈR
T1 3UYTgUhUiSnSÃLÈGËV
T5 ULVKnZzMËU
TL CLT]ËS
Tb %RVViL
Tg VVWWfVÉLËT
Tz YWËV
Tæ xNÂJÊRËb
U <S?V@XM_yR¨G
U# *K<YyTªNËY
U% ASBLH]MScTÀLÆM
U' )L<T@UGLMW{[¨N
U) <[>I?L{YËJ
U+ *N<U?U@T§M¨KÈN
U4 )J?Y@SHSyT³L
UD M[
UF <W?LyTÊL
V VHhL|S~S£S©RËR
V' XN|V}N~R©dÉS
V) #S'M0SDMX_[ShN{S¦V©WËU
V* {T~S¢R£R±UÈY
V+ 0X1KDSuR|S~V£I©V
V, 1NDJMNÈLÉTËX
V2 XMj[
V7 %a4U<N|b©N
V9 ¦jÉR
V< |T¢V£S¤R¦V
VI >L|R£S§V
VX |eÊV
VZ ¢d
V_ 1M}_©L
Vo <W{]
V° |S¤X©T¶U
V» #_4S|U¢MÈK
VĄ ©W
Vċ £V
VĜ ¥W
Vğ <N¦VÉU
Vŝ ¢X©N
W 8KNT¨RËX
W' %NAUB[ELWRuLyS¿RÈJ
W+ .SBVHSoS¥RËR
W- E_NUONoM±M¿a
W2 >IDVEXOKW[XNÈK
W4 8N>SNRpRuTËW
W@ ARBUvUÁN
WĒ DHË]
WŖ #U½SÉW
X #W*U9R;W
X# 0N:HKYLT{K·S¸UÈLÊZËT
X% 8T9ROL|RÆMË[
X) #S7V>L¥NËM
X+ #W7T9N:VÈJÊVËM
X4 %N)S*R8T:S;U|S
XF #N)M7Z8M¥MÈLÉLÊWËL
X¶ *W;TÊN
Y (V*S;R¨T
Y# (T+[;TpM¢M®S¾SÈKËW
Y' (d1TLW¨R
Y( (_¼W
Y) (U<TJL¦U¬Z
Y* MN¼jËN
Y+ %R<TMV{R~R¤T¬V
Y, ([*SJLNL¨TËY
Y. ;R?KJKLa¾Z
Y0 DMLW¼c
Y7 (b*b
YF +RMV{T¤S¥R¦R§T¬V
YH *T;X{N¼U
YI 1T|T¦S¨h
YQ %M*k
YS (ftL
YX *T;]LW{L
Y[ ¾e
Y_ +W1]§I©N
Y¬ ¾e
YÃ ;e
Yé ([>N
Z ?UpUqT¢_
Z# %MqS¨S¿S
Z% #S8N9NGRpSvKyV~NËU
Z' .R¢_¨TÈJ
Z+ ?VoRpRqT¿NÊM
Z- 'N<JqZ¢NË[
Z4 ?SpWyV¨NÀM
Z; ATqXyR
[ #R¾R
[# )S+T2R;V¼L
[' #S%Z'T,R.SuS¥S¾R
[( %ULS·Y½VËN
[* %X'T)N8M¼S¾NÃFÈNË]
[, 'R.Y2V
[/ %L·d¼h½H
[7 #[%R8U>MHNLL]N
[A ÁNÃ]ÅN
[J %W+L8TKRÈR
[O ½Y¾]
[X #W8V
[q #W%L,V½_¾N
[r )N+M8J;N·S»[¼S½M
[² »S
[¶ %H(V+Z¾Z
[ě %N)W8Y½NËN
[ġ +NKTLZ
] >UXgrU
]% 7L8M9N>YXTtSzNµMÊLËZ
]' <NWXXUfXrRsN£R
]) <JjVtRÆNËT
]* <SWWjSrRsGËX
]+ >VXY~I
], UMfUrK£T
]4 XXsUtV
]> DNW_
]C %NXTjNsXtYËJ
]Ĉ jZrN
]č XMfSrY
^# ¨X³SÁTËT
^% 9R>T³RÀSÃVËW
^' ÂVÆWÈXÉWÊYËZ
^( rRµTÈW
^) :NDRIXrL²TÈU
^* Á]ÃYÈTÊTËY
^+ 'R<UBSDS|TµR¶SÈWËS
^, 'Y+VBLHKVSdV¥C¨SËZ
^- BTDS´Y¿cÂXË[
^. JS
^/ ÃTÅVÆUÇT
^0 LS´XµR·RºS¼RÀRÃTÈTÊY
^1 >RÇSÈT
^2 ÈR
^3 >T
^4 %WtX
^5 ´U¾R
^6 ARDRtR¿SË_
^7 #i%_*]ËU
^8 ÈV
^9 RVVTZMb[cUfTËZ
^: #T%TtS
^; µV¶UÀZÈW
^< ÈGËS
^> ,R
^? ËW
^@ oR´fÈV
^A 8YHSSRXRÁ]ÂgËS
^B %SQRXR
^C %a>KRHtNuSwV²a³N´WÈKÊKËX
^D #[%]'V8Z9TAUBVwM´_
^E ÆU
^F )a@TKR³XË]
^G 3RÄVÈS
^H >VBLXUYS´NÅKÈRÉSËa
^I {S|U}U£S¤R¥R¦SªT«Y½NÈN
^J %WÈSËS
^K .W8SBRªU³b»Y¾]ÈNËY
^L %RoRvUwU´UËR
^M 'UQG¬TÈWÉU
^N <T>X
^O %N<TATCTENJXORlMÇUË[
^P 'J<_>[?NBLRMwN±JËX
^Q #Y%X+S.R<R
^R ÀUËT
^S 9N<RXMÈaËg
^T RRTVVWZIaJbRfUÈWËS
^U <]>HHZËW
^V VHhL|R~S£RÉXËT
^W >MA[ESNSWT³N¿]ËT
^X #Y*X7a8R9U:SÊLËX
^Y (T¨W
^Z qS¢eËc
^] WaXaµNËc
^_ (_0S1XËT
^a #R?SFC½K¾SÈTÉ]ÊR
^b #Z)RMWbTcUwRÈ[Ê]
^c <_BXË]
^d 9S<UCYDW_KvT´UÊLËY
^e MR´XÈVËY
^f >J@TCVWSpWuJÃcÊWËR
^g #]%YWTbTcV}a©R´JÉaËU
^h >WJSaKÈUÊK
^i rWÈS
^j ¨RËS
^k |S~R£R©HÊS
^l ASuXvZyUËX
^m 9WANb]d[vU¥GÂ]ÈBËV
^n <U>fyT±GÈUËX
^o <_JaL[
^p )U0G:WFEzG|E¢G¥S½XÈUÉZËT
^q #R*N-IHRbbµRÀfÃR
^r 9HOL·W¸U¹UºTÅRÈZ
^s )S:U@SwN|M~E¢N¦L¨X½TÈRÊS
^t 8N9MO_o[xR
^u ¯R³R
^v )Y/M2T@XpS±G³a»S½W
^w NVqV}DÃYÈSÊcËX
^x HJPVRYZE]ScTfWgR
^y 'N´]¶LÁp
^z @TASXR±W³X´TËU
^{ 1R7R9Y¤H¸WÈTÉYËR
^| '[<SM[QFwG}T¬TÉTËV
^} Áa
^~ #NHXvLyWË_
^¢ HEµbÁWÈVËT
^¤ .W/T?KDTµeË[
^¥ 3Y8K9NIVqUÆM
^¦ <[ÁMËd
^§ 7L8L9M<NRTWTX]tU
^¨ #Z¬K®D³SÂmÃ_ËS
^ª 0N4RMRzL½XÀMÅ]ËZ
^« 'W<VDTGR´UËU
^¬ ÆY
^® RUZR[RwTËZ
^¯ %S1JBMc_ËU
^° *KHN¤dË]
^± 0G1T>X@WpXtR¤I¨WËZ
^² 8M³N·X¹RºRÅMÆIÈM
^³ wT
^´ %S³fÀXÂgËc
^µ ,H-S1R2R@WHLMSvMzR{M|J~G£L¦L¨aÈWËU
^· BFÇcËc
^¸ 0S7U8UGG·RÉXËV
^¹ >Zq[©XÊaËY
^º %K(K:ZKZcN³J»NÁ[ËY
^» %L4_5X6Y>_@LHTMJzU¢U¤W
^¼ wRËf
^½ ÅaÈVËV
^¾ :eKYVFYNpWzL{I~G¢N¥S»RÉa
^¿ 8d9b
^À <WvUwYËX
^Á /R>NCZDSWT_RaRpMsR³HÈcÊM
^Â )R@R¿RÆMÈLË_
^Ã %N7_8W9YONËV
^Ä %[<U>[MSXIÈX
^Å 8Y9_XT
^Æ ÀYÃZ
^Ç 8L9JQW
^È *LvZyS±IËd
^É ?MoU}JªJ±VÈS
^Ê 9N>VaXpN«K
^Ë CTuTxTyVËU
^Ì UWV_nS
^Í *J<W>R?RpSvKyS´DËW
^Î u]wWÃXËY
^Ï %R3]9MÈUËW
^Ð NWÂRËf
^Ñ #[A[BRTK_KaLcHËe
^Ò ?SONXNcBjNsN~I¤M¹YÉZÊJ
^Ó r_ÈJËd
^Ô %YuTvU¶RÈWËV
^Õ #e%W'V<[?a@G¢K®R
^Ö AXoY±WÆKËV
^× >VJe¯R
^Ø <VCX±YÈR
^Ù %K4XFRGRHVaRcWvM~NÈT
^Ú 8N9NCJXWzRËb
^Û ;U>R{U|R¢R£S¤R©RËS
^Ü #Y%[+W?UcRvS§M©VËV
^Ý 8NHf
^ß 0M@VXG{H|J}N~I£J¤N¥K¦J¨bÉ_ËW
^à 'W)U,I-S@U±G³X¼V
^á EYoXwV
^ä <c>LqY
^å ,X-L0I1T:]VJ{TªU¬TÉX
^æ 3RJLMS¼TÂkÇXÈS
^ç ,h
^è 1RXNjTkTlUmWÈMËd
^é %SBLcL¬W±NÇMÈXÉJËV
^ê %R<LÊW
^ì ÈNÉKËh
^í RNÈLË]
^î 8JGTsaËY
^ï >HwaÉd
^ð #N>aBNwNËX
^ñ <]?j@Htc¢N£E
^ô %N£IÁNÅLÈNÊSËf
^õ %TSMxVËX
^ö TT]RxR
^÷ KS³i
^û ÀTÂnËM
^ý ÂbÇSËT
^þ TTXVcS
^Ā 8K9NBYFU
^ą 9M>M_]ËV
^Ć %V8R9THLMN©MÈEË_
^Ĉ %LXMjWkRlUËZ
^Ċ Vc
^Č G[
^Ď #I%]¯NÂLÈiËT
^Đ E]HN
^đ *_0R<ZDTJLµRÂHË[
^ē Ëe
^Ĕ DVÈWËa
^ĕ QaÈNË]
^Ė AYBRCYXR
^ę >SDLILLWzT¨NÊ]ËV
^Ě %MDBvSwRÊNËe
^ě ³eÆi
^Ĝ )N7X>J¥U°MÈXÉi
^ĝ 8L9LBMFSËc
^Ġ 0Y1MMTaKmSrU©N«N¬W®V¯U
^Ģ cLxL}K~LËh
^ģ '[³SÆb
^Ħ %M3M5N8JTScMËW
^Ĩ %Z´U»YËV
^Ī TNX]_N~N
^ī g[ÈM
^Ĭ PW
^ĭ he
^Į >KuH¶VÊe
^į #[%Y'T8SÂXÇNÊ_
^ı RXwL
^Ĳ #i1M9MËc
^Ĵ #X%X*S?V@M}UÉTËR
^Ķ 8N9N_SaSËX
^ķ (N>YFMGJOMWVYMcW~MËa
^Ļ R[STwVÉcËM
^Ľ 0e
^Ń Ä]ÅJÈXÊVËK
^ń wIÁNÉT
^Ņ %NbXÀf
^Ň 'V~L¬S¯U°S³S
^ň 'N+L´LÈSËd
^ŉ 0SXJrVtc
^Ō 8M9MZZ
^ō HL®WËY
^Ŏ >IcI¤MÊk
^ŏ >J³b»TË[
^ő sTtfËN
^Œ 'Z(W>N}LÉEËZ
^ř )[@W³]ÈFÉBËa
^Ś 8MYWÁN
^Ŝ ´f
^ŝ ¢V£]
^ş 8K9NWY
^Š #Y~M«M®S°SË]
^š <RBTMWrRxL±MÈ_ÊV
^Ť %XtM´[ËW
^ŧ bWË]
^ū ,G-V0J1W2Y@XË_
^Ŭ %_vWzS
^ů 'JMY´fÈN
^Ų eXnS
^Ŵ dZÈd
^ŷ tZÊjËF
^Ź }TÇXËU
^ź XUcZzK
^Ż %MXS_S
^Ɓ MUuM¶hÈNËV
^Ƃ 9j
^ƃ +_p]}L~H¤IËc
^Ƈ >aËV
^Ɣ %NXTÀMËX
^ƚ %J<TxN{M~N©MÈdÊ]
^ƛ *]©T
^Ɲ 1eÁN
^ƥ §S
^Ʀ @_vN{M³e¶U
^Ƨ Æg
^Ʃ M[vM±IµUËb
^ƫ )]±K³cÈIÉHËU
^ƭ 0h
^Ʈ ~Kªg
^Ư GGMc
^ư <b>L?W
^Ʊ 'KÁWËV
^Ƴ 'IÃeËS
^Ʒ #T%R´e·S¹SºS
^ǂ cTÅYÈbË[
^ǃ >NXNtK³YÆcËX
^Ǆ ;f
^ǉ xSÆUË[
_ +T0R1T}_ÈRÊR
_# %N(V*T+X1S}S©UËM
_% 3I9MÈX
_) *M|J}S
_+ )R+S1R|L}[§L
_¶ +_}L
_ā 0b1N}L
_ĺ 'L+J1a
a ;T?RFD½N¾VÉS
a# *R+N/R0R1N@NLTcS¼X¾R
a' #X)GiN©ZÈ]É]
a) 7JdZ{ZÈV
a+ <IÊfËW
a7 %N*g
aF <I¬T³NÊe
aH ;]dYÉL
aI «b
aU <T?e
aX #Y*T;XLV{H
ao <S?d{T
ar LS{N¼Z
a¤ .R/a
a¬ ¾e
a² ¼_
a¶ *R;Y¾LËW
aÚ ?MLUXRcVzC{N~LÉV
aå ,T/T0YVM¥S«MÈT
aç ,X
aĆ #aJM©SÈT
aĪ 8MTLXS_NcW¯K
b #RÈR
b# ,S-MBLVKnWoStNÊV
b' YRc]gRuTwH¦RÈV
b) >RDWJNSWV[ÈN
b* WRcasR£NÈYÊUËN
b+ <UORVT]NtM¬M¶SÊT
b, ONUV¢SÅR
b2 ONUUbNnZoTsTwcÈN
b4 DYUaZScNsN
bQ #R%Y
bÖ bNoUsV
c <_
c# +N<U>RARvTÊS
c% 0UAJBURLwV
c' %N<UÊZ
c) 4T<XGTWRwS{IÈLËK
c- %RRJWNkNwIËf
c4 <VJLuRvM¿S
cC %N<V?NwVËM
d <SDR_N
d) 'M<VDTERGS|R¦R¶N
d* )R<NCb{TÊW
d+ 'S<RGSyS£U¥R¦R§S
d, @JD]ËV
d@ <X>MWT
dD @]EWËL
dF 'TqS}R£U§V
de DSM[ÂL
d| 'N.U<RGTyRÈM
dĚ HXvRySÈM
e %RLSMX
e' %U¨R¯[ÁSÈLËM
e( *S;SHUcSdSxMÅSÈXËR
e* %Y:T@TBNOTQSVTYMdMnUtR¿MÅRÈI
e- MNXRYRbR¢R³UÈNËW
e. %R*M-NOSURÀGËb
eC )W´_ËL
eJ %T:R>T?MERGRHSOMVTÉS
eR %N.N/S:TDRhRvRzR|R¤R¦R¨MÈL
eW 0N>YDKMRpXvMzR¨NÈR
eh *K<XDY¢Y
en MjÁN
f C_ËR
f) BNWSÃN
f4 CSËW
f5 @VpR³NËN
f± p[
f¼ AUBLMRWTyT
fÉ <MC[±K
fã >JCc
g }R
g# BLlLoXÊMËa
g' %TcVmVoL©SÉLË_
g) VYYTbJÈJ
g+ 'S<VYRmRÉY
g, EV¢ZËN
g. VRWMoRÀh
g2 BHE_W[
g9 WMYTbXmR
g@ <RBNHTYS}S
gC bSo_
gD BNEVWRÉZËN
gH VRYMfW
gĢ ¢[ËH
h >RJTaJÈVÊN
h% JSVMhL{V|T}R~T¦S©VÃVËS
h' LR¤L¥[ÅUÈXËN
h( <SJ]WN
h- 'N>RFRJVrLsR¥TÊL
h/ %MJMÅbÈLË[
h1 >aDSXKÈJ
h6 JSNSaN¢SÈR
hK <WJS{S|R}S~R¢R£U¤V
hO >VJWWR¤M¥XËM
hv *UÈX
i rR
i# @SLRaNeRhTmS¤M°R
i% (S*N-L3M8LIRJRQSRLUMZV]M_TbTwSÀSÁMËU
i' %TERcRfKrS|R¨R¬RÉMËR
i) *N.S/L3M7R:M@NHUKS{S¢S¥S®R»RËR
i* #M%S9RpRvR°S±SÁUÈTËM
i, 'S(R.R9RDRÂTÈX
i- BSJVqRrJwS²T¿SÄRÅTÈSËL
iC <TYToSrT´SÀNËS
iD 'N8S@RRMrXwN¹SºSÁNÈNÉS
iÓ r[
j# 'N@NaNgSlRÇSÈS
j% 9NCRRUTRURVNYT]S~NªR¹NÀXÆTÈRËJ
j' 0RMRcRkRmRqR~R¥R¯R¿R
j( (S1RBRHMJSWToRrRÅSËR
j) %S*R/R:NFUHRKRcSuN|R¦R¯R±R
j, +R,R.U2S8RcMiRpS¨SªUÂRÉM
j- 3T>SDRERITVSaNgR²UÄRÇRÈT
k {R|S~T¢R©I
k# +L5RXMd[uS£S§T
k' 5RHReR|U}S~X¢RÊ[
k( 3W4NdJeN¦W¶WÈSÊWËH
k* |R~T±VÈ]
k+ XNdT|S~X£J¦JÊKËb
k7 #R4h|R
k9 ¦n
k< 3L4U5V6SsI£S¥N¦ZÊT
kI >JVM}U~T£WÊNËN
kP 'N>a
kU <V{_
k_ 0T}Y
kq #M4Y5W6W|LÀN
kÏ 5[
kÞ 6Y
l AVueyW
l# 8LA]ËK
l% MEuTvWzRË[
l' CSÈMËd
l( %UAWCRsT½N
l) %N)SyX
l4 ug
l; uc
l@ AVy[
lC u_
lq .V/K¥]ÃM
l| Ëe
lÑ A[
lü <My]zVËM
m 9R:R¨SÂRËS
m# 1S2R¨R³L
m( )U¨YªXµK¶MÆXËG
m) 0X7Y8K9I¨SËN
m- badZzN¥EÅNÈFËU
mF 7U8Kv_ÈYËM
mW #XNN°T¿NÂMËX
m¶ +W´LµRÂNÆT
n /K<[>TÈSËW
n# /M<V>UBSGRTMÊMËN
n% 3L9M>NARuKyZ©NÇMÈVËX
n' <[>YARÈLËL
n) <R>U{J©MÊNËS
n* <SBT{NÈNËR
n- <MENÇNÈXËX
nn <[?LBTGSWUXN{NËK
nĲ %KqU¿XÄNÈN
o <S@XKZLW{]¨J
o# %N;L<Z>NKHLY{Y
o% ;IJ[LW
o) KW{R
o+ <S?S@UJN{T³M
o0 ?MKWLV
oE Ld´M
o¾ Kb
p )T0G:WFFzH|C¢HªV½XÉS
p# 7N@KKUªR»Y½JÉR
p' )EzNªS«IÈ[É_ÊMËR
p* 2T;NOM«UÈLÉVÊT
p, )V@UKVcLªWÈN
p/ ½iÁM
p7 )_:Y
pI ªj
pU @f{M
pX :_KX
p_ )c
po @j
pr KW»S
px Éd
p¤ 2f
p¬ ½_
p° ¤H¨]Ë]
p¾ ;f
på -V1Y:M;Y¥TªLÈS
pç -c
pĘ ½g
q ,R:TbT¥TªTÀS
q# #N1NIMYTbVµSÀR
q' #J,[6RHNbXÃUËU
q( #Y)T-RªW
q) -VbT¬S¯RÃZ
q+ #W/T7T>MYR}N¯S³R´N
qŁ %V¯V
r KRLS¥Y·S¹S¼R
r# KVLR{LÅKÈW
r% 8LON·S¸S¹UºS
r¿ .N·N»U¼UËT
s :Z@S|M~C¦M¨[½TÈS
s# %L*Y2W;_MVªM«XÈK
s' )VµMÈZËW
s, 'c)R0N:T@RwN
s7 )g:[
sU @b
sX :_KX
s_ )a}L¨S
sm .N1S2R:Y¨X
so ;M@_KJLb{K
s¤ 2f
sç -a
sí ÊUËX
t EXOfoT
t# %RbNxS|M¹SºSÈS
t% 8M9MOa
t, EZFTHMINÈM
t4 OeUMVM
tW EdFTOK
tá 8M9NE[OMoTÈW
tĊ of
tĐ EXON
u 7R³T
u' ,T0U1T¯eÁMËS
u) -T.U7Z:_{SÉXËN
u, .a0R8SÈN
u6 £S¥T©T¶RËX
u7 ,W-S/U7S8T
u9 >S¦R®YÈW
uB {T|W~X¦X§RËR
uI ¥SªW«N°Y
uQ #T%XËK
um %M7V8U9R°Z
uq ,U/T:WªY¯U½L
u¤ .U/]
uº )]:[
v )V>W@S±H³V
v# 'N-R2R>J@T¸KºN»R½RËT
v) <T>UHTINWR
v7 )a*R|S
w YStU¥SÈRÊZ
w' <X>NNRvT{N¥YÊHËK
w( MMqRsLtWvM£H¥cÊM
w) HNYTqVÈZ
w* vR¥[ÈNÊY
w, NSqXÈVÊ>
w; Na¥MÈL
w< ¥N¶WÃTÈNÊM
wP >MÈgÊN
wW Ng{N
wZ pXqW¶T
wh JNNW{NÈW
wċ tf£F¶V
x PRRZ]UfV
x# >KfYÈXËb
x% 1K9K>SHGOIPXRS]VcVoRwH³M·M
x- XMZI]Tf_ÀM
x1 5M]NfVgVÈH
x4 ]RbVÀNÉW
y ´UÁ[
z 'S@RRS_R±R³X
z% AXXS_TvMÊLËU
z* 'V@Tp_
z- AMoV±YÈNÊN
z5 %N2T;YRW¨N
z> 'T<UoT±ZÈMËL
zf @fpTËK
zg YWoS
z| 'M_RrR±TÈVËM
zģ (N³WËR
{ 1V9f¤IÉR
{' 1[9IºTÉ_
{( 9]¸TÊN
{, 9V¨LÅJËW
{7 7V9]
{A 9]IRPRQRUTVNXR_RaSzR
{X 9W¸S
{m 7X9X
{r ¸l
{t OFº]É[
{² ¸f
{Ã 9T¸T
{Å 9V¸Y
{í 9JÈNË]
| 'XMUQHwI
|# EWLS_RrW±VÈSËL
|' 'MGRcXÈUÉWËY
|) %S(M<X>NlR©R
|+ %Y|T¢R¦S©U¬WÉUËJ
|, 'd}N
|F %Y'S(R¢R©V¬VËK
|_ )R*X}X±L
|e <K>VGULMvKyZËK
} ÀY
}. 4R<N>SISXRaRdRuT{R¼NËS
}3 %R*R3M5THNLRQTXTµM¼T¿S
}5 0R;R@RER³V·R¸N¼N¾R
}8 VSYRaScRiRsRuS®RµT
}B CS]RaReRlSsRÈN
~ H]IWMXyT
~% #J8NH[IVuNvNyUÆLÇN
~+ 'NHTyUÊM
~4 ERHTWNÆN
~S <dBUGSML{NÈK
¢ )H*NµRÈhËW
¢# }NÈaËN
¢% 3N9KANOJ³MÀNÈUËV
¢' %W4TxMÀMÁRÈT
¢* ~M¢NÈY
¢- <NRNµMËY
¢/ 'MÁcÅZÈJ
¢¢ %VcM}NÈa
¢¨ µgÈK
£ #T
£# #J%V4YÊM
£' #LDTcavNÆSÈb
£( %R5TISbMdRrR¼NÀTËW
£) <K>YHLIUbVcJ²RÊLËW
£. %T4R>MBRJTVR_RrR±S¿NÈNËZ
£2 BSPSQNWT]RiR²S
£8 3N5RDSLMSRaReRfSsTµN
¤ .Y/_2ZµX
¤, .X2R
¤7 .[/Z2TµJ
¤D 2]ËN
¤m +N.ZµZ
¤q )N/]
¤» /d
¥ 3WIVqV¿RÅS
¥# %N3S8L9LITLSqT
¥+ qI¿a
¥, 3TIY
¥- 3L¿]ÅXÆK
¥F %N<NqH¿a
¦ *L<RI]MR¨NËV
¦# <aBSGTËH
¦% IURNpN¥NËR
¦' %N<_?NBRHUÁN
¦- %R>MDRIUËT
¦4 IRMRSTbN
¦S @RARBTÈN
§ WTXdjU¨K
§# RVjSlMpNrNÈNËX
§% 7M8J9KXUjRzN
§4 >SXZ
§> DNWcXM
§ĸ %MjUtYËM
¨ #[®KÂWÈRÊN
¨' %RuSµRÂZ
¨* #V<Y>LÂCÃMË_
¨+ #S<NbTrRÂKÃSÈTËK
¨4 >RCTOSrT
¨A ERFRQRXSZS_R
¨C %NrW´NÀUÈHÊNËV
© BWWSYV~H
©# BWVRWT
©% VUYi
©1 >NYa
©6 JUWRoS¢S
©O BNJVUNYNoS¢T
©T VTYS
©g BNWSYYoT¢VÀN
©z WKoVÁN
©ŋ EROTWJxT
©Ũ UYVNnV
ª ÅT
ª' HLIRMSzUÆg
ª0 ¨L·R»SËY
ª1 %YFKzR´NÈK
ª3 -R7R<R>RXN{R|R¼R¾S
ª6 #N4RAMLUMUXSzKÀNËS
ª: #S(R-S1RtS¯SÀMÈU
ª¹ 3SÅ[
« '_>RDVFRGSËU
«* <[>MBNËW
«7 ']*M
«_ 'b
«ĝ FR
«ġ D]
«ľ 8MD]
¬ ½U¾T
¬' #M3R;RCSMRUSeS¤S¥U¨R³TÈNËM
¬1 %M'S(S,R4S:RrNtMzN¤R³R
¬3 9RGR_SkRrR¥R
® QNR_SWw[®C
®# 8L[T_SuI
®% 9JR]wU³I·MËK
®) bNwaÀNÈNÉM
®* RdËJ
®C wd
®ÿ 8NSV
¯ %S8L9NkR¨IÈUÉXËc
¯# %T+LcNkR~M¦J¨M®WÉVÊSËN
¯% <TË[
¯) 7L>WBLkLËR
¯* %T1NRN_KkTÆJÈS
¯+ )L8N9NÉTËW
¯Ĉ kYÆNËK
° +K9I¤f¨T°U
°# )M*N|Y¤N¨R©[ËY
± /W0M@SXRpZ¤H¨R´Y
±# >DpVsIt_{N
±' /LÈXËW
±, /LARCUpT¨SËM
±U @_ËN
±Z /GATCVpZ
±] /L>bWZ
±o @_
² <MvM»V¼VË[
²% 8M9J¥T·W¸W¹RºS
²* %T8N¥Y·R¹RÉM
²? <L¶JÊTËY
²r »T¼R
²¥ ³MÀMÅ]ÆM
³ WTuUvRwU
³/ ÂN
³1 %N4Y>TMScLuSyK
³> )LC[uIwUËJ
³L >LWLXUvTyS
´ ³W
´( ¥Mª[ËZ
´) %[<V¨VÊL
´+ 9UbUuU§V¯SËK
´4 %MARORQRSSXS]RuNxRªM
´A 3SISQTWRXRaRzS
´U ?e
´y TR¥R³Y´W
µ ,J;ToR{L~F£I¦I¨e´UÈT
µ# 2V;R@WHLtR|L~N£J¦NªL«U¼RÈN
µ, 3SMZÈL
¶ +UMUXIµV
· <_NT¦JÇRËV
·# <ZBRCRFSGTHT{N
·. Çh
¸ 0U7T8iGGÉSËU
¸' 0a8MÉX
¸D 7K8d
¸I 0g8L
¸X 8W·S
¸m 1M7T8[
¸r ·j
¸t OL¹aÉ[
¸² vMwN·a
¸Ã 8W·R
¸Å 8W·[
¹ >R³R½TÊc
¹# (N¿_
¹' ©[¿XÊNË]
¹* ³W¿TÊZËN
¹+ >J»R½T¾T¿XÄLËT
¹, IXqX
¹Z qe
º ,V-G:]GGHHKUMWWW]G»SÉD
º* #U.R;N>NJZKNMRcN{M¯VÁTËG
º0 LW»iËL
º3 'K([:H³bËU
ºX :Y;X
ºv .ZWTµNËN
ºĿ cLÁe
» /SHV|WÈc
»# )M5R|T¢N¤VÈU
») #M/UHaËH
»7 #L4b|V
»< 4U5T6X|I¢YËM
¼ 9XDHxNË]
¼) %K.N8V:N<RwR
¼¼ k[uNvMwKxLÈMÊRËT
½ 3VÄRÈXËT
½% 3UÃMÄRÅU
½- 3UÄXÈU
½/ 5UÅXËT
½0 ¿_ÄNÅ]ÈCËT
½6 3M5SÄYÅKÈR
½Ď 3[
½ƅ aKcMÅRÈTÊN
¾ :j;WKUVGÊN
¾, pY¥V
¾Ś YLÉb
¿ 8X9YcJ·SÉR
¿4 8TGSXRZRvNzS
¿A 8H9VERFRHRQRTRXR[RaR
À <V?TASvTwT
À# %U<VAToMwT¨NËN
À) <R>XINcV}RËK
À* @NASFIJM{TË]
À+ <S¢R£R§T
À@ <R?WÊM
ÀF 7N{T|R}S¢T£R¥R¦T§U
ÀO <V>UËK
Á /SCUpIsUvV³JÈX
Á' /S2NLRcWµMÇNÈT
Á- WSÈS
Á6 CSDSWRXMuMyTzM³N¾T
ÁM CM_ZÈL
Áf <M>UCUyRzJÈKËZ
Á± /b>KCVpGËN
Â% LRORRRuS³RÆNÈNËV
Â. 6R?SDRJRTSYRvSyRËX
Â3 %T>SQRtR®R
Â> #RGRRR]R²RµS¶NÊN
Ã 7a8U9V:Y;U
Ã# #M)N3N8N:N·V¸XÈJË]
Ã% 8U9ROL·NËX
Ã) %H
ÃD 7L8Y9W
ÃS %V*M7Z8N9K
Ä %U<U>[MSXKÈU
Ä# %]<LÈS
Ä' %X<VySÈHËT
Ä) %H<NJXxN{J~N©UÈX
Ä* %[JJ´MÈWËI
Ä7 #a%X
ÄP >WGNJNcL
ÄÙ #VMVvNËN
Å 9R>RATVR³S
ÅD 8V¹Y»NËN
År %N8I9J·U¸S¹U
Æ ÀXÃZ
Æ. <T>N[RmR{R¿RËN
Æ8 <NESQRTRUS_TiN
Æ; RRbSoRwRyRµMÀ]
Ç Qoi[
Ç# %TiY
Ç% 9MQR
Ç1 iSÈT
Ç4 Q_
ÇÇ QYiS
È 'K*KSKvly_zS
È) yV®S
ÈC vV
Èd yZ
É CZ}LªL±iÈ[
É% CV±[
É- <N>MoR±XËT
É/ CFoM¨L±KËf
É6 CToW±NÈN
É± CXpKÈZ
ÉÜ +K?KoUvRÈ[ËM
Ê >TapmX«M
Ê# >CaXÉNË]
Ê% 8M9M>SONaW
Ê' aScTmV
Ê4 a]
ÊÊ >XaW
Ë CRumyU
Ë# CUvWwUxU¨S
Ë) yWÊMËS
Ë+ <NuWyUËT
Ë@ @MuMvSya
Ì :HU[VcnRÉW
Ì# VRbNoS¢N
Ì% 9LVa~UÆM
Ì4 8MUe~R
ÌƓ 8LUZ
Í #S*I<Z?YCRMRpSvKyR´FËS
Í# #d%Y(N¨M
Í* <N>RCXvN±MÁLÈZË]
Í+ 'W<T
Í@ <W?XËJ
Í[ #Z%Z6LOLËM
Íð >a
Î uX¬T²YÂKÃVËT
Î- sS²]ÇN
ÎC uSxR²ZÀRÈJËN
ÎL >MDKuX²L´MÈWËM
Ï %T3j5d
Ï# %S4R6SÊWËS
Ï% 3W5T8K9N
Ï- 3X@MÈTËS
Ï1 5[
Ð <ZNVÂSÅTË_
Ð) qV{N¿WËL
ÐW N[ËH
Ñ #WAbBXTMXWcJ
Ñ# AJBUXS
Ñ+ #N%R_RtNÈU
Ñ2 >TAVB[UNYN±L
ÑA A[FTGT
Ò 'I(N)J?RkTzH¹UÉoËY
Ò# ¨J¹RÉU
Ò) ?WÉX
Ò+ #N)M¨JÉVËR
Òr ¹e
ÒÅ 8N9K¨K¹WÉSËL
Ó >[XZf[r]tU
Óč r[ÂN
Ô %c7UCZÈXËT
Ô# %Y+J7X
Ô' 4XBSKN¥SÁLÈU
Õ #S'c?SDGMW
Õ* MZ°[µTËK
Õ7 'Z3K5N
ÕU Me
Ö 3Y<LAiHJoZsR±SÆN
Ö( s[
× >WJgMRNSÊR
×# <Y{M®U
×+ >VÊU
Ø ±l³S
Ø# %T<U>TCSLR_TaUÈT
Ø( CXrN
Ù #W>TMRcU~MËM
ÙP >XGNÁN
Ù£ #U>RbR¾NÈR
ÙÚ cT~M
Ú 9NKSLUcTuDzw{H~J¨LÉR
Ú# KVLVXUcT{M¨N
Ú' zRÁNËX
Û ;Y{V|T~T¢R£R©U«T¼SËU
Û/ Ãi
Û7 |g
Û< >LvK|S¢W£S¤W¦X«N®KÁNÈNÉLËT
ÛP >a¢N
ÛZ ¢e
Ü #T%R/Y>J?evSËW
Ü' +I?Nc]©YÁKÈZËM
ÜH %_?NMNvNÇNËK
ÜU <S?X
ÜZ ?XANoUÈL
Ü_ +c±NÈU
Üo <V?[
Ý )THp®NËS
Ý# %SHZML
Ý) %L)V:N>RHTÈNËN
Þ %R'T/V3U6k
Þ# 6U®NËR
ß 0K@UHSpXvU{C}K~B£G¤J¥H¦G¨jÈUÉRËR
ß* pW¨M±NË]
ß, pXÉJÊT
ßZ @LpV¨T
à ,J@RC_WV³c´R¼R
à# )X-T0L1R>K@RDNKTLM
á 7ZE_oUw_
á# oRwS
áC %NERoKw]
áW Eb
â 8]9Z¸W
âA 8]
ã (gCXyV¨SµN
ã# <I>UCVGM³NÈM
ä <e>R@cBU¨I
ä# %N<R>M@[qW{N¨KªL«MËN
ä; <NAWBTNZqNyHÀNÈNËN
å ,R-U:SVG{R¬iÉR
å# ,X-J/X:R{V¾N
å' -T@NªT¬a
åI %S0T1U¨NªX¬M
æ ÂXÇV
æ# }M®S¯R°S»L¼TÇS
æ, 3S;M¬R®R¯TÂRÄLÅNÆNÈU
ç ,r-a@M¨L
ç7 #N-W
è 0W1XdXjRlWmUËR
è# %MjRkSlSmRxL}N~MÈR
è, lUÈNËY
è9 ddlV
é %Z(W)S*LBMxK}Z¯NËb
é( #Y%S(T3MMLvN±NÈKËC
é* ¬T¯LËW
ê TN½LÈRÊqË[
ê% Ë_
ê+ #N%U)MÊZ
ë V]oT£e
ë# GRVTbK£VÈL
ë) ¢S£UÈN
ë, UZVJoW
ë4 U_ËN
ë@ GWUNoU¢T
ëA V[ËU
ëH rL£X
ì #Z%N9SGM¨JºVÉGËY
í %T8L¨JÈSËn
í# %S~JÈWÉIËT
í% 9JRMË]
î GTsTxNÈTÊJËU
î# RNsS£R
ï STwjÉZË[
ð >h±LËb
ð% >KJMwLËd
ñ %Y+T<U?VTMXNtT}N£DÈTËS
ñ# %R+NµNÈW
ò VRsWtTÉN
ò) >NVMXNjSnUtS
ó #I<RJYMT®SÇIËZ
ó* %M*M<[ARBSGS{NÈKËK
ô %U(a7T>Csh¢SµSÊU
ô' sV©MÈNÊZËS
ôZ ¢[
ôċ s_
õ %S'NSLxx©N
õ% 9MxV
õ4 %RxW
õC xU
õĤ ¶NÈXËV
ö TY]hÁR
ö# TR]RxS
÷ :YKS³X»Y¼TËU
ø OS¹SÂUËV
øA OT¹HºS
ù %TeX²VÈRËR
ù- 3U
ùS %cËM
ú :N;NCMKSLS{u¨U
û #[*H³XÀSÂbÈV
ü 'R9[Æ]ËW
ý %RJN¬SÂSÇbËY
þ XSaVbY
þ' HUaUb[wR
ÿ ,Z-FMVSiuS¨S·T
ÿ# ,Y1RMTRNËZ
Ā 8N<MByµR
Ā# oSÈ[
Ā@ FU
ā %R+N0_1WkXoV{S
āt OKoc
Ă >WAVB]FSLR
Ă# <H>VBVFTËL
ĂW <X>NBX
ă :JdgoY~f¥[
ă# oW~X¢J¦L®M
ă1 dY
Ą ?M©o¿NÊc
Ą# ©IÈNÊ]
Ą+ ¤N©SÈJÊX
ą _y
ą# RMËZ
ą% 9N_TcR
Ć #W7V8U9V:_©SÈa
Ć' #J|N©aÈS
ć >gWUrXtY£S
ćH fVrW
Ĉ j[k[Ëc
Ĉ# jTkRÈLËJ
Ĉ) lWÈS
ĉ #M'Z*M:NHUaS¨RËV
Ċ :GVqoS~hÉU
Ċ# VXoSÉT
ċ ?JsStW£q¨U¶R
Č G}MR
Č% BNGRMT³N·M
č >KCLDdcUiVrZs]wX±R²VÃKËN
č] XKr]
Ď #Y%a3V5MÈVËV
Ď* #[%SÈJ
ď -U1a}J¬S
ď4 *N1UVR
Đ En
Đ# E[rU
ĐW EY
đ *j<S?ZDUvSµTÂJËR
đ0 *Nµh
đ7 *Z
đ_ *Z0T
đĒ *NDeËK
Ē .SD_M_´FËY
ē 7JwG®L±HÈYÊcË]
ē# @MqT¶N¿WÈXËG
Ĕ DjLTuSËU
ĔW DRËV
ĕ %T<R>NDHVNcNnS²T³SÊVË]
ĕÇ QTÉXËK
Ė %S>NAVBUCZWUXT
Ė1 %S>LB[WJXSYN
Ė> BICXWX±UËM
ė (LUTVMdXtXÈTÊUËV
ė# %TGSKNtTÊN
Ę ¥S³W¸S¼R½S¾WÀWÆU
ę DMINKYLizRÊWËY
ęª >TFKLSzX
ęÁ >WCMFLLT
Ě FAH[IKJTvUwRyXËV
ĚÈ vGy]
ě ³YµRÆ[
Ĝ 7S¤H¥q¨W°L¶WÉY
Ĝ# ¤M¥[¨R°KÉN
Ĝ' ~N¥H¶VÈYÉV
ĝ 8LBIF}ÉW
ĝ% 9MBMFTJM
Ğ +NkjwN¨HÉc
Ğ# %S+LkRlK¨NÉVËM
ğ ¦l¨T®Z
ğ# ¦LÉbËL
Ġ 0T1L>RfYiRmVrT©Z¬R¯S¶]
Ġ' fTmR©b
Ġ, ¶WËN
ġ ?ZDbKXLeµL
ġ# :M@JKULT{L¨M
Ģ TMaMsVtGxI¢T´VÈSËb
ģ 'S³UµXºVÆV
ģ, 'V(L³JËZ
ģě µVËS
Ĥ 8_TUxRzT¥S·S
ĥ -RaVbX±W
ĥ4 %N-RBSURVSuNzS
ĥA 3RHSUS
Ħ 8LT{
Ħ# %N3N5N9NÂNËY
Ħ% 8KT]³M
ħ +[?[¤H§n
Ĩ %V.U´T»_ÆVËZ
Ĩ, .a
ĩ #M~M¬G¯tËT
ĩ# >NcM¬KÈT
Ī 8J9LAMTLXR_Mcj~MªSÉVËT
Ī# TLXW_KrLªW«V
ī %R+Lgo
ī# ÈU
Ĭ %RP{~R
Ĭ4 PV
ĭ hm}N¤N©dÊM
ĭ# ÈV
Į %RuN¤L©C¶qÊi
į #]%Y'RKWdRlLÂSÊ[
İ 9M[x
İ% 9M[W
İ4 [W
ı )M>TRdvXËY
ı# 8NRa
Ĳ %rÈS
Ĳ' #T%UÈMËK
ĳ _Lce~MÂLÆHÉIÊIËh
ĳ# XL_NaMc[wNÉMÊN
Ĵ #]%Y*_?Y@LcU}V
Ĵ7 #R*_
ĴX #U*[
ĵ MRuV¬T°XÂSÈVÊHËY
Ķ ZVag
Ķ# 8NZR_S
ķ (M_NaG«Z³VË[
ĸ %N*N0X1WMUjUtS}NÈMÉNËU
Ĺ %R+e}L¤G§Y
Ĺ# ¤L§]
ĺ 'M+K0]1h8J
Ļ RbwfÉZ
ĻA R]
ļ YTcSzL~q¨UªS¯R
Ľ 0o1f³N
ľ *K>@DaKWL[MY³NËV
Ŀ %R+NcpÁS
Ŀ# cWÁMËT
ŀ ,Y-oKVÀW
Ł c]~N«N¬T¯f
ł )G9NUZVhÈVËX
łA V_rN
Ń %NzLÄYÅMÈVÊZËX
Ń# >MÈLÊ[ËF
ń %R7M8N9J>V[TuRÉlËL
ń# %M[VÁNÈN
Ņ -ZbZÀe
ŅH %NbV
ņ +L9IcR§SÅaÈWÉMËZ
Ň '[~L¬R¯R°S³S
Ň# ~L¤N¯S°T³V
Ň, '[¬S®S¯R
ň +NJK¤L¥g©X³U´I¶TËa
ň) <N©X³R¶VÈRËN
ŉ >TaRsVt_{WÆS
ŉ§ >VBNrRsTtY´N
Ŋ nl
ŋ EVO]ULxRËR
Ō Z}fT
Ō% ZR
ō SXwK®zÂM
ō# 4S6SHNMN®R
Ŏ >VCITKcI±NÊnËT
ŏ >LKb³b»V¼YËV
Ő )Y|o}T¨U
ő slti
Œ 'k(V<W>K}J³EÆXÉFËW
œ ©Y¬]®Y
Ŕ ¥V¨NªV«]¬]ËS
ŕ SUwfÉYË[
Ŗ >JEUM[OJRIcJÉ_ËT
Ŗ# <NETMSRJÉX
ŗ <]?ZbTËW
ŗƇ 'M<Y>VCN¢M±N
Ř eR¥{ÅL
Ř# eV¤K
ř )m*R@W|L³ZËV
Ś 8NY}ÉV
ś #J(D¬}¯N¶R
Ŝ .R´qÁCÆVÊI
ŝ :H¢h£S¥e
ŝ# XM¢R£X
Ş >c´cËg
ş 8MBNW|
ş# WW
Š #irY~M«N®T¯V°XËS
š <]BSMUrTxL±NÈZÊT
šU <Y
Ţ JRbTdVf]¶XÆRÈV
ţ AfÆYË_
ţA AWÆYËT
Ť %XGJtNyY´V¶NË_
Ť# >SGMyVÃM
ť #L%T'V+T.S/N2NsU¯SµRÀMÈRËR
Ŧ EgOaºbËU
ŦA LTO]
ŧ %Rb[oZ¢NÈSËW
ŧ# bXoT}N¢NÈU
Ũ UVVWnUtTÊM
ũ lf
Ū vZwRÆL
Ū# vU¨NÆLÈNËN
ū ,E-V/L0G1V2[@k{K¨KµIÉYËV
ū# -S@ZÉR
Ŭ %RfSvZxLzWÅWÈTËa
Ŭı viËB
ŭ +MTM~m¨TÅSÈUË]
Ů #K5S¬_°o
ů %S'LDMMXOMoY¨N´eÁJËV
ů) oT¢NÈLËa
Ű C_±hÊ[
ű 7ewlÈVËK
Ų evn[
Ų# eSÈMÊN
ų 'D)H9FpH³Z´TµZ»b½VÂTÊKËY
Ŵ di¶[ÈY
ŵ %VukyYÈaËU
Ŷ (X<Y>LoKvLwJ¢]¨]ËS
ŷ GRMXsVtTÊ_Ëa
Ÿ >[ÀWËe
Ź %S3H<F}UÇWËm
Źý ÇXËN
ź HWX_c_zI¯KÈW
Ż %LXZ_TÈM
Ż# %KXS_RÀNÈM
ż #Y@I|L}VËV
Ž HFudye
ž fr
ſ UN¢X£S²f
ƀ %YAJB_XTpavR
ƀ# #T<SpZuRËS
Ɓ MSuI{M¶kÁSÆUÈV
Ƃ #V%L9l»aÈZ
ƃ +hp]}J~H¢N¤IËa
ƃ7 +]
Ƅ ®YÊoË_
ƅ TNaL«KÅVÈm
Ɔ c|©U
Ƈ <S>jÊY
ƈ #S@UGYbevEy_ÈHË]
Ɖ %SaNlKmy
Ɗ #mfZËU
Ɗ£ %K¨N¿NËb
Ƌ %K>NbTdb}NÅUÈ_ËL
ƌ 7fEMrX¥MÈS
ƍ ignUÉY
Ǝ #N%XJd¶JÊL
Ə FRÈgÊXË[
Ɛ >]uS{U}NÈRËV
Ƒ %Tsf¯N
ƒ #dÈ[ËZ
Ɠ 8MUe
Ɣ <MXT|[ÀMËT
Ɣ( %NXUÀMËY
ƕ (MÈf
Ɩ z]ÊN
ƖƖ z]ÊN
Ɨ uRwX¬]±T´SÂHÃ]ËZ
Ƙ ~s¨V¯U
ƙ NNvtÅNËX
ƚ »cÈcÊV
ƛ #c*m}N©Z
ƛ' *HJN©k
Ɯ <j>M´dËZ
Ɲ 1x}M
ƞ ¸oËX
Ɵ zt¨NËK
Ơ %Y3M4b¥YÈN
ơ <h>[JLÊS
Ƣ 8S>W?NAbµK·SºY»K
ƣ XLti
Ƥ ÅdÈVËE
ƥ JN§}
Ʀ @_vBwK{N³g¶SËe
Ƨ (b4MMVca¨M¯NÆi
ƨ 'U¨N´aÁLÉWËg
Ʃ Mq±MµUËY
ƪ 8G9I:Kb]Èx
ƫ )_±H³jÈMÉHËd
Ƭ 7kXTÇMÈ[ËV
ƭ 0v<]>S}K
Ʈ CS~F¦Kªu±FÈe
Ư HLMrÈg
ư <d>K?e@i³K
Ʊ 'GGNÁhËa
Ʋ db¥o¨J
Ƴ 'JÃjËR
ƴ #hHTÀcÃN
Ƶ )F>Tc[wN³MÈZÉaËR
ƶ <L>c´lËX
Ʒ 2R8R@R³N´e¸R¹SºT»UÁJÉR
Ƹ <SMkuJ
ƹ TN_JaLÅcÈWËc
ƺ ²y
ƻ (L*h;LHg~M¤KÀMÊNËZ
Ƽ NlÅZË[
ƽ ½f¾g
ƾ BLcM}N¥LÈjËX
ƿ <V>Fdb¥G³MÆIÊfËT
ǀ #k%X¬S
ǁ 1N9N¥y
ǂ %ScTÅZÈaËY
ǃ tL³]´YÆbËV
Ǆ ;q
ǅ >kËW
ǆ #V'U.e¾aÃI
Ǉ #S'Y>NTaË[
ǈ 'N¯f
ǉ %UxTÆUËZ
Ǌ >XÈbÉKËU
ǋ >w
ǌ ¶m
Ǎ #N%];b
ǎ #l%V
Ǐ Èu
ǐ >_cL}N©HÈeÊMËN
Ǒ TV~NËY
ǒ Ëu
Ǔ >Nci
ǔ >_oNuLvHyd¢L
Ǖ Åo
ǖ #h*I
Ǘ <N>a
ǘ %T)V>N³L´W`,by=Array.from({length:460},(e,t)=>String.fromCharCode(t+35)).filter(e=>!/[$\\`&^=\x7f-\xa1\xad]/.test(e)).join(``),xy=.16,Sy=1.6;function Cy(e,t){let n=n=>t(e[n]);return e[0]===`&`?`${n(1)}&${n(2)}`:e[0]===`^`?`^${n(1)}`:e[0]===`!`?`${n(1)}$`:e[0]===`=`?e.slice(1):e.length===1?n(0):`${n(0)}>${n(1)}`}var wy=[],Ty=new Map;function Ey(){wy=_y.split(` `);let e=vy.split(` `),t=new Map([...by].map((e,t)=>[e,t]));for(let n of yy.trim().split(`
`)){let r=n.indexOf(` `),i=new Float32Array(n.length-r-1);for(let e=0;e<i.length;e+=2)i[e]=t.get(n[r+1+e]),i[e+1]=(t.get(n[r+2+e])-42)*xy;Ty.set(Cy(n.slice(0,r),n=>e[t.get(n)]),i)}}function e2(e,t=6){wy.length===0&&Ey();let n=new Float32Array(wy.length);for(let t of e){let e=Ty.get(t);if(e)for(let t=0;t<e.length;t+=2)n[e[t]]+=e[t+1]}let r=-1/0;for(let e of n)e>r&&(r=e);let i=0,a=wy.map((e,t)=>{let a=Math.exp(Sy*(n[t]-r));return i+=a,{meaning:e,p:a}});for(let e of a)e.p/=i;return a.sort((e,t)=>t.p-e.p).slice(0,t)}var t2=[[`(?:feliz|bom) natal`,`Feliz Natal`],[`(?:feliz|bom) (?:ano novo|reveillon)|boa (?:virada|entrada)(?: de ano)?`,`Feliz Ano Novo`],[`boas festas`,`Boas festas`],[`(?:feliz|boa) pascoa`,`Feliz Páscoa`],[`bom carnaval`,`Bom carnaval`],[`bom feriad(?:o|ao)`,`Bom feriado`],[`bom (?:fim|final) de semana`,`Bom fim de semana`],[`boa semana`,`Boa semana`],[`bom domingo`,`Bom domingo`],[`bom sabado`,`Bom sábado`],[`boa viagem`,`Boa viagem`],[`hoje eh (?:o )?(?:meu aniversario|dia do meu aniversario)|(?:eu )?(?:faco|to fazendo|estou fazendo) (?:aniversario|anos) hoje|eh (?:o )?meu aniversario(?: hoje)?`,`Parabéns`]],n2=RegExp(`^(?:(?:oi|ola|opa|e|entao|remi|um|muito) )*(?:${t2.map(([e])=>`(${e})`).join(`|`)})(?: (?:(?:e )?(?:um )?(?:prospero|feliz|bom) ano novo|(?:pra|para) (?:voce|vc|todos|todo mundo|nohs|gente|ti)|tambem|remi|chefe|parceiro|meu amigo|amigo))*$`),r2=({likeness:e})=>e**(e<.9?4:2);function i2([{meaning:e,p:t}],n){return e===`unknown`?0:K(e)?t*Ch(e,n):t*.5}var a2=/^(tocar|ouvir|cantar)$/,o2=/^(querer|todo|ter|poder|ser|estar|dar|fazer|ir|nao|sim|voce|eu|ele|ja|se|como|onde|quanto|qual)$/,s2=3;function c2(e,t,n){var r;let i=df(e,t,n),a=e2(pf(i)),o=1,s=new Map,{tags:c}=i;if(c.length<=3&&((r=c[0])==null?void 0:r.idea)===`e`&&c[c.length-1].idea===`~`)return{reading:i,guesses:a,trust:o};for(;s.size<s2&&i2(a,i)<.85;){let r=null;for(let[a,o]of i.tags.entries()){var l,u;if(o.idea!==`~`&&o.idea!==`~p`)continue;let c=(l=i.tags[a+1])==null?void 0:l.past,d=a2.test(((u=i.tags[a-1])==null?void 0:u.idea)??``);for(let i of vd(e[o.from])){if(c&&J.test(i.idea)||d&&o2.test(i.idea))continue;let a=df(e,t,n,new Map(s).set(o.from,i)),l=e2(pf(a)),u=i2(l,a)*r2(i);u>((r==null?void 0:r.value)??0)&&(r={at:o.from,guess:i,reading:a,guesses:l,value:u})}}if(!r||r.value<i2(a,i)+.12)break;s.set(r.at,r.guess),i=r.reading,a=r.guesses,o*=r2(r.guess)}return{reading:i,guesses:a,trust:o}}var l2=/^(que|porque|pois|senao|mas|enquanto)$/,u2=(e,t)=>/^(?:pra|para) (?:eu|mim|gente|nohs|ele|ela|nao)(?: (?:me|nao))? \w+[aeio]r(?: |$)/.test(e.slice(t,t+5).map(e=>e.plain).join(` `)),d2=/^(o|a|os|as|do|da|dos|das|no|na|ao|de|por|para|com|em|tem|tenho|tinha)$/,f2=.85,p2=.8,m2=3;function h2(e,t,n,r){let i=t.flatMap((e,n)=>n>0&&n+1<t.length&&(e.plain===`e`||e.pause)?[n]:[]).slice(0,m2),a=({candidates:e})=>{let[t]=e;return t!==void 0&&K(t.meaning)&&!t.denied&&e.reduce((e,n)=>n.intent.id===t.intent.id?e+n.score:e,0)>=p2},o=t.slice(0,i[0]).some(e=>/^(que|qual|quant[oa]s?|como|horas?)$/.test(e.plain)),s=(i,s=t.length)=>{var c;let l=Q(e,t.slice(t[i].plain===`e`?i+1:i,s),n,r);return a(l)&&(l.reading.tags.slice(0,2).some(e=>!e.past&&(J.test(e.idea)||q.test(e.idea)))||o&&((c=t[i-2])==null?void 0:c.plain)!==`com`&&l.reading.tags.length===1&&ln.test(l.candidates[0].intent.id))?l:null};for(let o of i){var c;let l=Q(e,t.slice(0,o),n,r),u=/^(tirar|parar|chega)$/.test(((c=l.reading.tags[0])==null?void 0:c.idea)??``)?s(o):null;if((u==null?void 0:u.candidates[0].intent.id)===`music.play`)return u;if(!a(l))continue;let d=s(o,i.find(e=>e>o+1&&s(e)));if(!d)continue;let[{intent:f},{intent:p}]=[l.candidates[0],d.candidates[0]];return p.id===f.id&&!(ln.test(p.id)&&JSON.stringify(p)!==JSON.stringify(f))?l:{...l,also:p}}return null}function g2(e,t,n,r){let[i,a,...o]=td(t,r);if(!a||o.length>0||a.from!==i.to+1||!/^(e|ou)$/.test(t[i.to].plain))return null;let[s,c]=[[...t.slice(0,i.to),...t.slice(a.to)],[...t.slice(0,i.from),...t.slice(a.from)]].map(t=>Q(e,t,n,r)),[l,u]=[s.candidates[0],c.candidates[0]];return(l==null?void 0:l.intent.id)===`weather`&&(u==null?void 0:u.intent.id)===`weather`&&u.score>=p2?{...s,also:u.intent}:null}var _2=`(?:(?:bem|muito|mais|bastante) )?`,v2=[[/^no (?:volume )?(?:maximo|talo)$|^no ultimo(?: volume)?$/,{id:`volume.set`,percent:100}],[RegExp(`^${_2}(?:alto|alta|altinho)$`),{id:`volume.step`,direction:1,amount:2}],[RegExp(`^${_2}(?:baixo|baixinho|baixinha)$`),{id:`volume.step`,direction:-1,amount:2}],[/^(?:no|em) (?:modo )?aleatorio$|^(?:misturad|embaralhad)[oa]s?$/,{id:`music.shuffle`,on:!0}],[/^(?:em|na) (?:tela (?:cheia|inteira|toda|grande)|full ?screen)$/,{id:`video.fullscreen`,on:!0,of:`playing`}]];function y2(e,t,n,r){var i;let a=((i=/(?: (?:ai|agora|remi|por favor|favor|pra (?:mim|gente|nohs)))+$/.exec(t.map(e=>e.plain).join(` `)))==null?void 0:i[0].trim().split(` `).length)??0,o=t.slice(0,t.length-a);for(let t=Math.max(2,o.length-3);t<o.length;t++){var s;let i=o.slice(t).map(e=>e.plain).join(` `),a=(s=v2.find(([e])=>e.test(i)))==null?void 0:s[1];if(!a)continue;if(n.search(o,0,o.length).some(e=>!e.partial&&e.from<t&&e.to>t&&e.likeness>=.85))return null;let l=o.slice(0,t),u=Q(e,l,n,r),[d]=u.candidates;if(a.id===`video.fullscreen`&&!(d!=null&&d.denied)){var c;let t=u.hits.find(e=>/^(artist|title)$/.test(e.kind)&&!e.partial&&e.likeness>=.9),i=t&&(d==null?void 0:d.intent.id)!==`music.play`?Q(e,[...b(`toca`),...l.slice(t.from,t.to)],n,r):null;if((i==null||(c=i.candidates[0])==null?void 0:c.intent.id)===`music.play`)return{...i,also:a};if((d==null?void 0:d.intent.id)===`music.play`&&d.intent.query&&d.score>=.5)return{...u,candidates:[{...d,score:Math.max(d.score,.85)}],also:a}}return(d==null?void 0:d.intent.id)===`music.play`&&(d.intent.query||l.some(e=>/^(uma?|alguma)$/.test(e.plain)))&&!d.denied&&d.score>=(a.id===`video.fullscreen`?.7:p2)?{...u,also:a}:null}return null}function b2({text:e,reading:t},n,r,i,a=!1){for(let o=1;o+1<n.length;o++){let s=a&&u2(n,o),c=n[o].plain===`so`&&n[o+1].plain===`nao`;if(!(s||c||l2.test(n[o].plain))||/^horas?$/.test(n[o+1].plain)||!s&&d2.test(n[o-1].plain)||o===1&&(n[0].plain===`para`||!gl(n[0].plain))||n[o].plain===`que`&&n[o-1].plain===`deixa`&&/^(eu|gente|a|ele|ela|nohs)$/.test(n[o+1].plain)||t.names.some(e=>e.from>o&&!e.partial))continue;let l=Q(e,mv(n.slice(0,s&&n[o-1].plain===`so`?o-1:o)),r,i),[u]=l.candidates;if((l.reading.tags.some(e=>J.test(e.idea))||s||x2.test((u==null?void 0:u.meaning)??``))&&u&&u.meaning!==`unknown`&&u.score>=.75)return{...l,candidates:l.candidates.map(e=>({...e,score:e.score*f2}))}}return null}var x2=/^(nav\.nearby|music\.library)/,S2=/^(estar|ser|ter|gostar|amar|precisar|cansar|enjoar|aguentar|carregar|~p)$/,C2=/^(ir|querer|vai|vamos|poder)$/,w2=e=>e.length>1&&e.some(e=>e.past||S2.test(e.idea)),T2=/^(?:(?:toca|solta|solte|coloca|coloque|bota|bote|poe|ponha|mete|abaixa|abaixe|baixa|baixe|diminui|diminua|aumenta|aumente|sobe|arregaca|desliga|desligue|liga|ligue|tira|tire|procura|procure|acha|arruma|arranja|mostra|mostre|pula|pule|troca|troque|muda|mude|apaga|apague|abre|abra|fecha|feche|cancela|cancele|encerra|segura|segure|pausa|pause|diga|fale|repete|repita|volta|volte|continua|continue|confere|traca|calcula|corre|deixa|deixe) |da uma \w+ada |me (?:leva|mostra|diz|fala|acha|ve|toca|ajuda) |que horas |quanto (?:falta|tempo)|quantas horas|qual |sera que |vamos (?:primeiro |logo |direto |la )?(?:pra|para|pro|em|no|na) )/,E2=/^(estar|ser|ficar|muito|mais|bem|pouco|musica|som|porta|bateria)$/,e4=/^(?:to|tou|ta|tao|estou|estamos|esta|eu|minhas?|meus?|[oa]s?|ess[ae]|nao|ja|tenho|mudei|preciso|acho|faz (?:tempo|dias|horas)|so (?:nao|que|trouxe)|igual) /,t4=/^(nao|me|que|se|quando|ele|eu|gente|voce|so|sempre|parente|amigo|de|em|e|ou|pra|para|com|como|saber|ver|falar|lembrar|esquecer|entender|querer|poder|ir|vai)$/,n4=/^(?:eu|gente|ele|ela|voce|com|em|pra|para|ate|e|que|ou|por|como|d[aeo]s?|n[ao]s?|pr[ao]s?)$/;function r4(e,t,n){if(td(e.slice(t),n).length>0)return[];let r=td(e.slice(0,t),n).pop();return r?e.slice(r.from,r.to):[]}var i4=({tags:e,words:t})=>e.length===2&&/^(chamar|abrir)$/.test(e[0].idea)&&e[1].idea===`@app`&&!/^(whats|zap|uber|ifood)/.test(t[e[1].from].plain)||/^(?:por|abrir) (?:la )?em @app\b/.test(e.map(e=>e.idea).join(` `)),a4=({tags:e})=>{var t;return((t=e[e.length-1])==null?void 0:t.idea)===`abastecer`&&!e[e.length-1].past&&e.some(e=>e.idea===`precisar`)&&e.every(e=>/^(eu|gente|precisar|abastecer|agora|remi)$/.test(e.idea))},o4=/^(?:remi )?(?:(?:pode|vamos) )?(?:continu(?:a|ar|e)|seg(?:ue|uir)|siga|retom(?:a|ar|e)|pross(?:egue|eguir|iga)) (?:com )?(?:[ao] |na |no |essa |minha |nossa )?(?:viagem|rota|caminho|navegacao|trajeto)$/,s4=/^(?:remi )?(?:quero )?(?:abr(?:e|ir)|tra[cç](?:a|ar)|faz|fazer|cria|criar|calcul(?:a|ar)|mont(?:a|ar)|comec(?:a|ar)|inici(?:a|ar)) uma (?:nova )?(?:rota|navegacao|viagem)(?: nova)?$/,c4=/^(?:remi )?(?:me lev[ae]|leva (?:eu|a gente|nohs)|nos leva|me guia|naveg(?:a|ar|ue)|tra[cç](?:a|e) (?:a |uma )?rota|rota) (?:ate|pra|pro|para|ao) \S/;function l4(e,t){let n=e.map(e=>e.plain).join(` `);return o4.test(n)||s4.test(n)?[{meaning:`nav.start`,p:.93}]:/^quanto (?:tempo )?falta (?:pra|para|ate) (?:a )?(?:nossa |proxima )?parada$/.test(n)?[{meaning:`nav.fact/time`,p:.93}]:t===`unknown`&&c4.test(n)?[{meaning:`nav.go`,p:.9}]:null}var u4=4;function d4({text:e,reading:{tags:t,words:n}},r,i){let a=u4,o=t=>{if(a--<=0)return null;let n=Q(e,t,r,i),[o]=n.candidates;return o&&K(o.meaning)&&!o.meaning.startsWith(`chat`)&&!o.denied&&o.score>=.85?{...n,candidates:n.candidates.map(e=>({...e,score:e.score*.85}))}:null},s=e=>n.slice(e).map(e=>e.plain).join(` `);for(let e=2;e<t.length;e++){let{from:r}=t[e],a=t.slice(0,e),c=T2.test(`${s(r)} `)&&!t4.test(t[e-1].idea)&&!(E2.test(t[e-1].idea)&&/^(baixa|fecha|liga|abre) /.test(s(r)))&&(w2(a)||J.test(t[e].idea)&&a.some(e=>C2.test(e.idea)))?o([...n.slice(r),...r4(n,r,i)]):null;if(c)return c}for(let e=1;e<t.length-1;e++){let r=t[e-1].to<t[e].from?t[e].from-1:t[e].from;if(!e4.test(s(r))||!w2(t.slice(e))||!t.slice(0,e).some(e=>J.test(e.idea)||q.test(e.idea))||q.test(t[0].idea)&&t.slice(1,e).every(e=>/^(km|tempo|hora|litro|temperatura)$/.test(e.idea))||n4.test(n[r-1].plain)||J.test(t[e-1].idea)&&/^(?:[oa]s?|ess[ae]|minhas?|meus?)$/.test(n[r].plain))continue;let i=o(n.slice(0,r));if(i&&(i.candidates[0].intent.id!==`music.play`||i.candidates[0].intent.query))return i}return null}var f4=/^(abaixa|aumenta|pula|troca|pausa|repete)$/,p4=/^(nao|que|se|quando|ele|eu|gente|voce|so|sempre|parente|de|em|e|ou)$/;function m4({text:e,reading:{tags:t,words:n}},r,i){let a=t[t.length-1],o=t.slice(0,-1);if(o.length<2||!f4.test(n[a.from].plain)||p4.test(o[o.length-1].idea)||!o.some(e=>e.past||/^(estar|ser)$/.test(e.idea)))return null;let s=Q(e,n.slice(a.from),r,i);return{...s,candidates:s.candidates.map(e=>({...e,score:e.score*.58}))}}var h4=/ (?:(?:voce )?me (?:leva|guia)|(?:traca|faz|calcula|bota|poe|coloca|marca|joga)(?: ai)?(?: (?:a rota|o caminho|no gps|no mapa))|(?:(?:voce )?sabe |vou ter que |preciso |tenho que |quero |vou )(?:chegar|voltar|ir)|vamos (?:visitar|ver) (?:ele|ela|eles))(?: (?:ai|de volta|pra|para|ate|la|mim|gente|agora|hoje))*$/,g4=/^(.+?) (?:(?:pr[ao]|por|la pr[ao]) )?la(?: (?:agora|hoje|amanha))?$/;function _4({text:e,reading:t},n,r){var i;let{tags:a,words:o}=t,s=o.map(e=>e.plain).join(` `),[c]=h4.exec(s)??[``],l=o.length-(c?c.trim().split(` `).length:1),u=(e,t)=>{var n;return/^@(?:casa|trabalho|lugar|categoria)$/.test(e.idea)||e.idea===`~`&&/^(?:em|pra|para|ate)$/.test(((n=a[t-1])==null?void 0:n.idea)??``)},d=a.filter((e,t)=>e.to<=l&&u(e,t)),f=d.filter(e=>{var t;return/^(?:em|n[ao]|pr[ao]|para|ate)$/.test(((t=o[e.from-1])==null?void 0:t.plain)??``)}).pop()??d.pop();if(!f)return null;let p=o.slice(f.from,f.to),m=o.slice(f.to,l).some(e=>e.plain===`perto`)?b(`mais perto`):[],h=(e,t)=>({...e,candidates:e.candidates.map(e=>({...e,score:e.score*t}))});if(c)return h(Q(e,[...b(`me leva pra`),...p,...m],n,r),.9);let g=o.slice(f.to),[,_]=g4.exec(g.map(e=>e.plain).join(` `))??[];if(!_)return null;let v=Q(e,[...g.slice(0,_.split(` `).length),...b(`em`),...p,...r4(o,f.to,r)],n,r);return((i=v.candidates[0])==null?void 0:i.intent.id)===`weather`?h(v,.9):null}function v4(e,t,n,r){var i,a;let o=Tv(t),s=y2(e,o,n,r)??g2(e,o,n,r)??h2(e,o,n,r);if(s)return s;let c=Q(e,o,n,r),l=c.candidates[0],u=(i=uy(c.reading))==null?void 0:i.then;if(u){let t=Q(e,o.slice(u),n,r),[i]=t.candidates,a=(i==null?void 0:i.meaning)===(l==null?void 0:l.meaning)&&t.reading.tags.length===1;if(i&&K(i.meaning)&&i.score>=.75&&!a)return t}let d=!l||!K(l.meaning)||l.meaning.startsWith(`chat`)||l.score<.7?_4(c,n,r):null;if(d&&K(((a=d.candidates[0])==null?void 0:a.meaning)??`unknown`))return d;let f=l&&ln.test(l.intent.id)&&!c.reading.tags.some(e=>q.test(e.idea)||e.idea===`que`),p=!l||!K(l.meaning)||l.score<.7||f?d4(c,n,r):null;if(p&&(!l||!K(l.meaning)||f||p.candidates[0].score>l.score))return p;let m=b2(c,o,n,r);if(l&&K(l.meaning)&&!l.meaning.startsWith(`chat`)&&l.score>=.6){let[e]=(m==null?void 0:m.candidates)??[],t=e&&(e.intent.id!==l.intent.id||JSON.stringify(e.intent)===JSON.stringify(l.intent));return m&&t&&e.score>l.score?m:c}let h=ny(c.reading);if(h){var g;let t=Q(e,h.words,n,r),i=t.candidates.map(e=>({...e,score:e.score*h.worth(e.meaning)})).filter(e=>e.score>0);if(((g=i[0])==null?void 0:g.score)>=.4)return{...t,candidates:i}}let _=m?null:b2(c,o,n,r,!0);return m??_??(!l||!K(l.meaning)||l.score<.5?m4(c,n,r):null)??c}var y4={average:`consumption`,instant:`consumption`,fuel:`fuel`,range:`fuel`},b4=(e,t)=>t.id===`screen.open`&&(e.id===`car.reading`&&t.screen===`cockpit`&&t.part===(y4[e.reading]??`readings`)||e.id===`fuel.last`&&t.screen===`refuel`),x4=/^(?:e |mas |remi )?(?:ate|a) quanto (?:eu |a gente )?(?:posso|pode|podemos|dah pra) (?:ir|andar|correr|dirigir)\b(?!.*(?:tanque|combustivel|gasolina|alcool|etanol))/;function Q(e,t,n,r){var i,a,o,s,c;let{lexicon:l}=n,u=lf(t,n.search(t,0,t.length)),{reading:d,guesses:f,trust:p}=c2(t,uf(t,u),r),m=function(e){let t=bh(e);return t.length===1?t[0].category:void 0}(d);if(m)return{text:e,reading:d,hits:u,candidates:[{intent:{id:`nav.nearby`,place:{text:``,category:m}},meaning:`nav.nearby`,score:.5}]};let h=new Map,g=function(e){let{words:t}=e,n=bh(e),[r]=n;return n.length===1&&r.to-r.from===1&&!r.idea.startsWith(`@`)&&!gl(t[r.from].plain)}(d)?.2:1,_=d.tags.some(e=>q.test(e.idea)),v=uy(d);if(!v&&xh(d))return{text:e,reading:d,hits:u,candidates:[{intent:{id:`off-topic`,about:`phone`},meaning:`off-topic/phone`,score:.93*p}]};let y=function(e){let t=n2.exec(e.map(e=>e.plain).join(` `));return t?t2[t.slice(1).findIndex(e=>e!==void 0)][1]:null}(t);if(y)return{text:e,reading:d,hits:u,candidates:[{intent:{id:`chat`,topic:`greeting`,wish:y},meaning:`chat/greeting`,score:.92*p}]};if(/^(?:muito )?boa remi$/.test(t.map(e=>e.plain).join(` `)))return{text:e,reading:d,hits:u,candidates:[{intent:{id:`chat`,topic:`praise`},meaning:`chat/praise`,score:.9}]};let b=d.tags.filter((e,t)=>e.idea!==`favor`&&!ff(d,t));if(b.length>0&&b.every(e=>e.idea===`sim`))return{text:e,reading:d,hits:u,candidates:t.some(e=>e.plain===`bom`)?[{intent:{id:`remi.stop`},meaning:`remi.stop`,score:.73}]:[]};if(x4.test(t.map(e=>e.plain).join(` `)))return{text:e,reading:d,hits:u,candidates:[{intent:{id:`nav.fact`,fact:`speed-limit`},meaning:`nav.fact/speed-limit`,score:.9}]};let x=b.filter(e=>!/^(?:mandar|soltar|querer|eu|me)$/.test(e.idea));if(!v&&x.length===1&&x[0].name&&/^@(?:artista|titulo)$/.test(x[0].idea)){let{intent:t,fit:n}=Z(`music.play/name`,d,u,l);return{text:e,reading:d,hits:u,candidates:[{intent:t,meaning:`music.play/name`,score:.9*n*p}]}}let[S,C]=x;if(!v&&x.length===2&&/^(comum|objeto|~)$/.test(S.idea)&&S.to===C.from&&C.to===t.length&&C.idea===`@artista`&&C.name&&!C.name.partial&&C.to-C.from>=2&&C.sure>=.93){let i=Q(e,t.slice(S.to),n,r);return{...i,candidates:i.candidates.map(e=>({...e,score:Math.min(e.score,.64)}))}}let w=v?null:xp(d,u);if(w)return{text:e,reading:d,hits:u,candidates:[{intent:{id:`nav.save`,...w},meaning:`nav.save`,score:.93*p}]};let T=v?null:function(e){let t=e.words.map(e=>e.plain).join(` `);return/^(?:remi )?(?:(?:o )?nome d(?:a|essa|esta) viagem (?:eh|vai ser|fica) |(?:chama|nomeia|batiza|salva|grava|guarda) (?:a|essa|esta) viagem (?:de|como) |(?:poe|coloca|bota|salva|grava|deixa) .+ como (?:o )?nome d(?:a|essa|esta) viagem)/.test(t)?u1(e,c1):null}(d);if(T)return{text:e,reading:d,hits:u,candidates:[{intent:{id:`trip.name`,name:T},meaning:`trip.name`,score:.93*p}]};let E=hm(d);for(let{meaning:e,p:n}of E?xm(f,E,d):sp(d)?[{meaning:`nav.nearby`,p:.9}]:a4(d)?[{meaning:`nav.nearby`,p:.95}]:i4(d)?[{meaning:`app.open`,p:.9}]:l4(t,(i=f[0])==null?void 0:i.meaning)??f){if(n<.02)continue;let{intent:t,fit:r}=Z(e,d,u,l),i=E1(d,t)??(hy(d,v,e)?s0(t):t),a=n*r*(v!=null&&v.stuck?.6:1)*(e===`unknown`?1:g)*cg(e,d)*(K(e)?p*Ch(e,d):1)*(_&&cn.has(i.id)?.4:1),o=v!==null&&gy(v,e,i),s=JSON.stringify([i,o]),c=h.get(s);c?c.score+=a:h.set(s,{intent:i,meaning:e,score:a,...o?{denied:o}:{}})}let D=[...h.values()].sort((e,t)=>t.score-e.score);D.length>1&&(b4(D[0].intent,D[1].intent)||b4(D[1].intent,D[0].intent))&&(D[0].score+=D.splice(1,1)[0].score);let O=D.find(({intent:e})=>{var t;return e.id===`music.play`&&((t=e.query)==null?void 0:t.playlist)});O&&!O.denied&&d.tags.some(e=>e.idea===`lista`)&&/^(tocar|por|soltar|mandar|abrir|ouvir)$/.test(d.tags[0].idea)&&(O.score=Math.max(O.score,.85),D.sort((e,t)=>t.score-e.score));let[k]=D;return(k==null?void 0:k.meaning)===`screen/video`&&k.intent.id===`music.play`&&!k.denied&&(((a=k.intent.query)==null?void 0:a.title)??((o=k.intent.query)==null?void 0:o.artist))&&/^(tocar|por|soltar|mandar)$/.test(((s=d.tags[0])==null?void 0:s.idea)??``)&&(k.score=Math.max(k.score,.8)),((c=D[0])==null?void 0:c.meaning)===`unknown`&&function(e){let t=bh(e).filter(e=>e.idea!==`de`),n=e=>/^(@lugar|local|rua)$/.test(e.idea)||e.category!==void 0;return t.some(n)&&t.every(e=>n(e)||z(e.idea))}(d)?{text:e,reading:d,hits:u,candidates:[{intent:Z(`nav.go`,d,u,l).intent,meaning:`nav.go`,score:.5}]}:{text:e,reading:d,hits:u,candidates:D}}var S4=(e,t,n)=>v4(e,b(e),vu(t),n),C4=.42,w4=.97,T4=.7,E4=.97,e3=/^(d[aeo]s?|em|n[ao]s?|pr[ao]|para|ate|[ao]s?|com)$/,t3=.6;function n3(e){let t=[],n=``;for(let r of e)t.push(n.length),n+=R(r);return t.push(n.length),{sound:n,starts:t}}function r3(e,t,n,r){let i=n3(t),a=n3(e);if(i.sound===``||a.sound===``)return null;let o=ue(i.sound,a.sound),s=[...e],c=1,l=!1;for(let t of[...n].sort((e,t)=>t.from-e.from)){if(t.likeness<E4||t.partial)continue;let[n,u]=[o[i.starts[t.from]],o[i.starts[t.to]]],d=0;for(;d<e.length&&(a.starts[d]+a.starts[d+1])/2<n;)d++;let f=d;for(;f<e.length&&(a.starts[f]+a.starts[f+1])/2<=u;)f++;if(f===d){if(d===0||!e3.test(e[d-1].plain))continue;s.splice(d,0,...b(t.name)),c=Math.min(c,t3),l=!0;continue}let p=h(a.sound.slice(a.starts[d],a.starts[f]),i.sound.slice(i.starts[t.from],i.starts[t.to]));p<(r>=w4?T4:C4)||p>=E4||(s.splice(d,f-d,...b(t.name)),c=Math.min(c,p),l=!0)}return l?{words:s,text:s.map(e=>e.raw).join(` `),likeness:c}:null}var i3=4,a3=40,o3=.8,s3=({also:e},t)=>t>=o3?e:void 0,c3=.25,l3=.45,u3=({id:e})=>e===`unknown`,d3=({id:e})=>e===`unknown`||e===`off-topic`,f3=e=>Math.max(0,Math.min(1,e)),p3=.75;function m3({source:e,confidence:t}){if(e===`typed`)return 1;let n=f3(t??.8);return(.55+.45*n)*(e===`domain`?f3(1-(p3-n)*3):1)}var h3=/^(tocar|ouvir|por|soltar|abrir|levar|navegar|cancelar|encerrar|fechar|ligar|desligar|procurar|mostrar|salvar|trocar|chamar|falar|abastecer|abasteci|recalcular|repetir|pausar|continuar|silenciar|aumentar|abaixar|quehoras|quantotempo|quanto|qual|onde|quem|como|tirar|vamos|calcular)$/,g3=.85;function _3(e,t){let n=e.candidates[0];if(!n||d3(n.intent)||n.score<.7)return!1;let r=t=>e.reading.tags.some(e=>t.test(e.idea));return t.kind===`confirm`?!(t.yes.id===`trip.name`&&n.intent.id===`nav.go`&&!r(/^(levar|navegar|ir|vai|vamos)$/)):t.kind===`fill`?n.intent.id===`nav.go`&&(t.slot===`place`||t.intent.id===`trip.name`)&&!r(/^(levar|navegar)$/)||n.intent.id===`nav.where`&&t.intent.id===`nav.save`||n.intent.id===`remi.rename-user`&&t.slot===`name`?!1:r(h3)||n.score>=g3&&!Cg(t,e):!0}function v3(e,t,n,r){var i,a,o,s;let c=vu(n),l=[];for(let t of e.hypotheses){let e=b(t.text).slice(0,a3);e.every(e=>e.plain===`?`)||l.some(e=>e.hypothesis.text===t.text)||l.length===i3||l.push({hypothesis:t,sentence:v4(t.text,e,c,r),trust:m3(t),sound:e.map(R).join(``)})}if(l.length===0)return{intent:{id:`unknown`},score:0,text:((i=e.hypotheses[0])==null?void 0:i.text)??``};let u=l.find(e=>e.hypothesis.source===`open`);if(u){let e=l.find(e=>e.hypothesis.source===`domain`);e&&(x3(e,u)&&(e.trust*=.6),b3(e)!==``&&b3(u)!==``&&b3(e)!==b3(u)&&(e.trust*=.6),S3(l,u,e,c,r));let t=f3(((u.hypothesis.confidence??.8)-.35)/.4);for(let e of l){if(e.hypothesis.source!==`domain`)continue;let n=w3(Math.max(h(e.sound,u.sound),h(C3(e.sentence),u.sound)));e.trust*=1-(1-n)*t}}let d=u!=null&&(a=u.sentence.candidates[0])!=null&&a.denied?u.sentence.candidates[0].intent.id:null,f=e.opening===`follow-up`&&!t.expecting?.9:1,p=T3(l,t,c,r,e.at),m=new Map;for(let{sentence:n,trust:r}of l)for(let i of n.candidates){let a=i.denied||i.intent.id===d?o0(i.intent,t,e.at,e.opening!==`follow-up`):null,o=(a==null?void 0:a.intent)??av(i.intent,n,t,e.at),s=i.score*((a==null?void 0:a.score)??1)*r*(d3(o)?1:f),c=JSON.stringify(o),l=m.get(c),u=i===n.candidates[0]?s3(n,r):void 0;l?(l.also??(l.also=u),l.miss*=1-s,s>l.best&&(l.best=s,l.text=n.text)):m.set(c,{intent:o,miss:1-s,text:n.text,best:s,also:u})}let g=[...m.values()].map(({intent:e,miss:t,text:n,also:r})=>({intent:e,score:1-t,text:n,also:r})).sort((e,t)=>t.score-e.score),_=g[0];if(_&&ln.test(_.intent.id)&&((o=g[1])==null?void 0:o.intent.id)===_.intent.id&&(_.score=1-(1-_.score)*(1-g[1].score)),p&&(!_||p.score>=(d3(_.intent)?0:_.score*.75)))return p;if(!_||u3(_.intent)||_.score<(d3(_.intent)?l3:c3))return{intent:{id:`unknown`},score:f3((_&&!u3(_.intent)?_.score:((s=g[1])==null?void 0:s.score)??0)*.5),text:(_==null?void 0:_.text)??l[0].sentence.text};let v=g.find(e=>e!==_&&!d3(e.intent)&&e.intent.id!==_.intent.id),y=v!==void 0&&!d3(_.intent)&&v.score>=.25&&v.score>=_.score*.5;return y3({intent:_.intent,score:f3(_.score),text:_.text,...y?{runnerUp:v.intent}:{}},_.also)}var y3=(e,t)=>t&&F(e)?{...e,also:t}:e,b3=({sentence:e})=>e.reading.numbers.map(e=>e.value).join(` `);function x3(e,t){let[n,r]=[e,t].map(e=>e.sentence.reading.words.filter(e=>!L(e.plain)).map(e=>e.plain)),i=0;for(let e of r)e===n[i]&&i++;return n.length<r.length&&i===n.length}function S3(e,t,n,r,i){let a=r3(t.sentence.reading.words,n.sentence.reading.words,n.sentence.reading.names,t.hypothesis.confidence??0);if(!a)return;let o=v4(a.text,a.words,r,i),s=e=>{var t;return(t=e.candidates[0])==null?void 0:t.intent.id},[c]=t.sentence.candidates;t.sentence.candidates.some(e=>e.intent.id===s(o)&&e.score>=c.score*.6)&&(e.push({hypothesis:{...t.hypothesis,text:a.text},sentence:o,trust:t.trust*(.75+.25*a.likeness),sound:t.sound}),t.trust*=.6,s(n.sentence)===s(o)&&o.candidates[0].score>=n.sentence.candidates[0].score*.8&&(n.trust*=.6))}var C3=({reading:{words:e,names:t}})=>e.filter((e,n)=>!t.some(e=>n>=e.from&&n<e.to)).map(R).join(``),w3=e=>f3(.35+(e-.35)*1.6);function T3(e,t,n,r,i){let{expecting:a}=t,o=null,s=null;for(let{sentence:c,trust:l}of e){let e=null,u=s3(c,l);if(a){let o=l>=o3?e6(c,a,n,r):null;!(e=o??i_(a,c,n.lexicon))&&a.kind===`fill`&&a.slot===`city`&&(e=_0(c,t,i,n.lexicon)),u=(o==null?void 0:o.also)??u,(e&&`name`in e.intent||(e==null?void 0:e.intent.id)===`answer.free`)&&_3(c,a)&&(e=null)}else e=_0(c,t,i,n.lexicon);if(!e)continue;let d=e.score*l,f=y3({intent:e.intent,score:d,text:c.text},u);d>((o==null?void 0:o.score)??0)&&(o=f),e.intent.id===`answer.no`&&d>((s==null?void 0:s.score)??0)&&(s=f)}return(o==null?void 0:o.intent.id)===`answer.yes`&&s?s:o}var E3=.9;function e6({text:e,reading:{words:t}},n,r,i){let a=t.slice(0,4).findIndex((e,t)=>t>0&&e.plain===`e`);if(a<0||a+2>=t.length)return null;let o=i_(n,v4(e,t.slice(0,a),r,i),r.lexicon),[s]=v4(e,t.slice(a+1),r,i).candidates;return o&&o.score>=E3&&/^answer\.(yes|no|pick)$/.test(o.intent.id)&&s&&!d3(s.intent)&&!s.denied&&s.score>=o3?{...o,also:s.intent}:null}var t6=`
mudei de ideia não vou mais
coloca o volume em {porcento}
{cidade} é pra que lado
coloca umas músicas de {título}
o cliente desmarcou tirar rota
tira do mudo
continua o desenho
chega de música
não aguento mais silêncio toca alguma coisa
onde eu deixo o carro lá
ouvi essa dez vezes
toca ela desde o comecinho
pulei a música sem querer
como vai estar o céu
a estrada tá com neblina
me avisa se tiver tempestade
mostra a parte das músicas
deixa eu ver os abastecimentos
hoje é segunda ou segunda
aumenta volume
essa não
volta o som
segura o filme
que música é essa
quais álbuns eu tenho
em {cidade} tá frio
já passou das {número}
vamos primeiro pra {cidade}
dá uma olhada nível do óleo
abre as configurações do sistema
pra tela inicial
tenho que deixar uma amiga na {lugar}
tem {artista} aí
isso para quando
bota na {aplicativo}
volume zero
a quantos graus tá ar na admissão
qual a temperatura de fora
recebi mensagem da defesa civil é pra cá
para de ficar repetindo
vontade de comer pizza
quero ouvir só essa o dia todo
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
que dia é hoje
pulei errado volta nela
depois de {cidade} tem {categoria}
lista de aplicativos
tá chovendo
já deu {número} horas ou ainda dá tempo
mais alto
qual o consumo instantâneo
coloca uma música de {título}
essa de novo não de novo
qual pressão do turbo
o pneu tá murcho
já entrou na reserva
quem tá cantando
preciso de sombrinha
chove antes chegar
roda aquele vídeo
mostra pra mim a parte de consumo
é só isso
silencia
desmuta
rotação do motor
quero ver o painel
tela do mapa
tira essa voz que fica mandando eu virar
como tá o tempo daqui até {cidade}
mas que vento
{quando} o céu vai estar limpo
abre a tela de abastecer
qual praia mais perto
me vê a hora
volta tela anterior
repete a lista
mostra meu carro
volta pro começo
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
vai ventar
onde o próximo radar
que horas eu tô em {cidade}
refresca
a próxima curva
próxima
desliga repetição
abre garagem
abre configurações
quais cantores tenho guardados
sim pode
quanto é a máxima
quanto tá por litro
o óleo já esquentou
coloca no mudo
passa num portão de {número} metros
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
tira isso da frente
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
próximo
despausa
o álcool já passou dos setenta por cento
fecha isso que abriu
quanto marca o odômetro
quanto turbo tá dando
por enquanto é só
quantos quilômetros tem
aqui é casa
iniciar a rota
passei a entrada
você é uma ia
tá ventando
abre abastecimento
mostra álbuns
será que malas cabem
me ajuda não sei mexer você
coloca volume em {volume}
liga rádio
põe {rua}
qualquer uma
ou levar no mecânico
abasteci ontem ou anteontem
cansou de rodar comigo
pra que lado é {cidade}
tira o vídeo da tela cheia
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
entra no {aplicativo}
mostra os ponteiros
mostra as bandas
qual a tensão da bateria
sobe volume
corta som
baixa volume
o pessoal desmarcou pode tirar essa rota
ele faz quanto por litro na estrada de fábrica
tem muito carro na chegada
consumo médio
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
liga o embaralhar
escutei essa aí dez vezes
me leva pro início
toca no aleatório
quais são os cantores que tenho
lá em {cidade} está frio {quando}
procura {categoria} no caminho
menos volume
compensa álcool ou gasolina
dá início trajeto
quantos dá rodar
som no zero
mistura músicas
mostra artistas
abre tocador
tira som
bom dia dormiu bem
continuar
qual a velocidade
qual a rotação
qual a quilometragem
que marcha tá
quais artistas posso ouvir
bota o volume no {porcento}
deixa em loop
vou pegar chuva
que banda é esse
abre painel digital
bateria tá segurando a carga
volta pra onde eu tava
quantos por hora posso andar
deixa eu ver mapa ali
abre os ajustes do aplicativo
não precisa ficar esperando
aumentar
abaixar
muta
onde viro
qual autonomia
não obrigado
onde estou
toca essa outra vez
avisa se vier tempestade chegando
está ventando agora
muda o endereço de casa
a pista tá com neblina lá pra frente
quanto custa o pedágio
queria ouvir alguma coisa
muito agradecido
te amo
tá na hora de calibrar
toca umas modas
coloca na metade
desiste da rota
pode continua
pode abaixa
hoje é terça ou terça
a estrada está com cerração
não preciso mais nada
tem acidente na rodovia
modo silencioso
emitiu alerta
abrir apps
repetir todas
salva esse lugar como trabalho
marcha atual
o motor tá fervendo
volta uma tela
quero usar {aplicativo}
eu amo {cor} deixa tudo {cor}
volta para o começo da música
chega de som por hoje
deixa com a cara de {tema}
em que lugar eu paro o carro quando chegar
em que mês estamos
qual a medida do pneu
recomeça música
toca aleatoriamente
música anterior
quero configurar
uma vontade de comer um lanche
cadê aqueles vídeos que eu coloquei
deixa só essa direto
agora continua o desenho
quanto combustível tem no tanque
quero ver por onde eu andei
quanto gastei com gasolina esse mês
repete essa lista toda
volta ordem normal
fica repetindo essa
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
qual a pressão
chega de ouvir essa música repetida
esfria
não tô ouvindo
tem radar na frente
que programas dá pra abrir
onde é que a gente tô
cancelar rota
que ventania
abre ajustes
ativar aleatório
chega de ficar mudo pode falar
falta quanto ainda
toca em modo aleatório
coloca cenário {cenário}
quais informações temos
que chuvarada essa chuva para quando
sem som
quantos giros
pra qual lado vou
calor ou frio em {cidade}
volte a prestar atenção
quais músicas eu tenho
tudo certinho com ele
botei vintão de gasolina
a distância do radar
tocou essa umas dez vezes hoje
quantos litros cabe no porta malas
volta página de antes
abre o aplicativo {aplicativo}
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
começar a guiar
e agora onde
me fala horas certa
o carro tem quanto de torque
apareceu um erro no painel
tem alerta temporal
tô dirigindo faz já deu quanto tempo
coloca pra repetir
abre minhas músicas
que horas são
qual a temperatura do ar de admissão
toca o que você quiser
quem canta
vai chover
de noite refresca um pouco
sua voz tá alta
para de mandar eu virar toda hora
data de hoje
para com repetir música
o carro tá forçando
deixa eu dar uma olhada no mapa
o turbo tá funcionando
tá fazendo frio lá fora
abre aplicativos
abre viagens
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
pausa música
toca {artista}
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
segunda opção
some com isso aí
quanto falta pra trocar o óleo
tô a quantos
vai pra próxima
quanto tem gasolina
toca um {artista}
vai ter radar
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
carga do motor
tem sol em {cidade}
sair dessa página
página inicial
mostra discos
limite de velocidade da via
toca a próxima da lista
cabe numa vaga de {número} metros
qual posto eu abasteci
como eu me chamo
você fala muito devagar
gosto de você
fala as curvas
que hora é
alerta de tempestade
tempo na rota
que dados do carro você lê
chego antes do meio dia
volta pro original que esse ficou feio
quais alertas
fala com mais calma que eu não acompanho
quantos pila de pedágio até lá
o motor está fervendo nesse trânsito
não ouvi diz de novo
dá uma conferida no carro
pra que lado fica {cidade}
o cliente cancelou tirar rota
tem {categoria} aberta
não repete mais
histórico de abastecimento
entra nas configurações
tchau tchau rémi
as rodas é aro quanto
essa cor tá apagada troca
esquece esse destino
pode voltar o som
qual cachoeira mais perto daqui
mudo
dois
o gps não tá falando
deixa no silencioso
a minha viagem mais longa
em {cidade} tá muito calor
bota no máximo
coloca em tela inteira
toca ela do comecinho de novo
que avenida
tem pardal
quero ver as viagens que eu fiz
configurações
viagens
garagem
já passa das {número}
quais discos eu tenho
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
aumenta esse volume
essa aqui não
voltar pro {lugar}
vale a pena etanol
pula
quanto paguei no litro da última vez
abre mapa
abre música
quais aplicativos
essa viagem é para {nome}
um pouco mais de volume
volume mudo
volume {porcento}
cancela navegação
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
o tanque tá cheio
já entreguei fecha viagem
tô acima do limite
já sei o caminho pode parar
quantos pedágios
tá bom
tá econômico
quantos radares
recalcula rota
pode passa
abre player
retoma música
quanto está fazendo agora
abre a última viagem
quero dar uma espiada no o mapa
deixa {cor} igual ao meu time
quantos quilômetros por hora tá vento
os pneus tão cheios
bateria está boa ainda
deixa a tela mais clara
para
claro pode ir
bota umas moda aí
ativa o modo de embaralhar
para de misturar
que cantores eu tem aqui
não mistura
quantos quilômetros de autonomia
inicia rota
quero ficar ouvir só essa
tem do {artista} na biblioteca
tira da repetição
tem vento forte
dá pausa na música
chega de silêncio aqui toca alguma coisa
tá esquentando
o câmbio é automático
como vão as coisas
deixa isso mais bonito
escolhe música
já cheguei
me mostra o meu carro
vai estar chovendo essa hora
qual o modelo do veículo
mostra cantores
embaralha músicas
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
leva até {lugar}
tira do pause
desiste de ir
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
onde fica o {categoria} mais próximo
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
onde vira
não cancela
onde ficam os aplicativos
precisa de sombrinha {quando}
quem está cantando essa
qual dia do mês
tem cerração na estrada
abre diário de viagens
vou dar uma passada em {lugar}
esquenta
tem lombada eletrônica
coloca tudo quieto
outro cenário
abaixa o volume até o zero
a serra tá com nevoeiro
abaixa um pouco som
outra rota
segue música
já entendi
quantos volts
vamos começar
abre programas
fica caladinho
abre opções
assistir vídeo
que carro é este
quero abrir {aplicativo}
a ventania tá fraco
abre a biblioteca de músicas
óleo do motor
que horas chego
quanto carga tem
quanto tempo falta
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
quais cantores tem guardados aqui
entra pra garagem
coloca mais baixo que eu tô falando no telefone
terceira
aguarda
falou
reduz volume
zera som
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
quero ajustar
reinicia música
tocar aleatoriamente
quanto ele fazendo
aqui lugar é empresa
teve alerta laranja
bota o tocador na tela
quanto eu rodei ontem
quem sou eu
quais sensores funcionam
você entendeu errado
que praia é mais perto
qual o nome desta música
toca outra mais animada
mostra todos os artistas
quais artistas eu tenho
quem é você
abre o player de vídeo
repete só esta
faz uma misturada
agradecido me ajudou
sabe quem eu sou
abaixa esse som
fala mais alto que eu tenho o ouvido ruim
continuar música
som zero
continua tocar
por que tá parado
tá consumindo quanto agora
quanto pode andar aqui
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
quanto gasolina tem
qual a calibragem
rpm do motor
será que três malas grandes cabem lá atrás
voltar pra a página anterior
desligar o aleatório
máxima de {quando}
abrir a tela da garagem
confirma rota
minha localização
ajuda
maximiza
quero que você me chame de {nome}
oi
a quanto estou andando
repete todas as músicas
ativa no modo aleatório
você tá surdo
tem como escapar do trânsito
qual o esforço do motor
tá baixo demais
vem granizo
toca aí alguma coisa
o carro tem quantos metros de comprimento
o pessoal cancelou pode cancelar essa rota
desliga do aleatório
vou pagar pedágio
abre meus aplicativos
não era isso
cadê minhas viagens
volta pros aplicativos
salva o destino como casa
volta pro tema original
quanto de combustível ainda tem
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
não pode deixar
vou chegar atrasado
coloco gasolina ou etanol
pode ficar me ouvindo
quando foi último abastecimento
você gosta de mim
até {lugar} quanto dá de chão
onde que eu largo o carro lá
quase não dá pra ouvir
música seguinte
listar álbuns
abre velocímetro
cuidado dos radar
qual o tamanho do porta malas
me dá um resumo do carro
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
mostra os instrumentos
sai desta tela
repete esta música
mostra as duplas
volta na garagem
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
liga o rádio pra gente
em rua eu estou
liga as instruções da gps
quem te criou
pressão dos pneus
{categoria} próximo
quanto vou gasto de pedágio
volta música desde o início
em {cidade} está muito frio
desativa aleatório
abre apps
abrir viagens
repetir tudo
abrir configurações
abrir garagem
abrir aplicativos
lê os códigos de erro
dar início ao trajeto
a quantos graus está entrando ar na admissão
que saída eu pego
a gente vai atrasar
a bateria vai aguentar
quantos quilômetros rodados tem
tá vindo um ciclone aí
tem {categoria} aberto nesse fim de mundo
três
me fala a potência
painel
não aguento mais tanto silêncio põe alguma coisa
já é meia noite
como você funciona
qual marcha
me ajuda a fugir dele
quero ver rota no mapa
qual praia que mais perto
gasolina suficiente
me localiza
que tal vai ser o domingo
na rotatória qual saída
{cidade} fica pra que lado
tô com fome
quais cds eu tenho
o motor tá sofrendo
quanto gasta nesse momento
quanto torque o motor
não precisa mais rota
é pra virar onde
o que dá pra saber do carro
deixa sem silêncio
espera um momento rémi
você não entende nada
abrir as ajustes
quero ouvir música
quero ouvir {artista}
mete mais som
me diz que é da rua
o pneu de trás tá murcho
qual música está tocando agora
abaixa aí
coloca {artista}
para música
aumenta aí
preciso mudar uma configuração
qual a capacidade do tanque
corre para o hospital mais perto
preciso estar em {cidade} às {número}
bota música pra mim
quais as medidas do carro
voltar uma página
repetir essa fila
música pausada
dá uma diminuída som
aumenta volume pra {porcento}
dá uma levantada som
você é muito legal
está gastando bastante
avança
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
qual a nossa velocidade atual
onde a gente estou agora
quanto tenho gasolina
põe aí {rua}
remove a rota
não quero aleatório
lista de álbuns
me avisa se tiver temporal chegando
para que lado eu vou agora
coloca {aplicativo}
coloca a tela preta
troca visual
vai ter neblina no caminho
sobe um pouquinho volume
voltar para onde estava
coloca alguma músicas
quantos km já foram hoje
onde tem {categoria} aqui perto
vai ter ventar forte {quando}
quanto o carro já rodou na vida
mostra histórico
mostre a parte do consumo
tem congestionamento
tô perdidos
desisto dessa rota
pode sobe
em quantas giros eu tô
qual seu nome
tem alguém aí
qual o aro
eu tava com a cabeça longe diz de novo
tá tudo certo com ele ou levar no mecânico
tá chovendo nessa hora {quando}
mostra minhas últimas viagens
tem nuvem em {cidade}
quais apps eu tenho
tá ventando muito agora
retorna música
acha uma estrada mais tranquila
posso ir a quanto aqui
quais bandas tenho salvos
{quando} em {cidade} vai dar praia
aperta play aí
desliga as vozes do navegação
me ajude não sei mexer em você
coloca umas músicas de {título} aí
que discos tem
tanque de quantos litros
que vento é esse vai continuar
te agradeço
abasteci {litros}
encerrar viagem
cadê meus vídeos
esse caminho tem pedágio
tira a rota do mapa
ainda dá tempo de chegar
esses dados são de verdade
volta aquela que tocou antes
cancela o navegação
falta muito pra chegar
pulei a outra sem querer
que chuva isso para quando
aumenta a velocidade da voz
próximo clipe
mostrar {categoria}
quais avisos
você é uma inteligência artificial
toca uma música aleatória
toca o cantor {artista}
não tá saindo som
consumo do inmetro
tira o shuffle
entra em configurações
fecha esta tela
modo tela apagada
em quantos rotações eu tô
não gosto dessa br me acha outro caminho
vou ter reunião em {cidade} quanto tempo leva
misturar músicas
quantos faltam
será que você pode tocar uma música
toca fora de ordem
a chuva vai parar
vou guarda chuva
baixa som
corta volume
tira áudio
sobe som
silencia som
horas
mapa
abastecimentos
toca qualquer música
em vez desse {cor} bota {cor}
acabei de saí do posto registra
pode aumentar aí
pode abaixar aí
pode pausar a música
bota volume no {volume}
está quente lá fora
pra home
tire isso
abre preferências
desliga modo aleatório
põe na {aplicativo}
o gps tá sem falando liga
que marcha está agora
quanto falta de estrada
a defesa civil emitiu algum alerta
qual a próxima instrução
vai vento {quando}
mistura as lista
muda a cara disso
passa aquele vídeo aí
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
quantos litros combustível resta
pode iniciar o trajeto
este é minha casa
coloca o volume na {porcento}
mudei de ideia não vou mais não
obrigada
cenário de {cenário}
álcool ou álcool
baixa um pouco o volume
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
minha casa fica aqui
quantos quilômetros fazendo litro
quanto custa esse pedágio
queria escutar alguma coisa
amo você
o carro está forçando muito
saiu algum aviso tempestade
quais álbuns dos {artista} tem
{cidade} {quando} é de camiseta
mudei de ideia não vou mais lá não
como fica o céu {quando}
negativo
tá tendo muito trânsito
silencia a música
pausa a música
desmuta o som
coloca pela metade
quero uma voz de mulher
define esse ponto como serviço
espere
mistura essas
lista álbuns
abrir mapa
abrir painel
abre gps
abre abastecimentos
abrir abastecimento
abrir música
abre músicas
vou deixar minha mãe na {lugar}
navega até {lugar}
repete o álbum
quantas cilindradas o carro
não estou escutando
leve para {lugar}
cancela gps
cancelar navegação
próxima música
som mudo
não precisa ficar ouvindo eu te chamar
minimiza a imagem do vídeo
o leitor tá conectado
a água do radiador tá quente
preciso voltar lá pro {lugar}
me ajuda que não sei usar você
do início
quanto eu gastei na última viagem
onde entro
cala essa moça do gps
hoje é quinta ou quinta
tem horas
agora continue o filme das crianças
começa música outra vez
tem nevoeiro na estrada
abre registro de viagens
tem algo do {artista}
lista de artistas
tela do painel
quero ver vídeo
tem {artista} no aparelho
tá bebendo muito
perdi a entrada
tem as horas
o motor é turbo ou aspirado
quais os alertas do inmet
tem ciclone pro nosso lado
câmbio atual
recalcular rota
guarda a trabalho aqui
a quanto tô indo
não quero você ouvindo a conversa aqui dentro
coloca as músicas da {artista}
mistura a músicas
ela tá acabando
em qual que rua estou
em que ano estamos
deixa música em loop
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
sua fala tá lenta
muda tema
acabou viagem
fica atento
muda cor
quais comandos
espera rémi
não quero
iniciar rota
inicia navegação
o quê você disse
pode começa a tocar
quanto que paguei o litro
qual minha autonomia do carro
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
tirar o gps do mudo
quantos km por litro agora
o som está baixo
quanto tá marcando o odômetro
muda aparência
liga tela
muito bem
desliga tela
qual meu nome rémi
você acha que chove
roda o vídeo que eu gravei
quantos contos de pedágio
já está na reserva
dê uma aumentada
abre esse vídeo em tela cheia
condições do trânsito
carregando a bateria
corta o som
baixa o volume
sobe o volume
sai do mudo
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
recomeçar música
toca embaralhado
pode passar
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
quanto precisa pra encher o tanque
com quantos quilômetros tá
giro do motor
cê sabe qual é meu nome
{quando} o céu fica limpo
o tempo vai melhorar
vai cair uma chuva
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
abaixa até mínimo
volume lá embaixo
qual essa música que
tá gastando muito
{cidade} de carro são quanto tempo
quais dados temos
fala mais depressa
coloca ambiente {cenário}
limite aqui
toca essa desde o começo de novo
abre pra mim a área das músicas
como tá o tempo no destino
acendeu luz da injeção
em {cidade} tá pedindo blusa
continuar tocar
continua tocando
que rua é esta
quais programas posso abrir
qual o valor é pedágio
toca a seguinte da playlist
não foi isso que eu pedi
que câmbio usa o carro
tá com muito carro na pista
abre cockpit
abre navegador`,n6=2500,r6=450,i6=120,a6=[50,30,20,80,10,40,70,60,100,25,15,5,90,75,35,45].map(eu),o6={porcento:a6.map(e=>`${e} por cento`),volume:a6,número:a6,litros:[`trinta`,`vinte`,`quarenta`,`dez`,`cinquenta`,`trinta e cinco`,`vinte e cinco`].map(e=>`${e} litros`),reais:[`cem`,`cinquenta`,`duzentos`,`cento e cinquenta`,`oitenta`].map(e=>`${e} reais`),preço:[`cinco e oitenta e nove`,`seis e dezenove`,`quatro e trinta e nove`,`cinco e noventa e nove`,`três e setenta e nove`],combustível:[`gasolina`,`etanol`,`gasolina aditivada`,`álcool`,`gasolina comum`],posto:[`posto`,`posto ipiranga`,`posto shell`,`posto petrobras`,`posto central`],categoria:[`posto`,`restaurante`,`farmácia`,`mercado`,`hotel`,`hospital`,`borracharia`,`padaria`,`mecânico`,`estacionamento`,`banco`,`posto de gasolina`,`oficina`,`pizzaria`,`caixa eletrônico`,`lanchonete`],gênero:[`sertanejo`,`rock`,`pagode`,`samba`,`forró`,`gospel`,`mpb`,`funk`,`pop`,`modão`,`piseiro`,`rap`,`eletrônica`,`louvor`],quando:[`amanhã`,`hoje`,`hoje à noite`,`sábado`,`no fim de semana`,`domingo`,`depois de amanhã`,`amanhã de manhã`,`sexta`,`essa semana`,`segunda`,`à tarde`],cor:[`azul`,`vermelho`,`ciano`,`platina`,`âmbar`],rua:[`xv de novembro`,`sete de setembro`,`brasil`,`das flores`,`marechal deodoro`]},$=e=>[...new Set(e.map(e=>e.trim()).filter(e=>e!==``))];function s6(e){let{artists:t,albums:n,tracks:r,genres:i,apps:a,places:o,cities:s,themes:c,scenes:l,userName:u}=e,d=new Map;for(let{artist:e}of r)e&&d.set(e,(d.get(e)??0)+1);let f=$([...o,...s]);return{...o6,artista:$(t).sort((e,t)=>(d.get(t)??0)-(d.get(e)??0)),título:$(r.map(e=>iu(e.title))),álbum:$(n.map(e=>iu(e.name))),gênero:$([...i.map(e=>e.toLowerCase()),...o6.gênero]),aplicativo:$(a.flatMap(e=>[e.name,...su(e.name)])),lugar:f.length>0?f:[`o centro`],cidade:s.length>0?$(s):[`minha cidade`],tema:c.map(lu),cenário:l.map(lu),nome:$([u,...s,`trabalho`,`férias`,`praia`])}}function c6(e){let t=s6(e),n=new Set,r=e=>{n.size<n6&&n.add(e)},i=t6.trim().split(`
`),a={},o=e=>{let n=!0,r=e.replace(/\{([^}]+)\}/g,(e,r)=>{let i=t[r];i!=null&&i.length||(n=!1);let o=a[r]??0;return a[r]=o+1,(i==null?void 0:i[o%i.length])??``});return n?r:null},s=(e,t)=>{for(let n of i.slice(e,t)){let e=o(n);e&&r(e)}},c=(e,n)=>{for(let i=e;i<n;i++){let{artista:e,título:n,aplicativo:a,lugar:o,cidade:s,álbum:c,tema:l,cenário:u}=t;e[i]&&r(`toca ${e[i]}`),a[i]&&r(`abre o ${a[i]}`),o[i]&&r(`me leva pra ${o[i]}`),n[i]&&r(`toca ${n[i]}`),s[i]&&r(`vai chover em ${s[i]}`),l[i]&&r(`coloca o tema ${l[i]}`),u[i]&&r(`coloca o cenário ${u[i]}`),e[i]&&r(`quero ouvir ${e[i]}`),c[i]&&r(`toca o álbum ${c[i]}`)}};return s(0,r6),c(0,i6),s(r6,i.length),c(i6,Math.max(...Object.values(t).map(e=>e.length))),[...n]}function l6(e,t,n,r=new Date){return v3(e,t,n,r)}function u6(e){S4(`cancela arruda`,e,new Date)}var d6=e({createSession:()=>b6}),f6=(e,t)=>new ec(t,()=>P(e,{},ne().driving),e=>M.preload([e])),p6={wake:f6(`wake`,2),patience:f6(`patience`,1)};function m6(){M.getState().providerState!==`ready`||a.getState().maneuverNear||(p6.wake.refill(),p6.patience.refill())}var h6={ready(){let{enabled:e,volume:t}=se().jarvis,{available:n,blocked:r,assistantMuted:i,providerState:a}=M.getState();return!e||i||t<=0||r||n===!1?!1:n&&(a===`ready`||a===`error`)?!0:(C(),!1)},say(e,{ttlMs:t,onStart:n}){let r=ce.speak(e,{force:!0,ttlMs:t}),i=M.subscribe(()=>{var e;((e=r.report())==null?void 0:e.latencyMs)!=null&&(i(),n())});return{done:r.done.then(i),cancel:r.cancel}},hush:()=>ce.stop(),now(){let{speaking:e,channel:t,currentText:n}=M.getState();return e&&t?{channel:t,text:n??``}:null},onChange(e){let t=h6.now();return M.subscribe(()=>{let n=h6.now();((n==null?void 0:n.channel)!==(t==null?void 0:t.channel)||(n==null?void 0:n.text)!==(t==null?void 0:t.text))&&(t=n,e())})},readyLine:e=>p6[e].take(),rested:m6},g6=e=>{typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:3e3}):setTimeout(e,300)},_6=6e3,v6={kind:`fill`,intent:{id:`nav.go`,place:{text:``}},slot:`place`},y6=()=>ie.getState().entry!==`opening`&&(O.inFront()||he());function b6(){let e=ws(),t=null,n=()=>t==null?void 0:t.setLexicon(e,c6(e)),r=function(e){return new il(e)}({clock:ua,makeEars(){return t=bs(),n(),t},understand:(t,n)=>l6(t,n,e),places:()=>[...e.places,...e.cities],act:e=>xi(e,{find:pl,clock:ua}),voice:h6,duck:(e,t)=>e?f.listeningStarted(e):f.listeningEnded(t),chime:rt,settings:()=>se().jarvis,micAllowed:()=>{var e;return((e=k.permissions())==null?void 0:e.microphone)!==!1},learned:e=>fe.getState().updateListening({callAs:e}),surroundings:ne,example:()=>ae(1,Math.floor(Math.random()*10))[0],publish:e=>g.setState(e),onlyWritten:()=>T.getState().setDisplayOff(!1)}),i=()=>{let{askedWhereAt:e}=ie.getState();e!==null&&r.hearAnswer(v,v6,e+_6)},a=M.getState().providerState,o=[Es(()=>{e=ws(),p6.wake.reset(),g6(()=>{n(),u6(e),m6()})}),fe.subscribe(({settings:{jarvis:e}},{settings:{jarvis:t}})=>{(e.enabled!==t.enabled||e.listening!==t.listening)&&r.attend()}),k.onPermissions(({microphone:e})=>{e&&r.attend()}),O.onFront(()=>r.front(y6())),ie.subscribe((e,t)=>{e.entry!==t.entry&&r.front(y6()),e.askedWhereAt!==t.askedWhereAt&&i()}),M.subscribe(()=>{let{providerState:e}=M.getState();e!==a&&(a=e,m6())})];return C(),m6(),i(),g6(()=>{x(),u6(e),ml().catch(()=>void 0)}),{talk:r,close(){for(let e of o)e();r.close()}}}export{pl as a,rn as c,b6 as createSession,P as d,wt as f,iu as i,en as l,l6 as n,ws as o,pt as p,cu as r,nn as s,d6 as t,tn as u};