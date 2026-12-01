const btn = document.getElementById('themeBtn');
function setTheme(name){
  document.documentElement.className = name;
  localStorage.setItem('theme', name);
}
// 初始化
const saved = localStorage.getItem('theme') || '';
setTheme(saved);
btn.onclick = ()=>{
  const now = document.documentElement.className;
  if(now === 'dark') setTheme('');
  else setTheme('dark');
}
