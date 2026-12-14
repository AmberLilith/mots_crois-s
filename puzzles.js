// Banco de palavras e frases do Entre Letras.
const BASE_PUZZLES = [
 {words:[
  ["Grande estrela que ilumina a Terra","SOL"],
  ["Sentimento de afeição profunda","AMOR"],
  ["Lugar onde livros são organizados para consulta","BIBLIOTECA"],
  ["Instrumento usado para medir a temperatura","TERMOMETRO"],
  ["Animal doméstico conhecido pela lealdade","CACHORRO"],
  ["Período de 24 horas","DIA"],
  ["Objeto usado para abrir uma fechadura","CHAVE"],
  ["O contrário de silêncio","BARULHO"]
 ],quote:"A PRESSA É INIMIGA DA PERFEIÇÃO"},
 {words:[
  ["Astro que aparece à noite e reflete a luz do Sol","LUA"],
  ["Ato de adquirir conhecimento","APRENDER"],
  ["Lugar onde passageiros embarcam em aviões","AEROPORTO"],
  ["Pessoa que escreve livros","ESCRITOR"],
  ["Vegetal geralmente usado em saladas","ALFACE"],
  ["O primeiro mês do ano","JANEIRO"],
  ["Objeto usado para proteger da chuva","GUARDA CHUVA"],
  ["Sensação oposta ao medo","CORAGEM"]
 ],quote:"AGUA MOLE EM PEDRA DURA TANTO BATE ATE QUE FURA"},
 {words:[
  ["Parte do corpo usada para ouvir","ORELHA"],
  ["Profissional que cuida dos dentes","DENTISTA"],
  ["Lugar com areia e mar","PRAIA"],
  ["Veículo de duas rodas movido a pedal","BICICLETA"],
  ["Ato de preparar alimentos","COZINHAR"],
  ["Animal que produz mel","ABELHA"],
  ["Objeto que mostra as horas","RELOGIO"],
  ["Sentimento de satisfação e alegria","FELICIDADE"]
 ],quote:"QUEM ESPERA SEMPRE ALCANCA"}
];
const WORD_BANK=[["Grande estrela que ilumina a Terra","SOL"],["Sentimento de afeição profunda","AMOR"],["Lugar onde livros são organizados para consulta","BIBLIOTECA"],["Instrumento usado para medir a temperatura","TERMOMETRO"],["Animal doméstico conhecido pela lealdade","CACHORRO"],["Período de 24 horas","DIA"],["Objeto usado para abrir uma fechadura","CHAVE"],["O contrário de silêncio","BARULHO"],["Astro que aparece à noite e reflete a luz do Sol","LUA"],["Ato de adquirir conhecimento","APRENDER"],["Lugar onde passageiros embarcam em aviões","AEROPORTO"],["Pessoa que escreve livros","ESCRITOR"],["Vegetal geralmente usado em saladas","ALFACE"],["O primeiro mês do ano","JANEIRO"],["Sensação oposta ao medo","CORAGEM"],["Parte do corpo usada para ouvir","ORELHA"],["Profissional que cuida dos dentes","DENTISTA"],["Lugar com areia e mar","PRAIA"],["Veículo de duas rodas movido a pedal","BICICLETA"],["Ato de preparar alimentos","COZINHAR"],["Animal que produz mel","ABELHA"],["Objeto que mostra as horas","RELOGIO"],["Sentimento de satisfação e alegria","FELICIDADE"],["Lugar onde se estuda","ESCOLA"],["Pessoa que cuida de pacientes","MEDICO"],["Móvel usado para dormir","CAMA"],["Peça de roupa usada nos pés","MEIA"],["Fruta amarela muito usada em vitaminas","BANANA"],["Recipiente usado para beber água","COPO"],["A estação mais fria do ano","INVERNO"],["A estação das flores","PRIMAVERA"],["Aquele que ensina em uma escola","PROFESSOR"],["Objeto usado para escrever com tinta","CANETA"],["Peça que protege a cabeça","CHAPEU"],["Animal conhecido por ronronar","GATO"],["Ave que não voa e vive em regiões geladas","PINGUIM"],["Construção usada para atravessar um rio","PONTE"],["Lugar onde se guardam veículos","GARAGEM"],["Ato de deslocar-se a pé","CAMINHAR"],["Pessoa que viaja para conhecer lugares","TURISTA"],["Material transparente usado em janelas","VIDRO"],["Objeto que ilumina um ambiente","LAMPADA"],["Instrumento musical de teclas","PIANO"],["Pessoa que pinta quadros","PINTOR"],["Grande extensão de água salgada","OCEANO"],["Curso natural de água","RIO"],["Lugar onde se exibem filmes","CINEMA"],["Veículo coletivo urbano","ONIBUS"],["Meio de transporte sobre trilhos","TREM"],["Objeto usado para cortar papel","TESOURA"],["Peça usada para trancar uma porta","CADEADO"],["Lugar onde se compram medicamentos","FARMACIA"],["Profissional que prepara pães","PADEIRO"],["Alimento feito com leite fermentado","IOGURTE"],["Grão muito usado para fazer pipoca","MILHO"],["Fruto vermelho comum em molhos","TOMATE"],["Doce feito geralmente com cacau","CHOCOLATE"],["Refeição feita no início do dia","CAFE"],["A última refeição do dia","JANTAR"],["Ato de descansar durante a noite","DORMIR"],["Lugar destinado a guardar roupas","ARMARIO"],["Dispositivo usado para falar à distância","TELEFONE"],["Rede mundial de computadores","INTERNET"],["Conjunto de teclas para digitar","TECLADO"],["Instrumento que indica direções","BUSSOLA"],["Água que cai das nuvens","CHUVA"],["Movimento do ar na atmosfera","VENTO"],["Lugar com muitas árvores","FLORESTA"],["Planta de tronco alto e lenhoso","ARVORE"],["Animal que vive na água e respira por brânquias","PEIXE"],["Animal conhecido por sua juba","LEAO"],["Animal de pescoço muito comprido","GIRAFA"],["Inseto que carrega folhas e vive em colônias","FORMIGA"],["Ato de escolher entre possibilidades","DECIDIR"]];
const QUOTE_BANK=["A PRESSA E INIMIGA DA PERFEICAO","AGUA MOLE EM PEDRA DURA TANTO BATE ATE QUE FURA","QUEM ESPERA SEMPRE ALCANCA","ANTES TARDE DO QUE NUNCA","CADA MACACO NO SEU GALHO","DE GRAO EM GRAO A GALINHA ENCHE O PAPO","QUEM NAO ARRISCA NAO PETISCA","MAIS VALE UM PASSARO NA MAO DO QUE DOIS VOANDO","A UNIAO FAZ A FORCA","CASA DE FERREIRO ESPETO DE PAU","QUEM TEM BOCA VAI A ROMA","FILHO DE PEIXE PEIXINHO E","ROUPA SUJA SE LAVA EM CASA","PARA BOM ENTENDEDOR MEIA PALAVRA BASTA","O BARATO SAI CARO","DEUS AJUDA QUEM CEDO MADRUGA","NEM TUDO QUE RELUZ E OURO","QUEM SEMEIA VENTO COLHE TEMPESTADE","A ESPERANCA E A ULTIMA QUE MORRE","ONDE HA FUMACA HA FOGO","A PRATICA LEVA A PERFEICAO","DEVAGAR SE VAI AO LONGE","QUEM TUDO QUER TUDO PERDE","UMA ANDORINHA SO NAO FAZ VERAO","CAVALO DADO NAO SE OLHA OS DENTES","O TEMPO E O MELHOR REMEDIO","QUEM VE CARA NAO VE CORACAO","NAO DEIXE PARA AMANHA O QUE PODE FAZER HOJE","A CURIOSIDADE MOVE O MUNDO","PEQUENOS PASSOS TAMBEM LEVAM LONGE"];
// Gera 200 desafios adicionais com combinações diferentes de definições e frases.
const GENERATED_PUZZLES=Array.from({length:200},(_,i)=>({words:Array.from({length:8},(_,j)=>WORD_BANK[(i*3+j*13)%WORD_BANK.length]),quote:QUOTE_BANK[(i*7)%QUOTE_BANK.length]}));
const PUZZLES=[...BASE_PUZZLES,...GENERATED_PUZZLES];
