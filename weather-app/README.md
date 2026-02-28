# ☀️ 날씨 웹앱 (Weather App)

React 로 만든 실시간 날씨 웹앱입니다.

## 🚀 주요 기능

- **현재 위치 기반 날씨**: 자동 위치 검색으로 즉시 날씨 표시
- **도시 검색**: 전 세계 도시명 검색 지원
- **실시간 데이터**: OpenWeatherMap API 연동
- **반응형 UI**: 모바일, 태블릿, PC 모두 최적화
- **수익화 준비**: 프리미엄 배너 + 광고 영역 포함

## 📦 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. API 키 설정
`src/api/weather.js` 파일에서 `YOUR_API_KEY_HERE` 를 OpenWeatherMap 에서 발급받은 API 키로 교체하세요.

- API 키 발급: https://openweathermap.org/api

### 3. 개발 서버 실행
```bash
npm start
```

브라우저에서 `http://localhost:3000` 으로 접속하세요.

## 🛠️ 기술 스택

- **Frontend**: React 18
- **UI 라이브러리**: Material-UI (MUI)
- **HTTP 클라이언트**: Axios
- **날씨 API**: OpenWeatherMap

## 📁 프로젝트 구조

```
weather-app/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   └── weather.js      # API 연동
│   ├── components/
│   │   └── WeatherCard.js  # 날씨 카드 UI
│   ├── App.js              # 메인 앱
│   ├── App.css             # 스타일
│   └── index.js            # 진입점
└── package.json
```

## 💰 수익화 전략

1. **Google AdSense**: 하단 광고 영역에 배너 광고
2. **프리미엄 구독**: 월 $1.99 로 고급 기능 제공
   - 시간별/주간 예보
   - 날씨 알림
   - 광고 제거

## 📝 다음 단계 (TODO)

- [ ] 시간별 예보 기능 추가
- [ ] 주간 예보 기능 추가
- [ ] 즐겨찾기 지역 저장
- [ ] 다크 모드 지원
- [ ] PWA 로 제작 (오프라인 지원)

## 📄 라이선스

MIT

---

만든 사람: AI Assistant 🤖
