const learningTopics = [
  {
    "id": "K01",
    "topic": "성인 수면시간",
    "text": "성인은 보통 하루 7시간 이상 잘 수 있도록 시간을 확보하는 게 좋아요. 필요한 시간은 개인마다 다르고, 낮 동안의 졸림이나 아침에 얼마나 개운한지도 함께 살펴보세요.",
    "source": "국민건강보험공단",
    "title": "수면 부족이 질병을 부른다",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "K02",
    "topic": "수면 부족과 혈압",
    "text": "잠이 부족하면 몸을 긴장 상태로 만드는 교감신경이 활성화돼 혈압 조절에 부담이 될 수 있어요. 수면 부족이 계속되면 고혈압 위험도 높아질 수 있어요.",
    "source": "국민건강보험공단",
    "title": "수면 부족이 질병을 부른다 · 심혈관계 질환",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "K03",
    "topic": "수면 부족과 혈당",
    "text": "인슐린은 혈액 속 포도당이 세포로 들어가는 데 도움을 줘요. 수면 부족이 반복되면 몸이 인슐린에 덜 반응해 혈당을 조절하기 어려워질 수 있어요.",
    "source": "국민건강보험공단",
    "title": "수면 부족이 질병을 부른다 · 당뇨병",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "K04",
    "topic": "수면 부족과 감염 방어",
    "text": "충분한 수면은 면역 기능을 유지하는 데 도움이 돼요. 수면 부족이 이어지면 감기 같은 감염에 취약해질 수 있어요.",
    "source": "국민건강보험공단",
    "title": "수면 부족이 질병을 부른다 · 면역 기능",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "K05",
    "topic": "짧은 수면과 장기적인 뇌 건강",
    "text": "중년기 수면시간을 조사한 장기 추적 연구에서 짧게 자는 사람은 이후 치매 위험이 높게 관찰됐어요. 개인의 치매 위험은 여러 요인의 영향을 받고, 이 연구만으로 수면 부족이 치매를 일으킨다고 단정하기는 어려워요.",
    "source": "국민건강보험공단",
    "title": "수면 부족이 질병을 부른다 · 치매",
    "url": "https://www.nhis.or.kr/magazin/160/html/sub2.html"
  },
  {
    "id": "K06",
    "topic": "침대에서 보는 스마트폰",
    "text": "잠자리에 들기 전에 영상을 끄고, 휴대폰은 침대 밖에 충전해 보세요. 이어서 볼 영상과 알림에서 거리를 두면 정해둔 시각에 잠자리에 들기 쉬워져요.",
    "source": "국립정신건강센터",
    "title": "숙면을 위한 8가지 방법",
    "url": "https://www.ncmh.go.kr/ncmh/board/commonView.do?fno=112&menu_cd=03_01_00_01&no=4703"
  },
  {
    "id": "K07",
    "topic": "오후 커피와 카페인",
    "text": "카페인은 잠들기까지 걸리는 시간과 밤잠에 영향을 줄 수 있어요. 국가정신건강정보포털은 잠자기 4~6시간 전부터 카페인을 피하도록 안내해요. 커피가 당기면 카페인이 없는 보리차나 물로 바꿔 볼 수 있어요.",
    "source": "국립정신건강센터 국가정신건강정보포털",
    "title": "불면증 · 건강한 수면을 위한 지침",
    "url": "https://www.mentalhealth.go.kr/portal/disease/diseaseDetail.do?dissId=31"
  },
  {
    "id": "K08",
    "topic": "걱정과 취침 전 이완",
    "text": "걱정은 종이에 한 줄 적어두고, 조명을 낮춘 뒤 편하게 숨을 쉬어 보세요. 호흡은 힘을 주거나 참기보다 천천히 가다듬고, 잠이 오지 않으면 침대 밖에서 이완해 볼 수 있어요.",
    "source": "국립정신건강센터",
    "title": "숙면을 위한 8가지 방법 · 복식호흡 이완요법",
    "url": "https://www.ncmh.go.kr/ncmh/board/commonView.do?fno=112&menu_cd=03_01_00_01&no=4703"
  },
  {
    "id": "K09",
    "topic": "오늘 밤 소등 시각",
    "text": "내일 일어날 시각을 기준으로 필요한 수면시간과 잠드는 데 걸리는 여유를 두고 소등 시각을 정해 보세요. 소등 전에 휴대폰을 충전하거나 조명을 낮추는 행동을 하나 정해두면 실천하기 쉬워요.",
    "source": "국립정신건강센터",
    "title": "숙면을 위한 8가지 방법 · 생체리듬 유지하기",
    "url": "https://www.ncmh.go.kr/ncmh/board/commonView.do?fno=112&menu_cd=03_01_00_01&no=4703"
  },
  {
    "id": "K10",
    "topic": "주말 몰아자기와 생체리듬",
    "text": "쉬는 날에 충분히 자는 것도 중요하지만, 평일과 주말의 취침·기상 시각이 크게 다르면 수면 리듬을 유지하기 어려울 수 있어요. 평일에도 충분한 수면시간을 확보하고 기상 시각을 비슷하게 유지해 보세요.",
    "source": "국립정신건강센터",
    "title": "숙면을 위한 8가지 방법",
    "url": "https://www.ncmh.go.kr/ncmh/board/commonView.do?fno=112&menu_cd=03_01_00_01&no=4703"
  },
  {
    "id": "K11",
    "topic": "낮잠과 밤잠",
    "text": "피곤할 때 짧은 낮잠이 도움이 될 수 있어요. 낮잠이 필요하면 30분 이내로 짧게 자고, 밤에 잠들기 어렵다면 낮잠을 줄여 보세요.",
    "source": "서울아산병원",
    "title": "낮잠은 수면 건강에 도움이 되나요?",
    "url": "https://academy.amc.seoul.kr/asan/healthtv/video/videoDetail.do?videoId=2342"
  },
  {
    "id": "K12",
    "topic": "음주와 수면의 질",
    "text": "술을 마시면 처음에 졸릴 수 있지만 수면이 얕아지거나 밤중에 깰 수 있어요. 잠을 자기 위해 늦은 밤에 술을 마시는 습관은 피하는 편이 좋아요.",
    "source": "국가정신건강정보포털",
    "title": "불면증 · 수면 위생법",
    "url": "https://www.mentalhealth.go.kr/portal/disease/diseaseDetail.do?dissId=31"
  },
  {
    "id": "K13",
    "topic": "교대근무 후 낮에 자기",
    "text": "낮에 자야 한다면 암막 커튼으로 빛을 차단해 보세요. 휴대폰 알림처럼 잠을 깨울 수 있는 요소도 줄이면 도움이 될 수 있어요.",
    "source": "서울아산병원",
    "title": "밤에 일하고 낮에 잠을 잘 때 효과적인 수면 방법은?",
    "url": "https://www.amc.seoul.kr/asan/healthtv/video/videoDetail.do?videoId=2344"
  },
  {
    "id": "K14",
    "topic": "코골이와 수면무호흡",
    "text": "심한 코골이와 함께 자는 동안 숨이 멎는 모습이 관찰되거나 낮에 심하게 졸리면 의료진과 상담할 수 있어요. 수면다원검사는 자는 동안의 호흡과 산소포화도 등을 확인하는 검사예요.",
    "source": "질병관리청 국가건강정보포털",
    "title": "수면무호흡증",
    "url": "https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6308"
  },
  {
    "id": "K15",
    "topic": "반복되는 불면과 치료",
    "text": "잠들기 어렵거나 자주 깨는 일이 계속되고 낮 생활에도 지장이 있다면 진료를 받아 원인을 살펴볼 수 있어요. 불면증 인지행동치료는 수면에 대한 생각과 습관을 다루는 치료 방법이에요.",
    "source": "국가정신건강정보포털",
    "title": "불면증 · 치료",
    "url": "https://www.mentalhealth.go.kr/portal/disease/diseaseDetail.do?dissId=31"
  }
];
