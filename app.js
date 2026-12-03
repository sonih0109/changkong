const messages = document.querySelector("#messages");
const form = document.querySelector("#chatForm");
const input = document.querySelector("#messageInput");
const resetButton = document.querySelector("#resetButton");
const suggestions = document.querySelector("#suggestions");
const STORAGE_KEY = "fridge-chef-chat-v1";
const SETTINGS_KEY = "fridge-chef-settings-v1";
const settingsForm = document.querySelector("#settingsForm");
const settingsStatus = document.querySelector("#settingsStatus");
const settingsSummary = document.querySelector("#settingsSummary");
const welcome = "안녕하세요! 자취생 냉장고 요리사 냉털이예요. 🥄\n\n냉장고에 있는 재료를 적어주시면 만들기 쉬운 한 끼를 추천해 드려요. 재료 보관법도 편하게 물어보세요!";

let history = (() => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
})();
let settings = (() => {
  try { return FridgeLogic.normalizeSettings(JSON.parse(localStorage.getItem(SETTINGS_KEY))); }
  catch { return FridgeLogic.normalizeSettings(); }
})();

function renderSettings() {
  settingsForm.elements.mild.checked = settings.mild;
  settingsForm.elements.quick.checked = settings.quick;
  for (const checkbox of settingsForm.querySelectorAll('[name="allergen"]')) {
    checkbox.checked = settings.allergens.includes(checkbox.value);
  }
  for (const checkbox of settingsForm.querySelectorAll('[name="tool"]')) {
    checkbox.checked = settings.tools.includes(checkbox.value);
  }
  settingsForm.elements.disliked.value = settings.disliked.join(", ");
  const count = settings.allergens.length + settings.disliked.length + settings.tools.length + Number(settings.mild) + Number(settings.quick);
  settingsSummary.textContent = count ? `${count}개 적용 중` : "선호도·알레르기·도구";
}

settingsForm.addEventListener("submit", event => {
  event.preventDefault();
  const {names, unknown} = FridgeLogic.parseDisliked(settingsForm.elements.disliked.value);
  if (unknown.length) {
    settingsStatus.textContent = `등록되지 않은 재료: ${unknown.join(", ")}. 재료 이름을 확인해 주세요.`;
    return;
  }
  settings = FridgeLogic.normalizeSettings({
    mild: settingsForm.elements.mild.checked,
    quick: settingsForm.elements.quick.checked,
    allergens: [...settingsForm.querySelectorAll('[name="allergen"]:checked')].map(item => item.value),
    tools: [...settingsForm.querySelectorAll('[name="tool"]:checked')].map(item => item.value),
    disliked: names
  });
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  renderSettings();
  settingsStatus.textContent = "설정을 저장했어요. 다음 추천부터 반영돼요.";
});

document.querySelector("#clearSettings").addEventListener("click", () => {
  settings = FridgeLogic.normalizeSettings();
  localStorage.removeItem(SETTINGS_KEY);
  renderSettings();
  settingsStatus.textContent = "추천 설정을 지웠어요.";
});
renderSettings();

const now = () => new Intl.DateTimeFormat("ko-KR", {hour:"2-digit", minute:"2-digit", hour12:false}).format(new Date());
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-30))); }

function addMessage({text, role, time = now(), choices, recipeQuery}, persist = true) {
  const row = document.createElement("div");
  row.className = `message-row ${role}`;
  if (role === "bot") {
    const icon = document.createElement("div");
    icon.className = "mini-chef";
    icon.textContent = "🥄";
    row.appendChild(icon);
  }
  const wrap = document.createElement("div");
  const bubble = document.createElement("div");
  const stamp = document.createElement("span");
  wrap.className = "message-wrap";
  bubble.className = "bubble";
  bubble.textContent = text;
  if (choices?.length) {
    const list = document.createElement("ul");
    list.className = "recipe-choices";
    for (const {name, time: minutes} of choices) {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const title = document.createElement("span");
      const duration = document.createElement("span");
      button.type = "button";
      title.textContent = name;
      duration.className = "recipe-time";
      duration.textContent = `${minutes}분`;
      button.append(title, duration);
      button.addEventListener("click", () => {
        addMessage({text: `${name} 레시피 보기`, role: "user"});
        const detail = FridgeLogic.makeRecipeDetail(name, recipeQuery, settings);
        addMessage({text: detail, role: "bot"});
      });
      item.appendChild(button);
      list.appendChild(item);
    }
    bubble.appendChild(list);
  }
  stamp.className = "timestamp";
  stamp.textContent = time;
  wrap.append(bubble, stamp);
  row.appendChild(wrap);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
  if (persist) {
    history.push({text, role, time, ...(choices?.length ? {choices, recipeQuery} : {})});
    save();
  }
}

function typing() {
  const row = document.createElement("div");
  row.className = "message-row bot";
  row.innerHTML = '<div class="mini-chef">🥄</div><div class="bubble typing"><span></span><span></span><span></span></div>';
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
  return row;
}

function resize() {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 110)}px`;
}

function send(value) {
  const text = value.trim();
  if (!text) return;
  addMessage({text, role: "user"});
  input.value = "";
  resize();
  const indicator = typing();
  const reply = FridgeLogic.makeChatReply(text, settings);
  setTimeout(() => {
    if (!indicator.isConnected) return;
    indicator.remove();
    addMessage({...reply, role: "bot"});
  }, 600);
}

form.addEventListener("submit", event => { event.preventDefault(); send(input.value); });
input.addEventListener("input", resize);
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(input.value); }
});
suggestions.addEventListener("click", event => {
  const button = event.target.closest("button[data-message]");
  if (button) send(button.dataset.message);
});
resetButton.addEventListener("click", () => {
  history = [];
  localStorage.removeItem(STORAGE_KEY);
  messages.replaceChildren();
  addMessage({text: welcome, role: "bot"});
  input.focus();
});
if (history.length) history.forEach(item => addMessage(item, false));
else addMessage({text: welcome, role: "bot"});
input.focus();
