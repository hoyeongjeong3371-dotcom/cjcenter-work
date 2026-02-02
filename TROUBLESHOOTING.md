# 로컬 테스트 문제 해결 가이드

## 문제 상황

로컬에서 HTML 파일을 열어서 테스트했을 때 스프레드시트에 데이터가 저장되지 않았습니다.

---

## 원인

### 1. 브라우저 보안 정책 (CORS)

로컬 파일(`file://` 프로토콜)에서 외부 서버(Google Apps Script)로 요청할 수 없습니다.

```
file:///C:/Users/.../observation.html  →  ❌ 차단됨
https://your-site.github.io/...        →  ✅ 허용됨
```

### 2. 코드 수정 필요

이전 버전에서는 실제 전송 코드가 주석 처리되어 있었습니다.

---

## 해결 완료

**모든 HTML 파일에서 실제 데이터 전송 코드를 활성화했습니다.**

이제 다시 테스트하시면 됩니다.

---

## 테스트 방법 (순서대로)

### 1단계: Google Apps Script 배포 (필수)

**아직 안 하셨다면 먼저 진행하세요!**

1. 스프레드시트 열기: https://docs.google.com/spreadsheets/d/1HwP_UdJdxKrp21hHYmi5GhhIzM4DmZaB8z0AMIi2IPM/edit
2. 확장 프로그램 > Apps Script
3. `google-apps-script.js` 파일 내용 복사-붙여넣기
4. 배포 > 새 배포 > 웹 앱
   - 액세스 권한: **모든 사용자**
5. **웹 앱 URL 복사** (중요!)

### 2단계: HTML 파일 수정

다운로드한 파일에서 아래 6개 파일을 수정하세요.

**수정할 파일**
- observation.html
- survey.html
- counseling.html
- attendance.html
- report.html
- dashboard.html

**수정 내용**

각 파일에서 이 부분을 찾아:

```javascript
const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
```

↓ 복사한 웹 앱 URL로 교체:

```javascript
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfy...xyz/exec';
```

⚠️ **주의:** URL 끝에 `/exec`가 있어야 합니다!

### 3단계: 로컬 웹 서버로 테스트 (권장)

로컬 파일을 직접 여는 대신 로컬 웹 서버를 사용하세요.

**방법 A: Python 사용**

```bash
# 파일이 있는 폴더로 이동
cd observation-system

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

그 다음 브라우저에서:
```
http://localhost:8000/observation.html
```

**방법 B: VS Code 사용**

1. VS Code에서 폴더 열기
2. 확장 프로그램 "Live Server" 설치
3. HTML 파일에서 우클릭 > "Open with Live Server"

**방법 C: Node.js 사용**

```bash
# http-server 설치
npm install -g http-server

# 실행
cd observation-system
http-server
```

브라우저에서:
```
http://localhost:8080/observation.html
```

### 4단계: 테스트 실행

1. 브라우저에서 `http://localhost:8000/observation.html` 열기
2. 양식 작성:
   - 작성일자: 오늘
   - 작성자: 본인 이름
   - 참여주민: 아무나 선택
   - 표정, 위생, 태도, 기분 선택
   - 특이사항 입력
3. **제출하기** 클릭
4. 성공 메시지 확인

### 5단계: 스프레드시트 확인

1. 스프레드시트 새로고침 (F5)
2. 하단에 **"관찰일지"** 시트(탭) 생성 확인
3. 제출한 데이터 확인

---

## 가장 간단한 방법: GitHub Pages 먼저 배포

로컬 테스트를 건너뛰고 바로 GitHub Pages에 배포하는 것이 가장 간단합니다.

### 배포 후 테스트

1. GitHub에 파일 업로드
2. GitHub Pages 활성화
3. `https://hoyeongjeong3371-dotcom.github.io/cjcenter-work/` 접속
4. 바로 테스트 가능!

이 방법이 가장 쉽고 확실합니다.

---

## 문제 해결

### 참여주민 목록이 "불러오는 중..."으로 계속 표시

**원인:** Google Apps Script URL이 잘못되었거나 배포가 안 됨

**해결:**
1. `SCRIPT_URL`이 올바른지 확인
2. URL 끝에 `/exec` 있는지 확인
3. Apps Script 배포 시 "모든 사용자" 선택했는지 확인

**확인 방법:**
- F12 (개발자 도구) > Console 탭
- 빨간색 오류 메시지 확인

### "제출 성공" 메시지가 나왔는데 스프레드시트에 없음

**원인:** `mode: 'no-cors'` 때문에 실제 오류를 확인할 수 없음

**해결:**
1. Apps Script 편집기 열기
2. 실행 > 로그 보기
3. 오류 메시지 확인

**일반적인 오류:**
- 스프레드시트 ID 오류
- 권한 문제
- 데이터 형식 오류

---

## 권장 순서

1. ✅ Google Apps Script 배포
2. ✅ HTML 파일 6개 URL 수정
3. ✅ GitHub Pages에 업로드
4. ✅ 온라인에서 테스트
5. ⏭️ 로컬 테스트는 선택사항

온라인 배포 후 테스트하는 것이 가장 확실합니다!

---

## 업데이트 내용 (2025-02-02)

- ✅ 모든 HTML 파일에서 실제 데이터 전송 코드 활성화
- ✅ `no-cors` 모드 추가로 브라우저 호환성 개선
- ✅ 로컬 웹 서버 테스트 가이드 추가

새로 다운로드한 ZIP 파일 사용하세요!
