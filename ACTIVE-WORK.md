# ACTIVE-WORK

## QA-001 / RIG-004 P0 — 2026-12-06, verify
- 기준 main `1323b58830a98621d382d30ce3ffa6b6fc576734`, 열린 PR 0. [QA 47642032878](https://github.com/yj-yu/seoultech-rpg/actions/runs/47642032878): server 38/38 및 실제 PC/모바일 avatar/wardrobe PASS. 차량 mobile E 대체 터치 승하차 PASS, desktop은 실제 탑승 이전 onboarding clearance 실패(정문에서 출발하기 카드 열림, role=fresh, step=1, JS/console 오류 없음). [Pages 47642032827](https://github.com/yj-yu/seoultech-rpg/actions/runs/47642032827) 성공, 마지막 확인 공개 SHA 1323b588.
- roles.js에서 명소 목표 도달은 frame hook에서 처리하며 arrive가 카드 표시 후 step 증가. 기존 검사는 고정 4회 카드 닫기 이후 기다리기만 해서 느린 렌더에서 늦게 도착한 카드를 처리하지 못함. 실제 원인 후보: 초기 정문 도착 처리와 테스트 준비 경합. tests/starter-entry.js에서 역할 선택과 현재 목표 거리의 스냅샷을 같은 evaluate에서 얻고, 첫 명소 안에 있으면 실제 역할 step 증가를 기다린 뒤 기존 카드 정리 및 입력 검사. 차량 접근 거리/충돌/E/터치/하차 및 오류 단언, 탑승 이후 카드 검사 전부 보존. JavaScript Function 구문 검사, 거리 경계/이미 완료/목표 없음 등 6개 모의 조건과 기존 승하차 검사 이후 본문 동일성 검사 PASS. 변경 SHA는 이 파일과 같은 commit. 실제 브라우저 신규 결과 미확인(로컬 GitHub DNS 실패).
- 보호: 게임 코드, 캐릭터, 저장, 지도, 차량, 기존 workflow, 스케줄 무변경. 다음 한 가지: 새 SHA의 기존 QA와 Pages 결과 확인. desktop 첫 명소 도달 및 E/터치 정차 승하차 실패면 로그로 원인 검토. 신규 패치 타 학교 확산 금지 전 실제 QA 확인. 실기기 FPS, 실제 두 클라이언트, 주행/점프 결합 미검증.
- 다른 확인: 부경대 [47639194346](https://github.com/yj-yu/pknu-rpg/actions/runs/47639194346) 모든 검사 성공 및 Pages 47639194345 성공. 시립대 [47642041662](https://github.com/yj-yu/UOS-rpg/actions/runs/47642041662) server 38/38 및 실제 PC/모바일 승하차 PASS, avatar screenshot 30초 timeout 실패, Pages 47642041649 성공. 시립대 미변경. 공용 템플릿 최신 14e84def Pages 47644483458 skipped, 후보 확산 보류. 새 세션 초기화 주장 없음.

## CULTURE-SOSE-001 P1 — 2026-12-06, verify
- 기준 main 9ffaa3a1573c205fe8a8af180e076d13fdfa460b, 열린 PR 0, 이전 [Pages 47644835275](https://github.com/yj-yu/seoultech-rpg/actions/runs/47644835275) 및 [QA 47644835262](https://github.com/yj-yu/seoultech-rpg/actions/runs/47644835262) 성공, server/avatar/keyboard/touch 단계 success 확인. 기존 차량 workflow 47644835292는 skipped(합격으로 간주하지 않음).
- content/roles.json에 SOSE* 기반 창작 역할 1개(5개 순차 목표), lore.json에 일반 대사 2개 및 건물 인근 대사 2개 추가. docs/CONTENT.md 출처와 창작 구분. 변경 SHA는 본 파일과 동일 커밋. JSON 파싱, 기존 역할/명소/대사 보존, 역할 ID와 자동 2장 충돌, ko/en, 지도 건물 및 명소 참조, regex 및 가운뎃점 검사 32개 통과. 로컬 GitHub DNS 접근 실패로 실제 플레이 미실행. 신규 배포 미확인.
- 보호: 공용 엔진, 저장 키와 기존 역할 ID/순서, 지도, 차량, 캐릭터, workflow 유지. 다음 한 가지: 신규 Pages 결과 및 SOSE* 역할 5단계 실제 브라우저 플레이 확인(미검증). 기존 P0 QA 체크포인트 보존.
