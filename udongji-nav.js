// 우동지 공용 상단 내비 <udongji-nav current="consult">
(function () {
  const VERSION = 'v135 · 2026-12-04 18:04';
  // 배포 이력 — 새 배포마다 맨 앞에 한 줄 추가 (t = 푸시 시각, 한국시간)
  const HISTORY = [
    { v: 135, d: '2026-12-04', t: '18:04', c: ['사업자등록증 안내에서 "3개월 이내 최근 발급본"을 뺐어요 — 사업자등록증은 발급일과 상관없이 낼 수 있어요 (3개월 이내가 필요한 건 사업자등록증명원뿐, 페이앤 확인). 대신 "빛 반사 없이"를 넣었습니다 (고객 안내 문자 · 접수 페이지 · 상담 화면 · 계약 업무 서류 목록)'] },
    { v: 134, d: '2026-11-30', t: '21:48', c: ['셀프 접수 "도착" 알림도 이제 CS 채널로 가요 — 신규알림 채널은 새 상담신청만 받습니다 (도착·수정 알림은 모두 CS 채널)'] },
    { v: 133, d: '2026-11-30', t: '17:09', c: ['셀프 접수 "수정" 알림은 이제 신규알림 채널로 가지 않아요 — 관리자 > 슬랙 알림에 CS 채널용 주소를 넣으면 CS 채널로 갑니다 (새 접수 알림은 신규알림 채널 그대로)'] },
    { v: 132, d: '2026-11-30', t: '14:10', c: ['"계약 업무로" 넘길 때 나가는 고객 안내 문자를 카톡·문자에서 보기 쉽게 정리했어요 — 서류마다 번호 줄 아래에 설명 한 줄, 상품 구성·전자계약 안내는 묶음으로 나눴고, [마케팅 자료 혜택] 안내가 새로 들어갔어요 (작성 완료 화면, 고객 목록·계약 업무의 "안내 문자 복사" 모두 같은 문구)'] },
    { v: 131, d: '2026-11-27', t: '18:50', c: ['접수 링크를 열면 휴대폰 번호 뒷 4자리로 본인 확인을 해요 (CRM에 적힌 고객 연락처 기준, 5번 틀리면 10분 잠금) — 고객 안내 문자에도 이 안내가 한 줄 들어가요'] },
    { v: 130, d: '2026-11-27', t: '18:28', c: ['연 매출 3억 이상 안내를 접수 페이지와 같게 맞췄어요 — "중고 단말기 월 990원 / 새 제품 6,600원" 문구를 없애고 "제품 구성에 따라 월 이용료 발생, 정확한 금액은 구성 확인 후 따로 안내"로 바뀌었어요 (상담 스크립트 멘트, 고객 안내 문자, 계약 업무·사용법 안내)', '3억 이상 고객은 안내 문자·복창 멘트에 "월 0원" 대신 "월 이용료 별도 안내"로 나와요'] },
    { v: 129, d: '2026-11-27', t: '18:23', c: ['접수 링크 주소가 udongji.co.kr/apply 로 바뀌었어요 — 이제 실제 고객에게 보내도 됩니다 (예전에 만든 링크도 계속 열려요)', '상담을 "계약 업무로" 저장하면 작성 완료 화면의 안내 문자에 고객 전용 접수 링크가 자동으로 들어가요 — 카카오톡으로 그대로 보내면 고객이 서류와 정보를 직접 올려요. 상담 스크립트 6·8번 멘트도 링크 안내로 바뀌었어요', '고객 목록·계약 업무의 "안내 문자 복사"도 접수 링크가 있는 고객은 링크 안내 문구로 나와요. 링크 이용이 어려운 고객은 예전처럼 카톡으로 받아도 됩니다'] },
    { v: 128, d: '2026-11-27', t: '17:45', c: ['접수 페이지: 제출한 고객이 같은 링크로 다시 들어오면 처음부터 다시 하지 않고, 바꿀 항목만 고치거나 사진만 추가할 수 있어요', '상담 안내 문자에 고객 전용 접수 링크가 자동으로 들어가는 기능을 준비해 뒀어요 — 접수 페이지 주소를 udongji.co.kr 로 옮긴 뒤에 켭니다. 그 전까지 안내 문자와 상담 멘트는 예전 그대로이고, 접수 링크는 테스트 고객에게만 써 주세요'] },
    { v: 127, d: '2026-11-27', t: '13:22', c: ['계약 업무 고객 상세 맨 위에 "접수 링크 복사" 버튼이 생겼어요 — 고객 전용 가맹 접수 페이지 링크가 복사되니 카카오톡으로 보내면 돼요 (고객 유형에 맞는 서류만 안내돼요)', '고객이 접수 페이지에서 제출하면 서류·자동이체 정보가 계약 업무에 자동으로 들어오고, 상세 맨 위에 "셀프 접수" 표시가 붙어요'] },
    { v: 126, d: '2026-11-24', t: '18:11', c: ['홈페이지 신청 없이 상담 업무에서 직접 등록한 신규 고객이 상담원 계정에서는 저장되지 않던 문제를 고쳤어요 ("계약 업무로" 넘기면 저장 실패 오류가 뜨던 현상)'] },
    { v: 125, d: '2026-11-23', t: '16:13', c: ['상담 업무 재연락 목록의 내림차순 버튼 오른쪽에 연락 구분 버튼 두 개(부재중 · 연락)가 생겼어요 — 누르면 그 고객만 보이고, 다시 누르면 풀려요'] },
    { v: 124, d: '2026-11-23', t: '15:31', c: ['상담 업무 재연락 목록 맨 위에 칸 이름 줄(상담일 · 고객명·매장명 · 연락처 · 다음 연락)이 생겼어요 — 칸 이름을 누르면 그 칸 기준으로 정렬, 한 번 더 누르면 반대 순서', '계약 업무 고객 상세 맨 위의 연매출 3억 표시를 누르면 그 자리에서 3억 미만/3억 이상/모름으로 바꿀 수 있어요 (바꾼 기록은 메모에 한 줄 남아요)'] },
    { v: 123, d: '2026-11-23', t: '15:14', c: ['계약 업무 고객 상세 맨 위(신규/기존 · 개인/법인 · 단독/공동 옆)에 연매출 3억 이상/미만이 같이 보여요 — 3억 이상은 주황색으로 강조'] },
    { v: 122, d: '2026-11-19', t: '15:49', c: ['페이앤 접수 링크 8종을 새 링크로 모두 바꿨어요 (예전 링크는 폐기) — 계약 업무의 "페이앤 접수창 열기"와 상담 업무의 접수 양식이 새 번호로 열려요'] },
    { v: 121, d: '2026-11-18', t: '12:30', c: ['재연락 목록에서 고객마다 아래에 메모가 바로 보여요 (한 줄 — 전체는 메모 버튼)', '재연락으로 저장할 때 적는 메모는 기존 메모의 앞에 붙어요 — 최신 내용이 먼저 보여요', '재연락 목록 맨 왼쪽에 상담일이 보이고, 매장명 · 고객명 · 연락처 · 메모로 검색할 수 있어요', '소통 배지(신규 · 부1 · 연1 · 무)를 작게 줄여 이름 바로 앞에 붙였어요'] },
    { v: 120, d: '2026-11-17', t: '14:05', c: ['고객 목록의 "매장 구분" 칸을 "단계" 칸으로 바꿨어요 — 그 고객이 지금 상담 · 수취자료 · 기본정보 · 페이앤 이관 · 전자서명 · 커넥트 배송 · 완료 중 어디인지 보여요'] },
    { v: 119, d: '2026-11-17', t: '13:54', c: ['재연락 목록의 고객 칸이 한 줄로 얇아졌어요 — 고객명 · 매장명 옆에 연락처가 크게 보이고, 상태 알약(상담 연기 · 신규배정)과 이름 아래 메모 줄, "다음 연락" 글자를 뺐어요 (메모는 메모 버튼으로 확인)', '신규 · 부1 · 연1 · 무 배지 크기를 모두 같게 맞췄어요 — 옆 글자가 같은 자리에서 시작해요'] },
    { v: 118, d: '2026-11-17', t: '13:36', c: ['다음 연락은 어디서나 "11월 17일 (화) 오후 4시 30분"처럼 날짜·요일·시간까지만 보여요 — 일정 칸에 같이 적혀 있던 다른 글은 목록 · 상세 · 안내 문자 · 일일 보고에 나오지 않아요', '재연락 목록의 기간 필터(신규배정 · 오늘까지 · 2일 후까지)를 없애고, 원하는 날짜를 골라 보거나 시간 오름차순 · 내림차순으로 정렬할 수 있어요'] },
    { v: 117, d: '2026-11-17', t: '13:21', c: ['다음 연락 일정 표시를 다듬었어요 — 날짜 옆에 시간이 또렷하게 따로 보이고, 재연락 목록에서 같은 날 일정은 시간 순으로 정렬돼요', '고객 목록에서 "진행 상태" 칸을 빼고, 포기한 고객은 매장명 옆에 "포기" 표시가 붙어요', '일정 정리에서 날짜 없이 글만 적혀 있던 일정도 예외 없이 메모로 옮겨요'] },
    { v: 116, d: '2026-11-17', t: '13:02', c: ['다음 연락 일정을 "날짜(필수) + 오전/오후 · 시 · 분(선택)"으로 통일했어요 — 재연락 저장 창과 일정 수정 창이 날짜 선택 + 시간 선택으로 바뀌었고, 일정 칸에 함께 적던 글은 메모로 옮겨져요', '관리자 화면에 "일정 정리" 탭이 생겼어요 — 기존 일정에 붙어 있던 뒷내용을 표로 확인한 뒤 한 번에 메모로 옮길 수 있어요', '다음 연락 일정이 눈에 잘 보이게 바뀌었어요 — 상담 업무의 재연락 고객 목록은 버튼 왼쪽의 큰 칸에, 고객 목록은 연락처 바로 옆 칸에 날짜와 "오늘 · 내일 · N일 후 · N일 지남"이 색으로 표시돼요'] },
    { v: 115, d: '2026-11-17', t: '11:47', c: ['상담 업무의 재연락 고객 목록과 계약 업무 고객 목록에도 이름 앞에 소통 상태 배지(신규 · 부1~부3 · 연1~ · 무)가 보여요 — 고객 목록과 같은 표시'] },
    { v: 114, d: '2026-11-16', t: '20:55', c: ['재연락 고객 목록에서 고객 줄을 눌러도 더는 상담 화면으로 넘어가지 않아요 — "이어서 상담" 버튼을 눌러야 불러와요'] },
    { v: 113, d: '2026-11-16', t: '20:51', c: ['재연락 고객 목록의 메모 버튼을 누르면 이제 메모를 읽기만 하는 창이 먼저 떠요 — 고치려면 창 안의 "수정"을 누르면 돼요'] },
    { v: 112, d: '2026-11-16', t: '20:43', c: ['고객 목록과 계약 업무의 고객 상세에 "고객 포기" 버튼 추가 — 포기 이유를 고르면 바로 포기 처리돼요 (상담 업무의 고객 포기와 같은 방식)'] },
    { v: 111, d: '2026-11-16', t: '20:37', c: ['고객 목록 상세의 파란 버튼이 고객 단계에 따라 바뀌어요 — 신규배정·재연락 고객은 "상담 업무에서 열기", 수취자료부터 완료까지는 "계약 업무에서 열기"', '상담 업무에 작성 중이던 상담이 있으면 "상담 업무에서 열기"가 넘어가지 않고 "작성 중이던 상담을 먼저 처리해 주세요" 안내를 띄워요'] },
    { v: 110, d: '2026-11-16', t: '20:26', c: ['상담 업무 위쪽 재연락 고객 목록에서 캘린더 버튼 왼쪽 메모 버튼으로 고객 메모만 바로 고칠 수 있어요 — 재연락·연락 횟수에는 들어가지 않아요'] },
    { v: 109, d: '2026-11-16', t: '20:20', c: ['상담 업무 위쪽 재연락 고객 목록에서 "이어서 상담" 왼쪽 캘린더 버튼으로 다음 연락 일정만 바로 고칠 수 있어요 — 잘못 잡은 일정을 고치는 용도라 재연락·연락 횟수에는 들어가지 않아요'] },
    { v: 108, d: '2026-11-16', t: '20:09', c: ['상담 업무의 재연락·고객 포기 창에서 아래 버튼(취소 · 부재중 · 재연락 저장)의 크기를 똑같이 맞췄어요'] },
    { v: 107, d: '2026-11-16', t: '20:03', c: ['상담 업무의 "재연락" 창에서 다음 연락 칸 오른쪽 캘린더 버튼으로 날짜를 고를 수 있어요', '같은 창에 "부재중" 버튼 추가 — 누르면 재연락으로 저장하면서 부재중 +1, "재연락 저장"은 연락 +1로 기록돼요 (고객 목록 이름 옆 배지에 반영)', '이미 연락된 고객(연1 이상)에게 "부재중"을 누르면 연락 +1로 세고, 부재중은 메모와 소통 이력에 남아요'] },
    { v: 106, d: '2026-11-16', t: '19:46', c: ['고객 목록에서 부3(부재중 3회)인 고객에게 "부재중 +1"을 한 번 더 누르면 "부재중 연락은 최대 3번을 권장합니다. 포기처리해주세요." 안내가 뜨고 더는 카운트되지 않아요'] },
    { v: 105, d: '2026-11-16', t: '19:25', c: ['고객 목록의 고객명 앞에 소통 상태 배지가 생겼어요 — 신규(파랑) · 부1~부3(부재중, 연한 회색) · 연1~(연락, 진한 검정) · 무(아직 기록 없음). 고객을 눌러 상세 패널에서 "부재중 +1" · "연락 +1" · "되돌리기"로 기록하고, 누른 시각과 사람은 "소통 이력"에 쌓여요'] },
    { v: 104, d: '2026-11-11', t: '10:20', c: ['등록되지 않은 구글 계정으로 로그인하면 "등록되지 않은 계정" 안내 화면이 뜨고 자동 로그아웃돼요 — 로그인한 주소를 그대로 보여주니 관리자 계정관리의 오타를 바로 확인할 수 있어요'] },
    { v: 103, d: '2026-11-09', t: '11:20', c: ['계약 업무 기본정보(페이앤 양식)에 적은 이메일도 이제 인식해요 — 이메일이 있는데 "이메일이 없어서 뉴스레터를 못 보낸다"고 묻던 경고가 사라지고, 뉴스레터 등록도 그 이메일로 나가요'] },
    { v: 102, d: '2026-10-26', t: '15:30', c: ['모든 페이지 우측 하단에 "플레이스조 AI" 버튼 — 점주가 플레이스 순위·세팅·리뷰·키워드를 물어볼 때 조님 강의방 답변 기록을 근거로 바로 답해줘요. 대화는 탭을 닫기 전까지 유지'] },
    { v: 101, d: '2026-10-20', t: '10:40', c: ['내부 고객 메모(특이사항·재연락 이력)가 더 이상 페이앤 접수 양식·접수 텍스트로 넘어가지 않아요. 페이앤 "F. 기타" 칸은 "페이앤 전달사항"으로 비어 있고, 전달할 내용이 있을 때만 적으면 돼요', '계약 업무 진행 메모 위에 노란 "고객 히스토리" 칸 — 상담 메모와 재연락 이력이 그대로 보여요'] },
    { v: 100, d: '2026-10-19', t: '11:10', c: ['페이앤 서류 접수 링크를 우동지 전용 링크(8유형)로 전면 교체 — 상담 스크립트 접수 링크·계약 업무 서류 안내·AI 도우미 지식 모두 반영'] },
    { v: 99, d: '2026-10-19', t: '10:30', c: ['상담 스크립트 1단계 도입 멘트 변경 — "ㅇㅇㅇ님 연락처 맞으실까요? 신청하신 네이버 단말기 대리점입니다" (고객명 입력 시 이름 자동 반영)'] },
    { v: 98, d: '2026-10-15', t: '12:00', c: ['버그 수정: "나에게 배정"한 신규배정 고객이 계약 업무·홈 대기 건수에 섞여 들어가던 문제 — 상담 결과가 비어 있으면 "상담 진행"으로 간주하던 규칙에서 신규배정 상태를 제외'] },
    { v: 97, d: '2026-10-14', t: '11:50', c: ['업무 보고서에 재연락 사유(메모)와 다음 약속이 함께 나와요 · 재연락 이력에도 메모가 같이 기록돼요'] },
    { v: 96, d: '2026-10-14', t: '11:20', c: ['KPI → "업무 보고서" 버튼: 날짜를 고르면 그날 변경된 고객을 담당자별 표로 정리(오늘 진행·현재 상태·다음 액션), "슬랙용 복사"로 바로 붙여넣기'] },
    { v: 95, d: '2026-10-13', t: '10:30', c: ['뉴스레터 자동 등록 시점을 "커넥트 배송 완료" → "전자서명 완료"로 변경 (재전송 버튼·등록 배지도 전자서명 탭으로 이동)'] },
    { v: 94, d: '2026-10-05', t: '15:00', c: ['신규문의를 "나에게 배정"하면 재연락이 아니라 "신규배정" 상태로 들어가요 — 상담 업무 재연락 목록·고객 목록에 파란 "신규배정" 배지, 목록에 신규배정 필터 추가. 실제 상담 후 재연락/계약/포기로 저장하면 그때 상태가 바뀌어요'] },
    { v: 93, d: '2026-10-05', t: '14:20', c: ['상담 업무: 재연락 고객 띠에 "메모 수정" 버튼 — 지난 메모를 바로 고쳐 저장 (상담 건수·재연락 횟수 영향 없음)'] },
    { v: 92, d: '2026-10-05', t: '13:50', c: ['상담 업무: 재연락 고객을 불러오면 설명 칸 아래 노란 띠에 지난 메모·특이사항, 약속, 재연락 이력이 바로 보여요 (접기 가능)'] },
    { v: 91, d: '2026-09-30', t: '15:00', c: ['상담 업무: 유형 판별 3칸(매장 구분·사업자 형태·대표 구성)이 빨간 "필수" 표시로 바뀌고 상단 안내문·사용법도 맞춰 수정'] },
    { v: 90, d: '2026-09-30', t: '14:40', c: ['상담 업무: 유형 판별(신규/기존·개인/법인·단독/공동)을 다 골라야 계약 업무로 넘길 수 있어요 (재연락·고객 포기는 그대로)', '계약 업무: 서랍 상단 유형 배지를 눌러 유형을 바로 바꿀 수 있어요 — 서류 목록·접수 링크·기본정보가 즉시 따라가고 변경 내역은 특이사항에 남아요'] },
    { v: 89, d: '2026-09-30', t: '14:10', c: ['재연락 페이지 제거 — 재연락 고객은 상담 업무 상단 칸에서 불러와 이어서 상담, 전체 현황은 고객 목록의 "재연락" 필터(관리자)', '홈 상담 업무 카드에 "나의 재연락 N건" 표시'] },
    { v: 88, d: '2026-09-30', t: '13:35', c: ['상담 업무: 상단 두 칸 폭을 아래 3단과 맞춤, 왼쪽 아래 "맨 위로" 버튼 추가'] },
    { v: 87, d: '2026-09-30', t: '11:00', c: ['상담 업무 상단(신규문의 아래)에 "재연락 고객이 N명" 칸 — 누르면 내 재연락 목록(오늘까지·2일 후까지 필터), 고객을 누르면 아래 상담 화면에 바로 불러와요'] },
    { v: 86, d: '2026-09-24', t: '16:40', c: ['홈페이지 상담신청이 들어오면 슬랙 채널로 바로 알림 (관리자 → 슬랙 알림 탭에서 연결)'] },
    { v: 85, d: '2026-09-24', t: '16:21', c: ['신규문의에 체험단 이벤트 참여 여부 표시(참여 = 빨간 배지) + 체험단 참여/미참여 필터', '배정 시 특이사항에 체험단 참여 여부 기록'] },
    { v: 84, d: '2026-09-21', t: '15:40', c: ['상담 업무 오른쪽에 AI 도우미 — 상담 중 고객이 한 말을 적으면(예: 약정 3개월 남음) 딜러 가이드·가격표 기준으로 바로 읽을 멘트와 다음 액션을 알려줘요. 지금 화면의 유형·포스·약정 정보를 알고 답해요', '관리자 → AI 도우미 탭: API 키 설정, 질문·답변 로그 열람'] },
    { v: 83, d: '2026-09-14', t: '21:20', c: ['홈 화면 상담 업무·재연락 카드 위에도 신규문의 배너 표시', '홈페이지 → CRM 수신 서버(lead) 가동 시작'] },
    { v: 82, d: '2026-09-14', t: '20:33', c: ['홈페이지 상담신청 수신: 상담 업무·재연락 상단에 "새로 들어온 신규문의 X건" 배너 — 누르면 이름·연락처·상담 선호 수단 목록, "나에게 배정"하면 오늘 재연락 고객으로 들어가요', '아임웹 폼 → CRM 수신 서버(lead) 신설'] },
    { v: 81, d: '2026-09-14', t: '17:34', c: ['KPI: 관리자는 나만/모든 상담사 비교, 일반 상담사는 내 성과 + 전체 상담사 평균만 (전체 건수·다른 이름 비노출)'] },
    { v: 80, d: '2026-09-14', t: '17:26', c: ['재연락 필터를 전체 · 오늘까지 · 연락임박(2일 후까지) 순으로 바꾸고 기본값을 전체로'] },
    { v: 79, d: '2026-09-13', t: '03:28', c: ['사용법 전면 갱신 (5단계 계약 흐름·KPI·역할·이관·구성 변경 반영)', '상담: 인사→궁금한 점→접수 동의 흐름, 상담사 호칭, 커넥트+POS 구성(현장 설치는 POS만), 하단 바 정리', 'KPI: 수취자료·기본정보 묶음, 전환율 기본 신규 대비'] },
    { v: 78, d: '2026-09-13', t: '02:31', c: ['상담 1단계 인사말을 유입 경로별로 — Out은 "○○ 하시는 매장 맞으시죠?"(매장명 자동), Call-In·Chat-In은 매장 이름·업종을 직접 묻는 질문으로'] },
    { v: 77, d: '2026-09-13', t: '02:27', c: ['상단 메뉴바가 스크롤해도 항상 고정'] },
    { v: 76, d: '2026-09-13', t: '02:24', c: ['상담 스크립트: 권장 칸은 노란 배지(빨간 테두리 제거), 고객명·연락처만 빨간 "필수"'] },
    { v: 75, d: '2026-09-13', t: '02:18', c: ['상담 스크립트: "필수" → "권장", "작성 완료" → "계약 업무로" — 고객명·연락처만 있으면 권장 항목이 비어도 넘길 수 있음 (빠진 값은 계약 업무 기본정보에서 보완)', '재연락 날짜는 텍스트 입력만 (자동 인식)'] },
    { v: 74, d: '2026-09-13', t: '01:56', c: ['재연락 "직접 입력": 말로 쓰면 자동 날짜 인식 (다음주 월요일 오후 2시 / 9월 20일 / 3일 뒤 / 다음달 초·중순·말 등), 인식 실패 시 안내 + 날짜 선택칸', '판매 카테고리 기타 직접 입력'] },
    { v: 73, d: '2026-09-13', t: '01:31', c: ['상담 재연락 저장: 내일 · 내일모레 · 이번 주 금 · 다음 주 월 · 1주/2주 뒤 · 다음 달 초 빠른 선택, 기타는 날짜 직접 입력 + 시간·상황 메모 — 날짜가 항상 정확히 저장돼 재연락 목록 정렬에 반영'] },
    { v: 72, d: '2026-09-13', t: '01:17', c: ['고객 문자 전체를 "~합니다" 정중한 문체로 통일 — 서류 안내·재연락·포기·서명 요청·배송 안내·서류 재촉'] },
    { v: 71, d: '2026-09-13', t: '01:12', c: ['랜선·와이파이 질문에서 "모름"을 별도 버튼으로 분리 — 각각 확인 안내 말풍선과 고객 문자 문구 추가'] },
    { v: 70, d: '2026-09-13', t: '01:07', c: ['상담 스크립트 4단계에 와이파이 가능 여부 질문 추가 (필수), 불가 시 안내 문구 · 고객 목록·접수 양식에 표시'] },
    { v: 69, d: '2026-09-13', t: '01:00', c: ['계약 단계에 "기본정보" 추가 — 수취자료 → 기본정보(페이앤 접수값 입력·저장·완료) → 페이앤 이관 → 전자서명 → 배송', '마감 담당은 기본정보 완료된 고객부터 보임. 이관 탭은 값 복사·접수창 열기·사진만', '사업자등록증 자동 판독(OCR) 제거 — 정확도 부족'] },
    { v: 68, d: '2026-09-13', t: '00:45', c: ['사업자등록증 업로드 시 자동 판독(OCR, 브라우저 안에서만) — 사업자번호·사업장 소재지·법인등록번호·상호·성명·개업일을 읽어 확인 후 반영, "등록증 읽기" 버튼으로 다시 실행', '반영하면 페이앤 접수 폼 사업자번호·법인번호에 바로 들어감'] },
    { v: 67, d: '2026-09-13', t: '00:29', c: ['새 역할 "마감 담당": 수취자료가 완료된 고객만 조회 (서버 규칙), 홈·메뉴에 마감 업무 카드만 표시', '마감 업무 = 계약 업무 화면에서 페이앤 접수 → 전자서명 → 커넥트 배송 완료까지 처리. 관리자 > 계정 관리에서 역할을 "마감 담당"으로 지정'] },
    { v: 66, d: '2026-09-13', t: '00:13', c: ['매장사진 항목을 페이앤 촬영 가이드대로 교체 — 간판 있음 4컷: 간판 포함 외관 · 실내 보이는 입구 · 내부 전체 · 업종 확인 / 없음 5컷: 외관 · 입구 · 도로명주소 · 내부 전체 · 업종 확인 (+도로명 확인 불가 시 임대차계약서)', '상담 스크립트 고객 안내 문자의 사진 목록도 동일하게', '진행 메모 1초 자동 저장, 매장명 옆 지도 버튼'] },
    { v: 65, d: '2026-09-13', t: '00:01', c: ['수취자료 탭: 올린 사진을 항목 아래 썸네일로 바로 확인 (클릭하면 크게), 문제 있으면 ×로 지우고 다시 업로드', '페이앤 이관 탭 사진: 드래그 대신 선택 N장 일괄 다운로드 (브라우저 제약)'] },
    { v: 64, d: '2026-09-12', t: '23:48', c: ['페이앤 이관 탭 서류 사진: 여러 장 선택 → "끌어다 놓기" 바를 페이앤 파일 칸에 드롭하면 한 번에 첨부 (Chrome), 사진 한 장을 바로 드래그해도 됨', '받음 체크 해제 시 올린 파일도 확인 후 함께 삭제'] },
    { v: 63, d: '2026-09-12', t: '23:40', c: ['버그 수정: 서류 업로드·삭제 직후 창이 닫히거나 고객이 목록에서 사라지던 문제, 체크가 새로고침 전까지 안 보이던 문제 (창이 열려 있을 땐 자동 새로고침 안 함, 저장 중 옛 데이터로 덮어쓰지 않음)'] },
    { v: 62, d: '2026-09-12', t: '23:27', c: ['페이앤 이관 탭 상단에 "페이앤 접수창 열기" 버튼 — 고객 유형(신규/기존 · 개인/법인 · 단독/공동)에 맞는 8케이스 접수 링크로 바로 이동, 유형 미확정이면 경고'] },
    { v: 61, d: '2026-09-12', t: '23:21', c: ['매장사진을 한 장씩 별도 항목으로 (간판 있음 4칸 / 없음 5칸), 칸당 1장만 — 다시 올리면 교체', '사진을 ×로 지우면 그 항목의 받음 체크도 자동 해제'] },
    { v: 60, d: '2026-09-12', t: '23:12', c: ['매장사진을 간판 유무에 따라 항목 분리 — 있음: 간판 외관 2 + 내부 2 / 없음: 건물 외부 1 + 입구 1 + 도로명 표지판 1 + 내부 2, 항목별로 업로드', '상담 스크립트 1단계에 "매장 간판 있음/없음" 질문 추가, 계약 업무 수취자료 탭에서도 전환 가능'] },
    { v: 59, d: '2026-09-12', t: '23:03', c: ['페이앤 이관 탭 아래에 업로드한 서류 사진 모아보기 — "복사" 후 페이앤 파일 칸에 붙여넣기(⌘V), 안 되면 다운로드'] },
    { v: 58, d: '2026-09-12', t: '22:53', c: ['고객 이관: 고객 목록에서 개별(상세 → 이관) 또는 목록 전체 이관 요청 → 받는 사람이 홈에서 개별/전부 수락해야 상담자가 바뀜', '홈 하단에 받은 이관 요청(수락·거절)과 내가 보낸 대기 요청(취소) 표시, 고객 상세에 이관 이력'] },
    { v: 57, d: '2026-09-12', t: '22:44', c: ['고객 목록 진행 상태 재정의 — 포기 / 재연락 / 수취자료진행 / 페이앤진행 / 전자서명진행 / 커넥트진행 / 완료 (계약 단계에서 자동 판정)', '"상태"·"페이앤 등록" 두 열을 "진행 상태" 하나로 통합, 상단 필터도 재연락·진행 중·완료·포기로'] },
    { v: 56, d: '2026-09-12', t: '21:59', c: ['구성원(상담·영업)은 본인이 상담한 고객만 조회 가능 — 서버 규칙으로 차단, 다른 상담자 고객은 목록에도 안 나옴', '관리자는 계약 업무·재연락·고객 목록·KPI에서 "내 담당"이 기본, 필요할 때 "모든 상담자"로 전환', '홈 카드 숫자는 나의 건수만, 엑셀용 복사는 관리자만'] },
    { v: 55, d: '2026-09-12', t: '21:51', c: ['계약 업무: 수취자료 · 페이앤 이관 · 전자서명 · 커넥트 배송을 각각 별도 탭 화면으로 분리 (카드 클릭 = 이동, 완료·취소는 탭 안 버튼)', '페이앤 접수 탭 상단에 고정 저장 바 — 스크롤해도 저장·이관 완료 버튼이 보임', '전자서명 탭에 서명 요청 문자, 배송 탭에 배송 안내 문자 추가'] },
    { v: 54, d: '2026-09-12', t: '21:28', c: ['배포 이력·상단 버전 배지에 푸시 시각(한국시간) 표시', '계약 업무: 페이앤 접수 양식 텍스트 박스 제거 (칸별 복사만)'] },
    { v: 53, d: '2026-09-12', c: ['수취자료: 고객 유형에 맞는 서류만 "필수", 나머지는 "해당 시" — 못 받은 개수는 필수 기준', '페이앤 이관 단계 클릭 → 접수 입력란으로 이동, 입력 후 "저장" 버튼, 이관 완료는 폼 아래 버튼으로', '페이앤 접수 칸별 복사 버튼 + "순서대로 복사"로 페이앤 폼에 한 칸씩 붙이기', '사업자번호 10자리·법인등록번호 13자리·생년월일 6자리 숫자만 입력'] },
    { v: 52, d: '2026-09-12', c: ['고객 삭제는 관리자 이상만 (서버 규칙 + 화면 버튼), 삭제 시 사유 필수 입력', '삭제 로그에 사유 열 추가, 삭제·복구한 사람은 이름(이메일)로 표시'] },
    { v: 51, d: '2026-09-12', c: ['상담 스크립트: 이메일 질문 제거 — 네이버 ID 물을 때 커넥트 연결·우동지 가이드 발송 안내, 이메일은 아이디@naver.com 자동 생성'] },
    { v: 50, d: '2026-09-12', c: ['상담 스크립트: 우동지 솔루션 수신 동의 질문 제거 (문의 자체가 신청 — 가이드는 그냥 발송), 기존 단말기 계약서 서류 요구 제거'] },
    { v: 49, d: '2026-09-12', c: ['계약 업무 안에 "페이앤 가맹점 접수" 폼 — 8케이스 단일 양식, 상담 기록에서 미리 채움, 탭 구분 2열로 복사해 페이앤 엑셀·전산에 바로 붙이기', '서류 체크리스트를 페이앤 양식 기준으로 교체 (기본 6 + 법인 6 + 공동대표 4), 매장사진 규격 상시 표기', '상담 스크립트: 우측 접수 양식 카드 제거, 이메일은 항상 질문'] },
    { v: 48, d: '2026-09-12', c: ['상담 스크립트 0단계 "유입 경로" 추가 — Call-In / Chat-In / Out 필수 선택, 경로별 인사말 자동 변경', '고객 목록·페이앤 접수 양식에 유입 경로 표시, KPI 대시보드에 경로 필터'] },
    { v: 47, d: '2026-09-12', c: ['상담 업무를 v5 스크립트로 전면 교체 — 8유형 판별(운영·개인/법인·단독/공동) → 접수 링크·서류 목록 자동, 주소·사업자번호·이메일·밴사 질문 제거', '하단 재연락·고객 포기 버튼: 필수 항목이 비어도 고객명·연락처만 있으면 바로 저장 (포기 이유 필수)', '업종 기타 직접 입력, 연매출 3억·페이앤 접수 링크·설치 방식·포스 연동 열 추가'] },
    { v: 46, d: '2026-09-12', c: ['재연락: "종료" → "고객 포기" — 포기 이유 선택 필수, 고객 목록 상세에 "포기 이유" 표시', '상담 스크립트 v5 시안(consult-v5.html): 작성 완료 없이 재연락·고객 포기 상태 저장 버튼'] },
    { v: 45, d: '2026-09-12', c: ['KPI 대시보드 신설: 상담사별 신규 고객 → 수취자료 → 페이앤 이관 → 전자서명 → 커넥트 배송 전환율', '기간·전환율 기준·지연 기준 선택, 칸을 누르면 해당 고객 목록 표시'] },
    { v: 44, d: '2026-09-10', c: ['홈의 상담 업무 카드를 파란 그라데이션으로 강조 — 주 업무가 한눈에 보이도록'] },
    { v: 43, d: '2026-09-10', c: ['상단 메뉴에 "사용법" 추가 — 로그인부터 상담·재연락·계약·고객 목록·상담시간까지 업무별 안내와 자주 묻는 질문'] },
    { v: 42, d: '2026-09-10', c: ['상단 메뉴를 항목별 버튼으로 분리하고 아이콘 추가 — 현재 페이지는 파란 채움, 관리자 메뉴는 점선 테두리', '홈 업무 카드 아이콘을 메뉴와 통일, 카드에 녹아드는 큰 워터마크 스타일로'] },
    { v: 41, d: '2026-09-10', c: ['지도 버튼: 매장명만으로 네이버 지도 검색 (주소를 같이 넣어 검색이 어긋나던 문제 수정)'] },
    { v: 40, d: '2026-09-10', c: ['연락처 입력 시 하이픈 자동 삽입 · 숫자 11자 제한 (010-0000-0000, 02-123-2020, 031-123-4567 모두 인식)', '고객 목록 수정란에도 동일 적용'] },
    { v: 39, d: '2026-09-10', c: ['계약 업무 마지막 단계 명칭을 "커넥트 설치 완료" → "커넥트 배송 완료"로 변경 (설치 여부는 확인 불가, 배송까지만 추적)'] },
    { v: 38, d: '2026-09-09', c: ['브라우저 탭 파비콘 추가 — 탭이 많아도 우동지 CRM을 바로 찾을 수 있어요', '상단 로고 마크를 파비콘과 같은 디자인으로 통일'] },
    { v: 37, d: '2026-09-09', c: ['상단 버전 배지를 클릭하뱴 배포 이력이 열려요'] },
    { v: 36, d: '2026-09-09', c: ['홈 화면 안의 관리자 링크 제거 (상단 네비에만)'] },
    { v: 35, d: '2026-09-09', c: ['계정 역할 4단계: 구성원(상담·영업) < 관리자 < 슈퍼관리자', '관리자 화면에 역할 드롭다운 — 관리자/슈퍼 지정은 슈퍼관리자만', '상담시간 설정은 관리자 이상만 (네비에도 관리자에게만 표시)'] },
    { v: 34, d: '2026-09-09', c: ['상담시간이 관리자 탭에서 나와 독립 페이지로'] },
    { v: 33, d: '2026-09-09', c: ['홈페이지 상담시간 설정 신설: 즉시 끄기 · 요일별 시간 · 휴무일', '랜딩페이지용 공개 JSON 엔드포인트 (Apps Script, 한국시간 서버 계산)'] },
    { v: 32, d: '2026-09-09', c: ['뉴스레터 자동 등록: 커넥트 수령 완료 시 구글 시트 → 스티비 0일·30일차 발송', '관리자 > 뉴스레터 연동 탭 (URL·시크릿·테스트·전송 로그)', '상담 폼 이메일 필수'] },
    { v: 31, d: '2026-09-08', c: ['고객 목록에서 필수 서류 [보기 N] → 전체화면 보기, 없으면 [업로드]', '홈 대시보드: 나의 진행 중 / 총 진행 중, 상담은 나의 오늘 / 총 오늘'] },
    { v: 30, d: '2026-09-08', c: ['상담 중 "일시 종료" → 상담 연기(다음 연락 예약) / 상담 거부, 둘 다 재연락 목록으로', '결과 선택 UI 제거', '등록 업무를 계약 업무의 "페이앤 이관" 단계로 합침', '커넥트 설치 → 커넥트 수령 완료'] },
    { v: 29, d: '2026-09-08', c: ['상담자 이름은 계정에 등록된 이름으로 고정 (본인 수정 불가, 서버 검증)', '삭제 시 원본 보관 → 관리자 삭제 로그에서 복구', '네비 z-index 수정 — 서랍·모달이 네비 위로'] }
  ];
  // 페이지 캠시 방지: 각 페이지가 <udongji-nav page-v="N">으로 자기 버전을 알리고, 네바가 기대하는 버전과 다르면 한 번 강제 새로고침
  const PAGE_V = 135;
  const PAGES = [
    { key: 'home', label: '홈', file: '우동지 홈.dc.html', dep: 'index.html' },
    { key: 'consult', label: '상담 업무', file: '우동지 상담 스크립트.dc.html', dep: 'consult.html' },
    { key: 'contract', label: '계약 업무', file: '우동지 계약 업무.dc.html', dep: 'contract.html' },
    { key: 'customers', label: '고객 목록', file: '우동지 고객 목록.dc.html', dep: 'customers.html' },
    { key: 'kpi', label: 'KPI', file: '우동지 KPI 대시보드.dc.html', dep: 'kpi.html' },
    { key: 'hours', label: '상담시간', file: '우동지 상담시간.dc.html', dep: 'hours.html', admin: true },
    { key: 'guide', label: '사용법', file: '우동지 사용법.dc.html', dep: 'guide.html', help: true }
  ];
  const ADMIN_PAGE = { key: 'admin', label: '관리자', file: '우동지 관리자.dc.html', dep: 'admin.html' };
  const NAV_ICONS = {"home":"<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/><path d=\"M10 21v-6h4v6\"/>","consult":"<path d=\"M4 13a8 8 0 0 1 16 0\"/><path d=\"M4 13v4a2 2 0 0 0 2 2h1v-6H4z\"/><path d=\"M20 13v4a2 2 0 0 1-2 2h-1v-6h3z\"/><path d=\"M17 19v1a2 2 0 0 1-2 2h-3\"/>","recall":"<path d=\"M21 12a9 9 0 1 1-3-6.7\"/><path d=\"M21 3v5h-5\"/><path d=\"M12 8v4l3 2\"/>","contract":"<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6\"/><path d=\"M8 17c1-1.5 2-1.5 3 0s2 1.5 3 0\"/>","customers":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7\"/><path d=\"M17.5 14a6.5 6.5 0 0 1 4 6\"/>","hours":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/>","admin":"<path d=\"M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>"};
  NAV_ICONS.kpi = '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-8"/><path d="M22 20H2"/>';
  NAV_ICONS.guide = '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><path d="M12 17h.01"/>';
  const icon = k => NAV_ICONS[k] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${NAV_ICONS[k]}</svg>` : '';
  const ICON = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#3D5AF1"/><path d="M20 14v24a12 12 0 0 0 24 0V14" fill="none" stroke="#fff" stroke-width="10"/><circle cx="46" cy="16" r="11" fill="#3D5AF1"/><circle cx="46" cy="16" r="7" fill="#FF4D5E"/></svg>');
  const isDeploy = !/\.dc\.html$/.test(location.pathname) && !/\.dc\.html/.test(decodeURIComponent(location.pathname));
  const css = `
    :host { display: block; position: fixed; top: 0; left: 0; right: 0; z-index: 10; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; letter-spacing: -0.01em; }
    .bar { background: rgba(255,255,255,.92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-bottom: 1px solid #E4E8F0; }
    .in { max-width: 1400px; margin: 0 auto; padding: 0 20px; height: 52px; display: flex; align-items: center; gap: 4px; }
    a.brand { display: flex; align-items: center; gap: 8px; text-decoration: none; color: #171C2B; font-weight: 800; font-size: 15px; margin-right: 14px; white-space: nowrap; }
    a.brand .mark { width: 28px; height: 28px; display: block; }
    nav { display: flex; align-items: center; gap: 10px; flex: 1 1 auto; min-width: 0; overflow-x: auto; scrollbar-width: none; }
    nav .grp { display: flex; gap: 6px; flex: none; }
    nav .grp[hidden] { display: none; }
    nav .sep { width: 1px; height: 22px; background: #E4E8F0; flex: none; }
    nav .sep[hidden] { display: none; }
    nav::-webkit-scrollbar { display: none; }
    nav a svg { width: 15px; height: 15px; flex: none; opacity: .7; }
    nav a.on svg { opacity: 1; }
    nav a { display: inline-flex; align-items: center; gap: 6px; text-decoration: none; color: #58627A; font-size: 13px; font-weight: 600; padding: 6px 12px; border-radius: 8px; border: 1px solid #E4E8F0; background: #fff; white-space: nowrap; transition: background .12s, color .12s, border-color .12s; }
    nav a:hover { background: #F6F8FC; color: #171C2B; border-color: #C9D0DE; }
    nav a.on { background: #3D5AF1; border-color: #3D5AF1; color: #fff; font-weight: 700; }
    nav a.on svg { opacity: 1; }
    nav .adm a { color: #8C95A8; border-style: dashed; }
    nav .adm a.on { background: #D93A4A; border-color: #D93A4A; border-style: solid; color: #fff; }
    .right { margin-left: auto; display: flex; align-items: center; gap: 10px; white-space: nowrap; }
    .who { font-size: 12.5px; color: #8C95A8; font-weight: 500; max-width: 220px; overflow: hidden; text-overflow: ellipsis; }
    button { font: inherit; font-size: 12.5px; font-weight: 600; color: #58627A; background: none; border: 1px solid #E4E8F0; border-radius: 8px; padding: 5px 10px; cursor: pointer; }
    button:hover { background: #F6F8FC; color: #171C2B; }
    .ver { font-size: 11px; font-weight: 700; color: #8C95A8; background: #F6F8FC; border: 1px solid #E4E8F0; border-radius: 6px; padding: 2px 7px; white-space: nowrap; font-variant-numeric: tabular-nums; cursor: pointer; }
    .ver:hover { color: #171C2B; background: #EEF1F6; }
    .hb { position: fixed; inset: 0; background: rgba(20,27,45,.4); display: none; align-items: flex-start; justify-content: center; padding: 70px 16px 16px; z-index: 50; }
    .hb.on { display: flex; }
    .hp { background: #fff; border-radius: 14px; box-shadow: 0 20px 60px rgba(20,27,45,.25); width: min(560px, 100%); max-height: calc(100vh - 90px); overflow: auto; }
    .hh { display: flex; align-items: center; gap: 10px; padding: 14px 18px; border-bottom: 1px solid #E4E8F0; position: sticky; top: 0; background: #fff; }
    .hh b { font-size: 15px; font-weight: 800; color: #171C2B; } .hh small { color: #8C95A8; font-size: 12px; }
    .hh button { margin-left: auto; }
    .he { padding: 12px 18px; border-bottom: 1px solid #EEF1F6; display: grid; grid-template-columns: 84px 1fr; gap: 6px 14px; }
    .he:last-child { border-bottom: 0; }
    .he .v { font-weight: 800; font-size: 13px; color: #3D5AF1; font-variant-numeric: tabular-nums; } .he .v.cur { color: #1E9E66; }
    .he .d { grid-column: 1; font-size: 11px; color: #8C95A8; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .he ul { grid-column: 2; grid-row: 1 / span 2; margin: 0; padding-left: 16px; font-size: 13px; color: #171C2B; line-height: 1.5; }
    .he li + li { margin-top: 3px; }
    @media (max-width: 640px) { .who { display: none; } a.brand span { display: none; } .in { padding: 0 12px; } }
  `;
  // 미등록 계정 게이트 — 구글 로그인은 되지만 users에 없으면 안내 화면 + 자동 로그아웃
  function showUnregistered(email, m, home) {
    if (document.getElementById('udongji-unreg')) return;
    const d = document.createElement('div'); d.id = 'udongji-unreg';
    d.style.cssText = "position:fixed;inset:0;z-index:99999;background:#F2F4F8;display:grid;place-items:center;padding:24px;font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;color:#171C2B;letter-spacing:-0.01em";
    d.innerHTML = `<div style="background:#fff;border-radius:16px;box-shadow:0 1px 2px rgba(20,27,45,.04),0 6px 20px rgba(20,27,45,.05);padding:28px 30px;max-width:460px;width:100%">
      <div style="font-size:12px;font-weight:700;color:#D93A4A;letter-spacing:.04em;margin-bottom:8px">등록되지 않은 계정</div>
      <div style="font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.3;margin-bottom:12px">이 계정은 우동지 CRM에 등록되어 있지 않아요</div>
      <div style="font-size:14px;color:#58627A;line-height:1.6">로그인한 주소<br><b style="color:#171C2B;font-size:16px;user-select:all">${esc(email)}</b></div>
      <div style="margin-top:14px;padding:12px 14px;background:#FFF5E0;border-radius:10px;font-size:13px;color:#7A5A12;line-height:1.55">관리자에게 <b>위 주소 그대로</b> 등록을 요청하세요. 이미 등록했다면 관리자 → 계정관리에서 주소 철자(예: gmail)를 확인해 주세요.</div>
      <div style="display:flex;gap:8px;margin-top:18px"><button type="button" id="unreg-copy" style="font:inherit;font-size:13px;font-weight:700;padding:10px 14px;border-radius:10px;border:1px solid #E4E8F0;background:#fff;color:#171C2B;cursor:pointer">주소 복사</button><button type="button" id="unreg-out" style="font:inherit;font-size:13px;font-weight:800;padding:10px 14px;border-radius:10px;border:0;background:#171C2B;color:#fff;cursor:pointer">다른 계정으로 로그인</button></div>
    </div>`;
    document.body.appendChild(d);
    d.querySelector('#unreg-copy').onclick = e => { navigator.clipboard && navigator.clipboard.writeText(email); e.target.textContent = '복사됨'; };
    d.querySelector('#unreg-out').onclick = async () => { try { await m.signOut(); } catch (e) {} location.href = home; };
    m.signOut().catch(() => {});
  }
  class UNav extends HTMLElement {
    connectedCallback() {
      try { document.body.style.paddingTop = '52px'; } catch (e) {}
      const pv = parseInt(this.getAttribute('page-v') || '0', 10);
      if (pv && pv < PAGE_V) { try { const k = 'udongji-reload-' + PAGE_V; if (!sessionStorage.getItem(k)) { sessionStorage.setItem(k, '1'); fetch(location.href, { cache: 'reload' }).catch(() => {}).then(() => location.reload()); return; } } catch (e) {} }
      if (!document.querySelector('link[rel="icon"]')) { const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml'; l.href = ICON; document.head.appendChild(l); }
      const cur = this.getAttribute('current') || '';
      const root = this.attachShadow({ mode: 'open' });
      const href = p => isDeploy ? p.dep : p.file;
      root.innerHTML = `<style>${css}</style><div class="bar"><div class="in">
        <a class="brand" href="${href(PAGES[0])}"><img class="mark" src="${ICON}" alt=""><span>우동지CRM</span></a>
        <nav><div class="grp">${PAGES.filter(p => !p.admin && !p.help).map(p => `<a href="${href(p)}" class="${p.key === cur ? 'on' : ''}">${icon(p.key)}${p.label}</a>`).join('')}</div><span class="sep"></span><div class="grp">${PAGES.filter(p => p.help).map(p => `<a href="${href(p)}" class="${p.key === cur ? 'on' : ''}">${icon(p.key)}${p.label}</a>`).join('')}</div><span class="sep" data-admin hidden></span><div class="grp adm" data-admin hidden>${PAGES.filter(p => p.admin).map(p => `<a href="${href(p)}" class="${p.key === cur ? 'on' : ''}">${icon(p.key)}${p.label}</a>`).join('')}<a id="adm" href="${href(ADMIN_PAGE)}" class="${ADMIN_PAGE.key === cur ? 'on' : ''}">${icon('admin')}${ADMIN_PAGE.label}</a></div></nav>
        <div class="right"><span class="ver" id="ver" title="배포 이력 보기" role="button" tabindex="0">${VERSION}</span><span class="who" id="who"></span><button type="button" id="out" hidden>로그아웃</button></div>
      </div></div>
      <div class="hb" id="hb"><div class="hp" role="dialog" aria-label="배포 이력">
        <div class="hh"><b>배포 이력</b><small>현재 ${VERSION}</small><button type="button" id="hx">닫기</button></div>
        ${HISTORY.map(h => `<div class="he"><span class="v ${h.v === PAGE_V ? 'cur' : ''}">v${h.v}</span><span class="d">${h.d}${h.t ? '<br>' + h.t : ''}</span><ul>${h.c.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}
      </div></div>`;
      const hb = root.getElementById('hb'), ver = root.getElementById('ver');
      const openH = () => { hb.classList.add('on'); }, closeH = () => { hb.classList.remove('on'); };
      ver.onclick = openH; ver.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openH(); } };
      root.getElementById('hx').onclick = closeH; hb.onclick = e => { if (e.target === hb) closeH(); };
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeH(); });
      const who = root.getElementById('who'), out = root.getElementById('out'), adm = root.getElementById('adm');
      const lib = this.getAttribute('lib') || './udongji-fb.js?v=50';
      import(lib).then(async m => { await m.init(); if (m.isSignedIn()) { who.textContent = m.userEmail(); out.hidden = false; out.onclick = async () => { await m.signOut(); location.href = href(PAGES[0]); }; const role = await m.roleOf(m.userEmail()); if (!role) { showUnregistered(m.userEmail(), m, href(PAGES[0])); return; } if (role === 'admin' || role === 'super') { adm.hidden = false; root.querySelectorAll('[data-admin]').forEach(a => { a.hidden = false; }); } if (role === 'close') { root.querySelectorAll('nav a').forEach(a => { const h = a.getAttribute('href') || ''; if (/consult|recall|customers|kpi|상담 스크립트|재연락|고객 목록|KPI/.test(decodeURIComponent(h))) a.remove(); if (/contract|계약 업무/.test(decodeURIComponent(h))) a.lastChild.textContent = '마감 업무'; }); } } }).catch(() => {});
    }
  }
  if (!customElements.get('udongji-nav')) customElements.define('udongji-nav', UNav);

  // 플레이스조 AI — 우측 하단 플로팅 버튼 + 채팅 패널. <udongji-nav>가 자동으로 body에 붙임 (모든 페이지 공통)
  const placeCss = `
    :host { position: fixed; right: 20px; bottom: 20px; z-index: 9000; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; letter-spacing: -0.01em; color: #171C2B; font-size: 14px; line-height: 1.5; display: block; }
    :host([hidden]) { display: none; }
    .fab { display: flex; align-items: center; gap: 8px; padding: 12px 16px 12px 13px; border-radius: 999px; border: 0; background: #171C2B; color: #fff; font: inherit; font-weight: 800; font-size: 14px; cursor: pointer; box-shadow: 0 6px 20px rgba(20,27,45,.22); }
    .fab:hover { background: #2E48D6; } .fab svg { width: 18px; height: 18px; }
    .fab .b { background: #6D4AE8; color: #fff; font-size: 10.5px; font-weight: 800; padding: 1px 6px; border-radius: 999px; letter-spacing: .02em; }
    .panel { display: none; width: min(400px, calc(100vw - 32px)); height: min(600px, calc(100vh - 100px)); background: #fff; border-radius: 16px; box-shadow: 0 1px 2px rgba(20,27,45,.06), 0 18px 48px rgba(20,27,45,.18); overflow: hidden; flex-direction: column; border: 1px solid #E4E8F0; }
    :host(.open) .panel { display: flex; } :host(.open) .fab { display: none; }
    .ph { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid #E4E8F0; background: #F6F8FC; }
    .ph .ic { width: 30px; height: 30px; border-radius: 9px; background: #6D4AE8; color: #fff; display: grid; place-items: center; flex: none; } .ph .ic svg { width: 16px; height: 16px; }
    .ph b { font-size: 14.5px; font-weight: 800; display: block; line-height: 1.2; } .ph small { font-size: 11.5px; color: #8C95A8; font-weight: 500; }
    .ph .x { margin-left: auto; display: flex; gap: 4px; }
    .ph button { font: inherit; font-size: 12px; font-weight: 700; padding: 6px 9px; border-radius: 8px; border: 1px solid #E4E8F0; background: #fff; color: #58627A; cursor: pointer; } .ph button:hover { color: #171C2B; background: #EEF1F6; }
    .log { flex: 1; overflow: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .m { max-width: 92%; padding: 10px 13px; border-radius: 12px; font-size: 13.5px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; }
    .m.u { align-self: flex-end; background: #171C2B; color: #fff; border-bottom-right-radius: 4px; }
    .m.a { align-self: flex-start; background: #F0ECFD; color: #171C2B; border-bottom-left-radius: 4px; } .m.a b { font-weight: 800; }
    .m.err { background: #FDECEE; color: #D93A4A; font-weight: 600; }
    .m.busy { color: #8C95A8; font-weight: 600; }
    .empty { color: #58627A; font-size: 13px; padding: 4px 2px; } .empty b { display: block; font-size: 14px; margin-bottom: 4px; }
    .quick { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    .quick button { font: inherit; font-size: 12px; font-weight: 700; padding: 6px 10px; border-radius: 999px; border: 1px solid #E4E8F0; background: #fff; color: #58627A; cursor: pointer; text-align: left; } .quick button:hover { border-color: #6D4AE8; color: #6D4AE8; }
    form { display: flex; gap: 8px; padding: 10px 12px; border-top: 1px solid #E4E8F0; align-items: flex-end; }
    textarea { flex: 1; resize: none; font: inherit; font-size: 13.5px; line-height: 1.45; padding: 9px 11px; border: 1px solid #E4E8F0; border-radius: 10px; min-height: 40px; max-height: 120px; outline: none; background: #F6F8FC; color: #171C2B; } textarea:focus { border-color: #6D4AE8; background: #fff; }
    .send { font: inherit; font-size: 13px; font-weight: 800; padding: 10px 14px; border-radius: 10px; border: 0; background: #6D4AE8; color: #fff; cursor: pointer; height: 40px; } .send:disabled { opacity: .5; cursor: default; }
    .foot { font-size: 11px; color: #8C95A8; padding: 0 14px 10px; }
  `;
  const PLACE_QUICK = [['상위노출 기본 세팅', '플레이스 상위노출을 위해 점주가 직접 할 수 있는 기본 세팅 체크리스트를 알려줘'], ['키워드 잡는 법', '대표키워드·세부키워드는 어떻게 골라야 해? 방법과 기준을 알려줘'], ['순위가 갑자기 떨어졌어요', '점주가 플레이스 순위가 갑자기 떨어졌다고 해. 원인 진단 순서와 설명 멘트를 알려줘'], ['리뷰·영수증리뷰 전략', '영수증리뷰와 블로그리뷰가 순위에 어떻게 영향을 주고, 점주가 어떻게 모으면 좋아?'], ['트래픽 광고 물어보면', '점주가 트래픽(순위 작업) 광고를 해야 하냐고 물어보면 어떻게 답해야 해?'], ['예약·네이버페이가 플레이스에 주는 영향', '네이버 예약과 네이버페이 결제가 플레이스 노출·전환에 어떤 영향을 주는지 점주에게 설명할 멘트를 줘']];
  const mdLite = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^- /gm, '• ');
  class UPlaceAI extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: 'open' }); this.root = root; this.msgs = []; this.busy = false;
      try { this.msgs = JSON.parse(sessionStorage.getItem('udongji-place-ai') || '[]'); } catch (e) {}
      const bot = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/></svg>';
      root.innerHTML = `<style>${placeCss}</style>
        <button type="button" class="fab" id="fab">${bot}플레이스조 AI<span class="b">BETA</span></button>
        <div class="panel" role="dialog" aria-label="플레이스조 AI">
          <div class="ph"><div class="ic">${bot}</div><div><b>플레이스조 AI</b><small>네이버 플레이스 상담 도우미 · 조님 답변 기반</small></div><div class="x"><button type="button" id="clr" title="대화 비우기">비우기</button><button type="button" id="cls">닫기</button></div></div>
          <div class="log" id="log"></div>
          <form id="f"><textarea id="q" rows="1" placeholder="점주 질문을 그대로 붙여넣어도 돼요"></textarea><button type="submit" class="send" id="send">묻기</button></form>
          <div class="foot">강의방 답변 발췌 기반 — 네이버 정책은 바뀔 수 있어요. 순위·효과 보장 멘트는 피하세요.</div>
        </div>`;
      const $ = id => root.getElementById(id);
      $('fab').onclick = () => { this.classList.add('open'); this.paint(); setTimeout(() => $('q').focus(), 50); };
      $('cls').onclick = () => this.classList.remove('open');
      $('clr').onclick = () => { this.msgs = []; this.save(); this.paint(); };
      $('f').onsubmit = e => { e.preventDefault(); this.ask($('q').value); };
      $('q').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); this.ask($('q').value); } };
      $('q').oninput = e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(120, e.target.scrollHeight) + 'px'; };
      document.addEventListener('keydown', e => { if (e.key === 'Escape') this.classList.remove('open'); });
      const lib = this.getAttribute('lib') || './udongji-fb.js?v=50';
      import(lib).then(async m => { await m.init(); if (!m.isSignedIn()) { this.hidden = true; return; } const me = await m.me(); if (me.close) { this.hidden = true; return; } this.lib = m; }).catch(() => { this.hidden = true; });
    }
    save() { try { sessionStorage.setItem('udongji-place-ai', JSON.stringify(this.msgs.slice(-20))); } catch (e) {} }
    async ask(text) {
      const t = String(text || '').trim(); if (!t || this.busy || !this.lib) return;
      const q = this.root.getElementById('q'); q.value = ''; q.style.height = 'auto';
      this.msgs.push({ role: 'user', content: t }); this.busy = true; this.paint();
      try { const a = await this.lib.askAI(this.msgs.filter(x => !x.err).map(x => ({ role: x.role, content: x.content })), '', 'place'); this.msgs.push({ role: 'assistant', content: a }); }
      catch (e) { this.msgs.push({ role: 'assistant', content: e.message || String(e), err: true }); }
      this.busy = false; this.save(); this.paint();
    }
    paint() {
      const log = this.root.getElementById('log'); if (!log) return;
      if (!this.msgs.length && !this.busy) log.innerHTML = `<div class="empty"><b>플레이스 질문, 무엇이든 물어보세요</b>점주가 플레이스 순위·세팅·리뷰를 물어볼 때 바로 응대할 수 있게 조님 답변 기록에서 찾아 드려요.<div class="quick">${PLACE_QUICK.map((x, i) => `<button type="button" data-i="${i}">${esc(x[0])}</button>`).join('')}</div></div>`;
      else log.innerHTML = this.msgs.map(m => `<div class="m ${m.role === 'user' ? 'u' : 'a'}${m.err ? ' err' : ''}">${m.role === 'user' ? esc(m.content) : mdLite(m.content)}</div>`).join('') + (this.busy ? '<div class="m a busy">조님 답변 찾는 중…</div>' : '');
      log.querySelectorAll('.quick button').forEach(b => { b.onclick = () => this.ask(PLACE_QUICK[+b.dataset.i][1]); });
      this.root.getElementById('send').disabled = this.busy; this.root.getElementById('send').textContent = this.busy ? '…' : '묻기';
      log.scrollTop = log.scrollHeight;
    }
  }
  if (!customElements.get('udongji-place-ai')) customElements.define('udongji-place-ai', UPlaceAI);
  // 네비가 붙은 페이지마다 플로팅 버튼 자동 장착
  const mountPlaceAI = () => { if (document.querySelector('udongji-place-ai')) return; const el = document.createElement('udongji-place-ai'); const nav = document.querySelector('udongji-nav'); if (nav && nav.getAttribute('lib')) el.setAttribute('lib', nav.getAttribute('lib')); document.body.appendChild(el); };
  if (document.body) mountPlaceAI(); else document.addEventListener('DOMContentLoaded', mountPlaceAI);

  // 신규문의(홈페이지 상담신청) 가로 배너 <udongji-leads> — 상담 업무·재연락 상단
  const leadsCss = `
    :host { display: block; margin-bottom: 14px; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; letter-spacing: -0.01em; color: #171C2B; font-size: 14px; line-height: 1.5; }
    :host([hidden]) { display: none; }
    .card { background: #fff; border-radius: 14px; box-shadow: 0 1px 2px rgba(20,27,45,.04), 0 6px 20px rgba(20,27,45,.05); overflow: hidden; border: 1px solid transparent; }
    .card.has { border-color: #D93A4A; }
    .head { width: 100%; display: flex; align-items: center; gap: 12px; padding: 13px 18px; background: none; border: 0; font: inherit; color: inherit; text-align: left; cursor: pointer; }
    .head:disabled { cursor: default; }
    .head:hover:not(:disabled) { background: #F6F8FC; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: #C9D0DE; flex: none; }
    .has .dot { background: #D93A4A; box-shadow: 0 0 0 4px #FDECEE; }
    .msg { font-weight: 700; font-size: 14.5px; }
    .msg b { color: #D93A4A; font-size: 17px; font-variant-numeric: tabular-nums; }
    .msg.none { color: #8C95A8; font-weight: 600; }
    .sub { color: #8C95A8; font-size: 12.5px; font-weight: 500; }
    .chev { margin-left: auto; width: 18px; height: 18px; color: #8C95A8; transition: transform .15s; flex: none; }
    .open .chev { transform: rotate(180deg); }
    .list { display: none; border-top: 1px solid #E4E8F0; }
    .open .list { display: block; }
    .row { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 6px 14px; align-items: center; padding: 12px 18px; border-bottom: 1px solid #EEF1F6; }
    .row:last-child { border-bottom: 0; }
    .row .n .dt { font-size: 13px; font-weight: 500; color: #8C95A8; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .flt input[type=search] { font: inherit; font-size: 12.5px; padding: 5px 10px; border: 1px solid #E4E8F0; border-radius: 8px; background: #fff; color: #171C2B; width: 240px; max-width: 100%; }
    .row .n { font-weight: 800; font-size: 15px; display: grid; grid-template-columns: 44px minmax(0, 330px) auto; justify-content: start; align-items: center; column-gap: 8px; }
    .row .n .who .cb { vertical-align: 2px; }
    .row .n .who { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .row .n .mid { font-style: normal; color: #8C95A8; margin: 0 7px; }
    .row .n .st { font-weight: 700; }
    .row .mo { margin: 3px 0 0 52px; font-size: 13px; line-height: 1.45; color: #58627A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .row .n .ph { font-size: 15.5px; font-weight: 700; color: #171C2B; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .row .m { color: #58627A; font-size: 13px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 2px; }
    .row .m .ph { font-weight: 700; color: #171C2B; font-variant-numeric: tabular-nums; }
    .pill { font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: #EEF1FE; color: #2E48D6; }
    .pill.tel { background: #E5F6EE; color: #1E9E66; } .pill.any { background: #F6F8FC; color: #58627A; }
    .ev { font-size: 11.5px; font-weight: 800; padding: 2px 8px; border-radius: 999px; background: #D93A4A; color: #fff; } .ev.no { background: #F6F8FC; color: #8C95A8; font-weight: 600; }
    .flt { display: flex; gap: 6px; padding: 10px 18px; border-bottom: 1px solid #EEF1F6; align-items: center; flex-wrap: wrap; } .flt span { font-size: 12px; color: #8C95A8; font-weight: 600; margin-right: 2px; }
    .flt input[type=date] { font: inherit; font-size: 12.5px; font-weight: 700; padding: 4px 8px; border: 1px solid #E4E8F0; border-radius: 8px; background: #fff; color: #171C2B; cursor: pointer; } .flt input[type=date].on { border-color: #171C2B; }
    .flt .sep { width: 1px; height: 16px; background: #E4E8F0; margin: 0 6px; }
    .flt button { font: inherit; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; border: 1px solid #E4E8F0; background: #fff; color: #58627A; cursor: pointer; } .flt button.on { background: #171C2B; border-color: #171C2B; color: #fff; }
    .t { color: #8C95A8; font-size: 12px; font-variant-numeric: tabular-nums; }
    .acts { display: flex; gap: 8px; }
    .btn { font: inherit; font-size: 13px; font-weight: 700; padding: 8px 13px; border-radius: 9px; border: 1px solid #E4E8F0; background: #fff; color: #58627A; cursor: pointer; text-decoration: none; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; }
    .btn:hover { background: #F6F8FC; color: #171C2B; }
    .btn.primary { background: #3D5AF1; border-color: #3D5AF1; color: #fff; } .btn.primary:hover { background: #2E48D6; }
    .btn:disabled { opacity: .5; cursor: default; }
    .btn svg { width: 14px; height: 14px; }
    .empty, .err { padding: 14px 18px; color: #8C95A8; font-size: 13px; } .err { color: #D93A4A; font-weight: 600; }
    @media (max-width: 640px) { .row { grid-template-columns: 1fr; } .sub { display: none; } }
  `;
  class ULeads extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: 'open' }); this.root = root; this.open = false; this.leads = null; this.busy = ''; this.ev = ''; this.err = '';
      root.innerHTML = `<style>${leadsCss}</style><div class="card" id="card"><button type="button" class="head" id="head"><span class="dot"></span><span class="msg" id="msg">신규문의 확인 중…</span><span class="sub" id="sub"></span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button><div class="list" id="list"></div></div>`;
      root.getElementById('head').onclick = () => { if (!this.leads || !this.leads.length) return; this.open = !this.open; this.paint(); };
      const lib = this.getAttribute('lib') || './udongji-fb.js?v=50';
      import(lib).then(async m => { await m.init(); if (!m.isSignedIn()) { this.hidden = true; return; } const me = await m.me(); if (me.close) { this.hidden = true; return; } this.lib = m; await this.load(); this._iv = setInterval(() => this.load(), 60000); this._on = () => this.load(); window.addEventListener('focus', this._on); }).catch(() => { this.hidden = true; });
    }
    disconnectedCallback() { clearInterval(this._iv); window.removeEventListener('focus', this._on); }
    async load() { if (!this.lib) return; try { this.leads = await this.lib.listLeads(); this.err = ''; } catch (e) { this.err = e.message || String(e); if (!this.leads) this.leads = []; } this.paint(); }
    fmtT(ms) { if (!ms) return ''; const d = new Date(ms), p = n => String(n).padStart(2, '0'), now = new Date(); const same = d.toDateString() === now.toDateString(); return (same ? '오늘 ' : p(d.getMonth() + 1) + '/' + p(d.getDate()) + ' ') + p(d.getHours()) + ':' + p(d.getMinutes()); }
    paint() {
      const r = this.root, L = this.leads || [], n = L.length, card = r.getElementById('card'), msg = r.getElementById('msg'), sub = r.getElementById('sub'), list = r.getElementById('list'), head = r.getElementById('head');
      card.classList.toggle('has', n > 0); card.classList.toggle('open', this.open && n > 0); head.disabled = n === 0;
      if (this.err && !n) { msg.className = 'msg none'; msg.textContent = '신규문의를 불러오지 못했어요'; sub.textContent = this.err; }
      else if (n === 0) { msg.className = 'msg none'; msg.textContent = '새로 들어온 신규문의가 없습니다'; sub.textContent = '홈페이지 상담신청이 들어오면 여기에 바로 보여요'; }
      else { msg.className = 'msg'; msg.innerHTML = `새로 들어온 신규문의가 <b>${n}건</b> 있습니다`; sub.textContent = this.open ? '배정하면 재연락 목록에 들어가요' : '눌러서 목록 보기'; }
      const pillCls = m => /전화/.test(m) ? 'pill tel' : /카톡/.test(m) ? 'pill' : 'pill any';
      const cnt = { '': n, '참여': L.filter(x => x.event === '참여').length, '미참여': L.filter(x => x.event === '미참여').length };
      const V = this.ev ? L.filter(x => x.event === this.ev) : L;
      const flt = `<div class="flt"><span>체험단</span>${[['', '전체'], ['참여', '참여'], ['미참여', '미참여']].map(([k, l]) => `<button type="button" data-ev="${k}" class="${this.ev === k ? 'on' : ''}">${l} ${cnt[k]}</button>`).join('')}</div>`;
      const evTag = e => e === '참여' ? '<span class="ev">체험단 참여</span>' : e === '미참여' ? '<span class="ev no">체험단 미참여</span>' : '';
      list.innerHTML = flt + (V.length ? '' : '<div class="empty">해당하는 문의가 없어요</div>') + V.map((x, i) => `<div class="row"><div><div class="n">${esc(x.name) || '(이름 없음)'}</div><div class="m"><span class="ph">${esc(x.phone)}</span>${x.method ? `<span class="${pillCls(x.method)}">${esc(x.method)}</span>` : ''}${evTag(x.event)}<span class="t">${this.fmtT(x.submittedAt)} 접수</span></div></div><div class="acts"><a class="btn" href="tel:${x.phoneDigits}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2z"/></svg>전화</a><button type="button" class="btn" data-copy="${i}">번호 복사</button><button type="button" class="btn primary" data-assign="${i}" ${this.busy === x.id ? 'disabled' : ''}>${this.busy === x.id ? '배정 중…' : '나에게 배정'}</button></div></div>`).join('');
      list.querySelectorAll('[data-copy]').forEach(b => { b.onclick = () => { const x = V[+b.dataset.copy]; if (navigator.clipboard) navigator.clipboard.writeText(x.phone).then(() => { b.textContent = '복사됨'; setTimeout(() => { b.textContent = '번호 복사'; }, 1200); }); }; });
      list.querySelectorAll('[data-ev]').forEach(b => { b.onclick = () => { this.ev = b.dataset.ev; this.paint(); }; });
      list.querySelectorAll('[data-assign]').forEach(b => { b.onclick = () => this.assign(V[+b.dataset.assign]); });
    }
    async assign(x) {
      if (this.busy) return; this.busy = x.id; this.paint();
      try { const cid = await this.lib.assignLead(x); this.leads = (this.leads || []).filter(y => y.id !== x.id); if (!this.leads.length) this.open = false; window.dispatchEvent(new CustomEvent('udongji-lead-assigned', { detail: { lead: x, customerId: cid } })); }
      catch (e) { alert('배정 실패: ' + (e.message || e)); }
      this.busy = ''; this.paint();
    }
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  if (!customElements.get('udongji-leads')) customElements.define('udongji-leads', ULeads);
  // 재연락 고객 가로 배너 <udongji-recalls> — 상담 업무 상단. 항목 클릭 → 'udongji-recall-pick' 이벤트(같은 페이지 폼에 불러오기), 페이지가 안 받으면 ?id= 로 이동
  const recallsCss = leadsCss + `
    .card.has { border-color: #E9A23B; } .has .dot { background: #E9A23B; box-shadow: 0 0 0 4px #FBF1DF; } .msg b { color: #B8791A; }
    .row { cursor: default; grid-template-columns: minmax(0,1fr) auto auto; padding-top: 9px; padding-bottom: 9px; }
    .nx { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 272px; box-sizing: border-box; padding: 7px 12px; border-radius: 10px; background: #F6F8FC; border: 1px solid #E4E8F0; }
    .nx .l { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 11px; font-weight: 700; color: #58627A; }
    .nx .d { display: flex; align-items: baseline; gap: 8px; font-size: 16px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.3; color: #171C2B; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nx .d em { font-style: normal; font-size: 14.5px; font-weight: 700; color: #171C2B; }
    .nx .x { font-size: 11.5px; font-weight: 600; color: #58627A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nx .d.txt { font-size: 13.5px; font-weight: 700; }
    .nx .r { font-size: 12px; font-weight: 800; color: #58627A; padding: 1px 7px; border-radius: 999px; background: #fff; border: 1px solid #E4E8F0; white-space: nowrap; }
    .nx.due { background: #FDECEE; border-color: #F6C3C9; } .nx.due .r { color: #fff; background: #D1343F; border-color: #D1343F; }
    .nx.today { background: #FBF1DF; border-color: #F0D9A6; } .nx.today .r { color: #fff; background: #B7770F; border-color: #B7770F; }
    .nx.soon { background: #EEF1FE; border-color: #D6DDFC; } .nx.soon .r { color: #2E48D6; border-color: #D6DDFC; }
    .nx.none { border-style: dashed; background: #fff; } .nx.none .d { font-size: 13.5px; font-weight: 700; color: #58627A; }
    @media (max-width: 720px) { .row { grid-template-columns: minmax(0,1fr) auto; } .nx { grid-column: 1 / -1; grid-row: 2; width: auto; } }
    .hd { display: grid; grid-template-columns: minmax(0,1fr) auto auto; gap: 0 14px; align-items: center; padding: 7px 18px; background: #F6F8FC; border-bottom: 1px solid #E4E8F0; }
    .hd .hn { display: grid; grid-template-columns: 44px minmax(0, 330px) auto; justify-content: start; align-items: center; column-gap: 8px; }
    .hd .hnx { width: 272px; box-sizing: border-box; padding: 0 13px; }
    .hd .hb { font: inherit; font-size: 12px; font-weight: 700; color: #8C95A8; background: none; border: 0; padding: 2px 0; cursor: pointer; white-space: nowrap; display: inline-flex; align-items: center; gap: 3px; justify-self: start; }
    .hd .hb:hover { color: #171C2B; } .hd .hb.on { color: #3D5AF1; } .hd .hb i { font-style: normal; font-size: 10px; } .hd .hb i:empty { display: none; }
    .hd .ghost { visibility: hidden; height: 0; overflow: hidden; pointer-events: none; }
    @media (max-width: 720px) { .hd { display: none; } }
    .cb { display: inline-grid; place-items: center; vertical-align: middle; margin-right: 6px; width: 32px; min-width: 32px; height: 20px; padding: 0; box-sizing: border-box; border-radius: 999px; font-size: 10.5px; font-weight: 800; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .cb.new { background: #3D5AF1; color: #fff; } .cb.miss { background: #E4E8F0; color: #58627A; } .cb.talk { background: #171C2B; color: #fff; } .cb.none { background: #fff; color: #58627A; box-shadow: inset 0 0 0 1.5px #C5CBD8; }
    .when { font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: #F6F8FC; color: #58627A; }
    .when.due { background: #FDECEE; color: #D93A4A; } .when.today { background: #FBF1DF; color: #B8791A; } .when.soon { background: #EEF1FE; color: #2E48D6; }
    .h { color: #8C95A8; font-size: 12px; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 720px; }
    .btn.cal { padding: 0 10px; min-width: 38px; align-self: stretch; justify-content: center; } .btn.cal svg { width: 16px; height: 16px; } .btn.cal:hover { background: #F6F8FC; color: #171C2B; }
    .scrim { position: fixed; inset: 0; background: rgba(23,28,43,.3); z-index: 60; }
    .pop { position: fixed; left: 50%; top: 50%; transform: translate(-50%,-50%); width: min(420px, 92vw); background: #fff; border-radius: 16px; box-shadow: 0 8px 30px rgba(20,27,45,.16); padding: 22px 24px; z-index: 61; }
    .pop h3 { font-size: 17px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 4px; }
    .pop p { font-size: 13.5px; color: #58627A; margin: 0 0 12px; }
    .pop label { display: block; font-size: 12px; font-weight: 700; color: #58627A; margin: 10px 0 5px; } .pop label b { color: #D93A4A; }
    .pop .wrow { display: flex; gap: 8px; align-items: stretch; }
    .pop .wrow > input { flex: 1 1 auto; min-width: 0; font: inherit; font-size: 14px; padding: 9px 11px; border: 1px solid #E4E8F0; border-radius: 9px; background: #fff; color: #171C2B; }
    .pop .calw { position: relative; flex: 0 0 44px; }
    .pop .calb { width: 100%; height: 100%; min-height: 40px; display: grid; place-items: center; border: 1px solid #E4E8F0; border-radius: 9px; background: #fff; color: #58627A; cursor: pointer; } .pop .calb:hover { background: #F6F8FC; color: #171C2B; } .pop .calb svg { width: 18px; height: 18px; }
    .pop .calw input { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; opacity: 0; pointer-events: none; }
    .pop .wrow select { flex: 1 1 0; min-width: 0; font: inherit; font-size: 14px; padding: 9px 8px; border: 1px solid #E4E8F0; border-radius: 9px; background: #fff; color: #171C2B; } .pop .wrow select:disabled { background: #F6F8FC; color: #8C95A8; }
    .pop label .opt { font-weight: 500; }
    .pop .mv { font-size: 12.5px; line-height: 1.5; color: #58627A; background: #F6F8FC; border-radius: 8px; padding: 7px 10px; margin-top: 8px; }
    .pop .pv { padding: 6px 0 0; color: #1E9E66; font-weight: 600; font-size: 13px; min-height: 20px; }
    .pop .er { font-size: 12.5px; color: #D93A4A; font-weight: 600; margin-top: 6px; }
    .pop textarea { display: block; width: 100%; box-sizing: border-box; min-height: 110px; resize: vertical; font: inherit; font-size: 14px; line-height: 1.5; padding: 9px 11px; border: 1px solid #E4E8F0; border-radius: 9px; background: #fff; color: #171C2B; }
    .pop .memo { white-space: pre-wrap; word-break: break-word; font-size: 14px; line-height: 1.6; color: #171C2B; background: #F6F8FC; border: 1px solid #E4E8F0; border-radius: 9px; padding: 11px 12px; min-height: 64px; max-height: 280px; overflow: auto; } .pop .memo.none { color: #58627A; }
    .pop .brow { display: flex; gap: 8px; justify-content: flex-end; align-items: center; margin-top: 16px; }
    .pop .brow .btn { justify-content: center; min-width: 104px; height: 38px; padding: 0 14px; }
  `;
  class URecalls extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: 'open' }); this.root = root; this.open = false; this.items = null; this.filter = ''; this.err = '';
      root.innerHTML = `<style>${recallsCss}</style><div class="card" id="card"><button type="button" class="head" id="head"><span class="dot"></span><span class="msg" id="msg">재연락 고객 확인 중…</span><span class="sub" id="sub"></span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button><div class="list" id="list"></div></div><div id="pop"></div>`;
      root.getElementById('head').onclick = () => { if (!this.items || !this.items.length) return; this.open = !this.open; this.paint(); };
      const lib = this.getAttribute('lib') || './udongji-fb.js?v=50';
      import(lib).then(async m => { await m.init(); if (!m.isSignedIn()) { this.hidden = true; return; } const me = await m.me(); if (me.close) { this.hidden = true; return; } this.lib = m; this.me = me; await this.load(); this._iv = setInterval(() => this.load(), 120000); this._on = () => this.load(); window.addEventListener('focus', this._on); window.addEventListener('udongji-lead-assigned', this._on); window.addEventListener('udongji-record-saved', this._on); }).catch(() => { this.hidden = true; });
    }
    disconnectedCallback() { clearInterval(this._iv); window.removeEventListener('focus', this._on); window.removeEventListener('udongji-lead-assigned', this._on); window.removeEventListener('udongji-record-saved', this._on); }
    parseWhen(s) {
      s = String(s || '').trim(); if (!s) return null; const y = new Date().getFullYear();
      let m = /(\d{4})[-./](\d{1,2})[-./](\d{1,2})/.exec(s); if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
      m = /(\d{1,2})[./월]\s*(\d{1,2})/.exec(s); if (m) { const d = new Date(y, +m[1] - 1, +m[2]); if (d < new Date(Date.now() - 30 * 864e5)) d.setFullYear(y + 1); return d; }
      if (/오늘/.test(s)) return new Date(); if (/내일/.test(s)) return new Date(Date.now() + 864e5); if (/모레/.test(s)) return new Date(Date.now() + 2 * 864e5);
      m = /(\d+)\s*일\s*(뒤|후)/.exec(s); if (m) return new Date(Date.now() + (+m[1]) * 864e5);
      if (/다음\s*주/.test(s)) return new Date(Date.now() + 7 * 864e5);
      return null;
    }
    async load() {
      if (!this.lib) return;
      try {
        const { items } = await this.lib.readAll(); const V = (d, k) => this.lib.val(d, k); const me = this.me || {};
        const isPost = d => d['상담 결과'] === '상담 연기' || d['상담 결과'] === '상담 불가';
        const isRecall = d => d['상태'] !== '종료' && d['상담 결과'] !== '상담 거부' && (isPost(d) || d['상태'] === '재연락 예정' || d['상태'] === '보류' || d['상태'] === '신규배정');
        const t0 = new Date(); t0.setHours(0, 0, 0, 0);
        this.items = items.filter(it => isRecall(it.data)).filter(it => !me.name || V(it.data, '상담자') === me.name || (me.admin && !V(it.data, '상담자'))).map(it => {
          const d = it.data, dt = this.parseWhen(d['다음 액션 · 일시']); const days = dt ? Math.round((new Date(dt).setHours(0, 0, 0, 0) - t0) / 864e5) : null;
          return { it, days, nx: this.lib.nextInfo ? this.lib.nextInfo(d['다음 액션 · 일시']) : null, comm: this.lib.commOf ? this.lib.commOf(d) : null, name: V(d, '매장명') || V(d, '고객명') || '(이름 없음)', who: V(d, '고객명'), store: V(d, '매장명'), phone: V(d, '연락처'), memo: V(d, '특이사항'), date: V(d, '상담일').slice(5), cdate: V(d, '상담일'), hay: (['매장명', '고객명', '연락처', '사업자번호', '업종', '매장 주소', '특이사항'].map(k => V(d, k)).join(' ') + ' ' + V(d, '연락처').replace(/\D/g, '')).toLowerCase(), meta: [V(d, '고객명'), V(d, '연락처'), V(d, '매장 구분')].filter(Boolean).join(' · '), when: V(d, '다음 액션 · 일시'), hist: [V(d, '특이사항'), (V(d, '재연락 이력') || '').split('\n').filter(Boolean).slice(-1)[0]].filter(Boolean).join(' · '), post: isPost(d), fresh: d['상태'] === '신규배정' };
        }).sort((a, b) => ((a.days === null ? 9e9 : a.days) - (b.days === null ? 9e9 : b.days)) || ((a.nx && a.nx.mins != null ? a.nx.mins : 1440) - (b.nx && b.nx.mins != null ? b.nx.mins : 1440)));   // 날짜 순 → 같은 날은 시간 순(시간 없는 일정은 그날 맨 뒤)
        this.err = '';
      } catch (e) { this.err = e.message || String(e); if (!this.items) this.items = []; }
      this.paint();
    }
    paint() {
      const r = this.root, L = this.items || [], n = L.length, card = r.getElementById('card'), msg = r.getElementById('msg'), sub = r.getElementById('sub'), list = r.getElementById('list'), head = r.getElementById('head');
      const nDue = L.filter(x => x.days !== null && x.days <= 0).length, nFresh = L.filter(x => x.fresh).length;
      card.classList.toggle('has', n > 0); card.classList.toggle('open', this.open && n > 0); head.disabled = n === 0;
      if (this.err && !n) { msg.className = 'msg none'; msg.textContent = '재연락 목록을 불러오지 못했어요'; sub.textContent = this.err; }
      else if (n === 0) { msg.className = 'msg none'; msg.textContent = '재연락할 고객이 없습니다'; sub.textContent = '상담을 재연락·보류로 마치면 여기에 쌓여요'; }
      else { msg.className = 'msg'; msg.innerHTML = `재연락 고객이 <b>${n}명</b> 있습니다` + (nFresh ? ` <span class="pill" style="margin-left:6px">신규배정 ${nFresh}</span>` : '') + (nDue ? ` <span class="when due" style="margin-left:6px">오늘까지 ${nDue}</span>` : ''); sub.textContent = this.open ? '"이어서 상담"을 누르면 아래 상담 화면에 바로 불러와요' : '눌러서 목록 보기'; }
      // 날짜 선택(그 날짜에 연락할 고객만) + 시간 오름차순/내림차순 정렬. 일정이 없는 고객은 늘 맨 뒤
      const fd = this.fdate || '', desc = !!this.desc, key = x => x.nx && x.nx.has && x.nx.date ? x.nx.date + ' ' + String(x.nx.mins != null ? x.nx.mins : 1440).padStart(4, '0') : null;
      const q = (this.q || '').trim().toLowerCase();
      const sk = this.skey || 'next', sval = { next: key, date: x => x.cdate || null, name: x => (x.who || x.store || '').trim().toLowerCase() || null, phone: x => (x.phone || '').replace(/\D/g, '') || null }[sk] || key;
      const tie = (a, b) => { const ka = key(a), kb = key(b); if (ka === kb) return 0; if (ka === null || kb === null) return (ka === null) - (kb === null); return ka < kb ? -1 : 1; };
      const cm = this.cm || '', nMiss = L.filter(x => x.comm && x.comm.cls === 'miss').length, nTalk = L.filter(x => x.comm && x.comm.cls === 'talk').length;
      const V = L.filter(x => (!fd || (x.nx && x.nx.date === fd)) && (!q || (x.hay || '').includes(q)) && (!cm || (x.comm && x.comm.cls === cm))).slice().sort((a, b) => { const ka = sval(a), kb = sval(b); if (ka === null || kb === null) return ((ka === null) - (kb === null)) || tie(a, b); return ((sk === 'name' ? ka.localeCompare(kb, 'ko') : (ka < kb ? -1 : ka > kb ? 1 : 0)) * (desc ? -1 : 1)) || tie(a, b); });
      const hd = `<div class="hd"><div class="hn"><button type="button" class="hb" data-k="date" title="상담일 순으로 정렬">상담일<i></i></button><button type="button" class="hb" data-k="name" title="고객명 순으로 정렬">고객명 · 매장명<i></i></button><button type="button" class="hb" data-k="phone" title="연락처 순으로 정렬">연락처<i></i></button></div><div class="hnx"><button type="button" class="hb" data-k="next" title="다음 연락 일정 순으로 정렬">다음 연락<i></i></button></div><div class="acts ghost" aria-hidden="true"><button type="button" class="btn cal" tabindex="-1" disabled><svg viewBox="0 0 24 24"></svg></button><button type="button" class="btn cal" tabindex="-1" disabled><svg viewBox="0 0 24 24"></svg></button><button type="button" class="btn primary" tabindex="-1" disabled>이어서 상담 →</button></div></div>`;
      const flt = `<div class="flt"><input type="search" id="fQ" placeholder="매장명 · 고객명 · 연락처 · 메모 검색" aria-label="재연락 고객 검색"><i class="sep"></i><span>날짜</span><input type="date" id="fDate" class="${fd ? 'on' : ''}" value="${esc(fd)}" aria-label="연락할 날짜 선택"><button type="button" data-all class="${fd ? '' : 'on'}">전체 ${n}</button><i class="sep"></i><span>시간 정렬</span><button type="button" data-s="asc" class="${sk === 'next' && !desc ? 'on' : ''}" title="빠른 일정부터">오름차순 ▲</button><button type="button" data-s="desc" class="${sk === 'next' && desc ? 'on' : ''}" title="늦은 일정부터">내림차순 ▼</button><i class="sep"></i><span>연락</span><button type="button" data-c="miss" class="${cm === 'miss' ? 'on' : ''}" title="부재중 고객만 보기 (부1 · 부2 …) — 다시 누르면 풀려요">부재중 ${nMiss}</button><button type="button" data-c="talk" class="${cm === 'talk' ? 'on' : ''}" title="연락된 고객만 보기 (연1 · 연2 …) — 다시 누르면 풀려요">연락 ${nTalk}</button></div>`;
      const nx = x => { const n = x.nx || { has: !!x.when, cls: 'text', raw: x.when || '' };
        if (!n.has) return `<div class="nx none"><span class="d">—</span></div>`;
        if (n.cls === 'text') return `<div class="nx" title="${esc(n.raw)}"><span class="d txt">${esc(n.raw)}</span></div>`;
        return `<div class="nx ${n.cls}" title="${esc(n.raw)}"><span class="d">${esc(n.md)}${n.time ? `<em>${esc(n.time)}</em>` : ''}</span><span class="r">${esc(n.rel)}</span></div>`; };
      const tag = x => x.days === null ? `<span class="when">${x.when ? esc(x.when) : '일정 없음'}</span>` : x.days < 0 ? `<span class="when due">${-x.days}일 지남</span>` : x.days === 0 ? `<span class="when today">오늘</span>` : `<span class="when ${x.days <= 2 ? 'soon' : ''}">${x.days}일 후</span>`;
      // 검색 칸에 글자를 치는 도중에 목록이 다시 그려져도 입력(한글 조합)이 끊기지 않게, 필터 줄은 처음 한 번만 만들고 이후에는 상태만 바꾼다
      if (!list.querySelector('.flt')) { list.innerHTML = flt + hd + '<div id="rows"></div>'; list.querySelector('#fQ').value = this.q || ''; }
      else { const fi = list.querySelector('#fDate'); if (fi.value !== fd) fi.value = fd; fi.classList.toggle('on', !!fd); list.querySelector('[data-s=asc]').classList.toggle('on', sk === 'next' && !desc); list.querySelector('[data-s=desc]').classList.toggle('on', sk === 'next' && desc); }
      list.querySelectorAll('.hb').forEach(b => { const on = b.dataset.k === sk; b.classList.toggle('on', on); b.querySelector('i').textContent = on ? (desc ? '▼' : '▲') : ''; b.onclick = e => { e.stopPropagation(); if (sk === b.dataset.k) this.desc = !desc; else { this.skey = b.dataset.k; this.desc = b.dataset.k === 'date'; } this.paint(); }; });
      { const al = list.querySelector('[data-all]'); al.classList.toggle('on', !fd && !q && !cm); al.textContent = '전체 ' + n; list.querySelectorAll('[data-c]').forEach(cb => { const k = cb.dataset.c; cb.classList.toggle('on', cm === k); cb.textContent = (k === 'miss' ? '부재중 ' + nMiss : '연락 ' + nTalk); cb.onclick = e => { e.stopPropagation(); this.cm = cm === k ? '' : k; this.paint(); }; }); }
      list.querySelector('#rows').innerHTML = (V.length ? '' : `<div class="empty">${q ? '검색 결과가 없어요' : fd ? '그 날짜에 연락할 고객이 없어요' : cm === 'miss' ? '부재중인 고객이 없어요' : cm === 'talk' ? '연락된 고객이 없어요' : '해당하는 고객이 없어요'}</div>`) + V.map((x, i) => `<div class="row" data-i="${i}"><div><div class="n"><span class="dt">${esc(x.date)}</span><span class="who" title="${esc([x.who, x.store].filter(Boolean).join(' · '))}">${x.comm ? `<span class="cb ${x.comm.cls}" title="${esc(x.comm.label)}">${esc(x.comm.short)}</span>` : ''}<span class="nm">${esc(x.who || x.store || '(이름 없음)')}</span>${x.who && x.store ? `<i class="mid">·</i><span class="st">${esc(x.store)}</span>` : ''}</span><span class="ph">${esc(x.phone || '')}</span></div>${x.memo ? `<div class="mo" title="${esc(x.memo)}">${esc(x.memo)}</div>` : ''}</div>${nx(x)}<div class="acts"><button type="button" class="btn cal" data-memo="${i}" aria-label="메모 수정" title="메모 수정"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14v11l-5 5H5z"></path><path d="M14 20v-5h5"></path><path d="M8 9h8"></path><path d="M8 13h4"></path></svg></button><button type="button" class="btn cal" data-cal="${i}" aria-label="다음 연락 일정 수정" title="다음 연락 일정 수정"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M3 10h18"></path><path d="M8 3v4"></path><path d="M16 3v4"></path></svg></button><button type="button" class="btn primary">이어서 상담 →</button></div></div>`).join('');
      list.querySelectorAll('[data-cal]').forEach(b => { b.onclick = e => { e.stopPropagation(); this.openWhen(V[+b.dataset.cal]); }; });
      list.querySelectorAll('[data-memo]').forEach(b => { b.onclick = e => { e.stopPropagation(); this.openMemo(V[+b.dataset.memo]); }; });
      { const fi = list.querySelector('#fDate'); if (fi) { fi.onchange = e => { this.fdate = e.target.value || ''; this.paint(); }; fi.onclick = e => { e.stopPropagation(); try { if (e.target.showPicker) e.target.showPicker(); } catch (er) {} }; } }
      list.querySelectorAll('[data-all]').forEach(b => { b.onclick = e => { e.stopPropagation(); this.fdate = ''; this.q = ''; this.cm = ''; const qi = list.querySelector('#fQ'); if (qi) qi.value = ''; this.paint(); }; });
      { const qi = list.querySelector('#fQ'); if (qi) { qi.oninput = e => { this.q = e.target.value; this.paint(); }; qi.onclick = e => e.stopPropagation(); } }
      list.querySelectorAll('[data-s]').forEach(b => { b.onclick = e => { e.stopPropagation(); this.skey = 'next'; this.desc = b.dataset.s === 'desc'; this.paint(); }; });
      list.querySelectorAll('.row').forEach(row => { const go = row.querySelector('.btn.primary'); if (go) go.onclick = () => { const x = V[+row.dataset.i]; const ev = new CustomEvent('udongji-recall-pick', { detail: { item: x.it }, cancelable: true }); const handled = !window.dispatchEvent(ev); if (!handled) location.href = (this.getAttribute('consult') || '우동지 상담 스크립트.dc.html') + '?id=' + encodeURIComponent(x.it.id); else { this.open = false; this.paint(); } }; });
    }
    openMemo(x) { this.mm = { x, text: String(x.it.data['특이사항'] || ''), edit: false, err: '', busy: false }; this.paintMemo(true); }
    closeMemo() { this.mm = null; this.root.getElementById('pop').innerHTML = ''; }
    paintMemo(build) {
      const pop = this.root.getElementById('pop'), m = this.mm, $ = id => this.root.getElementById(id); if (!m) { pop.innerHTML = ''; return; }
      if (build) {
        const saved = String(m.x.it.data['특이사항'] || '');
        pop.innerHTML = `<div class="scrim" id="mScrim"></div><div class="pop" role="dialog" aria-modal="true" aria-labelledby="mT"><h3 id="mT">${m.edit ? '메모 수정' : '메모'}</h3><p>${esc(m.x.name)}${m.edit ? ' — 메모만 바꿔요. 재연락·연락 횟수에는 들어가지 않아요.' : ''}</p>` + (m.edit
          ? `<label for="mText">메모</label><textarea id="mText" rows="5" placeholder="부재중 · 사업자등록증 나오면 등"></textarea><div class="er" id="mErr" hidden></div><div class="brow"><button type="button" class="btn" id="mNo">취소</button><button type="button" class="btn primary" id="mOk">메모 저장</button></div>`
          : `<div class="memo ${saved.trim() ? '' : 'none'}" id="mView"></div><div class="brow"><button type="button" class="btn" id="mNo">닫기</button><button type="button" class="btn primary" id="mEdit">수정</button></div>`) + `</div>`;
        $('mScrim').onclick = () => { if (!m.edit) this.closeMemo(); };
        if (m.edit) {
          const back = () => { m.edit = false; m.text = saved; m.err = ''; this.paintMemo(true); };
          $('mText').value = m.text;
          $('mNo').onclick = back; $('mOk').onclick = () => this.saveMemo();
          $('mText').oninput = e => { m.text = e.target.value; };
          $('mText').onkeydown = e => { if (e.key === 'Escape') back(); else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) this.saveMemo(); };
          setTimeout(() => { try { const t = $('mText'); t.focus(); t.setSelectionRange(t.value.length, t.value.length); } catch (e) {} }, 0);
        } else {
          $('mView').textContent = saved.trim() ? saved : '메모가 없어요';
          $('mNo').onclick = () => this.closeMemo();
          $('mEdit').onclick = () => { m.edit = true; m.text = saved; this.paintMemo(true); };
          setTimeout(() => { try { $('mEdit').focus(); } catch (e) {} }, 0);
        }
      }
      if (m.edit) { $('mErr').hidden = !m.err; $('mErr').textContent = m.err; $('mOk').disabled = !!m.busy; $('mOk').textContent = m.busy ? '저장 중…' : '메모 저장'; }
    }
    async saveMemo() {
      const m = this.mm; if (!m || m.busy) return;
      m.busy = true; this.paintMemo();
      try { await this.lib.updateCells(m.x.it.id, { '특이사항': m.text.trim() }); this.closeMemo(); await this.load(); }
      catch (e) { m.busy = false; m.err = '저장 실패: ' + (e.message || e); this.paintMemo(); }
    }
    // 다음 연락 일정만 고치는 창 — 날짜는 필수, 오전/오후 · 시 · 분은 선택. 날짜·시간 외의 글은 일정 칸에 두지 않는다
    openWhen(x) {
      const L = this.lib, r = L.whenSplit(x.it.data['다음 액션 · 일시']), t = L.whenTidy(x.it.data);
      this.w = { x, date: r.ok ? r.date : '', ap: r.ampm, h: r.h, mi: r.mi ? String(+r.mi) : '', left: t ? t.moved : '', err: '', busy: false };
      this.paintWhen(true);
    }
    closeWhen() { this.w = null; this.root.getElementById('pop').innerHTML = ''; }
    paintWhen(build) {
      const pop = this.root.getElementById('pop'), w = this.w, L = this.lib, $ = id => this.root.getElementById(id); if (!w) { pop.innerHTML = ''; return; }
      if (build) {
        const mins = ['0', '10', '20', '30', '40', '50']; if (w.mi && !mins.includes(w.mi)) { mins.push(w.mi); mins.sort((a, b) => a - b); }
        const hs = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}시</option>`).join(''), ms = mins.map(v => `<option value="${v}">${String(v).padStart(2, '0')}분</option>`).join('');
        pop.innerHTML = `<div class="scrim" id="wScrim"></div><div class="pop" role="dialog" aria-modal="true" aria-labelledby="wT"><h3 id="wT">다음 연락 일정 수정</h3><p>${esc(w.x.name)} — 일정만 바꿔요. 재연락·연락 횟수에는 들어가지 않아요.</p><label for="wDate">날짜 <b>*</b></label><div class="wrow"><input type="date" id="wDate"></div><label for="wAp">시간 <span class="opt">(선택)</span></label><div class="wrow"><select id="wAp" aria-label="오전/오후"><option value="">오전/오후</option><option value="오전">오전</option><option value="오후">오후</option></select><select id="wH" aria-label="시"><option value="">시</option>${hs}</select><select id="wM" aria-label="분"><option value="">분</option>${ms}</select></div><div class="er" id="wErr" hidden></div><div class="pv" id="wPv"></div><div class="mv" id="wMv" hidden></div><div class="brow"><button type="button" class="btn" id="wNo">취소</button><button type="button" class="btn primary" id="wOk">일정 저장</button></div></div>`;
        $('wDate').value = w.date;
        $('wScrim').onclick = () => this.closeWhen(); $('wNo').onclick = () => this.closeWhen(); $('wOk').onclick = () => this.saveWhen();
        $('wDate').onchange = e => { w.date = e.target.value; w.err = ''; this.paintWhen(); };
        $('wDate').onclick = e => { try { if (e.target.showPicker) e.target.showPicker(); } catch (er) {} };
        $('wAp').onchange = e => { w.ap = e.target.value; if (!w.ap) { w.h = ''; w.mi = ''; } w.err = ''; this.paintWhen(); };
        $('wH').onchange = e => { w.h = e.target.value; if (!w.h) w.mi = ''; else if (!w.ap) w.ap = +w.h >= 7 && +w.h <= 11 ? '오전' : '오후'; w.err = ''; this.paintWhen(); };
        $('wM').onchange = e => { w.mi = e.target.value; w.err = ''; this.paintWhen(); };
        ['wDate', 'wAp', 'wH', 'wM'].forEach(id => { $(id).onkeydown = e => { if (e.key === 'Escape') this.closeWhen(); }; });
        setTimeout(() => { try { $('wDate').focus(); } catch (e) {} }, 0);
      }
      $('wAp').value = w.ap; $('wH').value = w.h; $('wM').value = w.mi; $('wM').disabled = !w.h;
      const canon = L.whenJoin(w.date, w.ap, w.h, w.mi);
      $('wPv').textContent = canon ? '→ ' + canon : '';
      $('wMv').hidden = !w.left; $('wMv').textContent = w.left ? '기존 일정 칸에 함께 적혀 있던 "' + w.left + '" 은(는) 저장하면 메모로 옮겨져요.' : '';
      $('wErr').hidden = !w.err; $('wErr').textContent = w.err;
      $('wOk').disabled = !!w.busy; $('wOk').textContent = w.busy ? '저장 중…' : '일정 저장';
    }
    async saveWhen() {
      const w = this.w, L = this.lib; if (!w || w.busy) return;
      const canon = L.whenJoin(w.date, w.ap, w.h, w.mi);
      if (!canon) { w.err = '다음 연락 날짜를 선택하세요.'; this.paintWhen(); return; }
      w.busy = true; this.paintWhen();
      try { await L.updateCells(w.x.it.id, L.whenPatch(w.x.it.data, canon)); this.closeWhen(); await this.load(); }
      catch (e) { w.busy = false; w.err = '저장 실패: ' + (e.message || e); this.paintWhen(); }
    }
  }
  if (!customElements.get('udongji-recalls')) customElements.define('udongji-recalls', URecalls);
})();
