// ATmega128 4시간 벼락치기 마스터 — 전체 커리큘럼, 소스코드, 레지스터, 드릴, 퀴즈 데이터

window.APP_DATA = {
  hours: [
    {
      id: "hour1",
      hourNum: 1,
      timeRange: "0:00 ~ 1:00",
      title: "8-Bit 타이머/카운터 & 4자리 FND",
      moduleId: "timer8",
      color: "blue",
      goal: "TCCR0·TCNT0·OCR0·TIMSK 레지스터와 1ms 타이머 인터럽트 원리 완전 이해",
      tasks: [
        { id: "h1_1", text: "8-Bit 타이머 개요 (0~255 카운트, Timer 0 / Timer 2) 이해", mins: 10 },
        { id: "h1_2", text: "TCNT0 · OCR0 역할과 TCCR0 비트 배열(WGM00=6, WGM01=3 주의!) 암기", mins: 15 },
        { id: "h1_3", text: "Timer 0 분주비(CS02~00: 1/8/32/64/128/256/1024) 및 TCNT0=242 계산 이해", mins: 15 },
        { id: "h1_4", text: "TIMSK(TOIE0/OCIE0) + ISR(TIMER0_OVF_vect) + FND 동적 구동 코드 드릴", mins: 20 }
      ]
    },
    {
      id: "hour2",
      hourNum: 2,
      timeRange: "1:00 ~ 2:00",
      title: "ADC & CdS 조도센서 (PF3 / ADC3)",
      moduleId: "cds",
      color: "emerald",
      goal: "10비트 ADCW 매크로, ADMUX 3가지 표현식, ADCSRA 설정 및 |= 함정 마스터",
      tasks: [
        { id: "h2_1", text: "10비트 ADC(0~1023)와 ADCW 매크로 개념, DDRF/PORTF 초기화 정리", mins: 10 },
        { id: "h2_2", text: "ADMUX 비트 구조(REFS1:0, ADLAR, MUX4:0)와 3가지 동일 표현식 암기", mins: 15 },
        { id: "h2_3", text: "ADCSRA 비트(ADEN, ADSC, ADFR, ADIF, ADIE, ADPS2~0=011 8분주) 완전 암기", mins: 15 },
        { id: "h2_4", text: "ISR(ADC_vect) 내 ADCSRA |= (1<<ADSC) 재시작 이유와 |= 연산자 함정 드릴", mins: 20 }
      ]
    },
    {
      id: "hour3",
      hourNum: 3,
      timeRange: "2:00 ~ 3:00",
      title: "16-Bit PWM · Full Color LED · 릴레이",
      moduleId: "led16",
      color: "purple",
      goal: "공통 애노드(Active-LOW) 8색 제어, TCCR1A=0xFD 반전 PWM, 릴레이 7대 특징 암기",
      tasks: [
        { id: "h3_1", text: "공통 애노드(0=ON, 1=OFF) 원리와 full_color_led.c 8색 PORTB 비트표 암기", mins: 15 },
        { id: "h3_2", text: "TCCR1A=0xFD(COM1A/B/C=11 반전 모드, WGM10=1) & TCCR1B=0x02(8분주) 이해", mins: 15 },
        { id: "h3_3", text: "Timer 0 vs Timer 1 분주비 표 차이 비교 및 OCR1AL/BL/CL RGB 제어 시뮬레이션", mins: 15 },
        { id: "h3_4", text: "릴레이 전자식 스위치 동작 원리 + 주요 특징 7가지(3~17ms, 아크, 채터링) 암기", mins: 15 }
      ]
    },
    {
      id: "hour4",
      hourNum: 4,
      timeRange: "3:00 ~ 4:00",
      title: "최종 통합 코드 백지 암기 & 실전 퀴즈",
      moduleId: "relay",
      color: "amber",
      goal: "CdS + Full Color LED + Mini Fan 통합 코드 백지 작성 & 28문제 90점 이상 달성",
      tasks: [
        { id: "h4_1", text: "핀 배선 총정리 (PB0=Fan, PB5=R, PB6=G, PB7=B, PF3=CdS) 완벽 암기", mins: 10 },
        { id: "h4_2", text: "통합 코드 2종(raw main.c 기준 600 vs 웹가이드 기준 500) 차이점 비교", mins: 10 },
        { id: "h4_3", text: "코드 빈칸 채우기 드릴 6개 전 구간 100% 통과", mins: 20 },
        { id: "h4_4", text: "실전 모의고사 28문제 풀이 + 오답노트 & 플래시카드 최종 점검", mins: 20 }
      ]
    }
  ],

  cheatSheet: [
    {
      title: "핵심 핀 배선표 (HBE-MCU-Multi II)",
      color: "cyan",
      items: [
        "PB0 → Mini Fan (릴레이 출력: 0x01 ON / 0x00 OFF)",
        "PB5 (OC1A) → Full Color LED Red (OCR1AL / OCR1A)",
        "PB6 (OC1B) → Full Color LED Green (OCR1BL / OCR1B)",
        "PB7 (OC1C) → Full Color LED Blue (OCR1CL / OCR1C)",
        "PF3 (ADC3) → CdS 조도센서 아날로그 입력 (MUX = 0x03)",
        "PORTA → 4자리 FND 세그먼트 데이터 / PORTC(0~3) → 자릿수 선택(0=ON)"
      ]
    },
    {
      title: "시험 단골 레지스터 매직 넘버",
      color: "purple",
      items: [
        "F_CPU = 14745600UL (14.7456 MHz 내부/크리스탈 기준)",
        "ADMUX = 0b01000011 = 0x43 = (1<<REFS0) | 0x03 (AVCC + ADC3)",
        "ADCSRA = (1<<ADEN)|(1<<ADIE)|(1<<ADPS1)|(1<<ADPS0) (= 0x8B, 8분주)",
        "TCCR1A = 0xFD = 0b11111101 (COM1A/B/C=11 반전PWM, WGM10=1)",
        "TCCR1B = 0x02 = 0b00000010 (CS11=1 → 8분주)",
        "TCCR0 = (1<<CS02)|(1<<CS01)|(1<<CS00) (= 0x07, Normal + 1024분주)"
      ]
    },
    {
      title: "절대 틀리면 안 되는 5대 함정",
      color: "amber",
      items: [
        "ADCSRA |= (1<<ADSC); 에서 반드시 '|=' 사용! '=' 쓰면 ADEN/ADIE/ADPS 덮어씀",
        "ISR(ADC_vect) 내부에서 ADCSRA |= (1<<ADSC); 안 넣으면 1회 변환 후 멈춤",
        "Full Color LED는 공통 애노드(Active-LOW): 디지털 0=ON, 1=OFF → PWM은 반전(11) 사용",
        "Timer0 분주비는 32, 128 존재(111=1024) / Timer1은 32, 128 없음(101=1024)",
        "인터럽트 공유 변수는 반드시 volatile 선언 + main에서 sei(); 호출 필수!"
      ]
    }
  ],

  registers: {
    TCCR0: {
      name: "TCCR0",
      subtitle: "8-Bit Timer/Counter 0 제어 레지스터",
      module: "timer8",
      defaultVal: 0x07,
      bits: [
        { bit: 7, name: "FOC0", desc: "강제 출력 비교 (보통 0)" },
        { bit: 6, name: "WGM00", desc: "파형 모드 하위 비트 (Bit 6 위치 주의!)" },
        { bit: 5, name: "COM01", desc: "출력 비교 핀 동작 모드 상위" },
        { bit: 4, name: "COM00", desc: "출력 비교 핀 동작 모드 하위" },
        { bit: 3, name: "WGM01", desc: "파형 모드 상위 비트 (Bit 3 위치 주의!)" },
        { bit: 2, name: "CS02", desc: "분주비 선택 Bit 2" },
        { bit: 1, name: "CS01", desc: "분주비 선택 Bit 1" },
        { bit: 0, name: "CS00", desc: "분주비 선택 Bit 0" }
      ],
      decode: (val) => {
        const wgm = (((val >> 3) & 1) << 1) | ((val >> 6) & 1);
        const wgmNames = ["Normal (0~255)", "Phase Correct PWM", "CTC (OCR0 일치 시 초기화)", "Fast PWM"];
        const cs = val & 0x07;
        const csNames = ["정지 (Clock Off)", "1분주 (분주 없음)", "8분주", "32분주", "64분주", "128분주", "256분주", "1024분주"];
        return `파형 모드(WGM01:00 = ${wgm.toString(2).padStart(2,"0")}): ${wgmNames[wgm]} | 분주비(CS02:00 = ${cs.toString(2).padStart(3,"0")}): ${csNames[cs]}`;
      }
    },
    TIMSK: {
      name: "TIMSK",
      subtitle: "Timer/Counter 인터럽트 마스크 레지스터",
      module: "timer8",
      defaultVal: 0x01,
      bits: [
        { bit: 7, name: "OCIE2", desc: "Timer 2 비교일치 인터럽트" },
        { bit: 6, name: "TOIE2", desc: "Timer 2 오버플로우 인터럽트" },
        { bit: 5, name: "TICIE1", desc: "Timer 1 입력캡처 인터럽트" },
        { bit: 4, name: "OCIE1A", desc: "Timer 1A 비교일치 인터럽트" },
        { bit: 3, name: "OCIE1B", desc: "Timer 1B 비교일치 인터럽트" },
        { bit: 2, name: "TOIE1", desc: "Timer 1 오버플로우 인터럽트" },
        { bit: 1, name: "OCIE0", desc: "Timer 0 비교일치(TCNT0==OCR0) 인터럽트 허용" },
        { bit: 0, name: "TOIE0", desc: "Timer 0 오버플로우(255→0) 인터럽트 허용" }
      ],
      decode: (val) => {
        const active = [];
        const names = ["TOIE0", "OCIE0", "TOIE1", "OCIE1B", "OCIE1A", "TICIE1", "TOIE2", "OCIE2"];
        for (let i = 0; i < 8; i++) if ((val >> i) & 1) active.push(names[i]);
        return active.length ? `활성화된 인터럽트: ${active.join(", ")}` : "활성화된 타이머 인터럽트 없음";
      }
    },
    ADMUX: {
      name: "ADMUX",
      subtitle: "ADC 멀티플렉서 선택 레지스터 (기준전압 · 정렬 · 입력 채널)",
      module: "cds",
      defaultVal: 0x43,
      bits: [
        { bit: 7, name: "REFS1", desc: "기준전압 선택 상위" },
        { bit: 6, name: "REFS0", desc: "기준전압 선택 하위 (01=AVCC 5V)" },
        { bit: 5, name: "ADLAR", desc: "정렬 방식 (0=오른쪽 정렬, 1=왼쪽 정렬)" },
        { bit: 4, name: "MUX4", desc: "채널 선택 Bit 4" },
        { bit: 3, name: "MUX3", desc: "채널 선택 Bit 3" },
        { bit: 2, name: "MUX2", desc: "채널 선택 Bit 2" },
        { bit: 1, name: "MUX1", desc: "채널 선택 Bit 1" },
        { bit: 0, name: "MUX0", desc: "채널 선택 Bit 0" }
      ],
      decode: (val) => {
        const refs = (val >> 6) & 3;
        const refsMap = ["외부 AREF 핀", "AVCC (보통 5V)", "예약됨(사용 불가)", "내부 2.56V 기준전압"];
        const adlar = (val >> 5) & 1 ? "왼쪽 정렬(ADLAR=1)" : "오른쪽 정렬(ADLAR=0)";
        const mux = val & 0x1F;
        const ch = mux <= 7 ? `ADC${mux} (PF${mux}${mux === 3 ? " · CdS 조도센서" : ""})` : `차동/특수 채널 (MUX=${mux})`;
        return `기준전압: ${refsMap[refs]} | ${adlar} | 입력: ${ch}`;
      }
    },
    ADCSRA: {
      name: "ADCSRA",
      subtitle: "ADC 제어 및 상태 레지스터 A",
      module: "cds",
      defaultVal: 0x8B,
      bits: [
        { bit: 7, name: "ADEN", desc: "ADC 모듈 활성화 (1=ON)" },
        { bit: 6, name: "ADSC", desc: "변환 시작 (1=시작, 단일변환 완료시 자동 0)" },
        { bit: 5, name: "ADFR", desc: "0=단일 변환 / 1=프리러닝 연속 변환" },
        { bit: 4, name: "ADIF", desc: "ADC 인터럽트 플래그 (완료 시 자동 1)" },
        { bit: 3, name: "ADIE", desc: "ADC 인터럽트 허용 (1=ISR(ADC_vect) 실행)" },
        { bit: 2, name: "ADPS2", desc: "ADC 클럭 분주비 Bit 2" },
        { bit: 1, name: "ADPS1", desc: "ADC 클럭 분주비 Bit 1" },
        { bit: 0, name: "ADPS0", desc: "ADC 클럭 분주비 Bit 0" }
      ],
      decode: (val) => {
        const aden = (val >> 7) & 1 ? "ADC ON" : "ADC OFF";
        const adsc = (val >> 6) & 1 ? "변환 시작!" : "대기";
        const mode = (val >> 5) & 1 ? "프리러닝" : "단일변환";
        const adie = (val >> 3) & 1 ? "인터럽트 허용" : "인터럽트 끔";
        const ps = [2, 2, 4, 8, 16, 32, 64, 128][val & 7];
        return `${aden} | ${adsc} | ${mode} | ${adie} | 분주비: ${ps}분주`;
      }
    },
    TCCR1A: {
      name: "TCCR1A",
      subtitle: "16-Bit Timer/Counter 1 제어 레지스터 A (PWM 3채널 출력)",
      module: "led16",
      defaultVal: 0xFD,
      bits: [
        { bit: 7, name: "COM1A1", desc: "OC1A(PB5=R) 출력 모드 상위 (11=반전)" },
        { bit: 6, name: "COM1A0", desc: "OC1A(PB5=R) 출력 모드 하위" },
        { bit: 5, name: "COM1B1", desc: "OC1B(PB6=G) 출력 모드 상위 (11=반전)" },
        { bit: 4, name: "COM1B0", desc: "OC1B(PB6=G) 출력 모드 하위" },
        { bit: 3, name: "COM1C1", desc: "OC1C(PB7=B) 출력 모드 상위 (11=반전)" },
        { bit: 2, name: "COM1C0", desc: "OC1C(PB7=B) 출력 모드 하위" },
        { bit: 1, name: "WGM11", desc: "파형 모드 Bit 1" },
        { bit: 0, name: "WGM10", desc: "파형 모드 Bit 0 (WGM13:10=0001 → 8-bit Phase Correct PWM)" }
      ],
      decode: (val) => {
        const comName = (c) => ["일반 I/O", "토글", "비반전 PWM", "반전 PWM(공통애노드)"][c];
        const a = (val >> 6) & 3, b = (val >> 4) & 3, c = (val >> 2) & 3;
        const wgmLow = val & 3;
        return `R(A): ${comName(a)} | G(B): ${comName(b)} | B(C): ${comName(c)} | WGM11:10=${wgmLow.toString(2).padStart(2,"0")}`;
      }
    },
    TCCR1B: {
      name: "TCCR1B",
      subtitle: "16-Bit Timer/Counter 1 제어 레지스터 B (분주비 & WGM 상위)",
      module: "led16",
      defaultVal: 0x02,
      bits: [
        { bit: 7, name: "ICNC1", desc: "입력 캡처 노이즈 캔슬러" },
        { bit: 6, name: "ICES1", desc: "입력 캡처 에지 선택" },
        { bit: 5, name: "-", desc: "예약 비트 (항상 0)" },
        { bit: 4, name: "WGM13", desc: "파형 모드 Bit 3" },
        { bit: 3, name: "WGM12", desc: "파형 모드 Bit 2" },
        { bit: 2, name: "CS12", desc: "Timer1 분주비 Bit 2" },
        { bit: 1, name: "CS11", desc: "Timer1 분주비 Bit 1" },
        { bit: 0, name: "CS10", desc: "Timer1 분주비 Bit 0" }
      ],
      decode: (val) => {
        const wgmHi = (val >> 3) & 3;
        const cs = val & 7;
        const csNames = ["정지", "1분주", "8분주", "64분주", "256분주", "1024분주", "외부 클록(하강)", "외부 클록(상승)"];
        return `WGM13:12=${wgmHi.toString(2).padStart(2,"0")} | 분주비(CS12:10=${cs.toString(2).padStart(3,"0")}): ${csNames[cs]}`;
      }
    }
  },

  modules: [
    {
      id: "timer8",
      badge: "1교시 · Unit 1",
      title: "8-Bit 타이머/카운터 (Timer 0, 2) & 4자리 FND",
      color: "blue",
      registerKeys: ["TCCR0", "TIMSK"],
      summaryCards: [
        {
          tag: "카운트 범위",
          title: "0 ~ 255 (8-Bit)",
          body: "ATmega128에서 8비트 타이머/카운터는 <strong>0번과 2번</strong>입니다. <code>TCNT0</code>가 255에서 0으로 넘어갈 때 오버플로우(OVF) 인터럽트가 발생합니다."
        },
        {
          tag: "초기값 계산 공식",
          title: "TCNT0 = 242 → 약 1ms",
          body: "<code>14,745,600 Hz ÷ 1024분주 = 14,400 Hz</code> (1틱 ≈ 69.44µs). <code>256 - 242 = 14틱</code> ≈ 0.972ms ≈ <strong>1ms</strong>! 이를 <code>t_cnt >= 1000</code>번 모으면 <strong>1초</strong>가 됩니다."
        },
        {
          tag: "TCNT0 vs OCR0",
          title: "현재값 vs 목표 비교값",
          body: "<code>TCNT0</code>는 1씩 증가하는 카운터 본체(초기값 지정 가능, 예: <code>TCNT0 = 6;</code> → 6~255). <code>OCR0</code>는 CTC 주기의 기준값 또는 PWM 듀티비 목표값입니다."
        },
        {
          tag: "FND 동적 구동",
          title: "PORTA(데이터) · PORTC(자릿수)",
          body: "<code>PORTC</code>는 Active-LOW 자릿수 선택 (천:<code>0x0e</code>, 백:<code>0x0d</code>, 십:<code>0x0b</code>, 일:<code>0x07</code>). 각 자리를 1ms씩 빠르게 번갈아 켜 잔상 효과로 4자리를 표시합니다."
        }
      ],
      traps: [
        "TCCR0 비트 위치 주의! WGM00은 Bit 6, WGM01은 Bit 3으로 떨어져 있습니다.",
        "ISR(TIMER0_OVF_vect) 안에서 매번 TCNT0 = 242; 를 재설정해야 계속 1ms 주기가 유지됩니다. 안 넣으면 다음부터 0~255(약 17.8ms)로 느려집니다!",
        "Timer 0 분주비(CS02~00)는 1 / 8 / 32 / 64 / 128 / 256 / 1024 로, 32와 128이 있습니다. (Timer 1에는 없음!)"
      ],
      codeFiles: [
        {
          source: "웹 가이드 실습 코드",
          filename: "timer0_ovf_fnd.c",
          desc: "8-Bit 타이머0 노말모드 1024분주 + 1ms 오버플로우 인터럽트로 1초마다 FND 카운트 증가",
          code: `#define F_CPU 14745600UL
#include <avr/io.h>
#include <avr/interrupt.h>
#include <util/delay.h>

unsigned char Font[18] = {
    0x3F, 0x06, 0x5B, 0x4F, 0x66,
    0x6D, 0x7C, 0x07, 0x7F, 0x67,
    0x77, 0x7C, 0x39, 0x5E, 0x79,
    0x71, 0x08, 0x80
};

volatile int t_cnt = 0, m_cnt = 0;

void Segment(int N) {
    int i, Buff;
    unsigned char N1000, N100, N10, N1;

    N1000 = N / 1000;
    Buff = N % 1000;
    N100 = Buff / 100;
    Buff = Buff % 100;
    N10 = Buff / 10;
    N1 = Buff % 10;

    for (i = 0; i < 1; i++) {
        PORTC = 0x0e; PORTA = Font[N1000]; _delay_ms(1);
        PORTC = 0x0d; PORTA = Font[N100];  _delay_ms(1);
        PORTC = 0x0b; PORTA = Font[N10];   _delay_ms(1);
        PORTC = 0x07; PORTA = Font[N1];    _delay_ms(1);
    }
}

ISR(TIMER0_OVF_vect) {
    TCNT0 = 242; // 1ms 주기를 맞추기 위한 초기값 재설정
    t_cnt++;
    if (t_cnt >= 1000) { // 1ms * 1000 = 약 1초
        t_cnt = 0;
        m_cnt++;
        if (m_cnt > 9999) m_cnt = 0; // 4자리 FND 범위 초과 시 초기화
    }
}

int main(void) {
    DDRA = 0xFF; // FND 데이터
    DDRC = 0xFF; // FND 선택

    // 타이머/카운터0 설정 (노말 모드, 분주비 1024)
    TCCR0 = (1 << CS02) | (1 << CS01) | (1 << CS00);
    TCNT0 = 242;          // 1ms 주기 초기값
    TIMSK = (1 << TOIE0); // 오버플로우 인터럽트 허용
    sei();                // 전역 인터럽트 허용

    while (1) {
        Segment(m_cnt);
    }
}`
        }
      ]
    },
    {
      id: "cds",
      badge: "2교시 · Unit 2",
      title: "ADC (Analog-to-Digital Converter) - CdS 조도센서",
      color: "emerald",
      registerKeys: ["ADMUX", "ADCSRA"],
      summaryCards: [
        {
          tag: "10비트 정밀도",
          title: "ADCW 매크로 (0 ~ 1023)",
          body: "ATmega128은 8비트 MCU지만 ADC 결과는 <strong>10비트(0~1023)</strong>입니다. 하위(ADCL)와 상위(ADCH)를 한 번에 읽기 위해 16비트 매크로 <code>ADCW</code>를 사용합니다."
        },
        {
          tag: "시험 최빈출",
          title: "ADMUX 3가지 동일 표현식",
          body: "AVCC 기준(<code>REFS0=1</code>) + PF3(ADC3 = <code>00011</code>):<br><code>0b01000011</code> == <code>0x43</code> == <code>(1&lt;&lt;REFS0) | 0x03</code>"
        },
        {
          tag: "변환 루프 핵심",
          title: "ADSC는 완료 시 자동 0 복귀",
          body: "단일 변환 모드(<code>ADFR=0</code>)에서는 변환이 끝나면 <code>ADSC</code>가 자동으로 0이 됩니다. 따라서 <code>ISR(ADC_vect)</code> 안에서 <code>ADCSRA |= (1&lt;&lt;ADSC);</code>로 다음 변환을 재개합니다."
        },
        {
          tag: "포트 초기화",
          title: "DDRF = 0x00; PORTF = 0x00;",
          body: "PORTF는 ADC 입력 포트이므로 입력(0x00)으로 설정하고, 내부 풀업 저항 오작동을 막기 위해 <code>PORTF = 0x00;</code>으로 초기화합니다."
        }
      ],
      traps: [
        "ADCSRA |= (1<<ADSC); 에서 반드시 OR 대입(|=)을 사용하세요! '='를 쓰면 앞에서 설정한 ADEN, ADIE, ADPS가 모두 0으로 지워져 ADC가 먹통이 됩니다.",
        "ADPS2:1:0 = 011 (1<<ADPS1 | 1<<ADPS0)은 8분주입니다. (000/001=2, 010=4, 011=8, 100=16, 101=32, 110=64, 111=128)",
        "PF0=00000, PF1=00001, PF2=00010, PF3=00011 (CdS는 PF3 = ADC3!)"
      ],
      codeFiles: [
        {
          source: "웹 가이드 실습 코드",
          filename: "adc_cds_fnd.c",
          desc: "CdS(PF3/ADC3) 아날로그 조도값을 인터럽트로 10비트 변환해 4자리 FND에 실시간 출력",
          code: `#define F_CPU 14745600UL // 클럭 주파수 설정 (14.7456 MHz)
#include <avr/io.h>      // AVR 입출력 레지스터 정의
#include <util/delay.h>  // _delay_ms() 지연 함수 사용
#include <avr/interrupt.h> // 인터럽트 관련 기능 사용

volatile unsigned int adc_data = 0; // ADC 측정값을 저장할 16비트 변수
unsigned char FND_data[] = {
    0x3f, 0x06, 0x5b, 0x4f, 0x66,
    0x6d, 0x7c, 0x07, 0x7f, 0x67
}; // 0~9 세그먼트 데이터

ISR(ADC_vect) {
    adc_data = ADCW;       // 10비트 ADC 변환 결과(ADCL+ADCH)를 읽어옴
    ADCSRA |= (1 << ADSC); // ADSC 비트(0x40)를 1로 세팅하여 '다음 변환' 즉시 시작
}

void Segment(int N) {
    int Buff, i;
    unsigned char N1000, N100, N10, N1;

    N1000 = N / 1000;
    Buff = N % 1000;
    N100 = Buff / 100;
    Buff = Buff % 100;
    N10 = Buff / 10;
    N1 = Buff % 10;

    for (i = 0; i < 30; i++) { // 30회 반복하여 화면 유지 (약 120ms)
        PORTC = 0x0e; PORTA = FND_data[N1000]; _delay_ms(1);
        PORTC = 0x0d; PORTA = FND_data[N100];  _delay_ms(1);
        PORTC = 0x0b; PORTA = FND_data[N10];   _delay_ms(1);
        PORTC = 0x07; PORTA = FND_data[N1];    _delay_ms(1);
    }
}

int main(void) {
    DDRA = 0xff; // PORTA 전체 출력 (FND 데이터 핀)
    DDRC = 0x0f; // PORTC 하위 4비트 출력 (FND 자릿수 선택 핀)
    DDRF = 0x00; // PORTF 전체 입력 (ADC 입력 포트)
    PORTA = 0xff;
    PORTC = 0x0f;

    ADMUX = (1 << REFS0) | 0x03; // AVCC 기준 전압, ADC3(PF3) 선택
    ADCSRA = (1 << ADEN) | (1 << ADIE) | (1 << ADPS1) | (1 << ADPS0); // 8분주

    sei(); // 전역 인터럽트 허용
    ADCSRA |= (1 << ADSC); // 최초 A/D 변환 개시

    while (1) {
        Segment(adc_data);
    }
}`
        }
      ]
    },
    {
      id: "led16",
      badge: "3교시 · Unit 3",
      title: "16-Bit 타이머/카운터 & Full Color LED (PB5·6·7)",
      color: "purple",
      registerKeys: ["TCCR1A", "TCCR1B"],
      summaryCards: [
        {
          tag: "공통 애노드",
          title: "0 (LOW) = ON / 1 (HIGH) = OFF",
          body: "HBE-MCU-Multi II의 Full Color LED는 <strong>공통 애노드(Common Anode)</strong>입니다. 디지털 제어 시 <code>0</code>을 주어야 불이 켜지며, PWM 제어 시에는 <strong>반전 모드(COM1x=11)</strong>를 써야 <code>OCR1x=255</code>가 최대 밝기가 됩니다."
        },
        {
          tag: "3채널 동시 PWM",
          title: "PB5(R)=OCR1A · PB6(G)=OCR1B · PB7(B)=OCR1C",
          body: "16비트 타이머 1은 <code>OC1A, OC1B, OC1C</code> 3채널을 동시에 출력할 수 있어 R·G·B 각 0~255 조합으로 풀컬러를 표현합니다."
        },
        {
          tag: "레지스터 핵심",
          title: "TCCR1A = 0xFD · TCCR1B = 0x02",
          body: "<code>0xFD = 0b11111101</code> (COM1A/B/C=11 반전 모드, WGM10=1 → 8-bit Phase Correct PWM). <code>0x02 = 0b00000010</code> (CS11=1 → 8분주)."
        },
        {
          tag: "8색 디지털 제어",
          title: "PORTB 상위 3비트 (B=7, G=6, R=5)",
          body: "<code>0b11100000</code>=검정(OFF), <code>0b01100000</code>=파랑, <code>0b10100000</code>=초록, <code>0b11000000</code>=빨강, <code>0b00100000</code>=청록, <code>0b01000000</code>=자홍, <code>0b10000000</code>=노랑, <code>0b00000000</code>=흰색."
        }
      ],
      traps: [
        "raw 파일 1의 주석에 'TCCR1A=0xFD; // 0b1111 1011'이라고 적혀 있지만 실제 0xFD는 0b1111 1101입니다! (1111=0xF, 1101=0xD)",
        "WGM13:10 = 0001은 데이터시트상 정확히 8-bit Phase Correct PWM입니다. (Fast PWM 8-bit는 0101)",
        "PORTB 비트 순서 주의! Bit7=Blue(PB7), Bit6=Green(PB6), Bit5=Red(PB5) — 왼쪽부터 B-G-R 순서입니다!"
      ],
      codeFiles: [
        {
          source: "Raw 파일 #4 (full_color_led.c)",
          filename: "full_color_led.c",
          desc: "PWM 없이 PORTB 디지털 출력(Active-LOW: 0=ON)으로 8가지 기본 색상을 1초씩 순환",
          code: `/*
배선
PB7 - F_Color LED B
PB6 - F_Color LED G
PB5 - F_Color LED R
*/

#define F_CPU 14745600UL
#include <avr/io.h>
#include <util/delay.h>

int main(void)
{
\tDDRB = 0xff;

\twhile (1)
\t{
\t\tPORTB = 0b11100000; // 검정 (OFF)
\t\t_delay_ms(1000);

\t\tPORTB = 0b01100000; // 파랑
\t\t_delay_ms(1000);

\t\tPORTB = 0b10100000; // 초록
\t\t_delay_ms(1000);

\t\tPORTB = 0b11000000; // 빨강
\t\t_delay_ms(1000);

\t\tPORTB = 0b00100000; // 청록
\t\t_delay_ms(1000);

\t\tPORTB = 0b01000000; // 자홍
\t\t_delay_ms(1000);

\t\tPORTB = 0b10000000; // 노랑
\t\t_delay_ms(1000);

\t\tPORTB = 0b00000000; // 흰색
\t\t_delay_ms(1000);
\t}
}`
        },
        {
          source: "Raw 파일 #1 (PWM RGB_Table main.c)",
          filename: "timer1_pwm_rgb.c",
          desc: "16비트 타이머1 반전 PWM(0xFD, 8분주 0x02)으로 5가지 RGB 색상을 1초 간격 출력",
          code: `/*
배선
PB7 - F_Color LED B
PB6 - F_Color LED G
PB5 - F_Color LED R
*/

#define F_CPU 14745600UL
#include <avr/io.h>
#include <util/delay.h>

unsigned RGB_Table[5][3]={
\t{163,191,64}, //Green Yellow
\t{255,69,0}, //Orange Red
\t{34,139,34}, //Forest Green
\t{135,206,235}, //Sky Blue
\t{128,0,128} //Purple
};

int main(void)
{
\tunsigned char i=0; // 16비트 타이머 변수
\tDDRB = 0xff;
\tASSR=0; // 내부 클럭사용 (14745600UL)
\tTCCR1A=0xFD; // 0b1111 1101 (원본 주석 오타 1011 주의!)
\tTCCR1B=0x02; // 0b0000 0010 (010 -> 8분주)
\t// WGM13=0 WGM12=0 WGM11=0 WGM10=1 Phase Correct PWM 기능

\twhile (1)
\t{
\t\tfor(i=0;i<5;i++)
\t\t{
\t\t\tOCR1AL=RGB_Table[i][0]; //PB5 (R)
\t\t\tOCR1BL=RGB_Table[i][1]; //PB6 (G)
\t\t\tOCR1CL=RGB_Table[i][2]; //PB7 (B)
\t\t\t_delay_ms(1000);
\t\t}
\t}
}`
        }
      ]
    },
    {
      id: "relay",
      badge: "4교시 · Unit 4",
      title: "릴레이(Relay) & 미니 팬 + 최종 통합 제어",
      color: "amber",
      registerKeys: ["ADMUX", "ADCSRA", "TCCR1A", "TCCR1B"],
      summaryCards: [
        {
          tag: "릴레이 원리",
          title: "전자식 스위치",
          body: "철심에 감긴 코일에 전류를 흘려주면 <strong>자력</strong>이 발생해 철편을 끌어당기고, 철편에 붙은 스위치 접점을 열거나 닫아 동작합니다."
        },
        {
          tag: "암기 필수 7가지",
          title: "릴레이 특징 (장점 3 · 수치 1 · 단점 3)",
          body: "<strong>장점:</strong> ①온도 영향 적음 ②전기적 절연/동작확인 가능 ③개폐 용량 큼<br><strong>수치:</strong> ④응답시간 <code>3~17 [ms]</code><br><strong>단점:</strong> ⑤소음 ⑥아크→접점 산화 ⑦스프링 진동→<strong>채터링(Chattering)</strong>"
        },
        {
          tag: "기본 제어",
          title: "PB0 출력 (0x01 ON / 0x00 OFF)",
          body: "<code>DDRB = 0x01;</code> 설정 후 <code>PORTB = 0x01;</code>로 릴레이 ON(팬 구동), <code>PORTB = 0x00;</code>로 OFF(팬 정지). (raw #3은 2초, 웹가이드는 5초 주기)"
        },
        {
          tag: "통합 응용 2버전 비교",
          title: "Raw #2 (기준 600) vs 웹가이드 (기준 500)",
          body: "<strong>Raw #2:</strong> <code>adc_data >= 600</code>(어두움)→빨강+팬OFF / else(밝음)→흰색+팬ON.<br><strong>웹가이드:</strong> <code>adc_data >= 500</code>(밝음)→빨강+팬OFF / else(어두움)→초록+팬ON.<br>조건식만 다르고 초기화 4단계는 100% 동일!"
        }
      ],
      traps: [
        "통합 코드에서 DDRB = 0xFF;로 PB0(팬)과 PB5·6·7(LED)을 모두 출력 설정합니다. PORTB = 0x01을 써도 Timer1의 COM1A/B/C가 켜져 있어 PB5~7 PWM에는 영향이 없습니다.",
        "채터링(Chattering)과 아크(Arc) 산화, 응답시간 3~17ms는 필기/서술형 최빈출 키워드입니다!",
        "통합 코드의 초기화 4단계 순서: ① 포트(DDRB/DDRF/PORTF) → ② ADC(ADMUX/ADCSRA) → ③ Timer1(TCCR1A/TCCR1B) → ④ sei() + ADCSRA |= (1<<ADSC)"
      ],
      codeFiles: [
        {
          source: "Raw 파일 #3 (Mini Fan 기본 제어)",
          filename: "mini_fan_2s.c",
          desc: "PB0 릴레이를 2초 주기로 ON/OFF (웹가이드 버전은 _delay_ms(5000) 5초 주기)",
          code: `/*
배선
PB0 - Mini_Fan
*/

#define F_CPU 14745600UL
#include <avr/io.h>
#include <util/delay.h>

int main(void)
{
\tDDRB=0x01; // 0000 0001 PB0을 출력으로 사용
\twhile (1)
\t{
\t\tPORTB=0x01; // 0번 비트를 ON -> FAN 구동
\t\t_delay_ms(2000);

\t\tPORTB=0x00; // 0번 비트를 OFF -> FAN 정지
\t\t_delay_ms(2000);
\t}
};`
        },
        {
          source: "Raw 파일 #2 (CdS + LED + Fan 통합 · 기준 600)",
          filename: "cds_led_fan_raw.c",
          desc: "어두울 때(adc_data >= 600) 빨간 LED + 팬 중지 / 밝을 때 흰색 LED + 팬 작동",
          code: `/*
배선: PB0 - Mini_Fan | PB5 - R, PB6 - G, PB7 - B | PF3 - Cds
어둡다(adc_data >= 600): 컬러 LED 빨간색 + 팬 중지
밝다(else): 컬러 LED 흰색 + 팬 작동
*/

#define F_CPU 14745600UL
#include <avr/io.h>
#include <util/delay.h>
#include <avr/interrupt.h>

volatile unsigned int adc_data=0;

ISR(ADC_vect) // ADC 인터럽트 설정
{
\tadc_data=ADCW; // ADC로 변환한 디지털값
\tADCSRA |= (1<<ADSC); // 다음 변환 시작 (완료 시 ADSC 자동 0)
}

int main(void)
{
\t// 1. 입출력 설정
\tDDRB=0xff;
\tDDRF=0x00;
\tPORTF=0x00; // 오작동 방지용 초기화

\t// 2. 조도센서 설정
\tADMUX = (1<<REFS0) | 0x03; // 0x43
\tADCSRA = (1<<ADEN) | (1<<ADIE) | (1<<ADPS1) | (1<<ADPS0); // 8분주

\t// 3. Color LED 설정
\tTCCR1A=0xfd; // 0b11111101
\tTCCR1B=0x02; // 0b00000010

\t// 4. 인터럽트 ON 및 최초 변환 시작
\tsei();
\tADCSRA |= (1<<ADSC); // 반드시 |= 사용!

\twhile (1)
\t{
\t\tif(adc_data>=600)
\t\t{
\t\t\tOCR1AL=255; // 빨간색 LED
\t\t\tOCR1BL=0;
\t\t\tOCR1CL=0;
\t\t\tPORTB=0x00; // 팬 중지
\t\t}
\t\telse
\t\t{
\t\t\tOCR1AL=255; // 흰색 LED (R+G+B)
\t\t\tOCR1BL=255;
\t\t\tOCR1CL=255;
\t\t\tPORTB=0x01; // 팬 작동
\t\t}
\t}
};`
        },
        {
          source: "웹 가이드 응용 실습 (기준 500)",
          filename: "cds_led_minifan_app.c",
          desc: "adc_data >= 500(Red + Fan OFF) / adc_data < 500(Green + Fan ON), 100ms 감지 주기",
          code: `#define F_CPU 14745600UL
#include <avr/io.h>
#include <avr/interrupt.h>
#include <util/delay.h>

volatile unsigned int adc_data = 0;

ISR(ADC_vect) {
    adc_data = ADCW;
    ADCSRA |= (1 << ADSC);
}

int main(void) {
    DDRB = 0xFF;
    DDRF = 0x00;
    PORTF = 0x00;

    ADMUX = (1 << REFS0) | 0x03;
    ADCSRA = (1 << ADEN) | (1 << ADIE) | (1 << ADPS1) | (1 << ADPS0);

    TCCR1A = 0b11111101; // 0xFD
    TCCR1B = 0b00000010; // 0x02
    TCCR1C = 0x00;

    sei();
    ADCSRA |= (1 << ADSC);

    while (1) {
        if (adc_data >= 500) {
            OCR1A = 255; OCR1B = 0;   OCR1C = 0;   // Red ON
            PORTB = 0x00; // MiniFan OFF
        } else {
            OCR1A = 0;   OCR1B = 255; OCR1C = 0;   // Green ON
            PORTB = 0x01; // MiniFan ON
        }
        _delay_ms(100);
    }
    return 0;
}`
        }
      ]
    }
  ],

  // 코드 빈칸 채우기 드릴 6종
  drills: [
    {
      id: "drill_timer0",
      unit: "1교시 · 8-Bit Timer0",
      title: "Timer0 1ms 오버플로우 인터럽트 설정",
      desc: "노말 모드 1024분주, TCNT0=242 초기값, 오버플로우 인터럽트 허용 및 전역 인터럽트 활성화",
      lines: [
        { text: "volatile int t_cnt = 0, m_cnt = 0;" },
        { text: "ISR(", blank: { id: "b1", answers: ["TIMER0_OVF_vect"], placeholder: "벡터 이름", hint: "타이머0 오버플로우 벡터: TIMER0_OVF_vect" }, after: ") {" },
        { text: "    TCNT0 = ", blank: { id: "b2", answers: ["242"], placeholder: "초기값", hint: "14.7456MHz / 1024분주에서 약 1ms를 만드는 초기값" }, after: "; // 1ms 주기 재설정" },
        { text: "    t_cnt++;" },
        { text: "    if (t_cnt >= 1000) { t_cnt = 0; m_cnt++; }" },
        { text: "}" },
        { text: "int main(void) {" },
        { text: "    DDRA = 0xFF; DDRC = 0xFF;" },
        { text: "    TCCR0 = (1 << CS02) | (1 << CS01) | (1 << CS00); // 1024분주" },
        { text: "    TCNT0 = 242;" },
        { text: "    TIMSK = ", blank: { id: "b3", answers: ["(1<<TOIE0)", "1<<TOIE0", "0x01", "0b00000001", "1"], placeholder: "오버플로우 허용", hint: "(1 << TOIE0) 또는 0x01" }, after: ";" },
        { text: "    ", blank: { id: "b4", answers: ["sei()", "sei();"], placeholder: "전역 인터럽트 ON", hint: "전역 인터럽트 허용 함수 sei()" }, after: ";" },
        { text: "    while (1) { Segment(m_cnt); }" },
        { text: "}" }
      ]
    },
    {
      id: "drill_adc",
      unit: "2교시 · ADC & CdS",
      title: "CdS 조도센서(PF3) ADC 초기화 & ISR",
      desc: "AVCC 기준전압, ADC3(PF3) 선택, ADC 활성화+인터럽트+8분주, 변환 결과 읽기 및 재시작",
      lines: [
        { text: "volatile unsigned int adc_data = 0;" },
        { text: "ISR(ADC_vect) {" },
        { text: "    adc_data = ", blank: { id: "a1", answers: ["ADCW", "ADC"], placeholder: "10비트 매크로", hint: "10비트 결과를 한 번에 읽는 16비트 매크로: ADCW" }, after: ";" },
        { text: "    ADCSRA ", blank: { id: "a2", answers: ["|="], placeholder: "연산자", hint: "기존 비트를 덮어쓰지 않으려면 |= 사용!" }, after: " (1 << ADSC); // 다음 변환 시작" },
        { text: "}" },
        { text: "int main(void) {" },
        { text: "    DDRF = 0x00; PORTF = 0x00;" },
        { text: "    ADMUX = ", blank: { id: "a3", answers: ["(1<<REFS0)|0x03", "0x43", "0b01000011", "(1<<REFS0)|3"], placeholder: "AVCC + ADC3", hint: "(1<<REFS0) | 0x03 또는 0x43 또는 0b01000011" }, after: ";" },
        { text: "    ADCSRA = (1 << ", blank: { id: "a4", answers: ["ADEN"], placeholder: "활성화 비트", hint: "ADC Enable: ADEN" }, after: ") | (1 << ADIE) | (1 << ADPS1) | (1 << ADPS0);" },
        { text: "    sei();" },
        { text: "    ADCSRA |= (1 << ", blank: { id: "a5", answers: ["ADSC"], placeholder: "시작 비트", hint: "ADC Start Conversion: ADSC" }, after: ");" },
        { text: "}" }
      ]
    },
    {
      id: "drill_led_digital",
      unit: "3교시 · Full Color LED 디지털",
      title: "공통 애노드(Active-LOW) 8색 PORTB 출력",
      desc: "PB7=B, PB6=G, PB5=R (0이 ON, 1이 OFF!) — full_color_led.c 핵심 색상 채우기",
      lines: [
        { text: "// 배선: PB7=Blue, PB6=Green, PB5=Red (공통 애노드: 0=ON, 1=OFF)" },
        { text: "DDRB = 0xff;" },
        { text: "PORTB = ", blank: { id: "d1", answers: ["0b11100000", "0xE0", "0xe0"], placeholder: "검정(OFF)", hint: "B=1, G=1, R=1 모두 끄기 → 0b11100000" }, after: "; // 검정 (OFF)" },
        { text: "PORTB = ", blank: { id: "d2", answers: ["0b11000000", "0xC0", "0xc0"], placeholder: "빨강(R ON)", hint: "B=1, G=1, R=0 → 0b11000000" }, after: "; // 빨강 (R만 ON)" },
        { text: "PORTB = ", blank: { id: "d3", answers: ["0b01100000", "0x60"], placeholder: "파랑(B ON)", hint: "B=0, G=1, R=1 → 0b01100000" }, after: "; // 파랑 (B만 ON)" },
        { text: "PORTB = ", blank: { id: "d4", answers: ["0b10000000", "0x80"], placeholder: "노랑(R+G)", hint: "B=1(OFF), G=0(ON), R=0(ON) → 0b10000000" }, after: "; // 노랑 (R+G ON)" },
        { text: "PORTB = ", blank: { id: "d5", answers: ["0b00000000", "0x00", "0"], placeholder: "흰색(전체ON)", hint: "B=0, G=0, R=0 모두 켜기 → 0b00000000" }, after: "; // 흰색 (R+G+B ON)" }
      ]
    },
    {
      id: "drill_led_pwm",
      unit: "3교시 · 16-Bit Timer1 PWM",
      title: "Timer1 3채널 반전 PWM Full Color LED",
      desc: "COM1A/B/C=11 반전 모드 + 8분주 + OCR1AL/BL/CL로 RGB_Table 출력",
      lines: [
        { text: "DDRB = 0xff; // PB5=R, PB6=G, PB7=B" },
        { text: "ASSR = 0; // 내부 클럭 사용" },
        { text: "TCCR1A = ", blank: { id: "p1", answers: ["0xFD", "0xfd", "0b11111101"], placeholder: "반전 PWM 설정", hint: "COM1A/B/C=11, WGM11:10=01 → 0xFD (0b11111101)" }, after: ";" },
        { text: "TCCR1B = ", blank: { id: "p2", answers: ["0x02", "0b00000010", "(1<<CS11)"], placeholder: "8분주 설정", hint: "CS12:10 = 010 → 0x02 (0b00000010)" }, after: ";" },
        { text: "for (i = 0; i < 5; i++) {" },
        { text: "    ", blank: { id: "p3", answers: ["OCR1AL", "OCR1A"], placeholder: "Red 레지스터", hint: "PB5(OC1A) 비교 레지스터: OCR1AL (또는 OCR1A)" }, after: " = RGB_Table[i][0]; // R" },
        { text: "    ", blank: { id: "p4", answers: ["OCR1BL", "OCR1B"], placeholder: "Green 레지스터", hint: "PB6(OC1B) 비교 레지스터: OCR1BL (또는 OCR1B)" }, after: " = RGB_Table[i][1]; // G" },
        { text: "    ", blank: { id: "p5", answers: ["OCR1CL", "OCR1C"], placeholder: "Blue 레지스터", hint: "PB7(OC1C) 비교 레지스터: OCR1CL (또는 OCR1C)" }, after: " = RGB_Table[i][2]; // B" },
        { text: "    _delay_ms(1000);" },
        { text: "}" }
      ]
    },
    {
      id: "drill_relay",
      unit: "4교시 · 릴레이 & 미니 팬",
      title: "PB0 릴레이 미니 팬 2초 주기 제어",
      desc: "PB0 출력 설정 후 릴레이 ON/OFF 반복",
      lines: [
        { text: "#define F_CPU 14745600UL" },
        { text: "#include <avr/io.h>" },
        { text: "#include <util/delay.h>" },
        { text: "int main(void) {" },
        { text: "    ", blank: { id: "r1", answers: ["DDRB=0x01", "DDRB = 0x01", "DDRB=0b00000001", "DDRB=1"], placeholder: "PB0 출력 설정", hint: "PB0만 출력: DDRB = 0x01" }, after: ";" },
        { text: "    while (1) {" },
        { text: "        PORTB = ", blank: { id: "r2", answers: ["0x01", "0b00000001", "1"], placeholder: "릴레이 ON", hint: "PB0 HIGH = 0x01" }, after: "; // 팬 구동" },
        { text: "        _delay_ms(2000);" },
        { text: "        PORTB = ", blank: { id: "r3", answers: ["0x00", "0b00000000", "0"], placeholder: "릴레이 OFF", hint: "PB0 LOW = 0x00" }, after: "; // 팬 정지" },
        { text: "        _delay_ms(2000);" },
        { text: "    }" },
        { text: "}" }
      ]
    },
    {
      id: "drill_integrated",
      unit: "4교시 · 최종 보스 통합 제어",
      title: "CdS + Full Color LED + Mini Fan 통합 완성",
      desc: "Raw #2 기준: 어두움(adc_data >= 600) 빨강+팬OFF / 밝음 흰색+팬ON",
      lines: [
        { text: "DDRB = ", blank: { id: "i1", answers: ["0xff", "0xFF", "0b11111111"], placeholder: "PB 전체 출력", hint: "PB0(팬)+PB5,6,7(LED) 출력: 0xFF" }, after: "; DDRF = 0x00; PORTF = 0x00;" },
        { text: "ADMUX = ", blank: { id: "i2", answers: ["(1<<REFS0)|0x03", "0x43", "0b01000011"], placeholder: "ADMUX", hint: "(1<<REFS0) | 0x03 또는 0x43" }, after: ";" },
        { text: "ADCSRA = (1<<ADEN) | (1<<ADIE) | (1<<ADPS1) | (1<<ADPS0);" },
        { text: "TCCR1A = ", blank: { id: "i3", answers: ["0xfd", "0xFD", "0b11111101"], placeholder: "TCCR1A", hint: "0xFD (0b11111101)" }, after: ";" },
        { text: "TCCR1B = ", blank: { id: "i4", answers: ["0x02", "0b00000010"], placeholder: "TCCR1B", hint: "8분주 = 0x02" }, after: ";" },
        { text: "sei(); ADCSRA |= (1<<ADSC);" },
        { text: "while (1) {" },
        { text: "    if (adc_data >= 600) { // 어둡다: 빨강 + 팬 OFF" },
        { text: "        OCR1AL = 255; OCR1BL = 0; OCR1CL = 0;" },
        { text: "        PORTB = ", blank: { id: "i5", answers: ["0x00", "0"], placeholder: "팬 OFF", hint: "팬 중지: 0x00" }, after: ";" },
        { text: "    } else { // 밝다: 흰색 + 팬 ON" },
        { text: "        OCR1AL = 255; OCR1BL = ", blank: { id: "i6", answers: ["255"], placeholder: "G값", hint: "흰색은 R=255, G=255, B=255" }, after: "; OCR1CL = 255;" },
        { text: "        PORTB = ", blank: { id: "i7", answers: ["0x01", "1"], placeholder: "팬 ON", hint: "팬 작동: 0x01" }, after: ";" },
        { text: "    }" },
        { text: "}" }
      ]
    }
  ],

  // 플래시카드 20장
  flashcards: [
    { unit: "timer8", q: "ATmega128에서 8-Bit 타이머/카운터는 몇 번과 몇 번이며, 카운트 범위는?", a: "0번과 2번 타이머/카운터 / 0 ~ 255 (256단계)" },
    { unit: "timer8", q: "TCNT0와 OCR0 레지스터의 역할 차이는?", a: "TCNT0: 1씩 증가하는 카운터 본체(초기값 지정 가능)\nOCR0: TCNT0와 비교할 목표값 (CTC 주기 기준 / PWM 듀티비)" },
    { unit: "timer8", q: "TCCR0에서 WGM01, WGM00의 비트 위치와 4가지 모드는?", a: "WGM00 = Bit 6, WGM01 = Bit 3!\n00: Normal / 01: Phase Correct PWM / 10: CTC / 11: Fast PWM" },
    { unit: "timer8", q: "Timer 0 분주비(CS02~00) 8가지를 순서대로 말하면?", a: "000:정지, 001:1, 010:8, 011:32, 100:64, 101:128, 110:256, 111:1024" },
    { unit: "timer8", q: "TIMSK 레지스터에서 TOIE0(Bit0)와 OCIE0(Bit1)의 기능은?", a: "TOIE0: 오버플로우(255→0) 인터럽트 허용\nOCIE0: 비교일치(TCNT0==OCR0) 인터럽트 허용" },
    { unit: "timer8", q: "14.7456MHz, 1024분주에서 약 1ms 오버플로우 주기를 위한 TCNT0 초기값은?", a: "TCNT0 = 242 (256-242 = 14틱 ≈ 0.972ms ≈ 1ms, ISR 내에서 매번 재설정 필수!)" },
    { unit: "cds", q: "ATmega128에서 ADC 결과를 읽을 때 ADCW 매크로를 쓰는 이유는?", a: "ATmega128은 8비트 MCU지만 ADC는 10비트(0~1023) 정밀도이므로, ADCL+ADCH 10비트 값을 한 번에 읽어오기 위해 16비트 매크로 ADCW 사용" },
    { unit: "cds", q: "AVCC 기준전압 + PF3(ADC3) 채널을 설정하는 ADMUX 3가지 동일 표현식은?", a: "1) ADMUX = 0b01000011;\n2) ADMUX = 0x43;\n3) ADMUX = (1<<REFS0) | 0x03;" },
    { unit: "cds", q: "ADMUX의 REFS1:0 조합(00, 01, 11)과 ADLAR(0, 1)의 의미는?", a: "REFS: 00=외부 AREF, 01=AVCC(5V), 11=내부 2.56V\nADLAR: 0=오른쪽 정렬, 1=왼쪽 정렬" },
    { unit: "cds", q: "ADCSRA의 상위 5개 비트(Bit 7~3) 이름과 기능은?", a: "7:ADEN(활성화), 6:ADSC(변환 시작), 5:ADFR(0=단일/1=프리러닝), 4:ADIF(완료 플래그), 3:ADIE(인터럽트 허용)" },
    { unit: "cds", q: "ADCSRA |= (1<<ADSC); 에서 '=' 대신 '|='를 반드시 써야 하는 이유는?", a: "'='를 쓰면 기존에 설정한 ADEN, ADIE, ADPS 비트가 모두 0으로 덮어써져 ADC가 동작하지 않기 때문!" },
    { unit: "cds", q: "ISR(ADC_vect) 안에서 ADCSRA |= (1<<ADSC); 를 다시 쓰는 이유는?", a: "단일 변환 모드에서는 변환 완료 시 ADSC가 자동으로 0으로 복귀하므로, 연속 측정을 위해 다음 변환을 수동으로 재시작해야 함" },
    { unit: "led16", q: "Full Color LED의 배선 핀과 공통 애노드(Common Anode) 동작 방식은?", a: "PB5=R(OC1A), PB6=G(OC1B), PB7=B(OC1C)\n공통 애노드: 출력 0(LOW)=ON, 1(HIGH)=OFF → PWM은 반전 모드(COM1x=11) 사용!" },
    { unit: "led16", q: "full_color_led.c에서 검정, 빨강, 노랑, 흰색의 PORTB 2진수 값은?", a: "검정(OFF): 0b11100000 / 빨강: 0b11000000\n노랑(R+G): 0b10000000 / 흰색(전체ON): 0b00000000" },
    { unit: "led16", q: "TCCR1A = 0xFD (0b11111101)의 각 비트 의미는?", a: "COM1A/B/C = 11 (3채널 모두 반전 PWM 모드)\nWGM11:10 = 01 (WGM13:10=0001 → 8-bit Phase Correct PWM)" },
    { unit: "led16", q: "Timer 1 분주비(CS12~10)에서 Timer 0와 다른 점은?", a: "Timer 1은 32분주, 128분주가 없음!\n000:정지, 001:1, 010:8, 011:64, 100:256, 101:1024, 110/111:외부 클록" },
    { unit: "relay", q: "릴레이(Relay)의 전자식 스위치 동작 원리는?", a: "철심에 감긴 코일에 전류를 흘려주면 자력이 발생해 철편을 끌어당기고, 철편에 붙은 스위치 접점을 열거나 닫아 동작" },
    { unit: "relay", q: "릴레이의 주요 특징 7가지를 모두 말해보세요!", a: "①온도 영향 적음 ②전기적 절연/동작확인 ③개폐 용량 큼 ④응답시간 3~17ms ⑤소음 발생 ⑥아크로 인한 접점 산화 ⑦스프링 진동으로 채터링(Chattering) 발생" },
    { unit: "relay", q: "릴레이 ON/OFF 시 스프링 진동으로 접점이 미세하게 떨리는 현상의 이름은?", a: "채터링 (Chattering)" },
    { unit: "relay", q: "통합 실습(CdS+LED+Fan)의 전체 핀 배선 5개를 말해보세요!", a: "PB0=Mini Fan(릴레이), PB5=Red(OCR1A), PB6=Green(OCR1B), PB7=Blue(OCR1C), PF3=CdS(ADC3)" }
  ],

  // 실전 모의고사 28문제
  quizzes: [
    // Unit 1: 8-Bit Timer & FND (7문제)
    {
      id: "q1", unit: "timer8",
      q: "ATmega128에서 8-Bit 타이머/카운터에 해당하는 번호 조합은?",
      options: ["0번, 1번", "0번, 2번", "1번, 3번", "2번, 3번"],
      ans: 1,
      exp: "ATmega128에서 8비트 타이머/카운터는 0번과 2번이며, 1번과 3번은 16비트 타이머/카운터입니다."
    },
    {
      id: "q2", unit: "timer8",
      q: "TCCR0 레지스터에서 파형 발생 모드를 설정하는 WGM00과 WGM01의 비트 위치로 옳은 것은?",
      options: ["WGM00=Bit 0, WGM01=Bit 1", "WGM00=Bit 6, WGM01=Bit 3", "WGM00=Bit 3, WGM01=Bit 6", "WGM00=Bit 7, WGM01=Bit 6"],
      ans: 1,
      exp: "TCCR0 비트 배열은 [7]FOC0, [6]WGM00, [5]COM01, [4]COM00, [3]WGM01, [2]CS02, [1]CS01, [0]CS00 입니다."
    },
    {
      id: "q3", unit: "timer8",
      q: "TCCR0에서 WGM01:WGM00 = 10 으로 설정했을 때의 동작 모드는?",
      options: ["Normal 모드 (0~255)", "Phase Correct PWM 모드", "CTC 모드 (OCR0 일치 시 0 초기화)", "Fast PWM 모드"],
      ans: 2,
      exp: "WGM01:00 조합은 00=Normal, 01=Phase Correct PWM, 10=CTC, 11=Fast PWM 입니다."
    },
    {
      id: "q4", unit: "timer8",
      q: "Timer 0에서 CS02:01:00 = 111로 설정했을 때의 분주비는?",
      options: ["64분주", "128분주", "256분주", "1024분주"],
      ans: 3,
      exp: "Timer 0 분주비: 001=1, 010=8, 011=32, 100=64, 101=128, 110=256, 111=1024분주입니다."
    },
    {
      id: "q5", unit: "timer8",
      q: "Timer 0와 Timer 1의 분주비 설정표를 비교했을 때, Timer 0에만 존재하는 분주비 조합은?",
      options: ["8분주, 64분주", "32분주, 128분주", "64분주, 256분주", "256분주, 1024분주"],
      ans: 1,
      exp: "Timer 0는 32분주(011)와 128분주(101)가 존재하지만, Timer 1은 1, 8, 64, 256, 1024분주만 지원합니다."
    },
    {
      id: "q6", unit: "timer8",
      q: "TIMSK = (1 << TOIE0); 설정 시 인터럽트가 발생하는 정확한 시점은?",
      options: ["TCNT0가 OCR0와 일치할 때", "TCNT0가 255에서 0으로 오버플로우될 때", "ADC 변환이 완료될 때", "TCNT0에 초기값을 쓸 때"],
      ans: 1,
      exp: "TOIE0(Bit 0)는 오버플로우 인터럽트 허용 비트로, TCNT0가 255에서 0이 될 때 ISR(TIMER0_OVF_vect)을 실행합니다."
    },
    {
      id: "q7", unit: "timer8",
      q: "ISR(TIMER0_OVF_vect) 내부에서 'TCNT0 = 242;'를 매번 다시 대입하는 이유는?",
      options: ["전역 인터럽트를 유지하기 위해", "오버플로우 후 TCNT0가 0이 되므로 1ms 주기를 유지하기 위해", "분주비를 1024로 유지하기 위해", "FND 숫자를 초기화하기 위해"],
      ans: 1,
      exp: "오버플로우 직후 TCNT0는 0부터 다시 세기 때문에, 14카운트(약 1ms) 주기를 유지하려면 ISR마다 TCNT0 = 242로 재설정해야 합니다."
    },

    // Unit 2: ADC & CdS (7문제)
    {
      id: "q8", unit: "cds",
      q: "ATmega128의 ADC 변환 해상도(정밀도)와 출력값 범위, 그리고 이를 한 번에 읽는 매크로는?",
      options: ["8비트 (0~255), ADCL", "10비트 (0~1023), ADCW", "12비트 (0~4095), ADCW", "16비트 (0~65535), ADCH"],
      ans: 1,
      exp: "ATmega128 ADC는 10비트(0~1023) 정밀도이며, ADCL+ADCH를 한 번에 읽기 위해 16비트 매크로 ADCW를 사용합니다."
    },
    {
      id: "q9", unit: "cds",
      q: "AVCC 기준전압과 PF3(ADC3) 채널을 선택하는 ADMUX 설정으로 틀린 것은?",
      options: ["ADMUX = 0b01000011;", "ADMUX = 0x43;", "ADMUX = (1<<REFS0) | 0x03;", "ADMUX = 0x34;"],
      ans: 3,
      exp: "REFS1:0=01(Bit6=1 → 0x40), MUX4:0=00011(0x03)이므로 합치면 0x43 (= 0b01000011)입니다. 0x34는 잘못된 값입니다."
    },
    {
      id: "q10", unit: "cds",
      q: "ADMUX 레지스터에서 REFS1=1, REFS0=1로 설정했을 때 선택되는 기준전압은?",
      options: ["외부 AREF 핀 전압", "AVCC (보통 5V)", "내부 2.56V 기준전압", "GND (0V)"],
      ans: 2,
      exp: "REFS1:0 = 00(외부 AREF), 01(AVCC 5V), 11(내부 2.56V 기준전압)입니다."
    },
    {
      id: "q11", unit: "cds",
      q: "ADCSRA = (1<<ADEN) | (1<<ADIE) | (1<<ADPS1) | (1<<ADPS0); 로 설정했을 때 ADC 분주비는?",
      options: ["2분주", "4분주", "8분주", "16분주"],
      ans: 2,
      exp: "ADPS2=0, ADPS1=1, ADPS0=1 → 011 조합은 8분주입니다."
    },
    {
      id: "q12", unit: "cds",
      q: "main()에서 최초 변환 시작 시 'ADCSRA = (1<<ADSC);' 대신 'ADCSRA |= (1<<ADSC);'를 써야 하는 이유는?",
      options: ["연산 속도가 더 빠르기 때문", "기존에 설정해 둔 ADEN, ADIE, ADPS 비트가 0으로 덮어쓰기 되는 것을 방지하기 위해", "ADSC는 읽기 전용 비트이기 때문", "컴파일 에러가 발생하기 때문"],
      ans: 1,
      exp: "단순 대입(=)을 사용하면 ADSC(Bit 6)만 1이 되고 나머지 ADEN, ADIE, ADPS 비트가 모두 0으로 초기화되어 ADC가 동작하지 않습니다."
    },
    {
      id: "q13", unit: "cds",
      q: "단일 변환 모드(ADFR=0)에서 변환 완료 시 ADSC 비트의 변화와 이에 따른 ISR(ADC_vect) 내부 필수 코드는?",
      options: ["ADSC가 1로 유지됨 → 별도 코드 불필요", "ADSC가 자동으로 0으로 복귀 → ADCSRA |= (1<<ADSC); 로 재시작 필요", "ADSC가 반전됨 → ADCSRA &= ~(1<<ADSC); 필요", "ADEN이 0으로 꺼짐 → ADEN 재설정 필요"],
      ans: 1,
      exp: "단일 변환 모드에서는 변환이 끝나면 ADSC가 자동으로 0이 되므로, ISR(ADC_vect) 안에서 ADCSRA |= (1<<ADSC); 로 다음 변환을 시작해야 합니다."
    },
    {
      id: "q14", unit: "cds",
      q: "인터럽트 서비스 루틴(ISR)과 main() 함수가 공유하는 adc_data 변수 앞에 'volatile' 키워드를 붙이는 이유는?",
      options: ["변수 크기를 16비트로 늘리기 위해", "컴파일러 최적화로 인해 변수 변경이 무시되는 것을 방지하고 항상 메모리에서 최신값을 읽게 하기 위해", "변수를 읽기 전용 상수로 만들기 위해", "음수 값을 저장하기 위해"],
      ans: 1,
      exp: "ISR에서 값이 수시로 바뀌는 변수는 volatile로 선언해야 while(1) 루프가 컴파일러 최적화로 옛날 값을 캐싱하는 버그를 막을 수 있습니다."
    },

    // Unit 3: 16-Bit Timer & Full Color LED (7문제)
    {
      id: "q15", unit: "led16",
      q: "HBE-MCU-Multi II의 Full Color LED는 공통 애노드(Common Anode) 방식이다. 디지털(0/1) 제어 시 LED가 켜지는(ON) 신호는?",
      options: ["1 (HIGH)", "0 (LOW)", "교류 신호", "플로팅 상태"],
      ans: 1,
      exp: "공통 애노드(Common Anode) 방식은 출력이 0(LOW)일 때 전류가 흘러 LED가 켜지고, 1(HIGH)일 때 꺼집니다."
    },
    {
      id: "q16", unit: "led16",
      q: "full_color_led.c (PB7=B, PB6=G, PB5=R, 공통 애노드)에서 PORTB = 0b10000000; 을 출력하면 나타나는 색상은?",
      options: ["파랑 (Blue)", "빨강 (Red)", "노랑 (Yellow)", "청록 (Cyan)"],
      ans: 2,
      exp: "Bit7(B)=1(OFF), Bit6(G)=0(ON), Bit5(R)=0(ON)이므로 R+G가 켜져 노랑(Yellow)이 됩니다!"
    },
    {
      id: "q17", unit: "led16",
      q: "full_color_led.c에서 Full Color LED를 완전히 끄고(검정) 싶을 때와 흰색(전체 ON)으로 켤 때의 PORTB 값은?",
      options: ["검정: 0b00000000 / 흰색: 0b11100000", "검정: 0b11100000 / 흰색: 0b00000000", "검정: 0b11111111 / 흰색: 0b10101010", "검정: 0b01100000 / 흰색: 0b11000000"],
      ans: 1,
      exp: "공통 애노드(Active-LOW)이므로 검정(모두 OFF)은 0b11100000, 흰색(R,G,B 모두 ON)은 0b00000000 입니다."
    },
    {
      id: "q18", unit: "led16",
      q: "공통 애노드 Full Color LED를 16비트 타이머 PWM으로 제어할 때 TCCR1A의 COM1A/B/C 비트를 '11'(반전 모드)로 설정하는 이유는?",
      options: ["클럭 속도를 2배로 높이기 위해", "Active-LOW 특성 때문에 반전 모드를 써야 OCR 값이 클수록 밝아지기 때문", "비반전 모드는 16비트 타이머에서 지원하지 않기 때문", "소비 전력을 줄이기 위해"],
      ans: 1,
      exp: "공통 애노드는 LOW 구간이 길수록 밝아지므로, 반전 PWM 모드(COM1x=11)를 사용하면 직관적으로 OCR1x=255가 최대 밝기, 0이 OFF가 됩니다."
    },
    {
      id: "q19", unit: "led16",
      q: "TCCR1A = 0xFD; 를 2진수로 정확히 변환한 값과 설정 내용은?",
      options: ["0b11111011 — COM1C=10 비반전", "0b11111101 — COM1A/B/C=11(반전 모드), WGM11=0, WGM10=1", "0b11110101 — COM1B=01 토글", "0b11011111 — COM1A=11"],
      ans: 1,
      exp: "0xF = 1111, 0xD = 1101 이므로 0xFD = 0b11111101 입니다. (COM1A/B/C 모두 11, WGM10=1)"
    },
    {
      id: "q20", unit: "led16",
      q: "TCCR1B = 0x02; (0b00000010)로 설정했을 때 Timer 1의 분주비는?",
      options: ["1분주", "8분주", "32분주", "64분주"],
      ans: 1,
      exp: "CS12:11:10 = 010 은 Timer 1에서 8분주를 의미합니다."
    },
    {
      id: "q21", unit: "led16",
      q: "16비트 타이머 1 PWM에서 PB5(Red), PB6(Green), PB7(Blue)에 각각 대응하는 출력 비교 레지스터 연결이 올바른 것은?",
      options: ["PB5=OCR1CL, PB6=OCR1BL, PB7=OCR1AL", "PB5=OCR1AL, PB6=OCR1BL, PB7=OCR1CL", "PB5=OCR0, PB6=OCR1A, PB7=OCR2", "PB5=TCNT1, PB6=OCR1A, PB7=OCR1B"],
      ans: 1,
      exp: "PB5는 OC1A(OCR1AL/OCR1A), PB6는 OC1B(OCR1BL/OCR1B), PB7은 OC1C(OCR1CL/OCR1C) 핀입니다."
    },

    // Unit 4: Relay, Mini Fan & Integrated App (7문제)
    {
      id: "q22", unit: "relay",
      q: "릴레이(Relay)의 동작 원리에 대한 설명으로 옳은 것은?",
      options: ["빛의 세기에 따라 저항값이 변한다", "코일에 전류를 흘려 발생한 자력으로 철편을 당겨 스위치 접점을 개폐한다", "온도에 따라 바이메탈이 휘어져 전류를 차단한다", "전압을 디지털 10비트 숫자로 변환한다"],
      ans: 1,
      exp: "릴레이는 철심 코일에 전류가 흐르면 자력이 발생하여 철편을 끌어당겨 접점을 개폐하는 전자식 스위치입니다."
    },
    {
      id: "q23", unit: "relay",
      q: "릴레이의 주요 특징 7가지 중 응답시간으로 옳은 범위는?",
      options: ["0.1 [ms] ~ 1 [ms]", "3 [ms] ~ 17 [ms]", "50 [ms] ~ 100 [ms]", "1 [s] ~ 5 [s]"],
      ans: 1,
      exp: "릴레이의 응답시간은 3 [ms] ~ 17 [ms] 입니다."
    },
    {
      id: "q24", unit: "relay",
      q: "릴레이가 ON/OFF 될 때 스프링에 의한 기계적 진동으로 접점이 미세하게 붙었다 떨어졌다 반복하는 현상은?",
      options: ["오버플로우 (Overflow)", "채터링 (Chattering)", "프리러닝 (Free Running)", "인버팅 (Inverting)"],
      ans: 1,
      exp: "스프링 진동으로 인한 접점 떨림 현상을 채터링(Chattering)이라고 합니다."
    },
    {
      id: "q25", unit: "relay",
      q: "다음 중 릴레이의 특징(7가지)에 해당하지 않는 것은?",
      options: ["주위 온도에 거의 영향을 받지 않는다", "각 접점 간 전기적으로 절연되어 있으며 동작 확인이 가능하다", "ON/OFF 시 소음이 전혀 발생하지 않는다", "접점이 떨어질 때 아크 발생으로 접점 산화 우려가 있다"],
      ans: 2,
      exp: "릴레이는 기계식 접점이 움직이므로 ON/OFF 시 딸깍거리는 소음이 발생합니다."
    },
    {
      id: "q26", unit: "relay",
      q: "미니 팬(PB0)을 릴레이로 구동할 때, 핀을 출력으로 설정하고 팬을 켜는(ON) 코드로 옳은 것은?",
      options: ["DDRB = 0x00; PORTB = 0x01;", "DDRB = 0x01; PORTB = 0x01;", "DDRB = 0x01; PORTB = 0x00;", "DDRF = 0x01; PORTF = 0x01;"],
      ans: 1,
      exp: "PB0은 PORTB의 0번 비트(0x01)이므로 DDRB = 0x01로 출력 설정 후 PORTB = 0x01로 릴레이 ON(팬 구동)합니다."
    },
    {
      id: "q27", unit: "relay",
      q: "Raw #2 통합 실습(CdS + LED + Mini Fan)에서 adc_data가 720일 때(어두움, 기준 600)의 동작 결과는?",
      options: ["LED 빨간색(255,0,0) + 팬 중지(PORTB=0x00)", "LED 흰색(255,255,255) + 팬 작동(PORTB=0x01)", "LED 초록색(0,255,0) + 팬 작동(PORTB=0x01)", "LED 꺼짐(0,0,0) + 팬 중지(PORTB=0x00)"],
      ans: 0,
      exp: "Raw #2 기준에서는 if(adc_data >= 600)일 때 OCR1AL=255, OCR1BL=0, OCR1CL=0(빨간색) + PORTB=0x00(팬 중지)로 동작합니다."
    },
    {
      id: "q28", unit: "relay",
      q: "통합 실습 코드에서 PB0(미니 팬), PB5~7(Full Color LED), PF3(CdS)를 모두 사용할 때 필요한 DDR 설정으로 옳은 것은?",
      options: ["DDRB = 0x01; DDRF = 0xFF;", "DDRB = 0xFF; DDRF = 0x00;", "DDRB = 0x00; DDRF = 0xFF;", "DDRB = 0xE0; DDRF = 0x08;"],
      ans: 1,
      exp: "PB0과 PB5,6,7 모두 출력이므로 DDRB = 0xFF, PF3(ADC3)는 아날로그 입력이므로 DDRF = 0x00 (및 PORTF = 0x00)으로 설정합니다."
    }
  ]
};
