// Tài khoản dùng chung cho trang chủ (index.html) và trang duyệt (duyet.html).
const SDK='https://www.gstatic.com/firebasejs/12.4.0/firebase-';
const [app,A,F]=await Promise.all(['app','auth','firestore-lite'].map(n=>import(SDK+n+'.js')));
const CFG={"apiKey":"AIzaSyAe1_0xUEmLzQLIRpBPLVnDhuPvEBuy7ek","authDomain":"sekokan-de746.firebaseapp.com","projectId":"sekokan-de746","storageBucket":"sekokan-de746.firebasestorage.app","messagingSenderId":"922639764160","appId":"1:922639764160:web:b0f2e605bd021e7f443b25"};
// Mở trên máy thì luôn dùng Firebase giả lập, không bao giờ chạm dữ liệu thật
const THU=['127.0.0.1','localhost'].includes(location.hostname);
const fb=app.initializeApp(THU?{...CFG,projectId:'demo-chungchi'}:CFG);
export const auth=A.getAuth(fb), db=F.getFirestore(fb);
if(THU){A.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});F.connectFirestoreEmulator(db,'127.0.0.1',8080)}
auth.languageCode='vi';
export {A,F};

// Thêm app mới: thêm một dòng ở đây và một thẻ data-app trong index.html.
// khoa: tên chìa khoá trong Firestore; luu: chỗ app đó đọc mật khẩu đã nhớ (app phải cùng địa chỉ github.io với trang chủ).
export const APP={
  seko2:{ten:'2級建築施工管理'}, // app này tự lấy chìa khoá
  bim2:{ten:'BIM 2級',khoa:'bim2',luu:'bim2-pass'}
};
// seko2 giữ trường "duyet" cũ để người đã duyệt không phải xin lại; app khác nằm trong "mo"
export const truong=id=>id==='seko2'?'duyet':'mo.'+id;
export function trangThai(d,id){
  const v=id==='seko2'?d.duyet:d.mo?.[id];
  return v===true?'mo':v===false?'khoa':d.xin?.[id]?'cho':'chua';
}
const FAKE='@ten.sekokan.example'; // giống src/cong.html của app thi công, không được đổi
export const tenCua=u=>(u.email||'').replace(FAKE,'');
export const toEmail=s=>{s=s.trim().toLowerCase();if(s.includes('@'))return s;return s.length>=3&&s.length<=30&&/^[a-z0-9]+([._-][a-z0-9]+)*$/.test(s)?s+FAKE:null};
const SAI='Sai tên, email hoặc mật khẩu.';
const ERR={'auth/invalid-credential':SAI,'auth/wrong-password':SAI,'auth/user-not-found':SAI,'auth/email-already-in-use':'Tên hoặc email này đã đăng ký rồi. Hãy bấm Đăng nhập.',
'auth/weak-password':'Mật khẩu cần từ 6 ký tự.','auth/invalid-email':'Email chưa đúng.','auth/user-disabled':'Tài khoản đã bị khoá.',
'auth/popup-closed-by-user':'Bạn đã đóng cửa sổ Google.','auth/popup-blocked':'Trình duyệt chặn cửa sổ Google. Hãy cho phép rồi bấm lại.',
'auth/too-many-requests':'Thử quá nhiều lần, đợi một lúc.','auth/network-request-failed':'Không có mạng.','unavailable':'Không có mạng.','permission-denied':'Bạn chưa có quyền làm việc này.'};
export const loi=e=>ERR[e.code]||'Lỗi: '+(e.code||e.message);
