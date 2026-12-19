import type { Meeting } from "../types/meeting";

/**
 * CRONOGRAMA DA MENTORIA (12 encontros + 1 extra)
 * ---------------------------------------------------------------------------
 * Este é o único arquivo que precisa ser editado para manter o portal:
 *
 *  • Liberar um encontro .... troque `released: false` para `released: true`
 *  • Ajustar a data ......... edite o campo `date`
 *  • Adicionar os links ..... preencha `recordingUrl` (gravação em vídeo),
 *                             `transcriptUrl` (transcrição) e
 *                             `extraMaterialUrl` (material do encontro)
 *  • Lousa do encontro ...... preencha `boardUrl`
 *  • Guias/extras ........... use `extraResources` (lista de { label, url })
 *                             para recursos específicos do encontro
 *  • Tarefa ................. cole o link do Tally em `taskFormUrl`
 *
 * Regras importantes:
 *  • `released` é a fonte de verdade do estado (não use a data para liberar).
 *  • Não invente links. Deixe "" enquanto o material não estiver disponível —
 *    o botão correspondente aparecerá desativado automaticamente.
 *  • Não guarde antecipadamente links de encontros ainda bloqueados.
 *
 * Observação sobre o cronograma:
 *  • Encontros às terças e sextas. Não houve encontro em 21/08 e 25/08.
 *  • O tema original do 3º encontro foi dividido: o Encontro 03 trata de
 *    "Estrutura de campanha e planejamento" e há um Encontro Extra
 *    (entre o 8º e o 9º) dedicado a "Mensuração e traqueamento".
 */
export const meetings: Meeting[] = [
  {
    id: 1,
    number: "01",
    title: "Diagnóstico inicial e entendimento do negócio",
    date: "24/07",
    description:
      "Mapeamento do modelo de negócio, objetivos, serviços prioritários, público, processo comercial e cenário atual da operação.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1UMy88GRF38fgoD9FnRI9FC15wY-7WXBE/view?usp=drivesdk",
    transcriptUrl:
      "https://docs.google.com/document/d/1IytTzFBorNdjawne_hRDI4HnAmhUMN_KqhPUMCcyfGo/edit?tab=t.m58zk6qtz4to",
    extraMaterialUrl: "/materiais/aula-01-material-extra.pdf",
    boardUrl: "/materiais/aula-01-lousa.pdf",
    taskFormUrl: "https://tally.so/r/GxjMEj",
  },
  {
    id: 2,
    number: "02",
    title: "Fundamentos de tráfego pago e lógica de aquisição",
    date: "04/08",
    description:
      "Entendimento da função do tráfego pago e da conexão entre campanhas, marketing, atendimento e vendas.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1bDbASoc2Aagb2O0t1HS46m-3cnoVeHNW/view",
    transcriptUrl: "/materiais/aula-02-transcricao.html",
    extraMaterialUrl: "/materiais/aula-02-material-extra.pdf",
    boardUrl: "/materiais/aula-02-lousa.pdf",
    taskFormUrl: "https://tally.so/r/zxA0j0",
    taskCorrectionUrl:
      "https://drive.google.com/file/d/1yaHJnbvFqiLGh5AAqI-ev33niK5JHbQn/view?usp=sharing",
  },
  {
    id: 3,
    number: "03",
    title: "Estrutura de campanha e planejamento",
    date: "11/08",
    description:
      "Planejamento inicial das campanhas: estrutura, organização e definição das primeiras campanhas a serem testadas.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1Cd7qlQ6aBIBrrox16GoqEeSBvNjIDEWE/view",
    transcriptUrl:
      "https://docs.google.com/document/d/1iFl7ff4RYbMLvOO4QxhCDbiWKHwlPVra508h-aAqFTg/edit?usp=drivesdk",
    extraMaterialUrl: "/materiais/aula-03-material-extra.pdf",
    boardUrl: "/materiais/aula-03-lousa.pdf",
    taskFormUrl: "https://tally.so/r/PdQ2MV",
    taskCorrectionUrl:
      "https://drive.google.com/file/d/1hjHAeuG5-2rnbIDfkgv2Zh7k2l7FZOHJ/view?usp=sharing",
  },
  {
    id: 4,
    number: "04",
    title: "Meta Ads: estrutura, objetivos e públicos",
    date: "14/08",
    description:
      "Compreensão da estrutura do Meta Ads, objetivos de campanha, públicos, distribuição de verba e remarketing.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1e0-kEVGCgv1VHHlB7WGFue3y3wkqxiCK/view",
    transcriptUrl:
      "https://docs.google.com/document/d/1VZF-UIwdA_LyzCYTonxMkW6n6X4MoaqxuuvSK3al5bw/edit?tab=t.9ue8yv6rzdb6",
    extraMaterialUrl: "/materiais/aula-04-material-extra.pdf",
    boardUrl: "/materiais/aula-04-lousa.pdf",
    taskFormUrl: "https://tally.so/r/BzJga1",
    taskCorrectionUrl:
      "https://drive.google.com/file/d/1_ttXK-9w-R5TMIMU50BOhyeBzRDurykU/view?usp=sharing",
    extraResources: [
      {
        label: "Guia prático de objetivos de campanha",
        url: "/materiais/aula-04-guia-objetivos.pdf",
      },
      {
        label: "Guia para criação da BM (Business Manager)",
        url: "/materiais/aula-04-guia-bm.pdf",
      },
    ],
  },
  {
    id: 5,
    number: "05",
    title: "Meta Ads: criativos, copy e tomada de decisão",
    date: "18/08",
    description:
      "Análise do papel dos criativos e da comunicação, além das principais métricas utilizadas para tomar decisões.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1YILPC_sQIAE_Lbt043Srr_qN4nS3aR2Q/view?usp=sharing",
    transcriptUrl:
      "https://docs.google.com/document/d/1sR6USE2UrkvQYcMESysQahoCdhfzMjOu5QFkp28Xp0s/edit?usp=sharing",
    extraMaterialUrl: "/materiais/aula-05-material-extra.pdf",
    boardUrl: "/materiais/aula-05-lousa.pdf",
    taskFormUrl: "https://tally.so/r/VL6KLM",
    taskCorrectionUrl:
      "https://drive.google.com/file/d/1-XEH5rzh162KaTKhXed0u409rSTaqBLp/view?usp=sharing",
  },
  {
    id: 6,
    number: "06",
    title: "Google Ads: intenção de busca e estrutura de campanha",
    date: "28/08",
    description:
      "Entendimento da intenção de busca, campanhas de pesquisa, grupos de anúncios, palavras-chave e termos pesquisados.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/12VMk-Lqi0FtQMypt9oJ_eda2N1k0STjq/view?usp=sharing",
    transcriptUrl:
      "https://docs.google.com/document/d/18AuGAybKmsHSViSF62T2ffTYdJ7MdGWmZuoX7KBpw14/edit?usp=sharing",
    extraMaterialUrl: "/materiais/aula-06-material-extra.pdf",
    boardUrl: "/materiais/aula-06-lousa.pdf",
    taskFormUrl: "https://tally.so/r/Zj7vy5",
  },
  {
    id: 7,
    number: "07",
    title: "Google Ads: ORQUESTRA. Como pensar qualquer campanha no Google Ads",
    date: "01/09",
    description:
      "Construção e análise de anúncios, utilização de recursos, negativação de termos e identificação de desperdícios.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/18VO0MJ3BwYL9T9WAAeyLiyKoUxpjAoEu/view?usp=sharing",
    transcriptUrl:
      "https://docs.google.com/document/d/1WplKEgtXpCga3IvsBeYHa6llDnXFlA6JBuB3xb1ikGU/edit?usp=sharing",
    extraMaterialUrl: "/materiais/aula-07-material-extra.pdf",
    boardUrl: "/materiais/aula-07-lousa.pdf",
    taskFormUrl: "https://tally.so/r/Ekp6L4",
    extraResources: [
      {
        label: "Guia de objetivos e tipos de campanha — Google Ads",
        url: "/materiais/aula-07-guia-tipos-campanha.pdf",
      },
    ],
  },
  {
    id: 8,
    number: "08",
    title: "Página, WhatsApp, atendimento e qualidade do lead",
    date: "04/09",
    description:
      "Análise do caminho do lead após o clique e dos fatores que influenciam atendimento, conversão e qualidade.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1_KlmVGOKjO2rK-f4gcd9wlDFwIKLp3Fj/view?usp=sharing",
    transcriptUrl:
      "https://docs.google.com/document/d/1klj4tIXAPEh_1dIdmDYyPxVJoqadcX7yYE8eCCKCOUM/edit?usp=sharing",
    extraMaterialUrl: "/materiais/aula-08-material-extra.pdf",
    boardUrl: "/materiais/aula-08-lousa.pdf",
    taskFormUrl: "https://tally.so/r/zxlrgM",
  },
  {
    id: 9,
    number: "Extra",
    title: "Mensuração e traqueamento",
    date: "08/09",
    description:
      "Conceitos de pixel, eventos, conversões e rastreamento para medir e acompanhar corretamente os resultados das campanhas.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1lYRVsdb_ftEUuqZDTv2tyuLi6l9CYlxF/view?usp=sharing",
    transcriptUrl:
      "https://docs.google.com/document/d/1fc8O7QmE1z7UKudtXiPXJkVxccva7b3jIMZTsna50JE/edit?usp=sharing",
    extraMaterialUrl: "/materiais/aula-extra-material-extra.pdf",
    boardUrl: "/materiais/aula-extra-lousa.pdf",
    taskFormUrl: "https://tally.so/r/EqzAKo",
    extraResourcesLabel: "Materiais complementares",
    extraResources: [
      {
        label: "Links dos vídeos necessários",
        url: "https://docs.google.com/document/d/1IaqcZDp9exx8P-yjQXaR-i08zt8gI91QCluYVkDVLFo/edit?usp=sharing",
      },
      {
        label: "Aula guiada — Configurando o GTM da Real na prática",
        url: "https://drive.google.com/file/d/1JSkICaKOPj2lXN-OKAnRj63P5mrY0aUn/view?usp=sharing",
      },
    ],
  },
  {
    id: 10,
    number: "09",
    title: "Métricas essenciais e leitura de resultados",
    date: "15/09",
    description:
      "Interpretação das principais métricas e diferenciação entre indicadores de mídia e resultados comerciais.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1bQ0bam6sHDzEtNh6Mz2cMVKAI369nS2S/view?usp=sharing",
    transcriptUrl: "/materiais/aula-09-transcricao.pdf",
    extraMaterialUrl: "/materiais/aula-09-material-extra.pdf",
    boardUrl: "/materiais/aula-09-lousa.pdf",
    taskFormUrl: "https://tally.so/r/jeZK4Q",
  },
  {
    id: 12,
    number: "10",
    title: "Aplicação prática e revisão da estrutura",
    date: "22/09, 25/09 e 06/10",
    description:
      "Revisão das campanhas, públicos, anúncios, palavras-chave, métricas e possíveis erros estruturais. Encontro realizado em três partes, em datas e temas diferentes.",
    released: true,
    recordingUrl: "",
    transcriptUrl: "",
    extraMaterialUrl: "",
    boardUrl: "/materiais/aula-10-lousa.pdf",
    taskFormUrl: "",
    noTask: true,
    parts: [
      {
        label: "Parte 1",
        date: "22/09",
        theme: "Estratégia",
        recordingUrl:
          "https://drive.google.com/file/d/1InFVYECgqT5Bc3G1AjibHgg3hFtpjGNB/view?usp=sharing",
        transcriptUrl: "/materiais/aula-10-parte1-transcricao.pdf",
      },
      {
        label: "Parte 2",
        date: "25/09",
        theme: "Meta Ads",
        recordingUrl:
          "https://drive.google.com/file/d/1aiv-AjtXAPtcBqu5Ep6O4bMY0KxDobZp/view?usp=sharing",
        transcriptUrl: "/materiais/aula-10-parte2-transcricao.pdf",
      },
      {
        label: "Parte 3",
        date: "06/10",
        theme: "Google Ads",
        recordingUrl:
          "https://drive.google.com/file/d/1O8t4qQ5TQqPshfGW2d7HLdJo8ZSlWQrz/view?usp=sharing",
        transcriptUrl: "/materiais/aula-10-parte3-transcricao.pdf",
      },
    ],
  },
  {
    id: 11,
    number: "11",
    title: "Rotina de otimização e acompanhamento semanal",
    date: "09/10",
    description:
      "Criação de uma rotina prática para acompanhar verba, testes, campanhas, resultados e próximos ajustes.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/16AUhbaj_X2yMcK9JpwWp2T9ahGEPQiTF/view?usp=sharing",
    transcriptUrl: "",
    extraMaterialUrl: "/materiais/aula-11-material-extra.pdf",
    boardUrl: "/materiais/aula-11-lousa.pdf",
    taskFormUrl: "https://tally.so/r/Yj4Qrv",
  },
  {
    id: 13,
    number: "12",
    title: "Plano de continuidade e autonomia operacional",
    date: "13/10",
    description:
      "Organização da rotina futura, próximos testes e plano de ação para a continuidade da operação interna.",
    released: true,
    recordingUrl:
      "https://drive.google.com/file/d/1q8UnLt0-JL7BDIuTE0ecCuC4w-iILsFz/view?usp=sharing",
    transcriptUrl: "/materiais/aula-12-transcricao.pdf",
    extraMaterialUrl: "/materiais/aula-12-material-extra.pdf",
    boardUrl: "/materiais/aula-12-lousa.pdf",
    taskFormUrl: "https://tally.so/r/BEXpGR",
  },
];
