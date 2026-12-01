# ATmega128 4시간 벼락치기 마스터 (HBE-MCU-Multi II)

제공된 ATmega128 실습 가이드 및 4개 원본 C 소스 코드를 기반으로 **4시간(240분) 안에 필기(레지스터·원리)와 실기(C 코드 작성)를 완성**할 수 있도록 제작한 정적 학습 웹앱입니다.

별도의 빌드 도구(`npm`, `vite` 등) 없이 순수 HTML/CSS/JS로 구성되어 있어 **GitHub Pages**와 **Vercel** 어디서나 즉시 배포할 수 있습니다.

## 주요 학습 기능

1. **⏱️ 4시간 벼락치기 로드맵 & 타이머**
   - 1교시(Timer0/FND) → 2교시(ADC/CdS) → 3교시(16-Bit PWM/Full Color LED/릴레이) → 4교시(통합 응용/모의고사) 16개 체크포인트와 실시간 4시간 카운트다운 타이머
   - 시험 직전 5분 치트시트(핀 배선표 · 레지스터 매직 넘버 · 5대 함정)
2. **📘 핵심 이론 · 인터랙티브 레지스터 빌더 · 원본 코드 뷰어**
   - `TCCR0`, `TIMSK`, `ADMUX`, `ADCSRA`, `TCCR1A`, `TCCR1B` 비트를 직접 클릭해 16진수/2진수/비트시프트 식과 해독 결과를 즉시 확인
   - 제공된 원본 C 코드 전체(구문 강조 + 원클릭 복사) 및 버전별 차이점(Raw #2 기준 600 vs 웹가이드 기준 500, `0xFD` 주석 오타 주의 등) 정리
3. **🎛️ 가상 보드 시뮬레이터**
   - **Timer0 & 4자리 FND**: 분주비·`TCNT0` 조절 시 14.7456MHz 기준 오버플로우 주기(ms) 실시간 계산 + FND 카운터
   - **Full Color LED**: 공통 애노드(Active-LOW: `0=ON, 1=OFF`) 8색 비트 토글 & 16-Bit 반전 PWM(`RGB_Table`)
   - **최종 통합 실습**: CdS 조도값(0~1023) 슬라이더에 따른 RGB LED · 릴레이 접점 · 미니 팬 실시간 연동
4. **⌨️ 핵심 C 코드 빈칸 드릴 (6종)**
   - 동등한 진법/비트시프트 표현(`0x43`, `0b01000011`, `(1<<REFS0)|0x03`) 자동 정답 인정
5. **📝 실전 모의고사 (28문제) & 암기 플래시카드 (20장)**
   - 단원별 필터, 문제 섞기, 즉시 해설, 오답노트 자동 수집 및 `localStorage` 진행도 저장

## 배포 방법

### 1. GitHub Pages 배포
1. 이 저장소를 GitHub에 푸시합니다.
2. GitHub 저장소 **Settings → Pages**로 이동합니다.
3. **Build and deployment → Source**를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 선택 후 저장합니다.
4. 약 1분 뒤 `https://<GitHub계정>.github.io/i-s/` 주소에서 접속할 수 있습니다. (`.nojekyll` 포함)

### 2. Vercel 배포
1. [Vercel](https://vercel.com)에서 **Add New → Project**를 클릭하고 이 GitHub 저장소를 선택합니다.
2. **Framework Preset**은 `Other` (Build Command 없음, Output Directory 기본값) 그대로 두고 **Deploy**를 클릭합니다.
