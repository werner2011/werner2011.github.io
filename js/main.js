'use strict';
const root = document.documentElement;
const langButton = document.querySelector('#language');
const themeButton = document.querySelector('#theme');
const menuButton = document.querySelector('#menu');
const navigation = document.querySelector('#nav');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function readPreference(key) { try { return localStorage.getItem(key); } catch { return null; } }
function savePreference(key, value) { try { localStorage.setItem(key, value); } catch {} }
let language = readPreference('mk-language') === 'pl' ? 'pl' : 'en';
let theme = readPreference('mk-theme') === 'light' ? 'light' : 'dark';
function updateLabels() {
  const pl = language === 'pl';
  langButton.textContent = pl ? 'EN' : 'PL';
  langButton.setAttribute('aria-label', pl ? 'Zmień język na angielski' : 'Switch to Polish');
  themeButton.setAttribute('aria-label', theme === 'dark' ? (pl ? 'Włącz jasny motyw' : 'Switch to light theme') : (pl ? 'Włącz ciemny motyw' : 'Switch to dark theme'));
  menuButton.setAttribute('aria-label', menuButton.getAttribute('aria-expanded') === 'true' ? (pl ? 'Zamknij menu' : 'Close menu') : (pl ? 'Otwórz menu' : 'Open menu'));
  navigation.setAttribute('aria-label', pl ? 'Nawigacja główna' : 'Main navigation');
}
function setLanguage(value) {
  language = value;
  root.lang = value;
  document.querySelectorAll('[data-en][data-pl]').forEach(element => { element.textContent = element.dataset[value]; });
  document.title = value === 'pl' ? 'Maksymilian Korbik | Portfolio naukowe' : 'Maksymilian Korbik | Academic Portfolio';
  savePreference('mk-language', value);
  updateLabels();
}
function setTheme(value) {
  theme = value;
  root.dataset.theme = value;
  themeButton.querySelector('span').textContent = value === 'dark' ? '☀' : '☾';
  themeMeta.content = value === 'dark' ? '#101923' : '#f4f7f8';
  savePreference('mk-theme', value);
  updateLabels();
}
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  updateLabels();
}
langButton.addEventListener('click', () => setLanguage(language === 'en' ? 'pl' : 'en'));
themeButton.addEventListener('click', () => setTheme(theme === 'dark' ? 'light' : 'dark'));
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { setMenu(false); menuButton.focus(); } });
document.querySelector('#year').textContent = new Date().getFullYear();
setLanguage(language);
setTheme(theme);
