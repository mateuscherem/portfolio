/* ============ BIBLIOTECA DE MENTORIAS ============
   Conteúdo escrito em português. A interface do leitor é traduzida;
   os textos dos e-books, não — o leitor avisa isso quando a interface
   está em outro idioma, e o audiobook sempre narra em pt-BR. */
const bookLang = "pt-BR";

const library = [
  {
    id: "fundamentos",
    cover: `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.35"><circle cx="42" cy="52" r="4"/><circle cx="96" cy="96" r="4"/><circle cx="58" cy="150" r="4"/><circle cx="128" cy="44" r="4"/><circle cx="34" cy="106" r="4"/><circle cx="112" cy="168" r="4"/><circle cx="150" cy="112" r="4"/></g><g stroke="currentColor" stroke-width="1.5" opacity="0.25"><path d="M42 52 96 96 58 150"/><path d="M128 44 96 96 150 112"/><path d="M34 106 96 96 112 168"/></g><g fill="currentColor"><rect x="212" y="52" width="140" height="7" rx="3.5"/><rect x="212" y="76" width="104" height="7" rx="3.5" opacity="0.72"/><rect x="212" y="100" width="122" height="7" rx="3.5" opacity="0.54"/><rect x="212" y="124" width="86" height="7" rx="3.5" opacity="0.36"/><rect x="212" y="148" width="112" height="7" rx="3.5" opacity="0.22"/></g><path d="M172 100 190 100 M184 94 190 100 184 106" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    level: "Básico", levelKey: "levelBasic",
    title: "Do problema ao primeiro fluxo",
    blurb: "O caminho de quem está começando: entender o problema antes de desenhar, e chegar num fluxo que outra pessoa consegue ler.",
    minutes: 6,
    chapters: [
      {
        title: "Antes de abrir o Figma",
        body: [
          "A vontade de abrir o Figma na primeira hora do projeto é o erro mais caro que um designer iniciante comete. Não porque desenhar cedo seja proibido, mas porque a tela em branco cria uma pressão de produzir alguma coisa, e o que sai dessa pressão é quase sempre uma solução para um problema que ninguém confirmou existir.",
          "Antes da primeira tela, você precisa conseguir responder três coisas em voz alta, sem consultar nada: quem tem esse problema, o que essa pessoa faz hoje para contornar ele, e o que muda no negócio se ele for resolvido. Se qualquer uma das três respostas começar com “eu acho”, você ainda está no território do palpite.",
          "A gambiarra que o usuário já inventou é a informação mais valiosa que existe. Alguém que exporta um relatório para o Excel toda sexta-feira está te dizendo exatamente onde o produto falha e qual é o formato mental que faz sentido pra ele. Procure a gambiarra antes de procurar a referência no Dribbble.",
          "Um exercício prático: escreva o problema em uma frase que caiba num post-it, sem nomear nenhuma solução. “Reduzir o tempo de aprovação de pedidos” é um problema. “Criar um dashboard de aprovações” já é uma solução disfarçada de problema, e uma solução que você escolheu antes de investigar."
        ]
      },
      {
        title: "Como fazer uma boa pergunta de pesquisa",
        body: [
          "Perguntas ruins produzem dados ruins com muita confiança, e isso é pior do que não ter dado nenhum. A pergunta “você gostaria de um filtro por data?” sempre recebe sim. Ninguém recusa uma funcionalidade hipotética e gratuita.",
          "Troque futuro por passado. Em vez de “você usaria”, pergunte “me conta a última vez que você precisou fazer isso”. O passado tem detalhe, tem contexto, tem a frustração real. O futuro só tem educação e boa vontade.",
          "Evite também perguntar por que a pessoa faz algo, pelo menos de forma direta. “Por que” convida à racionalização: a pessoa inventa uma justificativa lógica para um comportamento que foi automático. Pergunte o que ela fez, em que ordem, e o que aconteceu depois. O motivo aparece sozinho no meio da narrativa.",
          "Cinco a sete conversas bem-feitas com o mesmo perfil já mostram os padrões que importam. Não espere ter trinta entrevistas para começar a agir. O objetivo não é prova estatística, é parar de adivinhar."
        ]
      },
      {
        title: "Mapear a jornada sem se perder",
        body: [
          "Mapa de jornada virou entregável decorativo em muitos times: bonito, gigante, colado na parede, e nunca mais consultado. Isso acontece quando o mapa tenta descrever tudo em vez de decidir alguma coisa.",
          "Um mapa útil tem um recorte estreito e um objetivo declarado. “A jornada do lojista desde a solicitação da maquininha até a primeira venda” é um recorte. “A jornada do cliente” não é. É um tema.",
          "Marque no mapa três camadas apenas: o que a pessoa faz, o que ela sente naquele ponto, e onde o sistema atual a deixa na mão. A terceira camada é a que gera trabalho. Cada ponto de queda vira um candidato a problema, e é dali que sai o backlog de design.",
          "Valide o mapa com quem opera o processo, não só com quem o gerencia. Gestor descreve o processo como ele foi desenhado; quem opera descreve como ele realmente acontece. A diferença entre os dois é o seu espaço de atuação."
        ]
      },
      {
        title: "Do papel ao wireframe",
        body: [
          "Comece no papel porque o papel é feio de propósito. Um rabisco não convida ninguém a discutir cor, raio de borda ou tipografia, e é exatamente essa discussão que você não quer ter enquanto ainda está definindo estrutura.",
          "No wireframe, resolva quatro coisas antes de qualquer refinamento: qual é a informação mais importante da tela, qual é a única ação principal, o que acontece quando dá errado, e o que a pessoa vê quando ainda não tem dado nenhum. Estado vazio e estado de erro não são detalhe de acabamento; são metade do produto real.",
          "Nomeie os botões pelo que eles fazem. “Enviar” é preguiça. “Enviar para aprovação” diz o que vai acontecer, e o nome se mantém no aviso de sucesso, na notificação e no histórico. Vocabulário consistente é o que faz alguém aprender a navegar sozinho.",
          "Se o wireframe precisa de você ao lado para ser entendido, ele ainda não está pronto. Mande para alguém do time sem explicação e veja o que essa pessoa pergunta. As perguntas dela são a lista do que falta."
        ]
      },
      {
        title: "Como apresentar sem se defender",
        body: [
          "A apresentação é parte do design, não um anexo. Quando você abre mostrando a tela, todo mundo comenta a tela. Quando você abre mostrando o problema e a evidência, a conversa fica no lugar certo por muito mais tempo.",
          "Uma estrutura que funciona: o problema em uma frase, o que você descobriu, a decisão que tomou, e o que você deliberadamente deixou de fora. Esse último item é o que mais gera confiança: mostra que houve escolha, não falta de tempo.",
          "Separe crítica de preferência. Quando alguém diz “não gostei desse botão”, pergunte o que a pessoa espera que aconteça quando ele for clicado. Metade das vezes a objeção é sobre o fluxo, não sobre o visual, e ela está te dando uma informação útil embrulhada em opinião.",
          "Anote as decisões junto com o motivo, num lugar que o time consiga achar depois. Daqui a seis meses ninguém vai lembrar por que aquele campo é obrigatório, e sem registro a discussão inteira acontece de novo do zero."
        ]
      }
    ]
  },
  {
    id: "systems",
    cover: `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.3"><rect x="34" y="40" width="46" height="46" rx="6"/><rect x="94" y="40" width="46" height="46" rx="6"/><rect x="154" y="40" width="46" height="46" rx="6"/><rect x="34" y="100" width="46" height="46" rx="6"/><rect x="154" y="100" width="46" height="46" rx="6"/><rect x="34" y="160" width="46" height="46" rx="6"/><rect x="94" y="160" width="46" height="46" rx="6"/><rect x="154" y="160" width="46" height="46" rx="6"/></g><rect x="94" y="100" width="46" height="46" rx="6" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="1.4"><rect x="244" y="46" width="118" height="34" rx="5" opacity="0.85"/><rect x="244" y="94" width="118" height="34" rx="5" opacity="0.5"/><rect x="244" y="142" width="118" height="34" rx="5" opacity="0.28"/></g><path d="M140 123 236 63 M140 123 236 111 M140 123 236 159" stroke="currentColor" stroke-width="1.2" opacity="0.4" fill="none"/></svg>`,
    level: "Intermediário", levelKey: "levelIntermediate",
    title: "Design system que sobrevive ao segundo ano",
    blurb: "Construir é a parte fácil. Este é sobre o que faz um sistema continuar vivo depois que o entusiasmo inicial passa.",
    minutes: 5,
    chapters: [
      {
        title: "Por que a maioria morre",
        body: [
          "Quase todo design system nasce bem. O time separa uma sprint, monta a biblioteca, faz a documentação bonita, apresenta numa reunião geral e todo mundo aplaude. O problema aparece no mês seis, quando chega a primeira demanda que o sistema não previu e o prazo não permite discutir.",
          "A partir daí, uma de duas coisas acontece: alguém cria um componente solto no arquivo do projeto, ou alguém adiciona mais uma variante ao componente oficial para acomodar o caso. A primeira gera dívida invisível. A segunda gera um componente com dezoito propriedades que ninguém entende.",
          "Design system não morre de falta de qualidade inicial. Morre de falta de dono e de falta de processo para o caso excepcional. Se não existe um caminho combinado para “preciso de algo que não tem”, o caminho será a exceção silenciosa.",
          "Antes de expandir a biblioteca, responda: quem decide o que entra? em quanto tempo essa decisão sai? e o que o time faz enquanto espera? Sem essas três respostas, você está construindo uma biblioteca, não um sistema."
        ]
      },
      {
        title: "Comece pelo token, não pelo componente",
        body: [
          "Componente é a parte visível, então é por onde todo mundo quer começar. Mas o que dá consistência de verdade é a camada de baixo: as decisões de cor, espaçamento, tipografia e raio que todos os componentes consultam.",
          "Separe token primitivo de token semântico. O primitivo é o valor cru: um azul específico, um espaçamento de oito. O semântico é o papel que aquele valor cumpre: cor de superfície elevada, cor de texto secundário, espaçamento entre seções. Componentes devem consumir o semântico, nunca o primitivo.",
          "Essa separação é o que torna troca de tema possível. Quando você redefine o que significa “cor de ação primária”, cada botão do produto acompanha, e nenhum arquivo precisa ser reaberto. É também a base de qualquer estratégia multimarca.",
          "Um teste simples de maturidade: peça para alguém trocar toda a paleta do produto. Se a resposta envolver abrir componentes um por um, sua camada de token ainda não existe de verdade. Existe uma lista de cores com nome bonito."
        ]
      },
      {
        title: "Anatomia de um componente que escala",
        body: [
          "Um componente escalável resolve um comportamento, não um layout. “Card de produto” tende a envelhecer mal porque carrega uma composição específica. “Superfície com cabeçalho, conteúdo e ações” sobrevive a várias telas porque descreve estrutura.",
          "Cuidado com o excesso de propriedades. Toda vez que você adiciona uma variante para acomodar um caso único, você transfere a complexidade da decisão para quem usa o componente. Quatro propriedades bem escolhidas servem melhor que doze exaustivas.",
          "Documente os estados junto com o componente: padrão, hover, foco, desabilitado, carregando, erro, e o comportamento quando o texto é muito longo. O estado de foco em especial costuma ser esquecido, e é ele que sustenta a navegação por teclado do produto inteiro.",
          "Escreva também o que o componente não faz. Um bloco de “quando não usar” com dois exemplos evita mais uso indevido do que três páginas explicando o uso correto."
        ]
      },
      {
        title: "Governança: dizer não é o trabalho",
        body: [
          "A parte impopular da curadoria é recusar. Cada exceção aceita sem critério reduz o valor de todas as regras anteriores, porque comunica ao time que a régua é negociável dependendo do prazo.",
          "Mas recusar sem alternativa é burocracia. A resposta útil tem duas partes: por que não entra agora, e o que fazer nesta sprint. Uma solução local, marcada como temporária, com data para revisão, é melhor que um componente oficial criado às pressas.",
          "Crie um ritmo previsível: uma revisão quinzenal, curta, com decisões registradas. Previsibilidade reduz ansiedade: quem sabe que a resposta sai em duas semanas espera; quem não sabe, improvisa.",
          "Meça adoção, não quantidade. Quarenta componentes com uso baixo é um catálogo. Doze com uso alto é um sistema. Se você não consegue dizer qual percentual das telas novas usa a biblioteca, ainda não tem como saber se está funcionando."
        ]
      },
      {
        title: "Multimarca sem duplicar tudo",
        body: [
          "Vender o mesmo produto sob marcas diferentes é comum em pagamentos, em white-label e em qualquer ecossistema de parceiros. O erro clássico é duplicar a biblioteca inteira por marca. A partir daí, toda correção precisa ser feita várias vezes, e as versões divergem em silêncio.",
          "O caminho que funciona é desacoplar identidade de comportamento. A lógica de interação, a hierarquia da informação e a estrutura dos componentes ficam numa base única. Cor, tipografia, logo, raio e tom de voz ficam numa camada de marca que é trocada por cima.",
          "Defina cedo o que é negociável por parceiro e o que não é. Cor primária costuma ser negociável. Posição do botão de confirmar numa tela de pagamento não deveria ser: é segurança e memória muscular do operador, não estética.",
          "Cada marca nova é um teste do sistema. Se lançar a terceira marca exigir o mesmo esforço da primeira, a base não está desacoplada de verdade; está apenas organizada."
        ]
      }
    ]
  },
  {
    "id": "figma-make",
    "cover": "<svg viewBox=\"0 0 400 240\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\" focusable=\"false\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" opacity=\"0.35\"><rect x=\"34\" y=\"52\" width=\"120\" height=\"136\" rx=\"10\"/></g><g fill=\"currentColor\" opacity=\"0.5\"><rect x=\"50\" y=\"72\" width=\"64\" height=\"6\" rx=\"3\"/><rect x=\"50\" y=\"90\" width=\"88\" height=\"6\" rx=\"3\" opacity=\"0.7\"/><rect x=\"50\" y=\"108\" width=\"72\" height=\"6\" rx=\"3\" opacity=\"0.5\"/><rect x=\"50\" y=\"126\" width=\"84\" height=\"6\" rx=\"3\" opacity=\"0.35\"/><rect x=\"50\" y=\"144\" width=\"56\" height=\"6\" rx=\"3\" opacity=\"0.22\"/></g><path d=\"M170 120 h34 M196 112 l8 8 -8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><rect x=\"222\" y=\"44\" width=\"148\" height=\"152\" rx=\"12\" opacity=\"0.85\"/></g><rect x=\"222\" y=\"44\" width=\"34\" height=\"152\" rx=\"12\" fill=\"currentColor\" opacity=\"0.18\"/><g fill=\"currentColor\"><rect x=\"268\" y=\"60\" width=\"70\" height=\"8\" rx=\"4\"/><rect x=\"268\" y=\"80\" width=\"88\" height=\"34\" rx=\"6\" opacity=\"0.28\"/><rect x=\"268\" y=\"124\" width=\"88\" height=\"34\" rx=\"6\" opacity=\"0.18\"/><rect x=\"314\" y=\"170\" width=\"42\" height=\"14\" rx=\"7\"/></g></svg>",
    "level": "Intermediário",
    "levelKey": "levelIntermediate",
    "title": "Protótipo com IA que respeita o design system",
    "blurb": "Como preparar o Figma Make para gerar protótipos que usam os seus tokens e componentes, e como pedir uma tarefa grande sem perder o controle.",
    "minutes": 6,
    "chapters": [
      {
        "title": "Por que o protótipo sai genérico",
        "body": [
          "Quem abre o Figma Make pela primeira vez e pede uma tela costuma receber algo bonito e errado: cores parecidas com as da marca, mas não as mesmas, botões que lembram os do produto, espaçamentos inventados. A ferramenta não está falhando. Ela preenche com padrões genéricos tudo o que você não disse.",
          "Importar a biblioteca ajuda menos do que parece. O que chega ao Make é um subconjunto das variáveis, convertido em CSS, muitas vezes com nomes diferentes dos do Figma. Os estados de hover, foco e desabilitado ficam de fora, e os componentes não vêm: só os estilos. O resto, a IA deduz.",
          "A saída é tratar o Make como uma pessoa nova no time que é muito rápida e não conhece nenhuma regra da casa. Você não corrige essa pessoa tela por tela. Você entrega um bom onboarding antes da primeira tarefa. No Make, esse onboarding é uma pasta de guidelines."
        ]
      },
      {
        "title": "A pasta de guidelines",
        "body": [
          "Funciona melhor dividir em três partes. Fundamentos: tokens, cores, tipografia, espaçamento e forma. Componentes: um arquivo por componente da biblioteca. Composição: como montar uma página, como escrever o texto de um botão e quais são as regras do protótipo.",
          "Por cima de tudo, um arquivo principal curto. Ele diz o que é o produto, qual biblioteca seguir e qual é a fonte da verdade: o board de design. Depois separa o que é leitura obrigatória antes de escrever qualquer código do que é leitura sob demanda, por exemplo ler o arquivo de cores antes de usar uma cor. Isso economiza contexto e deixa claro onde procurar.",
          "As regras críticas ficam nesse arquivo, escritas como proibições curtas. Nunca escrever cor em hex solta no código, só variáveis. Nunca usar px em tamanho de fonte, só rem. Nunca recriar à mão algo que já existe como componente. Nunca trazer biblioteca de UI externa. Um único botão principal por área visível. Ação é botão, navegação é link.",
          "Documente também as manias da sua biblioteca. Se um tamanho chamado giant é menor que o large, ou se o espaçamento xs vale 32px, escreva isso com todas as letras. A IA lê os nomes ao pé da letra, e é exatamente aí que ela erra."
        ]
      },
      {
        "title": "Um componente por arquivo",
        "body": [
          "Cada componente ganha um arquivo com o mesmo esqueleto: o nome exato na biblioteca, os apelidos que o time usa, quando usar, quando não usar e qual outro usar no lugar, as propriedades com os mesmos nomes da lib, as medidas em tokens e todos os estados.",
          "Manter os nomes das propriedades iguais aos do Figma é o que faz design e código conversarem. Se no Figma o botão tem hierarchy e emphasis, no protótipo ele também tem. Quem abre o código reconhece o componente, e quem revisa no Figma sabe o que foi usado.",
          "A parte mais útil de cada arquivo é a regra de decisão. Para o botão, por exemplo: é a ação principal da área? Se não, é destrutiva? Se não, é uma alternativa à principal? Uma árvore curta como essa evita os dois erros mais comuns: dois botões de destaque lado a lado e uma ação perigosa com cara de ação comum.",
          "Termine sempre com um exemplo certo e um errado. A IA aprende mais com um contraste concreto do que com um parágrafo de explicação."
        ]
      },
      {
        "title": "Regras do protótipo",
        "body": [
          "O protótipo é um rascunho funcional, não o produto. Se o pedido contradiz o board, a instrução é perguntar antes de implementar. E não adicionar telas, campos ou filtros que ninguém pediu. Esse é o desvio mais comum de qualquer IA generativa.",
          "Dados fictícios, mas realistas para o domínio: nomes plausíveis, documentos em formato válido, valores em reais e datas no formato brasileiro. Nada de Lorem ipsum ou Teste 1. Um protótipo com dados falsos demais tira a atenção da reunião e esconde problemas de layout que só aparecem com texto de verdade.",
          "Estados obrigatórios em toda tela que carrega dados: carregando, vazio, erro, sem acesso e sucesso. Sem essa regra, o protótipo mostra só o caminho feliz, e a conversa com o time de desenvolvimento começa sem metade das telas.",
          "Um detalhe que faz diferença em apresentação: tudo em rem e um controle de zoom discreto no canto da tela. O protótipo vai ser mostrado em monitores diferentes, e com rem o zoom escala tudo junto, sem quebrar o layout."
        ]
      },
      {
        "title": "Tarefa grande com plan mode",
        "body": [
          "Para um fluxo inteiro, ative o plan mode antes de pedir. O Make primeiro escreve um plano, e só constrói depois que você aprova. É a diferença entre revisar uma lista de telas e revisar quarenta arquivos de código.",
          "Escreva o pedido em quatro blocos. Contexto: qual produto, qual perfil de usuário, quais telas do board são referência. Escopo: as telas do fluxo e o que fica fora desta rodada. Restrições: siga as guidelines, só um perfil, sem telas de permissão. Resultado: a lista do que precisa funcionar para você considerar pronto.",
          "Biblioteca, tokens, fonte e textos de botão não entram no prompt. Eles já estão nas guidelines, e repetir só abre espaço para contradição. O prompt fala da tarefa. As guidelines falam da casa.",
          "Antes de clicar em construir, confira no plano se as telas e rotas estão listadas, se os componentes citados são os da sua biblioteca, se os estados estão previstos e se nada saiu do escopo. Corrigir o plano custa uma frase. Corrigir o código custa uma tarde.",
          "Por último, lembre o limite: mudar as guidelines ou o CSS de um arquivo Make muda só aquele arquivo. Quando a biblioteca for atualizada, os arquivos antigos não acompanham. Guarde a pasta de guidelines num lugar só e copie a versão mais recente a cada projeto novo. O kit no fim desta página é um bom ponto de partida."
        ]
      }
    ]
  },
  {
    id: "influencia",
    cover: `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor"><circle cx="288" cy="120" r="30" stroke-width="1.5" opacity="0.8"/><circle cx="288" cy="120" r="56" stroke-width="1.4" opacity="0.45"/><circle cx="288" cy="120" r="82" stroke-width="1.3" opacity="0.26"/><circle cx="288" cy="120" r="108" stroke-width="1.2" opacity="0.14"/></g><circle cx="288" cy="120" r="9" fill="currentColor"/><g fill="currentColor" opacity="0.5"><circle cx="52" cy="70" r="5"/><circle cx="52" cy="120" r="5"/><circle cx="52" cy="170" r="5"/><circle cx="130" cy="96" r="5"/><circle cx="130" cy="146" r="5"/></g><g stroke="currentColor" stroke-width="1.3" opacity="0.35" fill="none"><path d="M52 70 130 96 206 120"/><path d="M52 120 130 96"/><path d="M52 120 130 146"/><path d="M52 170 130 146 206 120"/></g><circle cx="206" cy="120" r="6" fill="currentColor" opacity="0.8"/></svg>`,
    level: "Avançado", levelKey: "levelAdvanced",
    title: "Design perto de quem decide",
    blurb: "Sobre a parte da senioridade que não aparece no portfólio: influência, priorização e liderança sem cargo.",
    minutes: 5,
    chapters: [
      {
        title: "O designer na sala de roadmap",
        body: [
          "Chega um ponto da carreira em que refinar a interface para de mudar o resultado. O que passa a mudar é estar na conversa em que se decide o que será construído, e essa conversa quase nunca é sobre tela.",
          "Ser convidado para essa sala não é sorte nem simpatia. É consequência de entregar, com consistência, uma informação que os outros não têm: o que o usuário realmente faz, com evidência, em linguagem de decisão.",
          "Comece aparecendo com dados de uso e de pesquisa antes de aparecer com proposta. Quem chega com problema bem descrito é ouvido; quem chega com solução pronta é avaliado. São posições muito diferentes na mesa.",
          "E aceite o incômodo de participar de decisões que não terminam em design. Discussão de precificação, de escopo de contrato e de capacidade de time também molda o produto, e opinar bem nelas é o que consolida seu lugar."
        ]
      },
      {
        title: "Traduzir design em linguagem de negócio",
        body: [
          "“Melhorou a experiência” não é um argumento, é uma conclusão sem premissa. Quem decide orçamento precisa saber o que muda em custo, receita, risco ou tempo.",
          "Aprenda a fazer a ponte explícita. Menos passos numa jornada operacional vira menos tempo por atendimento. Menos erro de preenchimento vira menos chamado no suporte. Um fluxo de aprovação rastreável vira menos exposição em auditoria. Nenhuma dessas frases exige abandonar o vocabulário de design; exige só terminar o raciocínio.",
          "Quando não houver número disponível, seja honesto sobre a incerteza e proponha como medir. “Não tenho esse dado, mas se instrumentarmos esta etapa, em um mês saberemos” é uma resposta forte. Inventar estimativa para parecer confiante é a forma mais rápida de perder credibilidade quando o número real aparece.",
          "Evite também o extremo oposto: transformar toda decisão em métrica. Algumas coisas se fazem porque estão certas: acessibilidade, clareza de linguagem, respeito ao tempo de quem usa. Saber quando não pedir licença faz parte do repertório."
        ]
      },
      {
        title: "Priorizar quando tudo é urgente",
        body: [
          "Times maduros não priorizam por importância, porque quase tudo é importante. Priorizam por consequência: o que acontece se isso não for feito neste ciclo?",
          "Uma classificação simples e brutal ajuda: o que quebra a operação de alguém, o que trava dinheiro entrando, o que gera retrabalho recorrente, e o que apenas melhora. As três primeiras categorias competem entre si. A quarta espera, e tudo bem que espere.",
          "Cuidado com a armadilha do pedido mais alto. A demanda que chega com mais insistência costuma ser a de quem tem mais acesso a você, não a de quem tem mais dor. Compare o volume do pedido com o volume do problema.",
          "Deixe visível o que ficou de fora e por quê. Uma lista de “não faremos agora” bem mantida evita que a mesma discussão volte toda sprint, e protege o time do sentimento de que nada nunca é decidido."
        ]
      },
      {
        title: "Levar acessibilidade sem virar o chato",
        body: [
          "Acessibilidade tratada como checklist no fim do projeto gera duas coisas: retrabalho e antipatia. Tratada como restrição de design desde o início, ela quase não custa nada, e melhora o produto para todo mundo.",
          "Traga como decisão técnica concreta, não como princípio moral. “Esse contraste está em 3,1 e precisa de 4,5 para texto” é acionável. “Precisamos ser mais inclusivos” gera concordância e nenhuma mudança no arquivo.",
          "Escolha as batalhas que rendem mais por esforço: contraste de texto e de bordas de controle, navegação completa por teclado, foco visível, rótulo em todo elemento interativo, e não depender só de cor para comunicar estado. Isso já resolve a maior parte das barreiras reais.",
          "E leve para dentro do sistema. Um componente com foco visível e rótulo correto por padrão faz acessibilidade acontecer sem depender da disciplina individual de cada pessoa em cada sprint, que é a única forma de isso escalar."
        ]
      },
      {
        title: "Liderar sem cargo",
        body: [
          "Boa parte da liderança em design acontece antes de qualquer promoção, e quase toda ela é invisível: revisar o trabalho de alguém sem passar por cima, manter um padrão quando ninguém está olhando, recusar a exceção fácil.",
          "Revisar bem é uma habilidade específica. Comece pelo que está funcionando e por quê. Não por educação, mas porque a pessoa precisa saber o que preservar. Depois traga no máximo três pontos, ordenados por impacto, e separe o que é bloqueio do que é preferência sua.",
          "Deixe espaço para a solução do outro ser diferente da sua. Se toda revisão termina com o trabalho parecido com o que você teria feito, você não está formando ninguém, está terceirizando execução.",
          "E documente o caminho, não só o resultado. As decisões que você registrou, os nãos que você justificou e os padrões que você manteve são o que continua funcionando no time depois que você sai da sala. Esse é o teste real de senioridade."
        ]
      }
    ]
  }
];
