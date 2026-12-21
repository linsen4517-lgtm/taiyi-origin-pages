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
  menu.textContent = open ? "Close ×" : "Menu ☰";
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
 for(const label of ["Watch","transcription","cost","delete","feedback","Expand results","Collapse results"]){
    const b=document.createElement('button');b.textContent=label;
    b.onclick=()=>{
      if(label.endsWith('results'))results.filter(el=>!el.hidden).forEach(el=>el.open=label.startsWith('Expand'));
      else{find('#faq-category').value='';search.value=label;search.dispatchEvent(new Event('input'));search.focus()}
    };
    shortcuts.append(b)
 }
 find('[data-faq-filter]').after(shortcuts);
}
})();
