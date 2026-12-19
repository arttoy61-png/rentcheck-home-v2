# Rent Check HOME 작업 진입 지침

**필독 · HOME 글 발행과 일일 HOME·외부 점검**

두 작업 모두 시작 전에 [새 글 서체·양식과 일일 점검 기준](docs/home-content-guidelines.md#home-daily-read-first)을 읽는다. 발행한 글과 점검한 페이지의 실제 URL을 작업 기록에 남긴다.

HOME 가이드·직접 작성하는 분석 글을 새로 쓰거나 고칠 때는 작업 시작 전에 [공통 작성·발행 기준](docs/home-content-guidelines.md)을 읽는다. 이 문서가 작성 기준의 단일 원본이며, 별도 SEO 규칙 복사본을 만들지 않는다.

게시 대상은 `arttoy61-png/rentcheck-home-v2`의 최신 `main`이다. 이 저장소의 `CNAME`은 `rent-check.kr`이다. `arttoy61-png/rent-check`는 별도 데이터·기존 도구 저장소이며 HOME 글의 최종 게시 저장소로 혼동하지 않는다. `rentcheck-preview`는 이번 HOME 글 발행 대상이 아니다.

기존 작성·업로드·예약 흐름과 글 템플릿을 유지한다. 이 안내는 새로운 생성기·예약·발행 파이프라인을 만드는 지시가 아니다. 네이버 글과 자동 공고 수집은 이 작성 기준의 대상이 아니다.

실제 작업 기록에는 읽은 기준 파일 경로와 저장소 커밋, 적용한 항목을 남긴다. 파일이 저장소에 있다는 사실만으로 외부 예약 작업이 읽었다고 보고하지 않는다. 다음 예약 실행의 읽기 기록과 발행 화면 검증은 실제 실행 뒤 확인한다.


### 자체 가이드 제휴 광고

새 /blog/ 개별 가이드 및 /analysis/ 편집형 분석 글의 </head> 앞에 다음 공통 스크립트를 한 번 포함한다.

`<script defer data-offer-surface="guide" src="/assets/home/moving-offer.js?v=20261219-articles1"></script>`

본문 끝 작성자 소개 앞에 `<div data-guide-ad="interior"></div>` 한 곳을 둔다. 공통 스크립트가 본문 중간 소제목 경계에 광고를 자동 추가한다. 광고 슬롯이 이미 두 곳이면 기존 직접 지정한 위치를 유지한다. 공고 상세는 기존 생성기에서 `data-offer-surface="notice"`를 연결하여 본문 중간과 끝에 광고를 표시한다. 공식 신청·자료 확인 링크와 일정표는 유지한다. 기획전과 이사피플은 공통 스크립트가 처리하므로 글마다 링크를 복사하지 않는다. 발행 전 모바일에서 광고 중복과 가로 넘침을 확인한다.
