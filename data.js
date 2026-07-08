// ============================================================
// B2B 영업 프롬프트 빌더 — 데이터 파일
// 이 파일만 수정하면 사이트 전체(제목/테마/빌더)가 바뀝니다.
// 관리자 모드에서 편집 후 "data.js 내보내기"로 이 파일을 교체하세요.
// ============================================================

const SITE_CONFIG = {
  title: "B2B 영업 프롬프트 빌더",
  subtitle: "팔로업 · 견적 · 거절 대응 · 제안 요약 — 메일 30분을 3분으로",
  footer: "필드를 채우면 프롬프트가 실시간으로 완성됩니다. ChatGPT / Claude / Gemini 어디든 붙여넣어 사용하세요.",
  theme: {
    accent: "#1e3a8a"
  }
};

const BUILDERS = [
  {
    id: "followUp",
    emoji: "📧",
    title: "미팅 팔로업 메일",
    description: "미팅 단계별 팔로업 — 첫 미팅, 데모 후, 무응답 재접촉까지",
    fields: [
      { id: "stage", label: "미팅 단계", type: "select", options: ["첫 미팅 직후", "제품 데모/시연 후", "제안 발표(PT) 후", "견적 전달 후", "2주 이상 무응답 (재접촉)", "실주 후 관계 유지"], default: "첫 미팅 직후" },
      { id: "industry", label: "고객사 업종", type: "select", options: ["IT/소프트웨어", "제조", "유통/이커머스", "금융/보험", "의료/제약", "교육", "공공기관", "건설/부동산", "기타"], default: "제조" },
      { id: "contact", label: "수신자 (직급/역할)", type: "text", placeholder: "예: 구매팀 부장, IT기획 팀장", default: "" },
      { id: "meetingNotes", label: "미팅 내용 / 합의 사항", type: "textarea", placeholder: "예: 기존 시스템 유지비 부담에 공감. 보안 인증 여부 질문 받음. 다음 주 실무진 데모 긍정적.", default: "" },
      { id: "nextStep", label: "원하는 다음 단계", type: "text", placeholder: "예: 실무진 포함 2차 미팅 일정 확정", default: "" }
    ],
    template: "당신은 B2B 영업 15년 경력의 수주 전문가입니다.\n「{stage}」 상황의 팔로업 메일을 작성해 주세요.\n\n[영업 상황]\n- 고객사 업종: {industry}\n- 수신자: {contact}\n- 원하는 다음 단계: {nextStep}\n\n[미팅 내용 / 합의 사항]\n{meetingNotes}\n\n[작성 지침]\n1. 이메일 제목 후보 3가지를 먼저 제안해 주세요.\n2. 미팅에서 나온 구체적인 내용을 언급해 \"복붙 메일이 아님\"을 보여 주세요.\n3. 다음 단계는 구체적인 날짜·시간 선택지를 제시해 상대가 답하기 쉽게 해 주세요.\n4. {industry} 업계 담당자에게 익숙한 언어와 관심사(비용, 안정성, 규정 등)를 반영해 주세요.\n5. 스크롤 없이 읽히는 분량으로, 저자세가 아닌 대등한 파트너의 톤으로 써 주세요.\n6. 무응답 재접촉이라면 부담을 주지 않는 새로운 명분(자료, 사례, 변화된 조건)을 담아 주세요.",
    styles: [
      { id: "first", label: "첫 미팅 팔로업", emoji: "🌱", overrides: { stage: "첫 미팅 직후" } },
      { id: "demo", label: "데모 후", emoji: "🖥️", overrides: { stage: "제품 데모/시연 후" } },
      { id: "silent", label: "무응답 재접촉", emoji: "⏰", overrides: { stage: "2주 이상 무응답 (재접촉)" } },
      { id: "lost", label: "실주 후 관계 유지", emoji: "🌉", overrides: { stage: "실주 후 관계 유지" } }
    ]
  },

  {
    id: "coldMail",
    emoji: "❄️",
    title: "첫 접촉 · 콜드 메일",
    description: "콜드 메일, 소개 경유 첫 인사, 링크드인 메시지, 행사 후속",
    fields: [
      { id: "purpose", label: "접촉 목적", type: "select", options: ["첫 접촉 콜드 메일", "소개(추천) 받은 후 첫 메일", "링크드인 첫 메시지", "전시회/세미나 후 연락"], default: "첫 접촉 콜드 메일" },
      { id: "industry", label: "고객사 업종", type: "select", options: ["IT/소프트웨어", "제조", "유통/이커머스", "금융/보험", "의료/제약", "교육", "공공기관", "건설/부동산", "기타"], default: "IT/소프트웨어" },
      { id: "targetRole", label: "타겟 (직급/역할)", type: "text", placeholder: "예: 인사팀장, CTO, 물류 총괄", default: "" },
      { id: "ourProduct", label: "우리 제품 / 서비스", type: "textarea", placeholder: "예: 수출입 서류를 자동으로 처리해 주는 관세 업무 SaaS", default: "" },
      { id: "painPoint", label: "고객의 예상 문제 (Pain Point)", type: "textarea", placeholder: "예: 월말마다 수작업 서류 처리에 3일 소요, 오류 시 과태료 리스크", default: "" }
    ],
    template: "당신은 회신율 높은 콜드 메일로 유명한 B2B 영업 전문가입니다.\n「{purpose}」 메시지를 작성해 주세요.\n\n[영업 상황]\n- 고객사 업종: {industry}\n- 타겟: {targetRole}\n\n[우리 제품 / 서비스]\n{ourProduct}\n\n[고객의 예상 문제]\n{painPoint}\n\n[작성 지침]\n1. 제목(또는 첫 줄) 후보 3가지 — 광고 느낌 없이 열어보게 만드는 문구로 제안해 주세요.\n2. 첫 두 문장 안에 \"왜 지금 당신에게 연락했는지\"가 드러나야 합니다. 제품 소개로 시작하지 마세요.\n3. 같은 업종의 성과 사례가 들어갈 자리를 [사례/수치 삽입]으로 표시해 주세요.\n4. CTA는 부담이 낮은 것 하나만(15분 통화, 자료 회신 등) 제시해 주세요.\n5. 전체 150단어 이내로, 모바일에서 한 화면에 보이게 써 주세요.\n6. 스팸으로 느껴질 표현(무료, 최고, 파격)은 피해 주세요.",
    styles: [
      { id: "cold", label: "정통 콜드 메일", emoji: "❄️", overrides: { purpose: "첫 접촉 콜드 메일" } },
      { id: "referral", label: "소개 경유", emoji: "🤝", overrides: { purpose: "소개(추천) 받은 후 첫 메일" } },
      { id: "linkedin", label: "링크드인", emoji: "💼", overrides: { purpose: "링크드인 첫 메시지" } },
      { id: "expo", label: "행사 후속", emoji: "🎪", overrides: { purpose: "전시회/세미나 후 연락" } }
    ]
  },

  {
    id: "quoteMail",
    emoji: "💰",
    title: "견적 안내 메일",
    description: "신규·수정 견적 발송, 할인 요청 대응, 유효기간 안내",
    fields: [
      { id: "quoteType", label: "견적 상황", type: "select", options: ["신규 견적 발송", "수정 견적 발송", "할인 요청 대응", "견적 유효기간/마감 안내", "가격 인상 안내"], default: "신규 견적 발송" },
      { id: "industry", label: "고객사 업종", type: "select", options: ["IT/소프트웨어", "제조", "유통/이커머스", "금융/보험", "의료/제약", "교육", "공공기관", "건설/부동산", "기타"], default: "제조" },
      { id: "quoteDetail", label: "견적 내용 (품목/금액/조건)", type: "textarea", placeholder: "예: 표준형 라이선스 50인 기준 월 120만원, 셋업비 300만원(1회), 계약 기간 1년", default: "" },
      { id: "negotiable", label: "협상 가능 범위 / 불가 사유", type: "text", placeholder: "예: 연 선결제 시 10% 할인 가능, 셋업비는 조정 불가", default: "" }
    ],
    template: "당신은 가격 협상에 능한 B2B 영업 전문가입니다.\n「{quoteType}」 메일을 작성해 주세요.\n\n[영업 상황]\n- 고객사 업종: {industry}\n- 협상 가능 범위: {negotiable}\n\n[견적 내용]\n{quoteDetail}\n\n[작성 지침]\n1. 금액부터 던지지 말고, 이 견적이 해결하는 고객의 문제와 가치를 두세 줄로 먼저 정리해 주세요.\n2. 견적 조건(유효기간, 포함/불포함 사항, 결제 조건)을 항목으로 명확히 정리해 주세요.\n3. 할인 요청 대응이라면 가격을 깎는 대신 조건(기간, 범위, 결제 방식)을 조정하는 옵션을 제시해 주세요.\n4. 가격 인상 안내라면 인상 사유와 기존 고객 배려안을 함께 제시해 주세요.\n5. 확정되지 않은 금액은 [금액 확인]으로 표시해 주세요.\n6. 다음 단계(회신 기한, 통화 제안)를 명확히 하고 마무리해 주세요.",
    styles: [
      { id: "newQuote", label: "신규 견적", emoji: "📄", overrides: { quoteType: "신규 견적 발송" } },
      { id: "discount", label: "할인 방어", emoji: "🛡️", overrides: { quoteType: "할인 요청 대응" } },
      { id: "deadline", label: "마감 임박", emoji: "⏳", overrides: { quoteType: "견적 유효기간/마감 안내" } },
      { id: "priceUp", label: "가격 인상", emoji: "📈", overrides: { quoteType: "가격 인상 안내" } }
    ]
  },

  {
    id: "objection",
    emoji: "🛡️",
    title: "거절 · 이의 대응",
    description: "\"비싸다\", \"기존 업체 유지\", \"검토 후 연락\" — 거절 유형별 대응",
    fields: [
      { id: "objectionType", label: "거절 유형", type: "select", options: ["가격이 비싸다", "기존 업체를 유지하겠다", "내부 검토 후 연락 주겠다", "지금은 시기가 아니다", "타사와 비교 중이다", "예산이 없다"], default: "가격이 비싸다" },
      { id: "industry", label: "고객사 업종", type: "select", options: ["IT/소프트웨어", "제조", "유통/이커머스", "금융/보험", "의료/제약", "교육", "공공기관", "건설/부동산", "기타"], default: "제조" },
      { id: "ourProduct", label: "우리 제품 / 서비스", type: "textarea", placeholder: "예: 설비 예지보전 솔루션. 도입 시 비계획 정지 30% 감소 실적.", default: "" },
      { id: "context", label: "상황 설명", type: "textarea", placeholder: "예: 견적 전달 후 전화로 '타사보다 20% 비싸다'는 반응. 실무자는 호의적이나 구매팀이 반대.", default: "" },
      { id: "channel", label: "대응 방식", type: "select", options: ["회신 메일", "전화 통화 스크립트", "재방문 미팅 시나리오"], default: "회신 메일" }
    ],
    template: "당신은 거절을 기회로 바꿔 온 B2B 영업 협상 전문가입니다.\n고객의 「{objectionType}」 반응에 대한 {channel}을(를) 작성해 주세요.\n\n[영업 상황]\n- 고객사 업종: {industry}\n\n[우리 제품 / 서비스]\n{ourProduct}\n\n[상황 설명]\n{context}\n\n[작성 지침]\n1. 반박하지 말고 고객의 입장을 먼저 인정하는 문장으로 시작해 주세요.\n2. 거절 이면의 진짜 이유(예산 주체, 비교 기준, 내부 반대자)를 파악할 수 있는 질문 1~2개를 자연스럽게 포함해 주세요.\n3. 가격 이슈라면 가격이 아닌 총비용(TCO)·리스크·기회비용 관점으로 재구성해 주세요.\n4. 당장 결론을 요구하지 말고, 관계를 이어갈 다음 접점(자료, 레퍼런스 방문, 소규모 시범)을 제안해 주세요.\n5. 근거 사례가 들어갈 자리는 [사례/수치 삽입]으로 표시해 주세요.\n6. 전화/미팅이라면 예상되는 고객 반응 2가지와 그다음 대응 멘트까지 준비해 주세요.",
    styles: [
      { id: "price", label: "가격 이슈", emoji: "💸", overrides: { objectionType: "가격이 비싸다" } },
      { id: "incumbent", label: "기존 업체 유지", emoji: "🔒", overrides: { objectionType: "기존 업체를 유지하겠다" } },
      { id: "review", label: "검토 후 연락", emoji: "⏳", overrides: { objectionType: "내부 검토 후 연락 주겠다" } },
      { id: "noBudget", label: "예산 없음", emoji: "📉", overrides: { objectionType: "예산이 없다" } }
    ]
  },

  {
    id: "proposalSummary",
    emoji: "📄",
    title: "제안서 요약",
    description: "긴 제안서를 임원용 1장, 메일용 3줄, 품의 지원용으로 압축",
    fields: [
      { id: "outputType", label: "요약 형태", type: "select", options: ["임원 보고용 1장 요약", "메일 본문용 3줄 요약", "발표 오프닝 킬포인트", "고객사 내부 품의용 요약"], default: "임원 보고용 1장 요약" },
      { id: "industry", label: "고객사 업종", type: "select", options: ["IT/소프트웨어", "제조", "유통/이커머스", "금융/보험", "의료/제약", "교육", "공공기관", "건설/부동산", "기타"], default: "제조" },
      { id: "proposal", label: "제안서 핵심 내용 (붙여넣기)", type: "textarea", placeholder: "제안서의 주요 내용을 붙여넣거나 요약해 주세요 (제안 범위, 금액, 기간, 기대 효과 등)", default: "" },
      { id: "differentiator", label: "핵심 차별점", type: "text", placeholder: "예: 동종 업계 도입 사례 30건, 국내 유일 24시간 기술지원", default: "" }
    ],
    template: "당신은 수주율 높은 제안서를 써 온 B2B 제안 전문가입니다.\n아래 제안 내용을 「{outputType}」(으)로 요약해 주세요.\n\n[영업 상황]\n- 고객사 업종: {industry}\n- 핵심 차별점: {differentiator}\n\n[제안서 핵심 내용]\n{proposal}\n\n[작성 지침]\n1. 이 요약은 우리가 없는 자리에서 고객사 내부를 돌아다니는 문서입니다. 우리가 설명하지 않아도 설득되도록 써 주세요.\n2. 공급자 관점(우리 기능)이 아니라 고객 이익(비용 절감, 리스크 감소, 매출 기여) 중심으로 재구성해 주세요.\n3. 결재권자가 가장 먼저 보는 것: 무엇을, 얼마에, 언제까지, 그래서 우리가 얻는 것 — 이 4가지를 상단에 배치해 주세요.\n4. 수치가 없는 주장에는 [수치 보강 필요]를 표시해 주세요.\n5. {industry} 업종 결재 문화에 맞는 격식과 용어를 사용해 주세요.\n6. 마지막에 고객사 내부에서 나올 만한 반대 의견 2가지와 방어 논리를 덧붙여 주세요.",
    styles: [
      { id: "onePager", label: "임원 1장", emoji: "👔", overrides: { outputType: "임원 보고용 1장 요약" } },
      { id: "threeLine", label: "메일 3줄", emoji: "✉️", overrides: { outputType: "메일 본문용 3줄 요약" } },
      { id: "internal", label: "품의 지원", emoji: "📑", overrides: { outputType: "고객사 내부 품의용 요약" } }
    ]
  },

  {
    id: "closing",
    emoji: "🤝",
    title: "클로징 · 계약 진행",
    description: "클로징 촉구, 계약 조건 정리, 수주 감사, 재계약·업셀",
    fields: [
      { id: "task", label: "작업 유형", type: "select", options: ["클로징 촉구 메일", "계약 조건 정리 메일", "수주 감사 + 온보딩 안내", "재계약 제안", "업셀/크로스셀 제안"], default: "클로징 촉구 메일" },
      { id: "industry", label: "고객사 업종", type: "select", options: ["IT/소프트웨어", "제조", "유통/이커머스", "금융/보험", "의료/제약", "교육", "공공기관", "건설/부동산", "기타"], default: "제조" },
      { id: "dealInfo", label: "거래 내용 / 조건", type: "textarea", placeholder: "예: 연간 계약 4,800만원, 3월 오픈 목표. 고객 내부 품의는 통과, 법무 검토만 남음.", default: "" },
      { id: "deadline", label: "일정 / 마감 요소", type: "text", placeholder: "예: 3월 오픈하려면 1월 말 계약 필요, 프로모션 1월 말 종료", default: "" }
    ],
    template: "당신은 클로징에 강한 B2B 영업 전문가입니다.\n「{task}」을(를) 작성해 주세요.\n\n[영업 상황]\n- 고객사 업종: {industry}\n- 일정/마감 요소: {deadline}\n\n[거래 내용 / 조건]\n{dealInfo}\n\n[작성 지침]\n1. 압박이 아니라 명분을 제시해 주세요 — 고객의 목표 일정에서 역산한 데드라인, 혜택 종료 등 고객 이익의 언어로요.\n2. 계약 조건 정리라면 금액·기간·범위·책임을 항목화해 나중에 분쟁의 소지가 없게 해 주세요.\n3. 남은 절차(법무 검토, 날인, 착수일)를 단계로 명시하고 각 단계의 담당과 예상 소요를 제안해 주세요.\n4. 수주 감사 메일이라면 감사에서 끝내지 말고 온보딩 첫 일정 제안으로 연결해 주세요.\n5. 재계약/업셀이라면 그동안의 사용 성과를 근거로 시작해 주세요 ([성과 데이터 삽입] 표시).\n6. 확정되지 않은 조건은 [조건 확인]으로 표시해 주세요.",
    styles: [
      { id: "push", label: "클로징 푸시", emoji: "🎯", overrides: { task: "클로징 촉구 메일" } },
      { id: "terms", label: "조건 정리", emoji: "📋", overrides: { task: "계약 조건 정리 메일" } },
      { id: "thanks", label: "수주 감사", emoji: "🎉", overrides: { task: "수주 감사 + 온보딩 안내" } },
      { id: "renewal", label: "재계약·업셀", emoji: "🔄", overrides: { task: "재계약 제안" } }
    ]
  },

  {
    id: "salesReport",
    emoji: "📊",
    title: "영업 활동 보고 (사내)",
    description: "미팅 결과 보고, 파이프라인 현황, 수주·실주 보고",
    fields: [
      { id: "reportType", label: "보고 유형", type: "select", options: ["미팅 결과 보고", "주간 파이프라인 보고", "수주 보고", "실주 분석 보고"], default: "미팅 결과 보고" },
      { id: "dealName", label: "딜 / 고객사명", type: "text", placeholder: "예: OO제조 ERP 연동 건", default: "" },
      { id: "content", label: "미팅 / 딜 내용", type: "textarea", placeholder: "예: 실무진 미팅 완료, 반응 긍정적. 구매팀 검토 단계 진입. 경쟁사 1곳과 비교 중. 예상 금액 5천만원.", default: "" },
      { id: "nextAction", label: "다음 액션 / 필요한 지원", type: "text", placeholder: "예: 다음 주 기술 검증 미팅, 개발팀 1명 동행 요청", default: "" }
    ],
    template: "당신은 영업 관리 경험이 풍부한 세일즈 팀장입니다.\n사내 공유용 「{reportType}」를 작성해 주세요.\n\n[딜 정보]\n- 딜/고객사: {dealName}\n- 다음 액션/필요 지원: {nextAction}\n\n[내용]\n{content}\n\n[작성 지침]\n1. 딜 단계(리드/미팅/제안/협상/계약)와 수주 확도(%)를 명시해 주세요. 원문에 없으면 추정치로 제안하고 (추정)을 붙여 주세요.\n2. 상사가 30초 안에 파악할 수 있게 핵심 3줄 요약을 맨 위에 두세요.\n3. 다음 액션은 담당·기한·필요한 지원을 명확히 구분해 주세요.\n4. 실주 분석이라면 남 탓 없이 사실 기반으로 원인을 정리하고, 재도전 조건과 얻은 교훈을 담아 주세요.\n5. 수치(예상 금액, 확도, 일정)가 빠졌다면 [수치 입력]으로 표시해 주세요.",
    styles: [
      { id: "meeting", label: "미팅 보고", emoji: "📝", overrides: { reportType: "미팅 결과 보고" } },
      { id: "pipeline", label: "파이프라인", emoji: "📈", overrides: { reportType: "주간 파이프라인 보고" } },
      { id: "lost", label: "실주 분석", emoji: "🔍", overrides: { reportType: "실주 분석 보고" } }
    ]
  }
];
