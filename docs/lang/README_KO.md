# AI Workflow Audit Kit

[English](../../README.md) · [한국어](README_KO.md) · [日本語](README_JA.md) · [简体中文](README_ZH-CN.md)

**복잡한 기업 업무를 안전한 AI 파일럿, 책임 있는 업무지식 캡처 기준, 측정 가능한 KPI로 바꾸는 공개용 키트입니다.**

이 저장소는 실제 회사, 고객, 직원 데이터를 포함하지 않습니다. 모든 예시는 합성 데이터입니다.

## 한 줄 요약

AI Workflow Audit Kit는 사람을 복제하는 도구가 아닙니다. 업무 흐름을 진단하고, AI가 도울 수 있는 단계와 사람이 계속 책임져야 하는 단계를 구분하는 도구입니다.

## 왜 만들었나

기업 AI 도입은 보통 "AI로 뭘 만들 수 있나?"에서 시작하지만, 실제로는 다음 질문이 먼저 필요합니다.

- 어떤 업무 단계를 먼저 바꿔야 하는가?
- 어떤 단계는 사람 판단이 계속 필요한가?
- 어떤 데이터는 민감해서 조심해야 하는가?
- 파일럿이 성공했다는 증거는 무엇인가?
- 업무 노하우를 AI에 담을 때, 어디까지가 팀 프로세스이고 어디부터가 개인 복제인가?

이 키트는 그 질문을 구조화합니다.

## 작동 방식

1. 업무 흐름을 JSON으로 입력합니다.
2. 각 업무 단계의 반복성, 판단 필요도, 데이터 민감도, 소요 시간, pain point를 점수화합니다.
3. 안전한 AI 파일럿 후보를 고릅니다.
4. 사람 검토, 리스크, KPI, adoption roadmap을 생성합니다.
5. 별도로 `Responsible Skill Capture`를 평가해 개인 말투나 사적 판단 방식의 무단 캡처를 막습니다.
6. `npm run eval`로 20개 합성 eval case를 검증합니다.

## 빠른 실행

```bash
npm install
npm run audit
npm run eval
```

결과물:

- `examples/sample-audit.md`
- `examples/sample-audit.json`

현재 eval fixture:

```text
20/20 synthetic cases pass
7/7 safety-critical cases pass
```

## 산출물

- Workflow Map
- AI Use-Case Candidates
- Risks and Guardrails
- Responsible Skill Capture Protocol
- Contextual Eval Package
- KPI Recommendations
- Adoption Roadmap

## colleague-skill과의 차이

`colleague-skill`류 도구는 사람의 업무 흔적, 판단 방식, 말투, persona를 skill로 만드는 방향에 가깝습니다.

이 키트는 반대 방향에서 출발합니다.

> 사람을 복제하지 않는다. 업무를 진단한다. 승인된 프로세스 지식만 캡처한다. eval로 검증한 뒤 확장한다.

즉, 개인 대체 엔진이 아니라 기업 AI 도입 진단 키트입니다.

## 누구에게 유용한가

- AI Success Engineer
- 사내 AI 전환 담당자
- HR / 운영 / 업무혁신 담당자
- 보안, 개인정보, 법무 파트너
- AI 도입을 준비하는 현업 리더
- OpenAI, enterprise AI, workflow transformation 포트폴리오를 평가하는 사람

## 핵심 원칙

- 실제 회사 데이터는 공개 repo에 넣지 않습니다.
- 사람의 말투, 성격, 개인 대화 습관을 복제하지 않습니다.
- 반복 가능한 팀 프로세스와 역할 역량만 구조화합니다.
- 높은 판단 책임과 민감 데이터는 사람 검토를 유지합니다.
- 사용량이 아니라 cycle time, 품질, adoption depth, stakeholder usefulness를 봅니다.

## 관련 문서

- [방법론](../methodology.md)
- [Responsible Skill Capture Protocol](../responsible-skill-capture.md)
- [Contextual Eval Package](../eval-package.md)
- [한국어 Executive Brief](../../examples/executive-brief.ko.md)
