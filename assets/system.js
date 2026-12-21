(()=>{const find=s=>document.querySelector(s);
const navigation = find(".site-header nav");
const menu = document.createElement("button");
navigation.id = "site-navigation";
menu.setAttribute("aria-controls", navigation.id);
navigation.before(menu);
const narrow = matchMedia("(max-width:900px)");
function setMenu(open) {
  menu.hidden = !narrow.matches;
  navigation.hidden = narrow.matches && !open;
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "关闭 ×" : "菜单 ☰";
}
menu.onclick = () => setMenu(navigation.hidden);
navigation.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && narrow.matches && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});
narrow.addEventListener("change", () => setMenu(false));
setMenu(false);
const search=find('#faq-search');
if(search){
 const results=[...document.querySelectorAll('[data-faq-item]')];
 const shortcuts=document.createElement('div');
 shortcuts.className="topics";
 for(const label of ["手表","转写","费用","删除","反馈","展开结果","收起结果"]){
    const b=document.createElement('button');b.textContent=label;
    b.onclick=()=>{
      if(label.endsWith('结果'))results.filter(el=>!el.hidden).forEach(el=>el.open=label.startsWith('展开'));
      else{find('#faq-category').value='';search.value=label;search.dispatchEvent(new Event('input'));search.focus()}
    };
    shortcuts.append(b)
 }
 find('[data-faq-filter]').after(shortcuts);
}
})();
