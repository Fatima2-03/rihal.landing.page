// Popup
function showPopup(){
  document.getElementById("popup").style.display="flex";
}

function closePopup(){
  document.getElementById("popup").style.display="none";
}

// تبديل النماذج
function showLogin(){
  document.getElementById("loginForm").style.display="flex";
  document.getElementById("registerForm").style.display="none";
}

function showRegister(){
  document.getElementById("loginForm").style.display="none";
  document.getElementById("registerForm").style.display="flex";
}

// إنشاء حساب
function registerUser(){
  let name = document.getElementById("registerName").value.trim();
  let email = document.getElementById("registerEmail").value.trim();
  let password = document.getElementById("registerPassword").value.trim();

  if(name === "" || email === "" || password === ""){
    alert("يرجى تعبئة جميع الحقول");
    return false;
  }

  // تخزين البيانات مؤقتًا
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);
  localStorage.setItem("userName", name);

  alert("تم إنشاء الحساب بنجاح ✨");
  showLogin();
  return false;
}

// تسجيل الدخول
function loginUser(){
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  let savedEmail = localStorage.getItem("userEmail");
  let savedPassword = localStorage.getItem("userPassword");

  if(email === savedEmail && password === savedPassword){
    alert("مرحبًا بك في رِحال ");
  } else {
    alert("بيانات الدخول غير صحيحة");
  }

  return false;
}