/* 編集ポイント
  - 現在の年表示: footerの#year
*/

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
