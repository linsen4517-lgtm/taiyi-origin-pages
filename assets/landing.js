"use strict";
const find = selector => document.querySelector(selector);
function picker(selector, change) {
  const options = [...document.querySelectorAll(selector + " button")];
  options.forEach((option, index) => option.addEventListener("click", () => {
    options.forEach(item => item.setAttribute("aria-pressed", String(item === option)));
    change(index);
  }));
}
picker(".gallery .picker", active => {
  document.querySelectorAll(".showcase").forEach((slide, index) => slide.hidden = active !== index);
});
const viewer = find("dialog");
document.querySelectorAll(".zoom").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  viewer.querySelector("img").src = link.href;
  viewer.showModal();
}));
viewer?.addEventListener("click", event => {
  if (event.target !== viewer.querySelector("img")) viewer.close();
});

const scenes = [
  ["run", "晨跑", "6 月 8 日 · 07:10", "小林，下周六还在河边跑吧。我带两瓶水。", "和小林约好下周六在河边跑步。", "小林 · 河边晨跑", "带两瓶水", "上次约小林去哪儿跑？", "河边。你们约的是下周六。"],
  ["city", "城市漫步", "6 月 12 日 · 14:30", "阿晴，你喜欢刚才那家书店？明天我把地址发你。", "和阿晴散步时聊到了一家书店。", "阿晴 · 街头散步", "明天把地址发给阿晴", "答应给阿晴发什么？", "刚才路过的书店地址。"],
  ["ridge", "山湖旅行", "7 月 2 日 · 16:45", "哥，今天划船的照片我周末整理好发你。", "和哥哥在湖上划船，拍了照片。", "哥哥 · 湖上旅行", "周末整理并发送照片", "那次划船和谁一起？", "和哥哥一起，还约好把照片发给他。"]
];
let selected = 0;
let step = 0;
document.querySelectorAll(".trail button").forEach((b,i)=>b.onclick=()=>{step=i;renderScene()});
function renderScene() {
  document.querySelectorAll(".trail button").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===step)));
  const [file, name, date, quote, memory, person, task, question, answer] = scenes[selected];
  const stages = [
    ["对话转写", "“" + quote + "”", "从一句已经授权记录的话开始。", "整理成记忆"],
    ["记忆与人物", memory, person + " · 关联自这段对话", "找出约定"],
    ["待你确认的事项", task, "来源　“" + quote + "”", "查历史 · " + question],
    ["历史查询", answer, question + "　依据来自 " + date + " 的记录。", "查看回顾"],
    ["回顾 · "+date,person, "当时提到的事："+task+"。是否已经完成，需要你自己确认。","换一个情境"]
  ];
  const src="/assets/media/" + file + ".jpg";
  if(find("#scene").getAttribute("src")!==src) find("#scene").src=src;
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches) find(".result>div").animate([{opacity:.42,transform:"translateX(6px)"},{opacity:1,transform:"none"}],{duration:290,easing:"ease-out"});
  find("#scene").alt = name;
  find("#when").textContent = date;
  ["stage","excerpt","context","next"].forEach((id, i) => {
    find("#" + id).textContent = stages[step][i];
  });
}
picker(".scenarios", index => {
  selected = index;
  step = 0;
  renderScene();
});
find("#next").onclick = () => {
  if (step === 4) document.querySelectorAll(".scenarios button")[(selected + 1) % scenes.length].click();
  else { step++; renderScene(); }
};
find("#restart").onclick = () => { step = 0; renderScene(); };
renderScene();
picker(".privacy-toggle", external => {
  find('.flow div:nth-child(2) strong').textContent=external===2?'外部转写':'本机转写';
  find('.flow div:nth-child(2) span').textContent=external===2?'音频发送至语音服务商':'设备端语音识别';
  const copy = external===2 ? ['语音服务商','按所选套餐处理音频','外部留存由服务商规定，文本模型需另行配置。'] : external ?
    ["所选 AI 服务商", "设备直发获授权的必要内容", "BYOK · 密钥存于本机钥匙串，可移除。费用按服务商规则结算。"] :
    ["留在设备上", "本机查看与核对", "本地转写无需外部 AI"];
  [...find("#destination").children].forEach((node, i) => { node.textContent = copy[i]; });
  find(".flow").classList.toggle("external", !!external);
});
