# 배포 후 테스트 가이드

## 개요

실제 스프레드시트(1HwP_UdJdxKrp21hHYmi5GhhIzM4DmZaB8z0AMIi2IPM)와 연동하여 140명 참여주민 명단을 자동으로 불러오는 시스템입니다.

---

## 1단계: Google Apps Script 배포

### 1-1. Apps Script 열기

1. 스프레드시트 열기: https://docs.google.com/spreadsheets/d/1HwP_UdJdxKrp21hHYmi5GhhIzM4DmZaB8z0AMIi2IPM/edit
2. 상단 메뉴: **확장 프로그램** > **Apps Script**
3. 새 프로젝트 생성됨

### 1-2. 코드 붙여넣기

1. `google-apps-script.js` 파일 전체 내용 복사
2. Apps Script 편집기에 붙여넣기
3. **저장** 버튼 클릭 (Ctrl+S)

### 1-3. 웹 앱 배포

1. 상단 **배포** 버튼 클릭
2. **새 배포** 선택
3. 설정:
   ```
   유형: 웹 앱
   설명: 충북청주자활센터 업무관리
   실행 계정: 나
   액세스 권한: 모든 사용자
   ```
4. **배포** 클릭
5. **웹 앱 URL** 복사
   - 형식: `https://script.google.com/macros/s/AKfy...xyz/exec`

### 1-4. 권한 승인

첫 배포 시 권한 승인 필요:
1. "승인이 필요합니다" 메시지 → **권한 검토** 클릭
2. 구글 계정 선택
3. "이 앱은 Google에서 확인하지 않았습니다" → **고급** 클릭
4. **[프로젝트명](안전하지 않은 페이지)로 이동** 클릭
5. **허용** 클릭

---

## 2단계: HTML 파일 수정

웹 앱 URL을 각 HTML 파일에 삽입해야 합니다.

### 수정할 파일 (총 6개)

1. observation.html
2. survey.html
3. counseling.html
4. attendance.html
5. report.html
6. dashboard.html

### 수정 방법

각 파일에서 아래 코드를 찾아:

```javascript
const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
```

→ 복사한 웹 앱 URL로 교체:

```javascript
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfy...xyz/exec';
```

**주의:** URL 끝에 `/exec`가 있어야 합니다!

---

## 3단계: 로컬 테스트

GitHub에 업로드하기 전에 로컬에서 먼저 테스트하세요.

### 3-1. 브라우저에서 HTML 파일 열기

1. `observation.html` 파일 더블클릭
2. 브라우저에서 열림

### 3-2. 참여주민 목록 확인

1. 페이지가 로드되면 "참여주민 선택" 드롭다운 확인
2. "불러오는 중..." → "CJ-2109-001 - 강미정 (2호점느티나무)" 등으로 변경되어야 함
3. 드롭다운 클릭하여 140명 명단 확인

### 3-3. 테스트 제출

1. 모든 필드 입력:
   - 작성일자: 오늘
   - 작성자: 본인 이름
   - 참여주민: 아무나 선택
   - 표정, 위생, 태도, 기분 선택
   - 특이사항 입력
2. **제출하기** 클릭
3. "✓ 관찰일지가 성공적으로 제출되었습니다." 메시지 확인

### 3-4. 스프레드시트 확인

1. 스프레드시트 다시 열기
2. 새로 생성된 **관찰일지** 시트(탭) 확인
3. 제출한 데이터가 저장되었는지 확인

---

## 4단계: GitHub Pages 배포

로컬 테스트가 성공하면 GitHub에 업로드하세요.

### 4-1. GitHub 저장소 생성

1. https://github.com/login
2. 계정: `hoyeongjeong3371-dotcom`
3. **New repository** 클릭
4. 설정:
   ```
   Repository name: cjcenter-work
   설명: 충북청주지역자활센터 업무관리 시스템
   Private 선택
   ```
5. **Create repository** 클릭

### 4-2. 파일 업로드

**방법 1: 웹 인터페이스 (간단)**

1. **Add file** > **Upload files**
2. 모든 HTML, CSS, JS 파일 드래그
3. Commit message: "스프레드시트 연동 완료"
4. **Commit changes**

**방법 2: Git 명령어 (권장)**

```bash
cd observation-system
git init
git add .
git commit -m "스프레드시트 연동 완료"
git remote add origin https://github.com/hoyeongjeong3371-dotcom/cjcenter-work.git
git push -u origin main
```

### 4-3. GitHub Pages 활성화

1. 저장소 **Settings** 메뉴
2. 좌측 **Pages** 클릭
3. Source: **Deploy from a branch**
4. Branch: **main** / **/ (root)**
5. **Save**
6. 1~2분 대기
7. 상단에 URL 표시: `https://hoyeongjeong3371-dotcom.github.io/cjcenter-work/`

---

## 5단계: 최종 테스트

### 5-1. 홈페이지 접속

```
https://hoyeongjeong3371-dotcom.github.io/cjcenter-work/
```

### 5-2. 관찰일지 테스트

1. **관찰일지** 카드 클릭
2. 참여주민 드롭다운에서 140명 확인
3. 양식 작성 후 제출
4. 스프레드시트에서 데이터 확인

### 5-3. 다른 양식 테스트

- 설문지
- 상담일지
- 출퇴근 기록
- 업무보고

각 양식마다 별도 시트(탭)에 저장됨

---

## 문제 해결

### 참여주민 목록이 로드되지 않음

**증상:** "불러오는 중..." 그대로 표시

**원인 1:** Google Apps Script URL 오류
- HTML 파일의 SCRIPT_URL 확인
- URL 끝에 `/exec` 있는지 확인

**원인 2:** CORS 오류
- Apps Script 배포 시 "모든 사용자" 선택했는지 확인
- 웹 앱을 "새 배포"로 다시 배포

**확인 방법:**
1. 브라우저에서 F12 (개발자 도구)
2. Console 탭 확인
3. 오류 메시지 확인

### 데이터가 저장되지 않음

**원인 1:** 스프레드시트 ID 오류
- `google-apps-script.js` 파일의 SPREADSHEET_ID 확인
- `1HwP_UdJdxKrp21hHYmi5GhhIzM4DmZaB8z0AMIi2IPM` 맞는지 확인

**원인 2:** 권한 문제
- Apps Script 권한 재승인
- 스프레드시트 공유 설정 확인

### 관리코드 형식이 다름

현재 설정:
- B열: 관리코드 (CJ-2109-001 형식)
- C열: 성명
- E열: 사업단
- 4행부터 데이터 시작

만약 다른 형식이면:
1. `google-apps-script.js` 파일의 `getParticipantList()` 함수 수정
2. 열 번호(인덱스) 조정

---

## 추가 기능 (선택)

### 1. 직원별 구글 로그인

작성자 자동 인증

### 2. 사진 업로드

구글 드라이브 연동

### 3. 제출 알림

이메일 또는 슬랙 알림

### 4. 데이터 내보내기

엑셀 다운로드 기능

---

## 지원

문제 발생 시:
1. F12 → Console에서 오류 확인
2. Apps Script → 실행 → 로그 확인
3. GitHub Issues 등록

---

**배포 완료 체크리스트**

- [ ] Google Apps Script 배포 완료
- [ ] 웹 앱 URL 복사
- [ ] HTML 파일 6개 수정 완료
- [ ] 로컬 테스트 성공
- [ ] GitHub 저장소 생성
- [ ] 파일 업로드 완료
- [ ] GitHub Pages 활성화
- [ ] 최종 홈페이지 접속 확인
- [ ] 관찰일지 제출 테스트
- [ ] 스프레드시트 저장 확인

모두 체크되면 배포 완료!
