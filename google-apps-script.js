/**
 * 충북청주지역자활센터 업무관리 시스템
 * Google Apps Script - 데이터 수신 및 스프레드시트 저장
 * 
 * 설치 방법:
 * 1. Google 스프레드시트 열기
 * 2. 확장 프로그램 > Apps Script 클릭
 * 3. 이 코드 복사-붙여넣기
 * 4. 배포 > 새 배포 > 유형: 웹 앱
 * 5. 액세스 권한: 모든 사용자
 * 6. 배포 후 웹 앱 URL 복사하여 HTML 파일에 삽입
 */

// 스프레드시트 ID (URL에서 확인)
const SPREADSHEET_ID = '1HwP_UdJdxKrp21hHYmi5GhhIzM4DmZaB8z0AMIi2IPM';

/**
 * POST 요청 처리 - 웹 앱에서 데이터 수신
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // 데이터 타입에 따라 적절한 시트에 저장
    switch(data.type) {
      case 'observation':
        saveObservation(data);
        break;
      case 'survey':
        saveSurvey(data);
        break;
      case 'counseling':
        saveCounseling(data);
        break;
      case 'attendance':
        saveAttendance(data);
        break;
      case 'report':
        saveReport(data);
        break;
      default:
        throw new Error('알 수 없는 데이터 타입');
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: '데이터가 성공적으로 저장되었습니다.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * GET 요청 처리 - 참여주민 명단 조회
 */
function doGet(e) {
  try {
    const action = e.parameter.action;
    
    if (action === 'getParticipants') {
      const participants = getParticipantList();
      return ContentService
        .createTextOutput(JSON.stringify({
          status: 'success',
          data: participants
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // 기본 응답
    return HtmlService.createHtmlOutput('충북청주지역자활센터 업무관리 시스템 API');
    
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * 관찰일지 저장
 */
function saveObservation(data) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('관찰일지');
  
  // 시트가 없으면 생성
  if (!sheet) {
    sheet = ss.insertSheet('관찰일지');
    // 헤더 작성
    sheet.appendRow([
      '작성일시',
      '작성일자',
      '작성자',
      '관리코드',
      '참여주민',
      '표정',
      '위생',
      '태도',
      '기분',
      '특이사항'
    ]);
  }
  
  // 데이터 추가
  sheet.appendRow([
    new Date(),
    data.date,
    data.writer,
    data.participant,
    data.participantText,
    data.expression,
    data.hygiene,
    data.attitude,
    data.mood,
    data.notes
  ]);
}

/**
 * 설문지 저장
 */
function saveSurvey(data) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('설문지');
  
  if (!sheet) {
    sheet = ss.insertSheet('설문지');
    sheet.appendRow([
      '작성일시',
      '작성일자',
      '작성자',
      '설문 유형',
      '응답 내용'
    ]);
  }
  
  sheet.appendRow([
    new Date(),
    data.date,
    data.writer,
    data.surveyType,
    JSON.stringify(data.answers)
  ]);
}

/**
 * 상담일지 저장
 */
function saveCounseling(data) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('상담일지');
  
  if (!sheet) {
    sheet = ss.insertSheet('상담일지');
    sheet.appendRow([
      '작성일시',
      '작성일자',
      '작성자',
      '관리코드',
      '참여주민',
      '상담 유형',
      '상담 내용',
      '조치사항'
    ]);
  }
  
  sheet.appendRow([
    new Date(),
    data.date,
    data.writer,
    data.participant,
    data.participantText,
    data.counselingType,
    data.content,
    data.action
  ]);
}

/**
 * 출퇴근 기록 저장
 */
function saveAttendance(data) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('출퇴근기록');
  
  if (!sheet) {
    sheet = ss.insertSheet('출퇴근기록');
    sheet.appendRow([
      '기록일시',
      '날짜',
      '관리코드',
      '참여주민',
      '출근시간',
      '퇴근시간',
      '비고'
    ]);
  }
  
  sheet.appendRow([
    new Date(),
    data.date,
    data.participant,
    data.participantText,
    data.checkIn,
    data.checkOut,
    data.notes
  ]);
}

/**
 * 업무보고 저장
 */
function saveReport(data) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('업무보고');
  
  if (!sheet) {
    sheet = ss.insertSheet('업무보고');
    sheet.appendRow([
      '작성일시',
      '보고일자',
      '작성자',
      '업무 구분',
      '업무 내용',
      '특이사항'
    ]);
  }
  
  sheet.appendRow([
    new Date(),
    data.date,
    data.writer,
    data.category,
    data.content,
    data.notes
  ]);
}

/**
 * 참여주민 명단 조회
 * 실제 스프레드시트에서 관리코드, 성명, 사업단 정보 추출
 */
function getParticipantList() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  
  // 첫 번째 시트 (참여주민 DB)
  const sheet = ss.getSheets()[0];
  
  // 전체 데이터 읽기
  const data = sheet.getDataRange().getValues();
  const participants = [];
  
  // 4행부터 데이터 시작 (0-based index로는 3부터)
  for (let i = 3; i < data.length; i++) {
    const managementCode = data[i][1]; // B열: 관리코드
    const name = data[i][2];            // C열: 성명
    const unit = data[i][4];            // E열: 사업단
    
    // 관리코드와 이름이 있는 경우만 추가
    if (managementCode && name) {
      participants.push({
        code: managementCode.toString().trim(),
        name: name.toString().trim(),
        unit: unit ? unit.toString().trim() : ''
      });
    }
  }
  
  return participants;
}
