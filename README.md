# 충북청주지역자활센터 업무관리 시스템

## 개요

참여주민 관찰일지, 설문지, 상담일지, 출퇴근 기록, 업무보고 등을 웹에서 입력하면 자동으로 구글 스프레드시트에 저장되는 시스템입니다.

## 주요 기능

- **관찰일지**: 참여주민 활동 관찰 기록 (표정, 위생, 태도, 기분 등)
- **설문지**: 만족도 조사 및 프로그램 평가
- **상담일지**: 사례관리 상담 기록
- **출퇴근 기록**: 참여주민 출퇴근 관리
- **업무보고**: 일일 업무 보고서 작성
- **대시보드**: 제출 내역 조회 및 통계

## 배포 방법

### 1단계: 파일 구조 확인

```
observation-system/
├── index.html          # 메인 페이지
├── observation.html    # 관찰일지
├── survey.html         # 설문지
├── counseling.html     # 상담일지
├── attendance.html     # 출퇴근 기록
├── report.html         # 업무보고
├── dashboard.html      # 대시보드
├── style.css          # 공통 스타일
└── google-apps-script.js  # 백엔드 스크립트
```

### 2단계: Google Apps Script 설정

#### 2-1. 스프레드시트에서 Apps Script 열기

1. Google 스프레드시트 열기: https://docs.google.com/spreadsheets/d/1HwP_UdJdxKrp21hHYmi5GhhIzM4DmZaB8z0AMIi2IPM/edit
2. 상단 메뉴: **확장 프로그램** > **Apps Script** 클릭
3. 새 프로젝트 생성됨

#### 2-2. 코드 복사-붙여넣기

1. `google-apps-script.js` 파일 내용 전체 복사
2. Apps Script 편집기에 붙여넣기
3. 파일명을 `코드.gs`로 변경 (선택사항)

#### 2-3. 웹 앱으로 배포

1. 상단 **배포** 버튼 클릭
2. **새 배포** 선택
3. 설정:
   - **유형 선택**: 웹 앱
   - **설명**: 충북청주자활센터 업무관리 시스템
   - **실행 계정**: 나
   - **액세스 권한**: **모든 사용자** (센터 직원 14명이 접근)
4. **배포** 클릭
5. **웹 앱 URL** 복사 (예: https://script.google.com/macros/s/AKfy...xyz/exec)

#### 2-4. HTML 파일에 URL 삽입

각 HTML 파일에서 아래 코드를 찾아 웹 앱 URL로 교체:

```javascript
const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
```

→

```javascript
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfy...xyz/exec';
```

**교체할 파일**:
- observation.html
- survey.html
- counseling.html
- attendance.html
- report.html
- dashboard.html

### 3단계: GitHub Pages 배포

#### 3-1. GitHub 저장소 생성

1. GitHub 로그인: https://github.com/login
   - 계정: `hoyeongjeong3371-dotcom`
2. 새 저장소 생성:
   - 이름: `cjcenter-work` (또는 원하는 이름)
   - 공개/비공개: **Private** (보안)
   - Initialize with README: 체크 안 함
3. 저장소 생성 완료

#### 3-2. 파일 업로드

**방법 1: 웹 인터페이스 사용 (간단)**

1. 저장소 페이지에서 **Add file** > **Upload files** 클릭
2. 모든 HTML, CSS 파일 드래그 앤 드롭
3. Commit message: "초기 업로드"
4. **Commit changes** 클릭

**방법 2: Git 명령어 사용 (권장)**

```bash
# 로컬 폴더에서 실행
cd observation-system
git init
git add .
git commit -m "초기 업로드"
git remote add origin https://github.com/hoyeongjeong3371-dotcom/cjcenter-work.git
git push -u origin main
```

#### 3-3. GitHub Pages 활성화

1. 저장소 **Settings** > **Pages** 메뉴
2. Source: **Deploy from a branch**
3. Branch: **main** / **/ (root)** 선택
4. **Save** 클릭
5. 배포 완료 (1~2분 소요)
6. 접속 URL: `https://hoyeongjeong3371-dotcom.github.io/cjcenter-work/`

### 4단계: 테스트

#### 4-1. 홈페이지 접속

1. `https://hoyeongjeong3371-dotcom.github.io/cjcenter-work/` 접속
2. 메인 페이지 확인

#### 4-2. 관찰일지 테스트

1. **관찰일지** 카드 클릭
2. 양식 입력:
   - 작성일자: 오늘 날짜
   - 작성자: 본인 이름
   - 참여주민: P001 - 홍길동
   - 표정, 위생, 태도, 기분 선택
   - 특이사항 입력
3. **제출하기** 버튼 클릭
4. 성공 메시지 확인

#### 4-3. 스프레드시트 확인

1. 구글 스프레드시트 열기
2. 새 탭 **관찰일지** 생성 확인
3. 제출한 데이터 저장 확인

## 참여주민 명단 자동 로드

### 실제 스프레드시트 연동

**스프레드시트 정보**
- URL: https://docs.google.com/spreadsheets/d/1HwP_UdJdxKrp21hHYmi5GhhIzM4DmZaB8z0AMIi2IPM/edit
- 시트: 충북청주지역자활센터 참여주민 DB
- 관리코드 형식: CJ-2109-001, CJ-2211-001 등

**자동 연동 기능**
1. 페이지 로드 시 자동으로 참여주민 140명 명단 불러오기
2. 관리코드, 성명, 사업단 정보 표시
3. 스프레드시트 업데이트 시 자동 반영

**작동 방식**
- 홈페이지 열 때마다 최신 명단 자동 조회
- 드롭다운에 "CJ-2109-001 - 강미정 (2호점느티나무)" 형식으로 표시
- 관리코드 기반으로 데이터 저장

## 보안 권장사항

1. **GitHub 저장소 Private 설정**: 외부 노출 방지
2. **Google Apps Script 액세스 제한**: 필요시 특정 도메인만 허용
3. **로그인 기능 추가**: Google OAuth 연동 (고급 기능)

## 유지보수

### 양식 항목 추가/수정

1. HTML 파일에서 `<form>` 내부 수정
2. `google-apps-script.js`의 해당 함수 수정 (예: `saveObservation`)
3. 스프레드시트 헤더 수정

### 새 양식 추가

1. 기존 HTML 파일 복사 (예: observation.html → new-form.html)
2. 양식 내용 수정
3. `google-apps-script.js`에 새 함수 추가
4. `index.html`에 새 카드 추가

## 문제 해결

### 제출 시 오류 발생

1. Google Apps Script 웹 앱 URL이 올바른지 확인
2. 브라우저 콘솔(F12) 에러 메시지 확인
3. Apps Script 로그 확인: Apps Script 편집기 > 실행 > 로그 보기

### 데이터가 저장되지 않음

1. Google Apps Script 권한 승인 여부 확인
2. 스프레드시트 ID가 올바른지 확인
3. 네트워크 연결 상태 확인

## 추가 기능 구현 가능

1. **Google OAuth 로그인**: 작성자 자동 인증
2. **사진 업로드**: Google Drive 연동
3. **실시간 알림**: 제출 시 이메일 또는 슬랙 알림
4. **엑셀 다운로드**: 대시보드에서 데이터 내보내기
5. **통계 차트**: 대시보드 시각화 강화

## 지원

문제 발생 시 GitHub Issues에 등록하거나 센터 IT 담당자에게 문의하세요.

---

**제작일**: 2025-02-02  
**버전**: 1.0 (프로토타입)  
**제작**: Claude AI with 캡틴
