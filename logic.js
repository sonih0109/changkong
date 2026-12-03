const ingredients = {
  김치: ["김치"], 계란: ["계란", "달걀"], 밥: ["밥", "쌀밥"],
  참치: ["참치캔", "참치"], 마요네즈: ["마요네즈", "마요"], 김: ["김가루", "김"],
  양파: ["양파"], 대파: ["대파"], 두부: ["두부"], 소시지: ["소시지", "햄"],
  파프리카: ["파프리카"], 당근: ["당근"], 감자: ["감자"], 치즈: ["치즈"],
  소면: ["소면", "국수"], 고추장: ["고추장"], 버섯: ["버섯"],
  토마토: ["토마토", "방울토마토"], 오이: ["오이"],
  양배추: ["양배추"], 애호박: ["애호박"], 브로콜리: ["브로콜리"], 마늘: ["마늘"],
  고구마: ["고구마"], 바나나: ["바나나"], 사과: ["사과"]
};

const supportedTools = ["프라이팬", "냄비", "전자레인지", "에어프라이어", "믹서기"];

const recipes = [
  {name:"김치 달걀 볶음밥", required:[["김치"],["계란"],["밥"]], optional:["대파"], tools:["프라이팬"], time:10, spicy:true, allergens:["계란","대두","밀","생선"], extra:"간장 1/2큰술, 참기름", steps:["김치를 잘게 썰어 2분 볶아요.","밥을 넣고 간장과 함께 골고루 볶아요.","달걀을 넣어 섞고 참기름으로 마무리해요."]},
  {name:"참치 마요 덮밥", required:[["참치"],["마요네즈"],["밥"]], optional:["김"], tools:[], time:5, spicy:false, allergens:["생선","계란","대두","밀"], extra:"간장, 설탕 한 꼬집", steps:["기름을 뺀 참치에 마요네즈를 섞어요.","밥 위에 참치와 김가루를 올려요.","간장 1큰술에 설탕 한 꼬집을 섞어 둘러요."]},
  {name:"양파 달걀 덮밥", required:[["양파"],["계란"],["밥"]], optional:[], tools:["냄비"], time:10, spicy:false, allergens:["계란","대두","밀"], extra:"간장 1큰술, 설탕 1/2큰술", steps:["양파를 얇게 썰어 물 4큰술과 양념에 끓여요.","양파가 투명해지면 달걀을 풀어 부어요.","반숙 상태로 밥 위에 올려요."]},
  {name:"대파 달걀국", required:[["대파"],["계란"]], optional:[], tools:["냄비"], time:8, spicy:false, allergens:["계란","대두","밀"], extra:"국간장 또는 소금", steps:["물 500ml를 끓이고 송송 썬 대파를 넣어요.","국간장으로 간한 뒤 달걀물을 천천히 부어요.","30초 뒤 크게 한 번 저어 마무리해요."]},
  {name:"두부 간장조림", required:[["두부"]], optional:["대파","양파"], tools:["프라이팬"], time:12, spicy:true, allergens:["대두","밀"], extra:"간장 2큰술, 고춧가루 1큰술", steps:["두부를 도톰하게 썰어 앞뒤로 구워요.","양념과 물 5큰술을 섞어 부어요.","약불에서 5분 졸이고 대파가 있으면 올려요."]},
  {name:"소시지 채소 볶음", required:[["소시지"],["양파","파프리카","당근"]], optional:[], tools:["프라이팬"], time:10, spicy:false, allergens:["대두","밀","우유"], extra:"케첩 2큰술, 설탕 한 꼬집", steps:["소시지와 남은 채소를 한입 크기로 썰어요.","기름을 두른 팬에 모두 볶아요.","케첩을 넣고 1분 더 볶아요."]},
  {name:"전자레인지 감자 치즈", required:[["감자"],["치즈"]], optional:[], tools:["전자레인지"], time:8, spicy:false, allergens:["우유"], extra:"소금, 후추", steps:["감자를 얇게 썰어 물에 한번 헹궈요.","덮개를 씌워 전자레인지에 5분 돌려요.","치즈를 올려 1분 더 돌리고 간해요."]},
  {name:"초간단 비빔국수", required:[["소면"],["고추장"]], optional:["김치"], tools:["냄비"], time:12, spicy:true, allergens:["밀","대두","생선"], extra:"식초 1큰술, 설탕 1큰술", steps:["면을 삶아 찬물에 충분히 헹궈요.","고추장, 식초, 설탕을 섞어요.","면과 양념을 비비고 김치가 있으면 올려요."]},
  {name:"김치 달걀전", required:[["김치"],["계란"]], optional:["대파"], tools:["프라이팬"], time:10, spicy:true, allergens:["계란","생선"], extra:"식용유", steps:["김치를 잘게 썰고 달걀과 섞어요.","대파가 있으면 썰어 넣어요.","기름을 두른 팬에서 앞뒤로 노릇하게 익혀요."]},
  {name:"양파 볶음", required:[["양파"]], optional:["대파"], tools:["프라이팬"], time:8, spicy:false, allergens:["대두","밀"], extra:"간장 1큰술, 식용유", steps:["양파를 얇게 썰어요.","기름을 두른 팬에서 투명해질 때까지 볶아요.","간장을 넣고 1분 더 볶아요."]},
  {name:"버섯 간장볶음", required:[["버섯"]], optional:["양파","대파"], tools:["프라이팬"], time:10, spicy:false, allergens:["대두","밀"], extra:"간장 1큰술, 식용유", steps:["버섯을 먹기 좋게 찢거나 썰어요.","기름을 두른 팬에서 버섯과 채소를 볶아요.","간장을 넣고 물기가 줄어들 때까지 볶아요."]},
  {name:"감자채 볶음", required:[["감자"]], optional:["양파","당근"], tools:["프라이팬"], time:12, spicy:false, allergens:[], extra:"소금, 식용유", steps:["감자를 가늘게 채 썰어 물에 한번 헹궈요.","기름을 두른 팬에서 감자와 남은 채소를 볶아요.","감자가 익으면 소금으로 간해요."]},
  {name:"두부 달걀찜", required:[["두부"],["계란"]], optional:["대파"], tools:["전자레인지"], time:10, spicy:false, allergens:["대두","계란"], extra:"소금, 물 2큰술", steps:["두부를 으깨 달걀과 물, 소금을 섞어요.","전자레인지용 그릇에 담아 덮개를 얹어요.","2분씩 나눠 돌리며 완전히 익었는지 확인해요."]},
  {
    name: "양배추 달걀전", required: [["양배추"], ["계란"]], optional: [], tools: ["프라이팬"],
    time: 12, spicy: false, allergens: ["계란"], extra: "소금, 식용유",
    steps: ["양배추 한 줌을 가늘게 채 썰어요.", "달걀 두 개를 풀어 양배추와 소금 한 꼬집을 섞어요.", "기름을 두른 팬에 얇게 펴고 양면을 완전히 익혀요."]
  },
  {
    name: "애호박 양파볶음", required: [["애호박"], ["양파"]], optional: [], tools: ["프라이팬"],
    time: 9, spicy: false, allergens: [], extra: "소금, 식용유",
    steps: ["애호박 반 개를 얇은 반달 모양으로 썰고 양파 반 개는 채 썰어요.", "기름을 두른 팬에 양파를 1분 볶고 애호박을 넣어요.", "애호박이 부드러워질 때까지 볶고 소금으로 간해요."]
  },
  {
    name: "브로콜리 마늘볶음", required: [["브로콜리"], ["마늘"]], optional: [], tools: ["냄비", "프라이팬"],
    time: 10, spicy: false, allergens: [], extra: "소금, 후추, 식용유",
    steps: ["브로콜리를 한입 크기로 나눠 끓는 물에 1분 데친 뒤 물기를 빼요.", "팬에 기름을 두르고 얇게 썬 마늘을 약불에서 볶아요.", "마늘 향이 올라오면 브로콜리를 넣고 2분 볶아 소금과 후추로 간해요."]
  },
  {
    name: "오이 토마토 무침", required: [["오이"], ["토마토"]], optional: [], tools: [],
    time: 7, spicy: false, allergens: [], extra: "식초 1큰술, 설탕·소금 한 꼬집씩",
    steps: ["깨끗이 씻은 오이와 토마토를 한입 크기로 썰어요.", "식초에 설탕과 소금을 넣어 섞어요.", "먹기 직전에 채소에 양념을 넣고 가볍게 버무려요."]
  },
  {
    name: "파프리카 감자볶음", required: [["파프리카"], ["감자"]], optional: [], tools: ["프라이팬"],
    time: 14, spicy: false, allergens: [], extra: "소금, 식용유",
    steps: ["감자는 가늘게 채 썰어 헹군 뒤 물기를 빼고 파프리카는 씨를 빼고 채 썰어요.", "기름을 두른 팬에 감자를 먼저 볶아요.", "감자가 거의 익으면 파프리카를 넣어 2분 더 볶고 소금으로 간해요."]
  },
  {
    name: "에어프라이어 고구마구이", required: [["고구마"]], optional: [],
    tools: ["에어프라이어"], time: 20, spicy: false, allergens: [], extra: "식용유 조금",
    steps: ["고구마를 씻어 물기를 닦고 한입 크기로 썰어요.", "식용유를 얇게 묻혀 바스켓에 한 겹으로 펼쳐요.", "180°C에서 15분 정도 굽고 중간에 한 번 뒤집어요. 포크가 쉽게 들어갈 때까지 익혀요."]
  },
  {
    name: "사과 바나나 스무디", required: [["사과"], ["바나나"]], optional: [],
    tools: ["믹서기"], time: 5, spicy: false, allergens: [], extra: "찬물 100ml",
    steps: ["사과의 씨와 심을 제거하고 바나나의 껍질을 벗겨요.", "과일을 한입 크기로 썰고 찬물과 함께 믹서기에 넣어요.", "덩어리가 없어질 때까지 갈고 너무 걸쭉하면 물을 조금 더 넣어요."]
  }
];

const storageGuide = {
  대파:"씻지 않은 대파는 키친타월로 감싸 냉장 보관하세요. 오래 둘 거라면 송송 썰어 물기를 제거한 뒤 밀폐 용기에 담아 냉동하세요.",
  양파:"통양파는 껍질째 망에 넣어 서늘하고 통풍되는 곳에 보관하세요. 자른 양파는 단면을 밀착해 싸서 냉장하세요.",
  감자:"빛을 피해 종이봉투에 싸서 서늘한 곳에 두세요. 초록색으로 변하거나 싹 주변이 넓게 변색된 감자는 먹지 않는 편이 안전해요.",
  계란:"씻지 말고 냉장고 안쪽 선반에 보관하세요.",
  두부:"개봉한 두부는 깨끗한 물에 잠기도록 밀폐 용기에 담아 냉장하세요. 물은 매일 갈고 가급적 빨리 드세요.",
  버섯:"씻지 않은 채 키친타월로 감싸 냉장하세요. 조리 직전에 씻어주세요.",
  김치:"국물에 잠기게 눌러 담고 공기 접촉을 줄여 냉장하세요.",
  마늘:"깐 마늘은 물기를 제거해 밀폐 용기에 냉장하고, 오래 둘 거라면 다져서 냉동하세요.",
  바나나:"실온에 두고, 충분히 익으면 껍질을 벗겨 잘라 냉동해 활용할 수 있어요.",
  당근:"물기를 닦고 키친타월로 감싸 냉장고 채소 칸에 보관하세요.",
  토마토:"덜 익은 토마토는 실온에서 익히고, 잘 익은 토마토는 냉장 보관해 빨리 사용하세요.",
  오이:"물기를 닦고 키친타월로 감싸 냉장고 채소 칸에 보관하세요. 무르기 전에 사용하세요.",
  양배추: "통양배추는 구멍이 있는 봉투에 넣어 냉장하세요. 잘라 쓰고 남은 양배추는 단면을 싸서 냉장하세요.",
  애호박: "표면의 물기를 닦아 봉투에 담고 냉장고 채소 칸에 보관하세요. 사용 직전에 씻으세요.",
  브로콜리: "구멍이 있는 봉투에 느슨하게 담아 냉장고 채소 칸에 보관하세요. 사용 직전에 씻으세요.",
  파프리카: "통파프리카는 통풍이 되는 봉투에 담아 냉장하세요. 잘라 쓰고 남은 것은 밀폐 용기에 담아 냉장하세요."
};

function extractIngredients(raw) {
  const text = raw.toLowerCase();
  const found = new Set();
  const absent = new Set();
  const occupied = [];
  const aliases = Object.entries(ingredients).flatMap(([name, words]) => words.map(word => ({name, word})))
    .sort((a, b) => b.word.length - a.word.length);
  for (const {name, word} of aliases) {
    let index = text.indexOf(word);
    while (index !== -1) {
      const end = index + word.length;
      if (!occupied.some(([start, stop]) => index < stop && end > start)) {
        occupied.push([index, end]);
        const tail = text.slice(end);
        if (/^(?:은|는|이|가|도)?\s*(?:없|안\s*있|빼|제외|없이)/.test(tail)) absent.add(name);
        else found.add(name);
      }
      index = text.indexOf(word, end);
    }
  }
  for (const name of absent) found.delete(name);
  return {found, absent};
}

const supportedAllergens = ["계란", "대두", "우유", "밀", "생선"];

function normalizeSettings(value = {}) {
  const source = value && typeof value === "object" ? value : {};
  const tools = Array.isArray(source.tools) ? source.tools : [];
  return {
    allergens: [...new Set((Array.isArray(source.allergens) ? source.allergens : []).filter(item => supportedAllergens.includes(item)))],
    disliked: [...new Set((Array.isArray(source.disliked) ? source.disliked : []).filter(item => Object.hasOwn(ingredients, item)))],
    tools: supportedTools.filter(tool => tools.includes(tool)),
    mild: source.mild === true,
    quick: source.quick === true
  };
}

function parseDisliked(raw) {
  const names = [];
  const unknown = [];
  for (const part of raw.split(/[,，\n]+/).map(item => item.trim()).filter(Boolean)) {
    const name = Object.entries(ingredients).find(([canonical, aliases]) =>
      canonical === part || aliases.includes(part))?.[0];
    if (name) names.push(name);
    else unknown.push(part);
  }
  return {names: [...new Set(names)], unknown};
}

function settingsForQuestion(raw, settings) {
  const quickRequest = /(?:^|[^\d])10분(?:이내|이하|안에|요리)/.test(raw.replace(/\s/g, ""));
  const normalized = normalizeSettings(settings);
  return {...normalized, quick: normalized.quick || quickRequest};
}

function conditionsLine({allergens, disliked, tools, mild, quick}) {
  const activeConditions = [
    mild && "맵지 않게",
    quick && "10분 이내",
    allergens.length > 0 && `알레르기 제외(${allergens.join(", ")})`,
    disliked.length > 0 && `안 먹는 재료 제외(${disliked.join(", ")})`,
    tools.length > 0 && `사용 가능한 도구(${tools.join(", ")})`
  ].filter(Boolean);
  return activeConditions.length ? `\n\n적용한 조건 · ${activeConditions.join(" / ")}` : "";
}

function matchRecipe(recipe, found, absent, {allergens, disliked, tools, mild, quick}) {
  if (recipe.allergens.some(item => allergens.includes(item)) ||
      [...recipe.required.flat(), ...recipe.optional].some(item => disliked.includes(item)) ||
      (mild && recipe.spicy) || (quick && recipe.time > 10) ||
      (tools.length > 0 && !recipe.tools.every(tool => tools.includes(tool))) ||
      recipe.required.some(group => group.every(item => absent.has(item)))) return null;

  const matched = recipe.required.filter(group => group.some(item => found.has(item))).length;
  const optional = recipe.optional.filter(item => found.has(item)).length;
  return {recipe, matched, optional, missing: recipe.required.length - matched};
}

function recipeReply(raw, found, absent, settings) {
  const appliedSettings = settingsForQuestion(raw, settings);
  const conditions = conditionsLine(appliedSettings);
  const ranked = recipes.map(recipe => matchRecipe(recipe, found, absent, appliedSettings))
    .filter(result => result && result.matched > 0);
  const complete = ranked.filter(result => result.missing === 0)
    .sort((a, b) => b.matched - a.matched || b.optional - a.optional)
    .slice(0, 3);
  if (complete.length) {
    return {
      text: `있는 재료로 만들 수 있는 요리예요. 메뉴를 누르면 조리법을 볼 수 있어요. 🍳${conditions}`,
      recipeQuery: raw,
      choices: complete.map(({recipe}) => ({name: recipe.name, time: recipe.time}))
    };
  }
  const closest = ranked.sort((a, b) => a.missing - b.missing || b.matched - a.matched)[0];
  if (!closest) return {text: conditions
    ? `알려주신 재료와 설정에 맞는 레시피를 찾지 못했어요. 다른 재료를 알려주거나 설정을 확인해 주세요.${conditions}`
    : "말씀하신 재료로 만들 수 있는 레시피는 아직 없어요. 다른 재료가 있다면 알려주세요."};
  const missing = closest.recipe.required.filter(group => !group.some(item => found.has(item)))
    .map(group => group.join(' 또는 '));
  return {text: `지금 알려주신 재료만으로 완성할 수 있는 레시피는 아직 없어요. ‘${closest.recipe.name}’에 필요한 재료는 아래와 같아요.\n추가 재료 · ${missing.join(', ')}${requiredToolLine(closest.recipe)}${conditions}`};
}

function makeRecipeDetail(name, raw, settings) {
  const recipe = recipes.find(item => item.name === name);
  const {found, absent} = extractIngredients(raw);
  const appliedSettings = settingsForQuestion(raw, settings);
  const match = recipe && matchRecipe(recipe, found, absent, appliedSettings);
  if (match?.missing !== 0) {
    return "현재 재료나 추천 설정으로는 이 요리를 안내하기 어려워요. 재료를 다시 입력해 주세요.";
  }

  const caution = appliedSettings.allergens.length ? "\n\n⚠️ 알레르기 정보는 레시피 기준이에요. 사용 전 모든 제품의 원재료·알레르기 표시를 확인하세요." : "";
  return `있는 재료로 ‘${recipe.name}’ 어때요? 🍳${conditionsLine(appliedSettings)}\n\n🥕 필요한 재료: ${recipe.required.map(group => group.join(' 또는 ')).join(', ')}${requiredToolLine(recipe)}\n⏱️ 예상 시간: ${recipe.time}분\n🧂 기본 양념: ${recipe.extra}\n\n만드는 법\n${recipe.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}${caution}`;
}

function requiredToolLine(recipe) {
  return recipe.tools.length ? `\n필요한 도구 · ${recipe.tools.join(", ")}` : "";
}

function makeChatReply(raw, settings) {
  const text = raw.toLowerCase().replace(/\s/g, "");
  if (/알레르기|알러지|못먹|싫어|안먹/.test(text)) return {text: "음식 선호도와 알레르기는 아래 ‘추천 설정’에서 선택해 주세요. 설정을 저장하면 다음 추천부터 반영돼요."};
  if (/보관|유통|냉동|냉장(?!고)|오래/.test(text)) {
    const item = Object.keys(storageGuide).find(name => ingredients[name]?.some(alias => text.includes(alias)) || text.includes(name));
    return {text: item ? `${item} 보관법을 알려드릴게요. 🧊\n\n${storageGuide[item]}` : "어떤 식재료의 보관법이 궁금한가요? ‘양파 보관법’처럼 재료 이름을 같이 적어주세요."};
  }
  const {found, absent} = extractIngredients(raw);
  if (found.size) return recipeReply(raw, found, absent, settings);
  if (absent.size) return {text: `말씀하신 ${[...absent].join(', ')}은(는) 제외할게요. 가지고 있는 다른 재료를 알려주세요.`};
  if (/안녕|반가|하이/.test(text)) return {text: "반가워요! 냉장고에 지금 뭐가 있나요? 계란, 양파처럼 재료 이름만 적어주셔도 돼요. 🥕"};
  if (/10분|간단|빠른|귀찮|초간단/.test(text)) return {text: "빠른 요리를 찾으시나요? ‘오이, 토마토로 10분 안에 만들 요리’처럼 재료와 시간을 함께 알려주세요. 시간을 계속 적용하려면 ‘추천 설정’에서 10분 이내를 선택하세요."};
  if (/없어|텅|아무것도/.test(text)) return {text: "냉장고가 비었다면 달걀 · 두부 · 대파 · 김치 · 참치캔을 장바구니에 담아보세요. 볶음밥, 달걀국, 두부조림, 덮밥까지 만들 수 있어요."};
  if (/고마|감사/.test(text)) return {text: "맛있는 한 끼에 도움이 됐다면 기뻐요! 남은 재료도 잘 보관해서 다음 끼니에 또 활용해 봐요. 🥄"};
  return {text: "재료를 조금 더 구체적으로 알려주세요. 😊\n\n예: ‘계란, 김치, 대파가 있어’\n또는 ‘감자를 오래 보관하는 법 알려줘’처럼 물어보면 바로 도와드릴게요."};
}

function makeReply(raw, settings) {
  const {text, choices} = makeChatReply(raw, settings);
  return choices ? makeRecipeDetail(choices[0].name, raw, settings) : text;
}

const FridgeLogic = {recipes, storageGuide, supportedAllergens, supportedTools, normalizeSettings, parseDisliked, extractIngredients, makeReply, makeChatReply, makeRecipeDetail};
if (typeof module !== "undefined" && module.exports) module.exports = FridgeLogic;
