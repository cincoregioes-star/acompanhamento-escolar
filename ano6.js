/* Conteúdo do 6º ano: questões da trilha e perguntas das missões.
   Para outro ano: copie este arquivo (ex.: ano7.js), troque "codigo", "ano" e as perguntas,
   e mude a linha "conteudo/ano6.js" no index.html. O jogo não precisa ser alterado.

   Regras:
   - O código de cada questão (ex.: a6-mat-07) é único e nunca muda nem é reaproveitado:
     é por ele que o relatório sabe o que o aluno errou. Pode corrigir o texto e mudar a ordem.
   - A resposta certa é sempre a primeira. O jogo embaralha na hora.
   - Dificuldade: 1 fácil (5 pontos), 2 média (10 pontos), 3 difícil (15 pontos).
   - atividade: sugestão para o professor trabalhar o tema em sala.
   - bncc: habilidades do tema, a principal primeiro, separadas por vírgula. */
window.CONTEUDO={
codigo:'a6',
ano:'6º ano',

/* trilha: [código, dificuldade, pergunta, certa, errada, errada, errada, explicação] */
trilha:{
  por:[
    {tema:"Classes de palavras",bncc:"EF06LP04",atividade:"Recortar um texto curto sobre a praia, classificar as palavras em cartões coloridos (nome, característica, ação) e montar frases novas.",questoes:[
      ["a6-por-01",1,"Em \"O pescador remendou a rede\", qual palavra é um verbo?","remendou","pescador","rede","o","\"Remendou\" indica a ação feita pelo pescador."],
      ["a6-por-02",1,"Qual destas palavras é um substantivo próprio?","Beberibe","praia","jangada","areia","Substantivo próprio dá nome particular a um lugar ou pessoa e começa com letra maiúscula."],
      ["a6-por-03",2,"Em \"As falésias coloridas encantam os visitantes\", qual palavra é um adjetivo?","coloridas","falésias","encantam","visitantes","\"Coloridas\" dá uma característica às falésias."],
      ["a6-por-04",2,"Em \"Ela guardou as conchas\", a palavra \"Ela\" é:","um pronome","um substantivo","um adjetivo","um verbo","O pronome fica no lugar do nome de alguém."],
      ["a6-por-05",3,"Em qual frase a palavra \"jantar\" é um substantivo?","O jantar está na mesa.","Vamos jantar cedo.","Quero jantar peixe.","Eles vão jantar fora.","Com o artigo \"o\" na frente, \"jantar\" dá nome à refeição. Nas outras frases, é ação."]
    ]},
    {tema:"Verbos: tempos e modos",bncc:"EF06LP05, EF06LP04",atividade:"Reescrever o mesmo relato de um dia de pesca em três versões: ontem, hoje e amanhã. Depois, transformar uma receita em ordens.",questoes:[
      ["a6-por-06",1,"Em \"Amanhã visitaremos a lagoa\", o verbo está no:","futuro","presente","passado","infinitivo","\"Visitaremos\" é uma ação que ainda vai acontecer."],
      ["a6-por-07",1,"Qual frase dá uma ordem ou faz um pedido?","Feche a porteira.","A porteira fechou.","A porteira é azul.","Quem fechou a porteira?","\"Feche\" está no modo imperativo, usado em ordens, pedidos e instruções."],
      ["a6-por-08",2,"Em \"Talvez chova hoje\", o verbo \"chova\" expressa:","dúvida","certeza","ordem","hábito","O modo subjuntivo aparece quando o fato é incerto ou possível."],
      ["a6-por-09",2,"Complete: \"Ontem nós ___ o barco para a areia.\"","puxamos","puxaremos","puxarão","puxem","\"Ontem\" pede o verbo no passado, e \"nós\" pede a forma \"puxamos\"."],
      ["a6-por-10",3,"Em qual frase o verbo indica uma ação que se repetia no passado?","Meu avô pescava todo dia.","Meu avô pescou ontem.","Meu avô pescará cedo.","Meu avô pesca bem.","O pretérito imperfeito (\"pescava\") mostra um costume do passado."]
    ]},
    {tema:"Concordância e pontuação",bncc:"EF06LP06, EF67LP33",atividade:"Corrigir em duplas bilhetes com erros de plural e sem pontuação, lendo em voz alta antes e depois para notar a diferença.",questoes:[
      ["a6-por-11",1,"Qual frase está de acordo com a norma-padrão?","Os meninos chegaram cedo.","Os menino chegou cedo.","Os meninos chegou cedo.","Os menino chegaram cedo.","Artigo, substantivo e verbo ficam todos no plural."],
      ["a6-por-12",1,"Qual sinal completa a frase: \"Você já foi à Praia das Fontes__\"","?",".","!",",","A frase faz uma pergunta direta, por isso usa ponto de interrogação."],
      ["a6-por-13",2,"Complete: \"A turma ___ animada para o passeio.\"","está","estão","estavam","estarão","O núcleo do sujeito é \"turma\", que está no singular."],
      ["a6-por-14",2,"Em qual frase a vírgula separa itens de uma lista?","Comprei caju, coco e milho.","Ana, venha cá.","Sim, eu vou.","Fortaleza, 5 de maio.","A vírgula separa os produtos citados em sequência."],
      ["a6-por-15",3,"Qual frase está de acordo com a norma-padrão?","Faz dois anos que ela se mudou.","Fazem dois anos que ela se mudou.","Faz dois ano que ela se mudou.","Fazem dois ano que ela se mudou.","\"Fazer\" indicando tempo passado fica no singular."]
    ]},
    {tema:"Sentido e formação das palavras",bncc:"EF06LP03, EF67LP34, EF67LP35, EF67LP38",atividade:"Montar famílias de palavras no quadro (mar, marinha, maresia, marítimo) e testar o sentido de cada uma em uma frase.",questoes:[
      ["a6-por-16",1,"Qual palavra tem sentido parecido com \"alegre\"?","contente","triste","cansado","bravo","Palavras de sentido parecido são sinônimos."],
      ["a6-por-17",1,"Qual é o contrário de \"feliz\" formado com um prefixo?","infeliz","felizmente","felicidade","felizardo","O prefixo \"in-\" indica negação."],
      ["a6-por-18",2,"Qual palavra é composta, isto é, formada por duas palavras?","guarda-chuva","chuvoso","chuvisco","chover","\"Guarda-chuva\" junta \"guarda\" e \"chuva\". As outras derivam de \"chuva\"."],
      ["a6-por-19",2,"\"Pescador\", \"pescaria\" e \"pesqueiro\" pertencem à mesma família porque:","vêm da mesma palavra","terminam com as mesmas letras","têm o mesmo significado","são todas verbos","Todas derivam da ideia de \"pesca\"."],
      ["a6-por-20",3,"Em \"O sol sorriu para os banhistas\", a expressão \"o sol sorriu\" quer dizer que:","o tempo ficou ensolarado","o sol tem um rosto","os banhistas riram","começou a chover","É personificação: uma ação humana é dada ao sol para criar uma imagem."]
    ]},
    {tema:"Ortografia e acentuação",bncc:"EF67LP32",atividade:"Fazer um ditado curto com as palavras mais erradas, conferir em dupla e criar um cartaz com a regra de cada acento.",questoes:[
      ["a6-por-21",1,"Qual palavra está escrita corretamente?","exceção","excessão","esceção","exeção","\"Exceção\" se escreve com XC e Ç."],
      ["a6-por-22",1,"Qual palavra completa a frase: \"Não fui ___ estava doente\"?","porque","por que","porquê","por quê","\"Porque\", junto e sem acento, introduz a causa ou explicação."],
      ["a6-por-23",2,"Qual palavra está acentuada corretamente?","falésia","falesía","fálesia","falesiá","A sílaba forte é \"lé\": fa-lé-sia."],
      ["a6-por-24",2,"Complete: \"Ela quer viajar, ___ não tem dinheiro.\"","mas","mais","más","mal","\"Mas\" indica oposição. \"Mais\" indica quantidade."],
      ["a6-por-25",3,"Em qual frase o uso de \"há\" ou \"a\" está correto?","Moro aqui há dez anos.","Moro aqui a dez anos.","Voltarei daqui há dez dias.","A muitos anos não chove.","\"Há\" indica tempo que já passou. Para o futuro, usa-se \"a\": \"daqui a dez dias\"."]
    ]},
    {tema:"Leitura e interpretação",bncc:"EF67LP04, EF69LP05",atividade:"Ler um texto curto por partes e, em cada resposta, sublinhar no texto o trecho que a comprova.",questoes:[
      ["a6-por-26",1,"Leia: \"Zeca olhou o céu escuro, recolheu a rede e voltou depressa para a praia.\" Por que Zeca voltou?","Parecia que ia chover.","A rede estava cheia.","Ele estava com fome.","O barco afundou.","O céu escuro é a pista de que o tempo ia mudar."],
      ["a6-por-27",1,"Leia: \"Vende-se jangada em bom estado. Tratar com Dona Lúcia.\" Para que serve esse texto?","Anunciar uma venda","Contar uma história","Ensinar uma receita","Dar uma notícia","É um anúncio: oferece um produto e diz com quem falar."],
      ["a6-por-28",2,"Qual destas frases é uma opinião?","A praia é a mais bonita de todas.","A praia fica no Ceará.","A praia tem falésias.","A praia recebe turistas.","Opinião é um julgamento pessoal. As outras frases podem ser verificadas."],
      ["a6-por-29",2,"Leia: \"Lia plantou o cajueiro. Ela o regou todo dia.\" A palavra \"o\" em \"o regou\" se refere a:","cajueiro","Lia","dia","regador","O pronome \"o\" retoma \"cajueiro\" para não repetir a palavra."],
      ["a6-por-30",3,"Leia: \"– Que pontualidade! – disse a professora ao aluno que chegou uma hora depois.\" A fala da professora é:","irônica","carinhosa","assustada","uma dúvida","Ela diz o contrário do que pensa, porque o aluno se atrasou."]
    ]},
  ],
  mat:[
    {tema:"Números naturais e operações",bncc:"EF06MA03",atividade:"Simular uma feira com produtos de Beberibe: vender, dar o troco e registrar cada conta no caderno.",questoes:[
      ["a6-mat-01",1,"A artesã vende cada garrafinha por R$ 8. Quanto recebe por 7 garrafinhas?","R$ 56","R$ 15","R$ 54","R$ 64","7 × 8 = 56."],
      ["a6-mat-02",1,"Quanto é 2 + 3 × 4?","14","20","24","9","A multiplicação vem primeiro: 3 × 4 = 12, e 12 + 2 = 14."],
      ["a6-mat-03",2,"Um ônibus leva 42 pessoas. Quantos ônibus são precisos para levar 150 pessoas?","4","3","5","6","150 ÷ 42 dá 3 e sobram 24 pessoas, que precisam de mais um ônibus."],
      ["a6-mat-04",2,"Quanto é 2 elevado a 5?","32","10","25","16","2 × 2 × 2 × 2 × 2 = 32."],
      ["a6-mat-05",3,"Rita comprou 3 cadernos de R$ 12 e pagou com uma nota de R$ 50. Com o troco, comprou canetas de R$ 2. Quantas canetas comprou, no máximo?","7","14","6","19","3 × 12 = 36; 50 − 36 = 14; 14 ÷ 2 = 7 canetas."]
    ]},
    {tema:"Múltiplos e divisores",bncc:"EF06MA05, EF06MA06",atividade:"Dividir 24 tampinhas em grupos iguais de todas as formas possíveis e anotar quais números são divisores.",questoes:[
      ["a6-mat-06",1,"Qual destes números é múltiplo de 5?","35","52","48","21","Múltiplos de 5 terminam em 0 ou 5."],
      ["a6-mat-07",1,"Qual destes números é divisível por 2?","74","37","91","55","Números pares são divisíveis por 2."],
      ["a6-mat-08",2,"Qual destes números é primo?","13","15","21","9","13 só é divisível por 1 e por ele mesmo."],
      ["a6-mat-09",2,"Quais são todos os divisores de 12?","1, 2, 3, 4, 6 e 12","2, 3, 4 e 6","12, 24 e 36","1, 2, 6 e 12","São os números que dividem 12 sem deixar resto."],
      ["a6-mat-10",3,"Um barco sai a cada 6 dias e outro a cada 8 dias. Hoje saíram juntos. Daqui a quantos dias sairão juntos de novo?","24","14","48","12","24 é o menor múltiplo comum de 6 e 8."]
    ]},
    {tema:"Frações",bncc:"EF06MA07, EF06MA09, EF06MA10",atividade:"Dobrar e pintar tiras de papel de mesmo tamanho para comparar meios, quartos e oitavos e encontrar frações equivalentes.",questoes:[
      ["a6-mat-11",1,"Uma tapioca foi cortada em 4 partes iguais e Ana comeu 1. Que fração ela comeu?","1/4","1/3","4/1","3/4","Ela comeu 1 das 4 partes iguais."],
      ["a6-mat-12",1,"Qual fração é equivalente a 1/2?","3/6","2/3","1/4","2/6","Multiplicando 1 e 2 por 3, chega-se a 3/6."],
      ["a6-mat-13",2,"Quanto é 1/2 + 1/4?","3/4","2/6","1/8","2/4","Transforme 1/2 em 2/4. Então 2/4 + 1/4 = 3/4."],
      ["a6-mat-14",2,"Quanto é 2/3 de 18?","12","6","9","27","18 ÷ 3 = 6, e 6 × 2 = 12."],
      ["a6-mat-15",3,"Qual destas frações é a maior?","3/4","2/3","5/8","1/2","Em 24 avos: 18/24, 16/24, 15/24 e 12/24. A maior é 3/4."]
    ]},
    {tema:"Decimais e porcentagem",bncc:"EF06MA13, EF06MA01, EF06MA11",atividade:"Usar folhetos de mercado para calcular descontos de 10%, 25% e 50%, começando por metade e quarta parte.",questoes:[
      ["a6-mat-16",1,"Qual é o maior número?","0,7","0,65","0,099","0,5","Compare com três casas: 0,700 é maior que 0,650, 0,500 e 0,099."],
      ["a6-mat-17",1,"Quanto é 50% de 80?","40","50","30","45","50% é a metade: 80 ÷ 2 = 40."],
      ["a6-mat-18",2,"Quanto é 25% de 200?","50","25","75","40","25% é a quarta parte: 200 ÷ 4 = 50."],
      ["a6-mat-19",2,"Um suco custa R$ 3,75 e um bolo, R$ 4,50. Quanto custam os dois?","R$ 8,25","R$ 7,25","R$ 8,75","R$ 7,75","3,75 + 4,50 = 8,25."],
      ["a6-mat-20",3,"Uma camisa de R$ 60 está com 10% de desconto. Qual é o novo preço?","R$ 54","R$ 50","R$ 66","R$ 59","10% de 60 é 6, e 60 − 6 = 54."]
    ]},
    {tema:"Geometria e medidas",bncc:"EF06MA24, EF06MA18, EF06MA25",atividade:"Medir a sala e a quadra com trena, desenhar em papel quadriculado e calcular contorno e área. Fazer giros de 90 graus com o corpo.",questoes:[
      ["a6-mat-21",1,"Quantos lados tem um hexágono?","6","5","8","7","\"Hexa\" quer dizer seis."],
      ["a6-mat-22",1,"Quantos centímetros há em 2,5 metros?","250","25","2.500","205","1 metro tem 100 centímetros: 2,5 × 100 = 250."],
      ["a6-mat-23",2,"Um terreno retangular mede 10 m por 6 m. Qual é a área?","60 m²","32 m²","16 m²","30 m²","A área é 10 × 6 = 60 metros quadrados."],
      ["a6-mat-24",2,"Um ângulo de 90 graus é chamado de:","reto","agudo","obtuso","raso","Menor que 90° é agudo, maior que 90° é obtuso e 180° é raso."],
      ["a6-mat-25",3,"Um terreno quadrado tem 36 m² de área. Quantos metros de cerca são precisos para dar a volta nele?","24 m","36 m","12 m","18 m","O lado mede 6 m, porque 6 × 6 = 36. A volta é 4 × 6 = 24 m."]
    ]},
    {tema:"Dados e probabilidade",bncc:"EF06MA30, EF06MA32",atividade:"Fazer uma pesquisa rápida na turma, montar a tabela e o gráfico e sortear papéis para comparar o previsto com o que saiu.",questoes:[
      ["a6-mat-26",1,"Ao jogar uma moeda comum, qual é a chance de sair cara?","1 em 2","1 em 3","1 em 4","2 em 3","São dois resultados possíveis e um deles é cara."],
      ["a6-mat-27",1,"Votos da turma: praia 12, lagoa 9, museu 5. Quantos alunos votaram?","26","21","25","12","12 + 9 + 5 = 26."],
      ["a6-mat-28",2,"Um saco tem 3 bolas azuis e 7 vermelhas. Qual é a chance de tirar uma azul?","30%","3%","70%","37%","São 3 azuis em 10 bolas: 3/10, ou 30%."],
      ["a6-mat-29",2,"Ao lançar um dado comum, qual é a chance de sair número par?","1/2","1/6","1/3","2/3","São 3 pares (2, 4 e 6) em 6 faces: 3/6 = 1/2."],
      ["a6-mat-30",3,"Peixes pescados: segunda 8, terça 5, quarta 11. Quantos faltam para a meta de 40?","16","24","14","26","8 + 5 + 11 = 24, e 40 − 24 = 16."]
    ]},
  ],
  cie:[
    {tema:"Misturas e separação",bncc:"EF06CI01, EF06CI03",atividade:"Misturar água com areia, sal e óleo, observar quais dá para distinguir e separar por filtração, decantação e evaporação.",questoes:[
      ["a6-cie-01",1,"Água com areia é uma mistura:","heterogênea","homogênea","pura","gasosa","Dá para ver as duas partes, por isso é heterogênea."],
      ["a6-cie-02",1,"Que objeto separa o pó do café da bebida pronta?","filtro","ímã","colher","termômetro","O filtro deixa o líquido passar e segura o pó."],
      ["a6-cie-03",2,"Qual destas é uma mistura homogênea?","água com sal dissolvido","água com óleo","areia com pedras","arroz com feijão","O sal dissolvido não aparece: a mistura tem um só aspecto."],
      ["a6-cie-04",2,"Como se obtém o sal nas salinas?","evaporando a água do mar","filtrando a água do mar","congelando a água do mar","misturando areia","O sol e o vento evaporam a água, e o sal fica."],
      ["a6-cie-05",3,"Uma mistura tem areia, sal e água. Qual é a ordem certa para separar os três?","filtrar e depois evaporar a água","evaporar a água e depois filtrar","usar ímã e depois peneira","peneirar duas vezes","O filtro segura a areia. Depois, a evaporação separa o sal da água."]
    ]},
    {tema:"Transformações dos materiais",bncc:"EF06CI02, EF06CI04",atividade:"Comparar gelo derretendo com papel queimado (feito só pelo professor) e discutir em qual deles surge um material novo.",questoes:[
      ["a6-cie-06",1,"Qual destes fatos é uma transformação química?","a madeira queimar","o gelo derreter","o papel ser rasgado","a água ferver","Na queima surgem novos materiais, como cinza e fumaça."],
      ["a6-cie-07",1,"Qual destes materiais é sintético, criado pelo ser humano?","plástico","madeira","algodão","areia","O plástico é fabricado, em geral, a partir do petróleo."],
      ["a6-cie-08",2,"Um prego deixado na maresia ficou com ferrugem. O que aconteceu?","uma transformação química","uma mudança de estado físico","uma separação de mistura","uma fusão","O ferro reagiu com o oxigênio e a água e formou outro material."],
      ["a6-cie-09",2,"Qual sinal mostra que um bolo no forno passou por transformação química?","não dá para voltar à massa crua","ele mudou de lugar","ele ficou mais quente","ele foi cortado","Formaram-se novas substâncias, com outro cheiro, cor e textura."],
      ["a6-cie-10",3,"Por que só se deve tomar remédio com orientação de um profissional de saúde?","ele pode ter efeitos indesejados","todo remédio é natural","remédio só serve para crianças","remédio não faz efeito","Medicamentos ajudam a tratar doenças, mas podem fazer mal na dose ou no uso errado."]
    ]},
    {tema:"Células e organização do corpo",bncc:"EF06CI06, EF06CI05",atividade:"Montar uma escada de cartões, da célula ao organismo, com um exemplo do corpo em cada degrau.",questoes:[
      ["a6-cie-11",1,"A menor unidade viva dos seres vivos é:","a célula","o órgão","o tecido","o osso","Todos os seres vivos são formados por uma ou mais células."],
      ["a6-cie-12",1,"Qual órgão bombeia o sangue pelo corpo?","coração","pulmão","estômago","fígado","O coração funciona como uma bomba."],
      ["a6-cie-13",2,"Qual é a ordem certa, do menor para o maior?","célula, tecido, órgão, sistema","tecido, célula, sistema, órgão","órgão, tecido, célula, sistema","sistema, órgão, tecido, célula","Células formam tecidos, que formam órgãos, que formam sistemas."],
      ["a6-cie-14",2,"Que parte existe na célula vegetal e não existe na célula animal?","parede celular","núcleo","membrana","citoplasma","A parede celular fica por fora da membrana e dá firmeza à planta."],
      ["a6-cie-15",3,"Um ser vivo formado por uma única célula, como a ameba, é chamado de:","unicelular","pluricelular","vertebrado","invertebrado","\"Uni\" quer dizer um. Seres com muitas células são pluricelulares."]
    ]},
    {tema:"Sistema nervoso, visão e movimento",bncc:"EF06CI07, EF06CI08, EF06CI09, EF06CI10",atividade:"Testar o tempo de reação pegando uma régua que cai e desenhar o caminho do estímulo: olho, cérebro e músculo.",questoes:[
      ["a6-cie-16",1,"Qual órgão comanda o corpo e recebe as informações dos sentidos?","cérebro","estômago","rim","pele","O cérebro faz parte do sistema nervoso, que coordena o corpo."],
      ["a6-cie-17",1,"Que sistema sustenta o corpo e protege órgãos como o cérebro?","esquelético","digestório","respiratório","circulatório","O esqueleto é formado pelos ossos."],
      ["a6-cie-18",2,"Para dobrar o braço, trabalham juntos:","músculos, ossos e nervos","pele, unhas e cabelos","pulmões e estômago","só os ossos","O nervo leva o comando, o músculo contrai e puxa o osso."],
      ["a6-cie-19",2,"Quem enxerga mal de longe geralmente usa óculos para corrigir:","miopia","surdez","gripe","anemia","A lente ajusta a imagem para que ela se forme no lugar certo do olho."],
      ["a6-cie-20",3,"Por que beber álcool e dirigir é perigoso?","o álcool deixa a reação mais lenta","o álcool melhora a visão","o álcool aumenta a atenção","o álcool só afeta o estômago","O álcool age no sistema nervoso e prejudica reflexos, visão e decisão."]
    ]},
    {tema:"Terra, rochas e solo",bncc:"EF06CI11, EF06CI12",atividade:"Observar amostras de areia, argila e pedra da região e relacionar as camadas das falésias com a formação das rochas.",questoes:[
      ["a6-cie-21",1,"Qual é a camada mais externa e sólida da Terra?","crosta","manto","núcleo","atmosfera","É na crosta que ficam os continentes e o fundo do mar."],
      ["a6-cie-22",1,"A camada de gases que envolve a Terra é a:","atmosfera","hidrosfera","crosta","biosfera","A hidrosfera é a água, e a crosta é a parte sólida."],
      ["a6-cie-23",2,"Em que tipo de rocha é mais comum encontrar fósseis?","sedimentar","magmática","metamórfica","vulcânica","As camadas de sedimentos cobrem e preservam restos de seres vivos."],
      ["a6-cie-24",2,"As rochas formadas pelo resfriamento do magma são chamadas de:","magmáticas","sedimentares","metamórficas","orgânicas","Também são chamadas de rochas ígneas."],
      ["a6-cie-25",3,"Num paredão com camadas que não foram viradas, a camada mais antiga costuma ser:","a de baixo","a de cima","a do meio","a mais colorida","Os sedimentos se acumulam uns sobre os outros, e os de baixo chegaram primeiro."]
    ]},
    {tema:"Forma e movimentos da Terra",bncc:"EF06CI14, EF06CI13",atividade:"Representar dia, noite e estações com uma lanterna e uma bola inclinada, marcando onde fica o Ceará.",questoes:[
      ["a6-cie-26",1,"A Terra dá uma volta em torno de si mesma em cerca de:","24 horas","30 dias","365 dias","12 horas","É a rotação, que produz o dia e a noite."],
      ["a6-cie-27",1,"A Terra tem formato parecido com o de:","uma esfera","um prato","um cubo","um cilindro","Ela é quase esférica, um pouco achatada nos polos."],
      ["a6-cie-28",2,"Por que a sombra de um poste muda de lugar durante o dia?","a Terra gira","o poste se move","o Sol dá voltas na Terra","a Lua cobre o Sol","Com a rotação da Terra, vemos o Sol em posições diferentes no céu."],
      ["a6-cie-29",2,"A volta da Terra em torno do Sol se chama:","translação","rotação","inclinação","erosão","A translação dura cerca de 365 dias."],
      ["a6-cie-30",3,"Um navio se afasta no mar e o casco some antes da vela. Isso é uma evidência de que:","a superfície da Terra é curva","o navio afundou","o mar é inclinado","a vela é mais leve","A curvatura da Terra esconde primeiro a parte de baixo."]
    ]},
  ],
  his:[
    {tema:"Tempo e fontes históricas",bncc:"EF06HI02, EF06HI01",atividade:"Trazer um objeto ou foto antiga da família, dizer que tipo de fonte é e colocá-la em uma linha do tempo da turma.",questoes:[
      ["a6-his-01",1,"Um objeto antigo que ajuda a conhecer o passado é:","uma fonte histórica","uma previsão","uma opinião","uma fantasia","Objetos, documentos, fotos e relatos são fontes históricas."],
      ["a6-his-02",1,"Quantos anos tem um século?","100","10","1.000","50","Uma década tem 10 anos, e um milênio tem 1.000."],
      ["a6-his-03",2,"O ano de 1850 pertence a qual século?","XIX","XVIII","XX","XVII","O século XIX vai de 1801 a 1900."],
      ["a6-his-04",2,"Uma entrevista com a moradora mais velha da vila é uma fonte:","oral","escrita","visual","arqueológica","A informação vem da fala e da memória da pessoa."],
      ["a6-his-05",3,"Dois documentos contam o mesmo fato de formas diferentes. O que o historiador deve fazer?","comparar os dois com outras fontes","escolher o mais bonito","usar só o mais curto","descartar os dois","Cada fonte tem um ponto de vista. Comparar ajuda a entender o que aconteceu."]
    ]},
    {tema:"Origem e primeiros grupos humanos",bncc:"EF06HI03, EF06HI04, EF06HI05, EF06HI06",atividade:"Traçar no mapa-múndi as rotas de povoamento e comparar a vida antes e depois da agricultura em duas colunas.",questoes:[
      ["a6-his-06",1,"Segundo os fósseis mais antigos conhecidos, em que continente surgiu a espécie humana?","África","Europa","América","Oceania","Os fósseis humanos mais antigos foram achados na África."],
      ["a6-his-07",1,"Os primeiros grupos humanos conseguiam alimento principalmente:","caçando, pescando e coletando","comprando em feiras","criando gado em fazendas","plantando com máquinas","A agricultura e a criação de animais vieram muito depois."],
      ["a6-his-08",2,"O que o domínio do fogo permitiu aos grupos humanos?","cozinhar e se aquecer","escrever livros","fabricar plástico","usar eletricidade","O fogo também servia para iluminar e afastar animais."],
      ["a6-his-09",2,"Que mudança ajudou muitos grupos a viver em um lugar fixo?","a agricultura","a caça","a escrita","a navegação","Plantar e colher exigia ficar perto da plantação."],
      ["a6-his-10",3,"Uma hipótese diz que grupos humanos chegaram à América vindos da Ásia. Por onde?","pelo Estreito de Bering","pelo Mar Mediterrâneo","pelo Canal do Panamá","pelo Rio Nilo","O estreito fica entre a Ásia e a América do Norte. Há também hipóteses de rotas pelo litoral e pelo mar."]
    ]},
    {tema:"Povos indígenas da América",bncc:"EF06HI08",atividade:"Localizar no mapa maias, astecas, incas e povos do Ceará e pesquisar uma técnica ou palavra que usamos até hoje.",questoes:[
      ["a6-his-11",1,"Antes da chegada dos europeus, o território do atual Brasil era habitado por:","povos indígenas","povos romanos","povos gregos","ninguém","Havia muitos povos indígenas, com línguas e culturas diferentes."],
      ["a6-his-12",1,"Qual povo construiu a cidade de Machu Picchu, no atual Peru?","incas","egípcios","gregos","romanos","O Império Inca se formou na região dos Andes."],
      ["a6-his-13",2,"A cidade de Tenochtitlán, no atual México, era a capital dos:","astecas","incas","maias","tupis","Ela ficava em ilhas de um lago, onde hoje é a Cidade do México."],
      ["a6-his-14",2,"O que as pinturas em paredões, como as da Serra da Capivara, no Piauí, mostram?","a presença antiga de povos na região","a chegada de Cabral","a construção de Brasília","a vida dos romanos","As pinturas rupestres registram cenas de povos que viveram ali há milhares de anos."],
      ["a6-his-15",3,"Por que não é correto falar em \"uma única cultura indígena\"?","existem muitos povos, línguas e costumes","todos viviam na mesma aldeia","todos falavam português","eles não tinham cultura","São centenas de povos, cada um com a sua história e o seu modo de viver."]
    ]},
    {tema:"Egito, Mesopotâmia e África antiga",bncc:"EF06HI07",atividade:"Comparar em uma tabela rio, escrita, governo e trabalho em cada sociedade e discutir por que surgiram perto da água.",questoes:[
      ["a6-his-16",1,"Qual rio foi essencial para a agricultura no Egito Antigo?","Nilo","Amazonas","Tigre","Sena","As cheias do Nilo deixavam o solo fértil."],
      ["a6-his-17",1,"Como se chamava o governante do Egito Antigo?","faraó","prefeito","cacique","presidente","O faraó tinha poder político e religioso."],
      ["a6-his-18",2,"A escrita dos egípcios que usava desenhos e símbolos é chamada de:","hieroglífica","cuneiforme","alfabética","digital","A escrita cuneiforme era a da Mesopotâmia."],
      ["a6-his-19",2,"A Mesopotâmia ficava entre os rios:","Tigre e Eufrates","Nilo e Congo","Amazonas e Negro","Tibre e Pó","O nome quer dizer \"terra entre rios\"."],
      ["a6-his-20",3,"O Reino de Cuxe, vizinho do Egito, mostra que na África antiga havia:","reinos organizados e poderosos","apenas desertos vazios","só povos europeus","só pequenas aldeias","Cuxe, na Núbia, teve cidades, comércio, pirâmides e chegou a governar o Egito."]
    ]},
    {tema:"Grécia e Roma antigas",bncc:"EF06HI10, EF06HI11, EF06HI12",atividade:"Simular uma votação em que só parte da turma pode votar e comparar com quem era cidadão em Atenas, em Roma e hoje.",questoes:[
      ["a6-his-21",1,"As cidades-estado da Grécia Antiga eram chamadas de:","pólis","feudos","aldeias","províncias","Atenas e Esparta eram pólis, cada uma com o seu governo."],
      ["a6-his-22",1,"Qual língua falada em Roma deu origem ao português?","latim","grego","árabe","inglês","O português, o espanhol e o italiano vieram do latim."],
      ["a6-his-23",2,"A palavra \"democracia\" surgiu em Atenas e quer dizer:","governo do povo","governo do rei","governo dos deuses","governo do exército","Em grego, \"demos\" é povo e \"kratos\" é poder."],
      ["a6-his-24",2,"Na República Romana, os plebeus lutaram para:","ter mais direitos","virar faraós","acabar com a escrita","mudar para a América","Eles conseguiram, por exemplo, leis escritas e representantes, os tribunos da plebe."],
      ["a6-his-25",3,"Em Atenas, quem ficava fora das decisões políticas?","mulheres, estrangeiros e escravizados","só os soldados","só os homens ricos","ninguém ficava de fora","Só participavam homens adultos livres, filhos de atenienses."]
    ]},
    {tema:"Idade Média e trabalho",bncc:"EF06HI16, EF06HI17, EF06HI18, EF06HI19",atividade:"Montar cartões com senhor, servo, escravizado e trabalhador livre e discutir direitos e deveres de cada um.",questoes:[
      ["a6-his-26",1,"No feudalismo, quem trabalhava na terra do senhor em troca de proteção e do uso da terra?","o servo","o rei","o papa","o cavaleiro","O servo devia trabalho e parte da produção ao senhor."],
      ["a6-his-27",1,"Qual instituição teve grande poder na Europa medieval?","a Igreja Católica","a televisão","a fábrica","o partido político","Ela influenciava a religião, a política, a cultura e o ensino."],
      ["a6-his-28",2,"Qual era a principal atividade econômica dos feudos?","agricultura","indústria","turismo","mineração","Os feudos produziam boa parte do alimento de que precisavam."],
      ["a6-his-29",2,"Qual é a diferença entre um servo e uma pessoa escravizada na Antiguidade?","o servo não era vendido como mercadoria","o servo não trabalhava","o servo era sempre rico","o servo governava o reino","O servo estava preso à terra e a obrigações. A pessoa escravizada era tratada como propriedade."],
      ["a6-his-30",3,"Na Idade Média, as mulheres:","trabalhavam no campo, nas oficinas e em conventos","não faziam nenhum trabalho","governavam todos os reinos","tinham os mesmos direitos dos homens","Elas tinham papéis variados, mas com menos direitos que os homens."]
    ]},
  ],
  geo:[
    {tema:"Paisagem e lugar",bncc:"EF06GE01, EF06GE11",atividade:"Comparar fotos antigas e atuais de um mesmo ponto de Beberibe e listar o que é natural e o que foi construído.",questoes:[
      ["a6-geo-01",1,"Qual destes é um elemento natural da paisagem?","o rio","a ponte","a estrada","a igreja","Os outros foram construídos pelas pessoas."],
      ["a6-geo-02",1,"Qual destes é um elemento construído da paisagem?","a torre eólica","a duna","a lagoa","o mangue","A torre foi feita pelo ser humano."],
      ["a6-geo-03",2,"Uma foto antiga mostra uma vila com poucas casas. Hoje há ruas e hotéis no local. O que isso mostra?","a paisagem muda com o tempo","a paisagem é sempre igual","a foto é falsa","a natureza construiu os hotéis","As pessoas transformam o espaço onde vivem."],
      ["a6-geo-04",2,"Os paredões de areia e argila junto ao mar de Morro Branco são chamados de:","falésias","dunas","recifes","planícies","São encostas íngremes esculpidas pela chuva, pelo vento e pelo mar."],
      ["a6-geo-05",3,"A comunidade pesqueira conhece os ventos, as marés e os melhores pontos de pesca. Isso mostra que:","as pessoas criam laços e saberes com o lugar","o lugar não importa para as pessoas","só cientistas conhecem o mar","as marés nunca mudam","O modo de vida se relaciona com a natureza do lugar."]
    ]},
    {tema:"Mapas, escala e orientação",bncc:"EF06GE08",atividade:"Desenhar a planta da escola em escala simples e fazer uma caça ao tesouro usando os pontos cardeais.",questoes:[
      ["a6-geo-06",1,"O Sol nasce, aproximadamente, em qual direção?","leste","oeste","norte","sul","E se põe, aproximadamente, a oeste."],
      ["a6-geo-07",1,"Num mapa, para que serve a legenda?","explicar os símbolos","dizer o autor","mostrar as horas","medir a temperatura","A legenda mostra o que cada cor e símbolo representa."],
      ["a6-geo-08",2,"Num mapa, 1 cm vale 2 km. Dois lugares estão a 5 cm no mapa. Qual é a distância real?","10 km","7 km","2,5 km","5 km","5 × 2 = 10 quilômetros."],
      ["a6-geo-09",2,"A linha imaginária que divide a Terra em hemisférios Norte e Sul é:","a linha do Equador","o Meridiano de Greenwich","o Trópico de Câncer","o Círculo Polar","O Meridiano de Greenwich separa Leste e Oeste."],
      ["a6-geo-10",3,"Qual escala mostra mais detalhes de um bairro?","1:5.000","1:50.000","1:500.000","1:5.000.000","Quanto menor o número depois dos dois-pontos, menos o espaço foi reduzido e mais detalhes aparecem."]
    ]},
    {tema:"Ciclo da água e rios",bncc:"EF06GE04",atividade:"Fazer um ciclo da água em pote fechado com água morna e identificar evaporação, condensação e chuva.",questoes:[
      ["a6-geo-11",1,"A passagem da água do estado líquido para o gasoso é a:","evaporação","condensação","solidificação","fusão","É o que faz uma poça secar ao sol."],
      ["a6-geo-12",1,"O lugar onde um rio nasce é chamado de:","nascente","foz","margem","leito","Foz é o lugar onde o rio termina."],
      ["a6-geo-13",2,"As nuvens se formam quando o vapor de água:","esfria e se condensa","esquenta e some","vira areia","cai no solo","Ao esfriar, o vapor forma gotinhas que ficam no ar."],
      ["a6-geo-14",2,"A área drenada por um rio principal e seus afluentes é chamada de:","bacia hidrográfica","ilha","península","duna","A água da chuva que cai nessa área corre para o mesmo rio principal."],
      ["a6-geo-15",3,"O que costuma acontecer quando se retira a mata das margens de um rio?","a terra desliza e o rio fica mais raso","o rio fica mais fundo","a água fica mais limpa","chove dentro do rio","É o assoreamento: sem raízes, o solo é levado para o leito do rio."]
    ]},
    {tema:"Clima, relevo e vegetação",bncc:"EF06GE05",atividade:"Anotar temperatura e chuva por uma semana e relacionar com a vegetação de praia e de caatinga da região.",questoes:[
      ["a6-geo-16",1,"Qual é a vegetação típica do sertão do Ceará?","Caatinga","Floresta Amazônica","Mata de Araucárias","Pampa","A Caatinga é adaptada à falta de chuva."],
      ["a6-geo-17",1,"O clima predominante no interior do Ceará é o:","semiárido","equatorial","polar","subtropical","Tem temperaturas altas e chuvas poucas e irregulares."],
      ["a6-geo-18",2,"Qual é a diferença entre tempo e clima?","tempo é o momento; clima é o padrão de muitos anos","tempo é frio; clima é quente","tempo é de noite; clima é de dia","não há diferença","\"Hoje choveu\" fala do tempo. \"Aqui chove pouco\" fala do clima."],
      ["a6-geo-19",2,"Uma área plana e baixa, comum perto de rios e do mar, é uma:","planície","montanha","serra","chapada","Nas planícies, os sedimentos se acumulam."],
      ["a6-geo-20",3,"Por que o cacto consegue viver em lugares secos?","guarda água no caule","tem folhas muito grandes","não precisa de água","cresce dentro de rios","Os espinhos também ajudam, porque perdem menos água que folhas largas."]
    ]},
    {tema:"Campo, cidade e trabalho",bncc:"EF06GE06, EF06GE07, EF06GE10",atividade:"Seguir o caminho de um produto local, como o caju, do plantio à venda e marcar quem trabalha em cada etapa.",questoes:[
      ["a6-geo-21",1,"Qual destas atividades é típica do campo?","plantio de mandioca","fábrica de carros","metrô","shopping","A agricultura é uma das principais atividades do espaço rural."],
      ["a6-geo-22",1,"Transformar caju em suco engarrafado numa fábrica é uma atividade da:","indústria","pesca","caça","coleta","A indústria transforma a matéria-prima em produto."],
      ["a6-geo-23",2,"A saída de muitas pessoas do campo para a cidade se chama:","êxodo rural","turismo","colheita","reflorestamento","As pessoas costumam buscar trabalho, estudo e serviços."],
      ["a6-geo-24",2,"A rotação de culturas, trocar o que se planta em cada época, serve para:","conservar o solo","secar o rio","acabar com as abelhas","aumentar a erosão","Plantas diferentes usam e devolvem nutrientes diferentes ao solo."],
      ["a6-geo-25",3,"Uma cidade cresce rápido e sem planejamento. Qual problema é mais provável?","falta de moradia e de saneamento","excesso de áreas verdes","falta de moradores","sobra de água tratada","Os serviços não acompanham o aumento da população."]
    ]},
    {tema:"Ambiente e uso da água",bncc:"EF06GE12, EF06GE13",atividade:"Mapear lixo e gasto de água na escola e propor três mudanças com responsáveis e prazo.",questoes:[
      ["a6-geo-26",1,"Qual atitude economiza água em casa?","fechar a torneira ao escovar os dentes","lavar a calçada todo dia","deixar a torneira pingando","tomar banho mais longo","Pequenas mudanças evitam o desperdício."],
      ["a6-geo-27",1,"Para que serve uma cisterna no semiárido?","guardar água da chuva","gerar energia","criar peixes no mar","medir o vento","Ela guarda a água da chuva para os meses de seca."],
      ["a6-geo-28",2,"A maior parte da água do planeta é:","salgada","doce","potável","congelada","Cerca de 97% da água está nos oceanos e mares."],
      ["a6-geo-29",2,"Por que as cidades com muito asfalto e poucas árvores ficam mais quentes?","os materiais guardam calor","elas ficam mais perto do Sol","o vento some para sempre","chove demais","Esse efeito é chamado de ilha de calor."],
      ["a6-geo-30",3,"Um poço perto de um lixão pode ser contaminado porque:","o líquido do lixo entra no solo e chega à água","o lixo esfria a água","a água sobe até o lixo e evapora","o lixo filtra a água","O chorume se infiltra e pode alcançar a água subterrânea."]
    ]},
  ],
},

/* missões: d = disciplina, op = alternativas (a primeira é a certa).
   Os nomes (falesia, pescador...) ligam a pergunta à missão do jogo e não mudam. */
missoes:{
  falesia:{d:'cie',tema:'Terra, rochas e solo',bncc:'EF06CI12',dif:2,fato:'As falésias fazem parte do Monumento Natural das Falésias de Beberibe, criado em 2004 para protegê-las. Elas são feitas de camadas de areia e argila depositadas ao longo de muito tempo.',p:'Materiais formados por camadas depositadas são chamados de:',op:['Sedimentares','Magmáticos','Metamórficos','Sintéticos']},
  artesanato:{d:'por',tema:'Classes de palavras',bncc:'EF06LP04',dif:1,fato:'Em Beberibe, artesãos fazem paisagens dentro de garrafinhas com areias coloridas. Essa arte se chama silicografia.',p:'Em "areias coloridas", a palavra "coloridas" é:',op:['Adjetivo','Verbo','Pronome','Artigo'],dica:'"Coloridas" diz como são as areias.'},
  jangada:{d:'his',tema:'Tempo e fontes históricas',bncc:'EF06HI02',dif:2,fato:'A jangada é a embarcação tradicional da pesca artesanal no Ceará. Muitos pescadores aprenderam a usá-la ouvindo os mais velhos.',p:'O relato falado de um pescador antigo é uma fonte histórica:',op:['Oral','Escrita','Visual','Arqueológica'],dica:'O relato chega até nós pela fala.'},
  fontes:{d:'geo',tema:'Ciclo da água e rios',bncc:'EF06GE04',dif:2,fato:'O nome da praia vem das nascentes de água doce que brotam das falésias. A água da chuva entra no solo e reaparece ali.',p:'A entrada da água da chuva no solo se chama:',op:['Infiltração','Evaporação','Condensação','Solidificação']},
  vila:{d:'mat',tema:'Números naturais e operações',bncc:'EF06MA03',dif:2,fato:'As vilas do litoral vivem da pesca, do artesanato e do turismo.',p:'Uma casa tem 4 paredes. Cada parede tem 6 blocos de comprimento e 3 de altura. Quantos blocos são, sem contar encontros de canto?',op:['72','24','18','13'],dica:'Ache primeiro os blocos de uma parede.'},
  lagoa:{d:'geo',tema:'Clima, relevo e vegetação',bncc:'EF06GE05',dif:1,fato:'A Lagoa do Uruaú é uma das maiores do Ceará, cercada por dunas e coqueirais.',p:'Qual agente move a areia e forma as dunas?',op:['O vento','O trovão','A sombra','O calor do fogo'],dica:'Pense no que levanta a areia da praia.'},
  eolico:{d:'mat',tema:'Decimais e porcentagem',bncc:'EF06MA11',dif:2,fato:'Os ventos constantes do litoral movem torres que geram eletricidade.',p:'Uma torre produz 2,5 megawatts-hora de energia a cada hora. Quanto produz em 4 horas?',op:['10','8,5','6,5','100'],dica:'Multiplique 2,5 por 4.'},
  sede:{d:'his',tema:'Grécia e Roma antigas',bncc:'EF06HI12',dif:3,fato:'Na sede do município ficam a prefeitura e a câmara. Hoje, homens e mulheres votam para escolher quem governa.',p:'Na democracia de Atenas, na Antiguidade, quem podia votar?',op:['Homens livres filhos de atenienses','Todos os moradores','As mulheres e os estrangeiros','As pessoas escravizadas'],dica:'Naquele tempo, poucos eram considerados cidadãos.'},
  choro:{d:'geo',tema:'Ciclo da água e rios',bncc:'EF06GE04',dif:1,fato:'O rio Choró chega ao mar em Beberibe, e ali é parada de passeios de buggy.',p:'O lugar onde o rio encontra o mar se chama:',op:['Foz','Nascente','Margem','Afluente'],dica:'É o ponto final do rio.'},
  parajuru:{d:'por',tema:'Leitura e interpretação',bncc:'EF67LP04',dif:2,fato:'Os ventos constantes da região favorecem esportes como o kitesurf.',p:'Qual frase sobre Parajuru é uma opinião?',op:['É a praia mais divertida.','Fica em Beberibe.','Tem ventos constantes.','Recebe praticantes de kitesurf.'],dica:'Opinião é o que alguém acha, e outra pessoa pode discordar.'},
  cajueiral:{d:'mat',tema:'Frações',bncc:'EF06MA09',dif:2,fato:'No cajueiro, o fruto de verdade é a castanha. A parte vermelha ou amarela é um pseudofruto.',p:'Um cesto tem 20 cajus, e 3/5 deles vão virar suco. Quantos cajus são?',op:['12','4','15','8'],dica:'Divida 20 por 5 e multiplique por 3.'},
  serra:{d:'geo',tema:'Clima, relevo e vegetação',bncc:'EF06GE05',dif:2,fato:'No sertão cresce a caatinga, vegetação adaptada à falta de chuva.',p:'Por que muitas plantas da caatinga perdem as folhas na seca?',op:['Para economizar água','Por causa do frio','Para crescer mais depressa','Para atrair chuva'],dica:'As plantas perdem água pelas folhas.'},
  gruta:{d:'his',tema:'Tempo e fontes históricas',bncc:'EF06HI02',dif:2,fato:'Em várias regiões do Nordeste, povos antigos deixaram pinturas em grutas e paredões.',p:'Essas pinturas ajudam a conhecer povos que:',op:['Viveram ali há muito tempo','Usavam computadores','Vieram de Roma','Viverão no futuro']},
  mina1:{d:'cie',tema:'Terra, rochas e solo',bncc:'EF06CI12',dif:1,fato:'Numa mina se retiram minerais que estão dentro das rochas. Muitos objetos do dia a dia começam assim.',p:'De onde vem o ferro usado em portões e ferramentas?',op:['De minérios retirados das rochas','Das folhas das árvores','Da água do mar fervida','Da areia molhada']},
  mina2:{d:'cie',tema:'Terra, rochas e solo',bncc:'EF06CI12',dif:2,fato:'O diamante é feito de carbono, o mesmo elemento do carvão, mas com os átomos organizados de outro jeito.',p:'O que o diamante e o carvão têm em comum?',op:['São formados de carbono','São metais','São líquidos aquecidos','São feitos de sal']},
  mina3:{d:'cie',tema:'Ambiente e segurança',bncc:'EF06CI12',dif:2,fato:'Minerar muda a paisagem. Por isso a mineração de verdade precisa de licença, segurança e recuperação da área.',p:'O que se deve fazer depois de explorar uma mina?',op:['Recuperar a área e a vegetação','Deixar os buracos abertos','Jogar lixo nos túneis','Desviar o rio para dentro']},
  ilha:{d:'mat',tema:'Geometria e medidas',bncc:'EF06MA16',dif:2,fato:'Você chegou de jangada a uma ilha, uma porção de terra cercada de água por todos os lados.',p:'Num mapa quadriculado, a jangada saiu do ponto (2, 1), andou 3 para a direita e 4 para cima. Onde chegou?',op:['(5, 5)','(5, 4)','(6, 4)','(3, 4)'],dica:'O primeiro número anda para a direita e o segundo, para cima.'},
  garrafinha:{d:'geo',tema:'Clima, relevo e vegetação',bncc:'EF06GE05',dif:1,p:'Que processo natural desgasta e molda as falésias?',op:['Erosão','Fotossíntese','Evaporação','Digestão'],dica:'Pense no que a chuva, o mar e o vento fazem ao longo de muitos anos.'},
  tesouros:{d:'mat',tema:'Geometria e medidas',bncc:'EF06MA24',dif:2,p:'Uma pilha de caixas tem 4 de comprimento, 3 de largura e 2 de altura. Quantas caixas há na pilha?',op:['24','9','12','14'],dica:'Conte as caixas de uma camada e depois as camadas.'},
  fazenda:{d:'por',tema:'Sentido e formação das palavras',bncc:'EF67LP35',dif:1,p:'Qual palavra é da mesma família de "mandioca"?',op:['Mandiocal','Mandíbula','Mandato','Mandado'],dica:'Procure a palavra que tem a ver com a planta.'},
  pescador:{d:'mat',tema:'Números naturais e operações',bncc:'EF06MA03',dif:2,p:'Dividi 48 peixes igualmente em 6 cestos e vendi 2 cestos. Quantos peixes sobraram?',op:['32','16','40','46'],dica:'Descubra primeiro quantos peixes há em cada cesto.'},
  artesa:{d:'mat',tema:'Números naturais e operações',bncc:'EF06MA15',dif:3,p:'Usei 30 colheres de areia, só amarela e vermelha. De vermelha usei o dobro da amarela. Quantas colheres foram de vermelha?',op:['20','15','10','60'],dica:'Pense em 3 partes iguais: 1 de amarela e 2 de vermelha.'},
  reciclagem:{d:'cie',tema:'Transformações dos materiais',bncc:'EF06CI04',dif:1,p:'A garrafa PET é feita de plástico, um material:',op:['Sintético','Vegetal','Mineral','Animal'],dica:'O plástico é fabricado pelas pessoas.'},
  mar:{d:'his',tema:'Grécia e Roma antigas',bncc:'EF06HI15',dif:2,p:'Na Antiguidade, qual mar ligava gregos, romanos e egípcios no comércio?',op:['Mediterrâneo','Do Caribe','Do Japão','Báltico'],dica:'Ele fica entre a Europa, a África e a Ásia.'},
  cidade:{d:'geo',tema:'Ambiente e uso da água',bncc:'EF06GE13',dif:2,p:'Trocar árvores por asfalto e concreto costuma deixar a cidade:',op:['Mais quente','Mais fria','Mais úmida','Mais silenciosa'],dica:'Compare a sombra de uma árvore com uma rua ao sol.'},
  ecossistema:{d:'geo',tema:'Ambiente e uso da água',bncc:'EF06GE11',dif:2,p:'O que acontece com os animais quando a vegetação é retirada?',op:['Perdem alimento e abrigo','Ganham mais espaço para viver','Passam a fazer fotossíntese','Nada muda para eles'],dica:'Pense em onde eles comem e se escondem.'},
  circuito:{d:'por',tema:'Verbos: tempos e modos',bncc:'EF06LP05',dif:2,p:'Na placa "Desligue a luz ao sair", o verbo "desligue" indica:',op:['Um pedido ou uma ordem','Uma dúvida','Um fato do passado','Um desejo impossível'],dica:'Pense no que a placa quer que você faça.'},
  galinhas:{d:'mat',tema:'Decimais e porcentagem',bncc:'EF06MA13',dif:2,p:'De 40 ovos, 25% foram usados em bolos. Quantos ovos foram usados?',op:['10','25','15','30'],dica:'25% é a quarta parte.'},
  laboratorio:{d:'cie',tema:'Misturas e separação',bncc:'EF06CI01',dif:1,p:'O suco de caju com pedaços de bagaço que dá para ver é uma mistura:',op:['Heterogênea','Homogênea','Pura','Gasosa'],dica:'"Hetero" quer dizer diferente.'},
  zelador:{d:'geo',tema:'Ambiente e uso da água',bncc:'EF06GE12',dif:1,p:'O lixo jogado na rua, quando chove, costuma:',op:['Entupir bueiros e chegar aos rios','Virar adubo na mesma hora','Desaparecer com a água','Limpar o esgoto'],dica:'Pense no caminho da água da chuva.'},
  brigadista:{d:'cie',tema:'Transformações dos materiais',bncc:'EF06CI02',dif:2,p:'Quando o mato queima e vira cinza e fumaça, acontece uma:',op:['Transformação química','Mudança de estado físico','Separação de misturas','Condensação'],dica:'A cinza não volta a ser mato.'},
  aguadeiro:{d:'mat',tema:'Números naturais e operações',bncc:'EF06MA03',dif:2,p:'Uma cisterna guarda 16.000 litros. Uma família usa 80 litros por dia. Para quantos dias a água dá?',op:['200','20','2.000','160'],dica:'Divida 16.000 por 80.'},
  programador:{d:'mat',tema:'Geometria e medidas',bncc:'EF06MA26',dif:2,p:'O robô virou à direita 3 vezes, 90 graus de cada vez. Quantos graus ele girou ao todo?',op:['270','180','360','93'],dica:'Some 90 três vezes.'},
  /* contas criadas pelo jogo na feira: só precisam do tema */
  'feira-venda':{d:'mat',tema:'Números naturais e operações',bncc:'EF06MA03',dif:1},
  'feira-troco':{d:'mat',tema:'Números naturais e operações',bncc:'EF06MA03',dif:1}
}
};
