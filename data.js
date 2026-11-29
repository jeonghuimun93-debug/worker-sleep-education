const records = [
  {
    "id": "E01",
    "kind": "점검",
    "area": "수면시간",
    "text": "하루에 7시간 이상 자나요?",
    "advice": "국민건강보험공단은 성인의 적정 수면시간을 하루 7~8시간으로 안내해요. 필요한 수면시간은 사람마다 다를 수 있어요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E02",
    "kind": "점검",
    "area": "잠들기",
    "text": "나는 누우면 큰 어려움 없이 잠든다.",
    "advice": "잠들기 어려운 일이 반복되면 의료진과 상담하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E03",
    "kind": "점검",
    "area": "밤중에 깨기",
    "text": "나는 자는 중에 여러 번 깨지 않는다.",
    "advice": "밤중에 깬 때를 수면 일지에 적어 보세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E04",
    "kind": "점검",
    "area": "기상 후 상태",
    "text": "나는 아침에 일어나면 개운하다.",
    "advice": "충분히 잤는데도 개운하지 않다면 잠든 시간뿐 아니라 잠을 얼마나 잘 잤는지도 살펴보세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E05",
    "kind": "점검",
    "area": "낮 졸림",
    "text": "나는 낮에 심하게 졸리지 않는다.",
    "advice": "충분히 잤는데도 낮에 졸린 일이 반복되면 의료진과 상담하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E06",
    "kind": "점검",
    "area": "낮 집중력",
    "text": "나는 낮에 집중하는 데 어려움이 없다.",
    "advice": "평소보다 집중하기 어렵다면 밤에 충분히 자고 있는지 살펴보세요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E07",
    "kind": "점검",
    "area": "주말 수면",
    "text": "나는 평일에 부족한 잠을 주말에 몰아서 자는 편이 아니다.",
    "advice": "주말에 평일보다 잠을 더 많이 잔다면 평일 수면시간이 부족한지 돌아보세요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E08",
    "kind": "점검",
    "area": "취침 시간",
    "text": "나는 매일 같은 시간에 잠자리에 든다.",
    "advice": "매일 잠자리에 드는 시간을 일정하게 맞춰 보세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E09",
    "kind": "점검",
    "area": "기상 시간",
    "text": "나는 매일 같은 시간에 일어난다.",
    "advice": "매일 일어나는 시간을 일정하게 맞춰 보세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E10",
    "kind": "점검",
    "area": "침실 소음",
    "text": "내가 잠자는 방은 조용하다.",
    "advice": "잠자는 방을 조용하게 유지하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E11",
    "kind": "점검",
    "area": "침실 환경",
    "text": "내가 잠자는 방은 편안하게 쉴 수 있는 곳이다.",
    "advice": "침실을 편안하게 쉴 수 있는 공간으로 유지하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E12",
    "kind": "점검",
    "area": "침실 온도",
    "text": "내가 잠자는 방은 서늘하다.",
    "advice": "침실 온도를 서늘하게 유지하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E13",
    "kind": "점검",
    "area": "전자기기",
    "text": "나는 잠자리에 들기 최소 30분 전에 스마트폰 등 전자기기를 끈다.",
    "advice": "잠자리에 들기 최소 30분 전에 스마트폰 등 전자기기를 끄세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E14",
    "kind": "점검",
    "area": "취침 전 식사",
    "text": "나는 잠자기 전에 많은 양의 음식을 먹지 않는다.",
    "advice": "잠자기 전에는 한꺼번에 많이 먹는 것을 피하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E15",
    "kind": "점검",
    "area": "취침 전 음주",
    "text": "나는 잠자기 전에 술을 마시지 않는다.",
    "advice": "잠자기 전에는 술을 피하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E16",
    "kind": "점검",
    "area": "카페인",
    "text": "나는 오후와 저녁에 카페인이 든 음료를 피한다.",
    "advice": "오후와 저녁에는 카페인이 든 음료를 피하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E17",
    "kind": "점검",
    "area": "운동",
    "text": "나는 규칙적으로 운동한다.",
    "advice": "규칙적으로 운동하는 습관을 들이세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E18",
    "kind": "점검",
    "area": "식습관",
    "text": "나는 평소 건강한 식습관을 유지한다.",
    "advice": "평소 건강한 식습관을 유지하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E19",
    "kind": "점검",
    "area": "수면 부족 인식",
    "text": "나는 피곤함을 덜 느껴도 잠이 충분했는지 살핀다.",
    "advice": "피곤함만으로 판단하지 말고 실제로 잔 시간과 낮에 집중이 잘 되는지도 살펴보세요.",
    "source": "인사이트, 닥터프렌즈 이준용 전문의 소개 기사",
    "url": "https://www.insight.co.kr/news/564992"
  },
  {
    "id": "E20",
    "kind": "점검",
    "area": "수면 상담",
    "text": "나는 잠자는 데 어려움이 반복되면 의료진과 상담한다.",
    "advice": "잠들기 어렵거나 밤중에 자주 깨는 일이 반복되면 의료진에게 증상을 이야기하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E21",
    "kind": "생활 수칙",
    "area": "규칙적인 수면",
    "text": "잠자리에 드는 시간과 일어나는 시간을 일정하게 유지하면 숙면에 도움이 돼요.",
    "advice": "매일 잠자리에 드는 시간과 일어나는 시간을 일정하게 맞추세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E22",
    "kind": "생활 수칙",
    "area": "취침 전 전자기기",
    "text": "잠자리에 들기 최소 30분 전에는 전자기기를 끄세요.",
    "advice": "스마트폰을 비롯해 잠들기 전에 쓰는 전자기기를 미리 꺼 두세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E23",
    "kind": "생활 수칙",
    "area": "수면 일지",
    "text": "의료진은 수면 문제를 살펴보기 위해 수면 일지 작성을 권할 수 있어요.",
    "advice": "일지를 쓴다면 잠자리에 든 시간, 밤중에 깬 때, 아침에 일어난 시간, 낮잠을 잔 때를 적어 보세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E24",
    "kind": "생활 수칙",
    "area": "반복되는 수면 문제",
    "text": "잠드는 데 어려움이 있거나 자다가 자주 깨는 일이 반복되면 의료진과 상담하세요.",
    "advice": "상담할 때 언제 잠들기 어려운지, 자는 중에 깬 적이 있는지 이야기하세요.",
    "source": "미국 CDC, About Sleep",
    "url": "https://www.cdc.gov/sleep/about/"
  },
  {
    "id": "E25",
    "kind": "알아두기",
    "area": "혈압·심혈관 건강",
    "text": "잠이 오랫동안 부족하면 고혈압과 심근경색·뇌졸중 같은 심혈관질환의 위험이 높아질 수 있어요.",
    "advice": "평소에 충분히 자는지 돌아보세요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E26",
    "kind": "알아두기",
    "area": "혈당·당뇨병",
    "text": "잠이 부족하면 인슐린이 혈당을 낮추는 작용이 약해질 수 있고, 수면 부족이 오래 이어지면 당뇨병 위험이 높아질 수 있어요.",
    "advice": "평소에 충분히 자는지 돌아보세요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E27",
    "kind": "알아두기",
    "area": "식욕·체중",
    "text": "잠이 부족하면 배고픔을 느끼게 하는 호르몬은 늘고 식욕을 억제하는 호르몬은 줄어들 수 있어요. 수면 부족이 오래 이어지면 비만 위험도 높아질 수 있어요.",
    "advice": "평소에 충분히 자는지 돌아보세요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E28",
    "kind": "알아두기",
    "area": "면역·예방접종",
    "text": "오랫동안 잠이 부족하면 감염에 취약해지고 예방접종 효과도 낮아질 수 있어요.",
    "advice": "평소에 충분히 자는지 돌아보세요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E29",
    "kind": "알아두기",
    "area": "뇌 건강",
    "text": "깊이 잠든 동안에는 뇌에서 활동 중 생긴 노폐물을 내보내는 과정이 일어나요.",
    "advice": "수면시간과 함께 아침에 일어났을 때 개운한지도 살펴보세요.",
    "source": "국민건강보험공단 건강iN, 수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "E30",
    "kind": "알아두기",
    "area": "노년층 수면과 치매",
    "text": "EBS 명의는 노년층의 수면장애와 치매의 연관성을 다뤘어요.",
    "advice": "노년층 수면 문제의 사례는 방송 소개 기사에서 확인해 보세요.",
    "source": "위키트리, EBS 명의 제974회 소개 기사",
    "url": "https://www.wikitree.co.kr/articles/1141053"
  },
  {
    "id": "E31",
    "kind": "알아두기",
    "area": "피로감과 집중력",
    "text": "기사에서 소개한 수면 제한 실험에서 참가자들이 느낀 피로감은 며칠 뒤부터 더 심해지지 않았지만, 검사로 측정한 집중력은 계속 떨어졌어요.",
    "advice": "피곤함이 덜해도 충분히 잤는지 살펴보세요.",
    "source": "인사이트, 닥터프렌즈 이준용 전문의 소개 기사",
    "url": "https://www.insight.co.kr/news/564992"
  },
  {
    "id": "E32",
    "kind": "알아두기",
    "area": "생체시계",
    "text": "밤에 스마트폰 화면처럼 인공적인 빛에 노출되면 몸의 생체시계가 영향을 받을 수 있어요.",
    "advice": "밤에 스마트폰 화면을 보는 습관을 돌아보세요.",
    "source": "TED-Ed, 클라우디아 아기레 수업 보충자료",
    "url": "https://ed.ted.com/lessons/what-would-happen-if-you-didn-t-sleep-claudia-aguirre/digdeeper"
  }
];
