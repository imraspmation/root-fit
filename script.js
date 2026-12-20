"use strict";

// ==================================================
// 01. スマホメニューの開閉
// ==================================================
const toggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");

function closeMenu() {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "メニューを開く");
}

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute(
    "aria-label",
    isOpen ? "メニューを閉じる" : "メニューを開く"
  );
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// ==================================================
// 02. FAQ: 1つだけ開く
// <details> によりキーボードからも操作可能
// ==================================================
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      faqItems.forEach((other) => {
        if (other !== item) {
          other.open = false;
        }
      });
    }
  });
});

// ==================================================
// 03. 予約ボタンのデモダイアログ
// 実際の予約サービスとは接続していない
// ==================================================
const dialog = document.querySelector("#demo-dialog");
const bookButton = document.querySelector("#demo-book");
const closeButton = document.querySelector("#dialog-close");
const okButton = document.querySelector("#dialog-ok");

bookButton.addEventListener("click", () => {
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    alert("ROOT FITは架空のジムです。実際の予約はできません。");
  }
});

closeButton.addEventListener("click", () => {
  dialog.close();
});

okButton.addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

// ==================================================
// 04. フッターの年号を自動更新
// ==================================================
document.querySelector("#year").textContent = new Date().getFullYear();
