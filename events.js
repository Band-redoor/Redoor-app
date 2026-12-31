// REDOOR 일정 데이터
// ticketLinks: 클릭 가능한 예매처 링크 목록
// ticket: 링크를 확인하지 못한 예매처를 텍스트로 표시
// ticketOpen: 티켓 오픈 일시를 텍스트로 표시
// yearly: true인 일정은 매년 자동 반복
// ANNIVERSARY + startYear는 "데뷔 0주년, 1주년..."으로 자동 계산

const REDOOR_EVENTS = [
  {
    date: "2021-01-09",
    type: "ANNIVERSARY",
    title: "리도어 데뷔",
    yearly: true,
    startYear: 2021,
    time: "",
    location: ""
  },
  {
    date: "2026-01-01",
    type: "BIRTHDAY",
    title: "이등대 생일",
    time: "",
    location: "",
    yearly: true
  },
  {
    date: "2026-04-17",
    type: "BIRTHDAY",
    title: "박세웅 생일",
    time: "",
    location: "",
    yearly: true
  },
  {
    date: "2026-05-12",
    type: "BIRTHDAY",
    title: "최승현 생일",
    time: "",
    location: "",
    yearly: true
  },
  {
    date: "2026-07-17",
    type: "FESTIVAL",
    title: "Road to BU-ROCK Fukuoka",
    time: "18:30",
    location: "후쿠오카 DRUM LOGOS",
    ticketLinks: [
      {
        name: "MAHOCAST",
        url: "https://www.mahocast.com/at/live/1841/12603"
      }
    ]
  },
  {
    date: "2026-07-19",
    type: "FESTIVAL",
    title: "SOUNDBERRY FESTA' 26",
    setlist: ["청우","우리 아픈 이야기","사랑의 미학","세상:소음","욕망주사기","아직도 사랑하면 안 되는 건가요","영원은 그렇듯","Feathers"],
    time: "17:50 ~ 18:40",
    location: "KINTEX 제2전시장 Hall 9",
    ticketLinks: [
      {
        name: "NOL 티켓",
        url: "https://tickets.interpark.com/goods/26006193"
      },
      {
        name: "티켓링크",
        url: "https://www.ticketlink.co.kr/product/62890"
      },
      {
        name: "YES24",
        url: "https://ticket.yes24.com/Perf/58384"
      },
      {
        name: "29CM",
        url: "https://www.29cm.co.kr/products/3973838"
      },
      {
        name: "무신사",
        url: "https://www.musinsa.com/products/6431648"
      },
      {
        name: "STAYG",
        url: "https://www.stayg.tv/channel/onsite/detail/10763"
      }
    ]
  },
  {
    date: "2026-07-26",
    type: "LIVE",
    title: "Billboard Live TAIPEI (1st Show)",
    setlist: ["21가지의 월세계","검은 하늘 아래","흑백동화","0g 愛鐘","어쩌겠어요 내 맘이 그렇다는데 (재즈 ver.)","사랑의 미학","욕망주사기","세상:소음","내 방안은 푸른 바다","영원은 그렇듯","Feathers"],
    time: "16:00",
    kstTime: "17:00",
    location: "Billboard Live TAIPEI",
    ticketLinks: [
      {
        name: "Billboard Live",
        url: "https://www.billboardlivetaipei.tw/tw/events/redoor2026"
      }
    ]
  },
  {
    date: "2026-07-26",
    type: "LIVE",
    title: "Billboard Live TAIPEI (2nd Show)",
    setlist: ["snow8","Dear Freddy","청우","+","ron","우리 아픈 이야기","세상:소음","욕망주사기","아직도 사랑하면 안 되는 건가요","영원은 그렇듯","Feathers","서울대입구역","어쩌겠어요 내 맘이 그렇다는데 (재즈 ver.)","사랑의 미학","욕망주사기"],
    time: "19:00",
    kstTime: "20:00",
    location: "Billboard Live TAIPEI",
    ticketLinks: [
      {
        name: "Billboard Live",
        url: "https://www.billboardlivetaipei.tw/tw/events/redoor2026"
      }
    ]
  },
  {
    date: "2026-07-31",
    type: "RELEASE",
    title: "[SINGLE] Feathers Release",
    time: "18:00",
    location: ""
  },
  {
    date: "2026-08-02",
    type: "FESTIVAL",
    title: "2026 Incheon Pentaport Rock Festival",
    setlist: ["Feathers","Dear Freddy","사랑의 미학","세상:소음","욕망주사기","아직도 사랑하면 안 되는 건가요","영원은 그렇듯"],
    time: "15:50 ~ 16:30",
    location: "송도달빛축제공원",
    ticketLinks: [
      {
        name: "NOL 티켓",
        url: "https://tickets.interpark.com/goods/26006159"
      },
      {
        name: "YES24",
        url: "https://ticket.yes24.com/Perf/58497"
      },
      {
        name: "엔티켓(인천 할인)",
        url: "https://ticket2.enticket.com:469/rsvc/rsv_pm_detail.html?pfmIng=1&p_idx=4242"
      },
      {
        name: "NOL WORLD",
        url: "https://world.nol.com/en/ticket/places/26000456/products/26006159"
      },
      {
        name: "eplus",
        url: "https://eplus.jp/sf/detail/4552510001"
      }
    ],
    ticket: "KB Pay, MODERN SKY, Trip.com"
  },
  {
    date: "2026-08-15",
    type: "FESTIVAL",
    title: "2026 Jeonju Ultimate Music Festival",
    setlist: ["허수아비","Dear Freddy","사랑의 미학","Feathers","세상:소음","욕망주사기","아직도 사랑하면 안 되는 건가요","우리 아픈 이야기","영원은 그렇듯"],
    time: "19:00 - 19:50",
    location: "전주대학교 인조잔디구장",
    ticketLinks: [
      {
        name: "YES24",
        url: "https://ticket.yes24.com/Perf/58283"
      }
    ]
  },
  {
    date: "2026-08-26",
    type: "BIRTHDAY",
    title: "주상욱 생일",
    time: "",
    location: "",
    yearly: true
  },
   {
    date: "2026-09-04",
    type: "FESTIVAL",
    title: "MU:CON 2026 SHOWCASE",
    setlist: ["사랑의 미학","영원은 그렇듯","Feathers","우리 아픈 이야기","욕망주사기"],
    time: "20:00~21:00",
    location: "용산어린이정원",
    ticketLinks: [
      {
        name: "YES24",
        url: "https://ticket.yes24.com/Perf/59776"
      }
    ]
  },
  {
    date: "2026-09-06",
    type: "FESTIVAL",
    title: "MADLY MEDLEY 2026",
    setlist: ["사랑의 미학","세상:소음","욕망주사기","아직도 사랑하면 안 되는 건가요","우리 아픈 이야기","영원은 그렇듯","Feathers"],
    time: "13:30~14:10",
    location: "문화비축기지",
    ticketLinks: [
      {
        name: "NOL 티켓",
        url: "https://tickets.interpark.com/goods/26009656"
      },
      {
        name: "멜론티켓",
        url: "https://ticket.melon.com/performance/index.htm?prodId=213522"
      },
      {
        name: "카카오톡 선물하기",
        url: "https://gift.kakao.com/brand/20014"
      }
    ],
    ticket: "Trip Events"
  },
  {
    date: "2026-09-11",
    type: "FESTIVAL",
    title: "2026 KAIST ART AND MUSIC FESTIVAL",
    setlist: ["Feathers","세상:소음","사랑의 미학","욕망주사기","영원은 그렇듯"],
    time: "20:10~20:50",
    location: "KAIST 캠퍼스"
  },
  {
    date: "2026-09-12",
    type: "RADIO",
    title: "MBC FM4U 〈스포왕 고영배〉",
    time: "22:00~24:00",
    location: "MBC FM4U"
  },
  {
    date: "2026-09-14",
    type: "FESTIVAL",
    title: "MASTERPEACE : WONDERLAND",
    setlist: ["Feathers","세상:소음","사랑의 미학","욕망주사기","영원은 그렇듯"],
    time: "추후 공개",
    location: "경희대학교 서울캠퍼스"
  },
  {
    date: "2026-09-18",
    type: "FESTIVAL",
    title: "2026 비룡제",
    setlist: ["사랑의 미학","세상:소음","Feathers","욕망주사기","영원은 그렇듯"],
    time: "20:00~ ",
    location: "인하대학교 대운동장"
  },
  {
    date: "2026-09-26",
    type: "LIVE",
    title: "2026 Redoor 단독콘서트 <Memory>",
    setlist: ["추락메이트","고요함 속에 울음은","0g 愛鐘","청우","+","ron","우리 아픈 이야기","21가지의 월세계","검은 하늘 아래","Feathers","아게하","버릇","Dear Freddy","사랑의 미학","세상:소음","욕망주사기","흉터","서울대입구역","내 방안은 푸른 바다","아직도 사랑하면 안 되는 건가요","작은세계","영원은 그렇듯"],
    time: "18:00",
    location: "올림픽공원 올림픽홀",
    ticketOpen: "2026. 08. 28. (금) 20:00",
    ticket: "NOL 티켓"
  },
  {
    date: "2026-09-16",
    type: "RELEASE",
    title: "[4TH EP] Memory Release",
    time: "18:00",
    location: ""
 },
  {
    date: "2026-09-27",
    type: "LIVE",
    title: "2026 Redoor 단독콘서트 <Memory>",
    setlist: ["추락메이트","고요함 속에 울음은","0g 愛鐘","청우","+","ron","우리 아픈 이야기","21가지의 월세계","검은 하늘 아래","Feathers","아게하","버릇","Dear Freddy","사랑의 미학","세상:소음","욕망주사기","흉터","서울대입구역","내 방안은 푸른 바다","아직도 사랑하면 안 되는 건가요","작은세계","허수아비","영원은 그렇듯"],
    time: "17:00",
    location: "올림픽공원 올림픽홀",
    ticketOpen: "2026. 08. 28. (금) 20:00",
    ticket: "NOL 티켓"
  },
  {
    date: "2026-09-30",
    type: "FESTIVAL",
    title: "2026학년도 백양체전 [ENCORE]",
    setlist: ["아게하","버릇","사랑의 미학","세상:소음","욕망주사기","영원은 그렇듯"],
    time: "20:30~",
    location: "강남대학교"
  },
  {
    date: "2026-10-01",
    type: "FESTIVAL",
    title: "2026 애국한양응원제 : 오름",
    setlist: ["아게하","버릇","사랑의 미학","세상:소음","욕망주사기","영원은 그렇듯"],
    time: "20:00~",
    location: "한양대학교 서울캠퍼스 노천극장",
  },
  {
    date: "2026-10-02",
    type: "FESTIVAL",
    title: "2026 부산국제록페스티벌",
    setlist: ["사랑의 미학","버릇","아게하","세상:소음","욕망주사기","영원은 그렇듯"],
    time: "13:30~14:00",
    location: "삼락생태공원 GREEN stage",
    ticketLinks: [
      {
        name: "YES24",
        url: "https://m.ticket.yes24.com/Perf/58933"
      }
    ]
  },
  {
    date: "2026-10-08",
    type: "FESTIVAL",
    title: "한국외국어대학교 QUINQUATRIA : Twilight",
    setlist: ["아게하","버릇","사랑의 미학","Feathers","욕망주사기","영원은 그렇듯"],
    time: "추후 공개",
    location: "한국외국어대학교 서울캠퍼스"
  },
  {
    date: "2026-10-17",
    type: "FESTIVAL",
    title: "GRAND MINT FESTIVAL 2026",
    setlist: ["추락메이트","Feathers","아게하","버릇","Dear Freddy","사랑의 미학","세상:소음","욕망주사기","내 방안은 푸른 바다","영원은 그렇듯"],
    time: "18:30~19:30",
    location: "올림픽공원 KSPO DOME",
    ticketLinks: [
      {
        name: "NOL 티켓",
        url: "https://tickets.interpark.com/goods/26010721"
      },
      {
        name: "YES24",
        url: "https://ticket.yes24.com/Perf/59339"
      },
      {
        name: "NAVER",
        url: "https://booking.naver.com/booking/12/bizes/1702892"
      }
    ]
  },
    {
    date: "2026-10-24",
    type: "FESTIVAL",
    title: "2026 대덕대청호물결축제",
    setlist: ["아직도 사랑하면 안 되는 건가요","사랑의 미학","Feathers","청우","아게하","버릇","욕망주사기","미발매곡","영원은 그렇듯"],
    time: "19:30~20:30",
    location: "대청공원 동편광장"
  },
  {
  date: "2026-10-27",
  type: "FESTIVAL",
  title: "상지대학교 가을 축제 [낭만동화]",
    setlist: ["사랑의 미학","Feathers","아게하","버릇","욕망주사기","영원은 그렇듯","세상:소음"],
  time: "21:30~",
  location: "상지대학교 소운동장"
},
  {
  date: "2026-11-24",
  type: "FESTIVAL",
  title: "2026 광운대학교 EPILOGUE",
    setlist: ["사랑의 미학","Feathers","아게하","버릇","욕망주사기","영원은 그렇듯"],
  time: "17:40~18:40",
  location: "광운대학교"
},
    {
  date: "2026-12-06",
  type: "LIVE",
  title: "MINT FESTA vol.89",
    setlist: ["snow8","아게하","사랑의 미학","버릇","Feathers","세상:소음","욕망주사기","아직도 사랑하면 안 되는 건가요","영원은 그렇듯"],
  time: "17:00",
  location: "KT&G 상상마당 홍대 라이브홀",
  ticketOpen: "2026. 10. 08. (목) 18:00",
  ticketLinks: [
    {
      name: "NOL",
      url: "https://nol.yanolja.com/ticket/products/26014245"
    }
  ]
},
  {
  date: "2026-12-12",
  type: "LIVE",
  title: "2026 Awesome Stage Special Concert : Redoor",
    setlist: ["흑백동화","21가지의 월세계","검은 하늘 아래","추락메이트","Feathers","snow8","+","ron","아게하","작은세계","어쩌겠어요 내 맘이 그렇다는데","버릇","사랑의 미학","세상:소음","욕망주사기","내 방안은 푸른 바다","아직도 사랑하면 안 되는 건가요","영원은 그렇듯","서울대입구역"],
  time: "18:00",
  location: "KBS아레나",
  ticketOpen: "2026. 10. 14. (수) 20:00",
  ticketLinks: [
  {
    name: "티켓링크",
    url: "https://www.ticketlink.co.kr/product/66181"
  }
]
},
{
  date: "2026-12-13",
  type: "LIVE",
  title: "2026 Awesome Stage Special Concert : Redoor",
    setlist: ["흑백동화","21가지의 월세계","검은 하늘 아래","추락메이트","Feathers","snow8","+","ron","아게하","작은세계","어쩌겠어요 내 맘이 그렇다는데","버릇","사랑의 미학","세상:소음","욕망주사기","내 방안은 푸른 바다","아직도 사랑하면 안 되는 건가요","영원은 그렇듯","서울대입구역"],
  time: "17:00",
  location: "KBS아레나",
  ticketOpen: "2026. 10. 14. (수) 20:00",
  ticketLinks: [
  {
    name: "티켓링크",
    url: "https://www.ticketlink.co.kr/product/66181"
  }
]
},
{
  date: "2026-12-27",
  type: "FESTIVAL",
  title: "제물포 팝업 캠퍼스",
  setlist: ["아게하","우리 아픈 이야기","Feathers","사랑의 미학","욕망주사기","영원은 그렇듯","snow8"],
  time: "18:00~18:30",
  pushHold: true,
  location: "인천 상상플랫폼",
  pushAnnounced: true
},
  {
  date: "2026-12-31",
  type: "FESTIVAL",
  title: "COUNTDOWN FANTASY 2026-2027",
  setlist: ["아게하","추락메이트","Feathers","사랑의 미학","세상:소음","욕망주사기","서울대입구역","아직도 사랑하면 안 되는 건가요","영원은 그렇듯"],
  time: "20:20~21:10",
  location: "킨텍스 제2전시장 8홀 (VIVID PLANET 27)",
 ticketLinks: [
  {
    name: "NOL",
    url: "https://nol.yanolja.com/ticket/products/26014568"
  },
  {
    name: "YES24",
    url: "https://ticket.yes24.com/Perf/60590"
  },
  {
    name: "네이버 예약",
    url: "https://booking.naver.com/booking/12/bizes/1754451/items/8124828"
  },
  {
    name: "2TM",
    url: "https://www.2tm.co.kr/ticket/10888"
  }
]
},
{
  date: "2027-01-16",
  type: "LIVE",
  title: "2027 First Track #1 [ Redoor ]",
  notificationKey: "FIRST TRACK (REDOOR)",
  time: "14:00~15:40",
  location: "부산 벡스코 오디토리움",
  ticketOpen: "2026. 12. 17. (목) 19:00",
  ticketLinks: [
    {
      name: "티켓링크",
      url: "https://www.ticketlink.co.kr/help/notice/66763"
    }
  ],
  pushAnnounced: true
},
{
  date: "2027-01-17",
  type: "LIVE",
  title: "2027 First Track #1 [ Redoor & N.Flying ]",
  notificationKey: "FIRST TRACK (REDOOR · N.Flying)",
  time: "13:30~14:40",
  location: "부산 벡스코 오디토리움",
  ticketOpen: "2026. 12. 17. (목) 20:00",
  ticketLinks: [
    {
      name: "티켓링크",
      url: "https://www.ticketlink.co.kr/help/notice/66765"
    }
  ],
  pushAnnounced: true
},
{
  date: "2027-01-30",
  type: "FESTIVAL",
  title: "2027 FIRST MUSIC STATION",
  time: "추후공개",
  location: "킨텍스",
  ticketLinks: [
    {
      name: "NOL",
      url: "https://nol.yanolja.com/ticket/products/26016908"
    }
  ]
},
];
