ObjC.import("Foundation");
const source = ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError("logic.js", $.NSUTF8StringEncoding, null));
const logic = eval(source + "\nFridgeLogic;");
const cases = [
  ["계란, 김치, 대파가 있어", "김치 달걀전"],
  ["계란은 없고 양파만 있어", "양파 볶음"],
  ["참치캔 있어", "마요네즈, 밥"],
  ["참치캔, 마요네즈, 밥 있어", "참치 마요 덮밥"],
  ["두부 있어", "두부 간장조림"],
  ["소시지, 양파 있어", "소시지 채소 볶음"],
  ["감자, 치즈 있어", "전자레인지 감자 치즈"],
  ["버섯, 양파 있어", "버섯 간장볶음"],
  ["계란 없고 대파만 있어", "레시피는 아직 없어요"],
  ["당근 보관법", "당근 보관법"],
  ["달걀 보관법", "계란 보관법"],
  ["토마토 보관 방법", "토마토 보관법"],
  ["오이 냉장 보관", "오이 보관법"],
  ["10분 요리 추천해줘", "빠른 요리"],
  ["김치, 계란, 밥 있어", "김치 달걀 볶음밥"],
  ["소면, 고추장 있어", "초간단 비빔국수"],
  ["소시지만 있어", "양파 또는 파프리카 또는 당근"],
  ["냉장고에 양배추랑 달걀 있어", "양배추 달걀전"],
  ["애호박과 양파 있어", "애호박 양파볶음"],
  ["브로콜리랑 다진 마늘 있어", "브로콜리 마늘볶음"],
  ["오이, 방울토마토가 있어", "오이 토마토 무침"],
  ["파프리카, 감자 있어", "파프리카 감자볶음"],
  ["양배추 보관법", "양배추 보관법"],
  ["애호박 보관법", "애호박 보관법"],
  ["브로콜리 냉장 보관", "브로콜리 보관법"],
  ["파프리카는 어떻게 보관해?", "파프리카 보관법"]
];
for (const [input, expected] of cases) {
  const actual = logic.makeReply(input);
  if (!actual.includes(expected)) throw new Error(`${input}: expected ${expected}, got ${actual}`);
}
const settingCases = [
  ["계란, 김치, 대파가 있어", {allergens:["계란"]}, "알려주신 재료와 설정에 맞는 레시피"],
  ["감자, 치즈가 있어", {allergens:["우유"]}, "감자채 볶음"],
  ["김치, 계란, 밥 있어", {mild:true}, "양파 달걀 덮밥"],
  ["두부 있어", {quick:true}, "레시피는 아직 없어요"],
  ["버섯, 양파 있어", {disliked:["버섯"]}, "양파 볶음"],
  ["양파 있어", {allergens:["대두"]}, "추가 재료 · 애호박"],
  ["버섯만 있어", {allergens:["대두"]}, "설정에 맞는 레시피"]
];
for (const [input, settings, expected] of settingCases) {
  const actual = logic.makeReply(input, settings);
  if (!actual.includes(expected)) throw new Error(`${input}: expected ${expected}, got ${actual}`);
}
if (logic.parseDisliked("달걀, 버섯").names.join(",") !== "계란,버섯") throw new Error("별칭 처리 실패");

const conditionCases = [
  {
    input: "오이, 토마토로 10분 안에 만들 수 있는 요리 추천해줘",
    settings: {mild: true, allergens: ["계란"], disliked: ["마늘"]},
    includes: ["오이 토마토 무침", "적용한 조건 · 맵지 않게 / 10분 이내 / 알레르기 제외(계란) / 안 먹는 재료 제외(마늘)"]
  },
  {
    input: "파프리카와 감자로 10분 이내 요리 추천해줘",
    includes: ["적용한 조건 · 10분 이내"],
    excludes: ["파프리카 감자볶음", "감자채 볶음"]
  },
  {
    input: "파프리카와 감자로 110분 이내 요리 추천해줘",
    includes: ["파프리카 감자볶음"],
    excludes: ["적용한 조건"]
  },
  {
    input: "브로콜리 있어",
    settings: {quick: true},
    includes: ["추가 재료 · 마늘", "적용한 조건 · 10분 이내"]
  },
  {
    input: "양배추, 달걀 있어",
    settings: {allergens: ["계란"]},
    includes: ["설정에 맞는 레시피를 찾지 못했어요", "알레르기 제외(계란)"],
    excludes: ["양배추 달걀전"]
  },
  {
    input: "감자, 치즈 있어",
    settings: {tools: ["프라이팬"]},
    includes: ["감자채 볶음", "사용 가능한 도구(프라이팬)", "필요한 도구 · 프라이팬"],
    excludes: ["전자레인지 감자 치즈"]
  },
  {
    input: "감자, 치즈 있어",
    settings: {tools: ["전자레인지"]},
    includes: ["전자레인지 감자 치즈", "필요한 도구 · 전자레인지"]
  },
  {
    input: "브로콜리, 마늘 있어",
    settings: {tools: ["프라이팬"]},
    includes: ["설정에 맞는 레시피를 찾지 못했어요"],
    excludes: ["브로콜리 마늘볶음"]
  },
  {
    input: "브로콜리, 마늘 있어",
    settings: {tools: ["냄비", "프라이팬"]},
    includes: ["브로콜리 마늘볶음", "필요한 도구 · 냄비, 프라이팬"]
  },
  {
    input: "고구마 있어",
    settings: {tools: ["에어프라이어"]},
    includes: ["에어프라이어 고구마구이", "필요한 도구 · 에어프라이어"]
  },
  {
    input: "사과, 바나나 있어",
    settings: {tools: ["믹서기"], quick: true},
    includes: ["사과 바나나 스무디", "10분 이내 / 사용 가능한 도구(믹서기)"]
  },
  {
    input: "오이, 토마토 있어",
    settings: {tools: ["냄비"]},
    includes: ["오이 토마토 무침"],
    excludes: ["필요한 도구"]
  },
  {
    input: "감자, 치즈 있어",
    settings: {tools: ["전자레인지"], allergens: ["우유"]},
    includes: ["설정에 맞는 레시피를 찾지 못했어요", "알레르기 제외(우유)"],
    excludes: ["전자레인지 감자 치즈", "감자채 볶음"]
  },
  {
    input: "감자, 치즈 있어",
    settings: {tools: []},
    includes: ["전자레인지 감자 치즈"],
    excludes: ["사용 가능한 도구"]
  }
];
for (const {input, settings, includes, excludes = []} of conditionCases) {
  const actual = logic.makeReply(input, settings);
  if (!includes.every(expected => actual.includes(expected)) || excludes.some(unexpected => actual.includes(unexpected))) {
    throw new Error(`${input}: got ${actual}`);
  }
}
const menuInput = "김치, 계란, 밥, 양파 있어";
const recommendationCases = [
  {
    input: menuInput,
    settings: {tools: ["프라이팬", "냄비"]},
    names: ["김치 달걀 볶음밥", "양파 달걀 덮밥", "김치 달걀전"],
    text: "사용 가능한 도구(프라이팬, 냄비)"
  },
  {
    input: menuInput,
    settings: {tools: ["프라이팬"]},
    names: ["김치 달걀 볶음밥", "김치 달걀전", "양파 볶음"],
    text: "사용 가능한 도구(프라이팬)"
  },
  {
    input: menuInput,
    settings: {allergens: ["계란"]},
    names: ["양파 볶음"],
    text: "알레르기 제외(계란)"
  },
  {
    input: menuInput,
    settings: {mild: true, disliked: ["양파"]},
    names: [],
    text: "추가 재료 · 대파"
  },
  {
    input: "계란은 없고 김치, 밥, 양파 있어",
    names: ["양파 볶음"],
    text: "메뉴를 누르면"
  },
  {
    input: "감자, 치즈, 오이, 토마토로 10분 안에 만들 요리",
    names: ["전자레인지 감자 치즈", "오이 토마토 무침"],
    text: "적용한 조건 · 10분 이내"
  },
  {input: "참치캔 있어", names: [], text: "추가 재료 · 마요네즈, 밥"},
  {input: "감자 보관법", names: [], text: "감자 보관법"}
];
for (const {input, settings, names, text} of recommendationCases) {
  const reply = logic.makeChatReply(input, settings);
  const actualNames = (reply.choices || []).map(choice => choice.name);
  if (JSON.stringify(actualNames) !== JSON.stringify(names) || !reply.text.includes(text)) {
    throw new Error(`${input}: got ${JSON.stringify(reply)}`);
  }
  if (names.length && (reply.recipeQuery !== input || reply.choices.some(choice => !Number.isInteger(choice.time)))) {
    throw new Error(`${input}: missing query or cooking time`);
  }
}

const detailCases = [
  {
    name: "양파 달걀 덮밥",
    input: menuInput,
    settings: {tools: ["프라이팬", "냄비"]},
    includes: ["양파 달걀 덮밥", "필요한 도구 · 냄비", "만드는 법", "양파를 얇게 썰어"]
  },
  {
    name: "오이 토마토 무침",
    input: "오이, 토마토로 10분 안에 만들 요리",
    settings: {allergens: ["계란"]},
    includes: ["적용한 조건 · 10분 이내 / 알레르기 제외(계란)", "예상 시간: 7분", "알레르기 표시"]
  },
  {
    name: "양파 달걀 덮밥",
    input: menuInput,
    settings: {allergens: ["계란"]},
    includes: ["재료를 다시 입력해 주세요"],
    excludes: ["만드는 법"]
  }
];
for (const {name, input, settings, includes, excludes = []} of detailCases) {
  const detail = logic.makeRecipeDetail(name, input, settings);
  if (!includes.every(expected => detail.includes(expected)) || excludes.some(unexpected => detail.includes(unexpected))) {
    throw new Error(`${name}: got ${detail}`);
  }
}
`${cases.length + settingCases.length + conditionCases.length + recommendationCases.length + detailCases.length + 1}개 입력 및 선택 예시 통과`;
