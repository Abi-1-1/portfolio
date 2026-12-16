// Настройки сайта. Если firebase = null, сайт работает в демо-режиме:
// проекты и заявки хранятся только в браузере.
window.SITE_CONFIG = {
  // Настройки Firebase для проекта abi-portfolio (Project settings → Your apps → Config)
  firebase: {
    apiKey: "AIzaSyBz7sBX695Y2wRlXzaxnIaoooOcVlRvMME",
    authDomain: "abi-portfolio-3d2d1.firebaseapp.com",
    projectId: "abi-portfolio-3d2d1",
    storageBucket: "abi-portfolio-3d2d1.firebasestorage.app",
    messagingSenderId: "165075896602",
    appId: "1:165075896602:web:2b9c34d6fe5b42878104a3"
  },
  // Пусто: доступ к кабинету проверяют правила Firestore по UID, почта на сайте не светится
  adminEmail: "",
  // Адрес Google Apps Script, который присылает заявку на почту и в Telegram (код скрипта: setup/apps-script.gs)
  notifyUrl: "https://script.google.com/macros/s/AKfycbzyB6gqgI5uG0j2AiLBPd_gLqOyDqZ8XhgxUbrewKA15lWPaSgv-eZqXOKa-K_yOQHTOQ/exec"
};
