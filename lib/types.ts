export type Axis = 'EI' | 'SN' | 'TF' | 'JP'
export type Letter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'

export type Choice = {
  id: string
  label: string
  letter: Letter
  weight: 1 | 2
}

export type Question = {
  id: string
  axis: Axis
  prompt: string
  choices: [Choice, Choice, Choice, Choice]
}

export type AxisScore = {
  axis: Axis
  left: Letter
  right: Letter
  leftLabel: string
  rightLabel: string
  leftPercent: number
  rightPercent: number
  winner: Letter
}

export type MbtiResult = {
  type: string
  scores: AxisScore[]
}

export type PersonalityType = {
  code: string
  name: string
  description: string
}

export const PERSONALITY_TYPES: Record<string, PersonalityType> = {
  ISTJ: {
    code: 'ISTJ',
    name: '청렴결백한 논리주의자',
    description:
      '약속과 규칙을 지키며 맡은 일을 끝까지 해내는 사람입니다. 사실과 경험을 바탕으로 차분하게 판단하고, 안정적인 질서 속에서 신뢰를 쌓아 갑니다. 책임감이 강해 주변에서 믿고 맡기는 든든한 버팀목이 됩니다.',
  },
  ISFJ: {
    code: 'ISFJ',
    name: '용감한 수호자',
    description:
      '가까운 사람의 필요를 세심하게 살피고 조용히 챙기는 사람입니다. 익숙한 방식과 따뜻한 배려를 소중히 여기며, 공동체의 일상을 묵묵히 지탱합니다. 헌신적인 태도로 관계에 안정감을 줍니다.',
  },
  INFJ: {
    code: 'INFJ',
    name: '선의의 옹호자',
    description:
      '사람의 마음과 가능성을 깊이 읽고, 더 나은 방향을 오래 고민하는 사람입니다. 겉으로는 온화하지만 내면의 신념은 단단하며, 의미 있는 변화를 조용히 이끌어 갑니다. 진심 어린 대화로 다른 이의 성장을 돕습니다.',
  },
  INTJ: {
    code: 'INTJ',
    name: '용의주도한 전략가',
    description:
      '복잡한 문제를 구조적으로 바라보고 장기적인 계획을 세우는 사람입니다. 독립적으로 사고하며 비효율을 줄이는 해법을 찾는 데 몰입합니다. 높은 기준을 스스로에게 적용하고, 목표를 향해 꾸준히 나아갑니다.',
  },
  ISTP: {
    code: 'ISTP',
    name: '만능 재주꾼',
    description:
      '상황을 빠르게 파악하고 손으로 직접 해결하는 데 강한 사람입니다. 불필요한 말보다 실제 작동하는 방법을 중시하며, 위기에서도 침착하게 움직입니다. 자유로운 탐구를 통해 실용적인 기술을 쌓아 갑니다.',
  },
  ISFP: {
    code: 'ISFP',
    name: '호기심 많은 예술가',
    description:
      '감각과 취향으로 세상을 느끼고, 자신만의 방식으로 아름다움을 표현하는 사람입니다. 강요보다 자율을 좋아하며, 지금 이 순간의 경험을 소중히 여깁니다. 부드럽지만 분명한 가치관으로 삶을 가꿔 갑니다.',
  },
  INFP: {
    code: 'INFP',
    name: '열정적인 중재자',
    description:
      '내면의 이상과 진정성을 지키며 사람과 이야기를 따뜻하게 바라보는 사람입니다. 갈등을 부드럽게 풀고, 각자의 마음이 존중받는 자리를 만들고자 합니다. 상상력과 공감으로 자신만의 길을 찾아갑니다.',
  },
  INTP: {
    code: 'INTP',
    name: '논리적인 사색가',
    description:
      '원리와 패턴을 파고들며 아이디어를 끝없이 확장하는 사람입니다. 정해진 답보다 더 정확한 설명을 찾고, 지적 호기심이 생기면 깊이 몰입합니다. 독립적인 사고로 새로운 관점을 제시합니다.',
  },
  ESTP: {
    code: 'ESTP',
    name: '모험을 즐기는 사업가',
    description:
      '현장의 흐름을 읽고 바로 행동으로 옮기는 사람입니다. 새로운 자극과 도전을 즐기며, 문제를 빠르게 풀어 가는 순발력이 뛰어납니다. 사람들과 어울리며 기회를 현실로 만들어 갑니다.',
  },
  ESFP: {
    code: 'ESFP',
    name: '자유로운 영혼의 연예인',
    description:
      '밝은 에너지로 주변을 즐겁게 만들고, 함께하는 순간을 풍성하게 채우는 사람입니다. 감각적인 경험을 즐기며 분위기를 살리는 데 능합니다. 따뜻한 표현으로 사람들과 쉽게 가까워집니다.',
  },
  ENFP: {
    code: 'ENFP',
    name: '재기발랄한 활동가',
    description:
      '새로운 가능성과 사람 사이의 연결에서 영감을 얻는 사람입니다. 열정적으로 아이디어를 나누고, 상대의 잠재력을 북돋우는 데 기쁨을 느낍니다. 자유로운 상상력으로 일상에 활기를 더합니다.',
  },
  ENTP: {
    code: 'ENTP',
    name: '뜨거운 논쟁을 즐기는 변론가',
    description:
      '기존의 틀을 의심하고 새로운 시각으로 토론을 즐기는 사람입니다. 빠른 두뇌 회전으로 여러 가능성을 동시에 탐색하며, 막힌 문제에 신선한 해법을 던집니다. 지적 자극 속에서 가장 살아 있다고 느낍니다.',
  },
  ESTJ: {
    code: 'ESTJ',
    name: '엄격한 관리자',
    description:
      '목표와 절차를 분명히 하고 일을 체계적으로 추진하는 사람입니다. 책임과 효율을 중시하며, 조직이 제때 성과를 내도록 이끕니다. 분명한 기준으로 주변을 정리하고 실행력을 보여 줍니다.',
  },
  ESFJ: {
    code: 'ESFJ',
    name: '사교적인 외교관',
    description:
      '사람들과의 조화를 살피고 공동체의 분위기를 따뜻하게 만드는 사람입니다. 상대의 필요를 잘 기억하고, 함께하는 자리를 세심하게 챙깁니다. 협력과 배려로 관계를 오래 이어 갑니다.',
  },
  ENFJ: {
    code: 'ENFJ',
    name: '정의로운 사회운동가',
    description:
      '사람의 성장을 돕고 공동의 목표를 향해 마음을 모으는 사람입니다. 공감과 설득으로 분위기를 이끌며, 더 나은 관계를 위해 먼저 손을 내밉니다. 진정성 있는 리더십으로 주변에 용기를 줍니다.',
  },
  ENTJ: {
    code: 'ENTJ',
    name: '대담한 통솔자',
    description:
      '큰 그림을 그리고 사람과 자원을 모아 목표를 달성하는 사람입니다. 결단이 빠르고 비효율을 참지 않으며, 분명한 방향으로 조직을 이끕니다. 도전적인 과제 앞에서 추진력을 발휘합니다.',
  },
}
