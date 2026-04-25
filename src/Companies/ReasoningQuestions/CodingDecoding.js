const codingDecodingQuestions = [
    {
      question: "In a certain code, 'CAT' is written as 'DBU'. How is 'DOG' written?",
      options: ["EPH", "ENH", "EPI", "FPI"],
      answer: "EPH",
      explanation: "Each letter is shifted +1: D→E, O→P, G→H"
    },
    {
      question: "If in a code, 'PEN' is written as 'QFO', how is 'BOOK' written?",
      options: ["CPPL", "CPPM", "DQQM", "CQQM"],
      answer: "CQQM",
      explanation: "Each letter +1: B→C, O→Q, O→Q, K→M"
    },
    {
      question: "In a code language, 'MANGO' is written as 'NZOHQ'. How is 'APPLE' written?",
      options: ["BQQMF", "BQQMG", "BPPMF", "BQQLF"],
      answer: "BQQMF",
      explanation: "Each letter +1: A→B, P→Q, P→Q, L→M, E→F"
    },
    {
      question: "If 'ROAD' is coded as 'URDG', how is 'SAND' coded?",
      options: ["VXQG", "UXQD", "UXQG", "TXQG"],
      answer: "UXQG",
      explanation: "Each letter +3: R→U, O→R, A→D, D→G"
    },
    {
      question: "If 'FISH' is coded as 'GJTI', what is the code for 'BIRD'?",
      options: ["CJSE", "CJTE", "CJUE", "DJTE"],
      answer: "CJSE",
      explanation: "Each letter +1: B→C, I→J, R→S, D→E"
    },
    {
      question: "If 'COLD' is written as 'DPME', then how is 'HEAT' written?",
      options: ["IFBU", "IFBS", "IFAU", "JGCU"],
      answer: "IFBU",
      explanation: "Each letter +1: H→I, E→F, A→B, T→U"
    },
    {
      question: "In a certain code, 'ZEBRA' is written as 'AFCSB'. How is 'LAMPS' written?",
      options: ["MBNQT", "MBNPT", "MBNRT", "NBNQT"],
      answer: "MBNQT",
      explanation: "Each letter +1: L→M, A→B, M→N, P→Q, S→T"
    },
    {
      question: "If 'TABLE' is coded as 'UBCMF', what is the code for 'CHAIR'?",
      options: ["DIBJS", "DIBIR", "DIBJR", "EIBJS"],
      answer: "DIBJS",
      explanation: "Each letter +1: C→D, H→I, A→B, I→J, R→S"
    },
    {
      question: "In a code language, 'KING' is written as 'LJOH'. How is 'QUEEN' written?",
      options: ["RVFFO", "RVFEN", "RVFFN", "RVFFM"],
      answer: "RVFFO",
      explanation: "Each letter +1: Q→R, U→V, E→F, E→F, N→O"
    },
    {
      question: "If 'DOOR' is written as 'EPPQ', how is 'ROOM' written?",
      options: ["SPPN", "SPPL", "SPPN", "SQPN"],
      answer: "SPPN",
      explanation: "Each letter +1: R→S, O→P, O→P, M→N"
    },
    {
        question: "If 'COW' is coded as 'DPX', how is 'DOG' coded?",
        options: ["EPH", "FPI", "ENH", "EQH"],
        answer: "EPH",
        explanation: "Each letter is +1: D→E, O→P, G→H"
      },
      {
        question: "If 'DELHI' is coded as 'EFMIJ', what is the code for 'MUMBAI'?",
        options: ["NVNCBJ", "NVNCBJ", "NVNCAJ", "NVMCBJ"],
        answer: "NVNCBJ",
        explanation: "+1 for each letter"
      },
      {
        question: "If 'MEAT' is coded as 'NFBU', then 'BEEF' is coded as?",
        options: ["CFFG", "CFGG", "CFFG", "CFGJ"],
        answer: "CFFG",
        explanation: "Each letter +1"
      },
      {
        question: "If 'FIRE' is coded as 'GJTF', what is the code for 'HEAT'?",
        options: ["IFBU", "IFBS", "IGBU", "JGCU"],
        answer: "IFBU",
        explanation: "Each letter +1"
      },
      {
        question: "If 'GO' is written as 'HP', then 'MATH' is?",
        options: ["NBUI", "NBTI", "NBVI", "MBUI"],
        answer: "NBUI",
        explanation: "+1 for each letter"
      },
      {
        question: "If 'RAIN' is coded as 'SBJO', then 'CLOUD' is coded as?",
        options: ["DMPVE", "DMOVE", "DMOVE", "DMPUE"],
        answer: "DMPVE",
        explanation: "+1 for each letter"
      },
      {
        question: "If 'APPLE' is written as 'BQQMF', how is 'ORANGE' written?",
        options: ["PSBOHF", "PSBOGF", "PSBOGE", "PQBOGF"],
        answer: "PSBOHF",
        explanation: "+1 to each letter"
      },
      {
        question: "If 'TREE' is coded as 'USFF', what is 'LEAF'?",
        options: ["MFBG", "MFBF", "MEBG", "MEBF"],
        answer: "MFBG",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'BAG' is coded as 'CBH', what is 'PEN'?",
        options: ["QFO", "QEO", "QEN", "REO"],
        answer: "QFO",
        explanation: "+1 for each letter"
      },
      {
        question: "If 'LION' is coded as 'MJPO', what is 'TIGER'?",
        options: ["UJHFS", "UJIFS", "UJHFR", "UJHES"],
        answer: "UJHFS",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'CUP' is coded as 'DVQ', what is 'MUG'?",
        options: ["NVH", "NVF", "NUH", "NVG"],
        answer: "NVH",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'DOCTOR' is coded as 'EPEUPS', what is 'NURSE'?",
        options: ["OVSTF", "OVSTF", "OVRTF", "OVRTE"],
        answer: "OVSTF",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'COLD' is written as 'DPME', how is 'HEAT' written?",
        options: ["IFBU", "IGBU", "IFBS", "IFBT"],
        answer: "IFBU",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'SON' is written as 'TPS', how is 'FATHER' written?",
        options: ["GBUIFS", "GBUHER", "GBTHEQ", "GBTIFS"],
        answer: "GBUIFS",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'GOOD' is written as 'HPPE', then 'NICE' is?",
        options: ["OJDF", "OICF", "OJDE", "OJCE"],
        answer: "OJDF",
        explanation: "+1 to each letter"
      },
      {
        question: "If 'BOY' is written as 'CPZ', then 'GIRL' is?",
        options: ["HJSM", "HJRM", "HISM", "HJSL"],
        answer: "HJSM",
        explanation: "+1 for each letter"
      },
      {
        question: "If 'BIRD' is written as 'CJSE', then 'EGGS' is?",
        options: ["FHHU", "FHHV", "FHHT", "FHIU"],
        answer: "FHHU",
        explanation: "+1 to each letter"
      },
      {
        question: "If 'HOME' is coded as 'IPNF', how is 'SAFE' coded?",
        options: ["TBGF", "TAGE", "TAGE", "TBGD"],
        answer: "TBGF",
        explanation: "+1 for each letter"
      },
      {
        question: "If 'ZOO' is written as 'APP', what is 'DOG'?",
        options: ["EPH", "EPI", "FQH", "FPI"],
        answer: "EPH",
        explanation: "+1 to each letter"
      },
      {
        question: "If 'MARK' is coded as 'NBSL', how is 'KING' coded?",
        options: ["LJOH", "LIPH", "LIHF", "MJPH"],
        answer: "LJOH",
        explanation: "+1 to each letter"
      },
      {
        question: "If 'LAMP' is coded as 'MBNQ', how is 'FAN' coded?",
        options: ["GBO", "GAP", "GAO", "HBO"],
        answer: "GBO",
        explanation: "+1 for each letter: F→G, A→B, N→O"
      },
      {
        question: "If 'NOTE' is coded as 'OPUF', what is 'SONG'?",
        options: ["TPOH", "TPNH", "TPMG", "TPNF"],
        answer: "TPOH",
        explanation: "+1 shift: S→T, O→P, N→O, G→H"
      },
      {
        question: "If 'EASY' is written as 'FBTZ', how is 'HARD' written?",
        options: ["IBSE", "IBSE", "IBSE", "HBSE"],
        answer: "IBSE",
        explanation: "+1 for each letter: H→I, A→B, R→S, D→E"
      },
      {
        question: "If 'PENCIL' is written as 'QFODJM', what is 'ERASER'?",
        options: ["FSBTFS", "FSBTFR", "FSAUFS", "FSATFS"],
        answer: "FSBTFS",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'BOOK' is written as 'CPPL', what is 'READ'?",
        options: ["SFBE", "SEBE", "SEAE", "SFAE"],
        answer: "SFBE",
        explanation: "+1 for each letter: R→S, E→F, A→B, D→E"
      },
      {
        question: "If 'DREAM' is coded as 'ESFBN', how is 'MIND' coded?",
        options: ["NJOE", "NJOE", "NJOE", "OJPE"],
        answer: "NJOE",
        explanation: "+1 for each letter: M→N, I→J, N→O, D→E"
      },
      {
        question: "If 'FLOOR' is written as 'GMPPS', how is 'CEILING' written?",
        options: ["DFJMJOH", "DFJMMOH", "DEJMMOG", "DEJMMOG"],
        answer: "DFJMJOH",
        explanation: "+1 shift on each letter"
      },
      {
        question: "If 'GLASS' is written as 'HMBTT', how is 'CUP' coded?",
        options: ["DVQ", "DUP", "DVP", "CVQ"],
        answer: "DVQ",
        explanation: "+1 for each letter: C→D, U→V, P→Q"
      },
      {
        question: "If 'WATCH' is written as 'XBUDI', what is 'TIME'?",
        options: ["UJNF", "UJME", "UJMG", "UJNF"],
        answer: "UJNF",
        explanation: "+1 for each letter: T→U, I→J, M→N, E→F"
      },
      {
        question: "If 'PAINT' is coded as 'QBJOU', what is 'BRUSH'?",
        options: ["CSVTI", "CSVUI", "CSVTI", "CRVTI"],
        answer: "CSVTI",
        explanation: "+1 for each letter: B→C, R→S, U→V, S→T, H→I"
      },
  ];

  export default codingDecodingQuestions;