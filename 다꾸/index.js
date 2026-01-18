function checkValid() {
  const userId = document.querySelector("input[name=userId]").value.trim();
  const userPw = document.querySelector("input[name=userPw]").value.trim();
  const userNick = document.querySelector("input[name=userNick]").value.trim();

  // 정규식
  const idRegExp = /^[a-z0-9]{4,8}$/;
const pwRegExp = /^(?=.*[^A-Za-z0-9]).{4,12}$/;
  const nickRegExp = /^[가-힣]{2,4}$/;

  if (!idRegExp.test(userId)) {
    alert("아이디는 영소문자+숫자 4~8자");
    return false;
  }

  if (!pwRegExp.test(userPw)) {
    alert("비밀번호는 특수문자 포함 4~12자");
    return false;
  }

  if (!nickRegExp.test(userNick)) {
    alert("닉네임은 한글 2~4자");
    return false;
  }

  // 로그인 성공 처리
  localStorage.setItem("loginUser", userId);
  localStorage.setItem("loginNick", userNick);

location.href = `user.html?nick=${encodeURIComponent(userNick)}`;

  return false; 
}

