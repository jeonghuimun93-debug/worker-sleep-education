const main = document.querySelector("#main");
const tabs = document.querySelectorAll("[data-tab]");
const items = new Map([...records, ...learningTopics].map((record) => [record.id, record]));
let tab = "videos";
let activeVideo = null;
let conversation = [];
let draft = "";
let awaitingReply = false;
let chatError = "";
const chatLimit = 24;
const commonQuestions = [
  "평일에 못 잔 잠, 주말에 몰아서 자면 괜찮나요?",
  "밤 12시에 자려면 커피는 몇 시까지 마시는 게 좋을까요?",
  "점심시간에 낮잠은 얼마나 자는 게 좋을까요?",
  "잠이 부족하면 왜 혈당 조절이 어려워지나요?",
  "술을 마시면 금방 잠드는데, 숙면에도 도움이 되나요?",
  "코골이와 수면무호흡은 어떻게 달라요?",
];

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const button = (label, action, variant = "") =>
  `<button type="button" class="button ${variant}" data-action="${action}">${label}</button>`;
const heading = (text, className = "") =>
  `<h1 class="${className}" tabindex="-1" data-heading>${escape(text)}</h1>`;

function videosView() {
  return `<section class="video-page" aria-labelledby="video-page-heading">
    <header class="video-heading">
      <h1 id="video-page-heading" tabindex="-1" data-heading>추천 수면 영상</h1>
      <p>수면이 몸에 미치는 영향부터 오늘 밤 바꿔 볼 습관까지, 관심 있는 주제를 골라 보세요.</p>
    </header>
    <div class="video-grid">${recommendedVideos.map(renderVideo).join("")}</div>
  </section>`;
}

function renderVideo({ id, topic, title, channel, description, start }) {
  const watch = `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`;
  const embed = `https://www.youtube.com/embed/${id}?playsinline=1${start ? `&start=${start}` : ""}`;
  return `<article class="card video-card">
    <details class="video-player" data-video-embed="${escape(embed)}" data-video-title="${escape(title)}">
      <summary aria-label="${escape(title)} · 사이트에서 재생">
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy">
        <span class="video-play" aria-hidden="true">▶</span>
        <span class="video-close">영상 닫기</span>
      </summary>
    </details>
    <div class="video-copy">
      <p class="video-topic">${escape(topic)}</p>
      <h2>${escape(title)}</h2>
      <p class="video-channel">${escape(channel)}</p>
      <p>${escape(description)}</p>
      <div class="video-actions">
        <button type="button" class="button alt" data-chat-video="${id}">영상에 대해 물어보기</button>
        <a href="${escape(watch)}" target="_blank" rel="noopener noreferrer">YouTube에서 열기</a>
      </div>
    </div>
  </article>`;
}


function isLocalChat() {
  return window.location.protocol === "file:" || document.documentElement?.hasAttribute("data-standalone");
}

const localTopics = [
  [/혈압|고혈압|심혈관/, "K02"],
  [/혈당|당뇨|인슐린/, "K03"],
  [/치매|뇌 건강/, "K05"],
  [/면역|감염/, "K04"],
  [/카페인|커피|에너지음료/, "K07"],
  [/핸드폰|스마트폰|휴대폰|전자기기/, "K06"],
  [/걱정|호흡|이완/, "K08"],
  [/취침 시각|몇 시|소등/, "K09"],
  [/주말|몰아\s*자/, "K10"],
  [/낮잠/, "K11"],
  [/음주|알코올|술을|술이|술 마|음주량/, "K12"],
  [/교대\s*근무|야간\s*근무|밤\s*근무|밤에 일/, "K13"],
  [/코골이|무호흡|수면다원검사/, "K14"],
  [/피곤|졸음|졸려|집중/, "E31"],
  [/밤중|새벽에 깨|자다가 깨|수면 일지/, "E23"],
  [/불면|잠이 안|잠을 못|잠들기 어렵|잠 못/, "K15"],
  [/몇\s*시간|수면\s*시간|내 나이|권장|시간\s*자/, "K01"],
];

function localReply(question) {
  const topic = localTopics.find(([pattern]) => pattern.test(question))?.[1];
  let sentences;
  if (/수면제|수면유도제|약국|약을|약 먹|무슨 약|복용|용량|처방/.test(question)) {
    sentences = [{ text: "약의 종류나 복용량은 의사나 약사와 상담해 주세요.", evidence: [] }];
  } else if (topic) {
    const item = items.get(topic);
    sentences = [{ text: item.advice ?? item.text, evidence: [topic] }];
  } else if (activeVideo && /^(이 영상|이 동영상|영상|동영상)(의)?\s*(핵심|요약|내용)/.test(question)) {
    sentences = [{ text: activeVideo.description, evidence: [] }];
  } else {
    return null;
  }
  return { sentences, followUps: [], local: true };
}

function chatView() {
  const local = isLocalChat();
  const suggestions = (list) => `<div class="chat-suggestions">${list.map((question) =>
    `<button type="button" data-chat-question="${escape(question)}" ${awaitingReply || conversation.length >= chatLimit ? "disabled" : ""}>${escape(question)}</button>`
  ).join("")}</div>`;
  const assistantReply = (reply) => `<article class="chat-message chat-assistant"><h2>${reply.local ? "수면교육 자료" : "AI 챗봇"}</h2>
    ${reply.sentences.map((sentence) => `<p>${sentence.kind === "general" ? '<strong class="chat-general">일반 안내</strong> ' : ""}${escape(sentence.text)}
      ${sentence.evidence.map((id) => {
        const item = items.get(id);
        return item ? `<a class="chat-evidence" href="${escape(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${id} 근거 보기 · ${escape(item.source)}">${id}</a>` : "";
      }).join(" ")}</p>`).join("")}
    <p class="chat-ai-label">${reply.local ? "수면교육 자료에서 찾아 안내한 답입니다" : "AI가 생성한 답입니다"}</p>
  </article>`;
  const latestReply = conversation.at(-1)?.reply;
  const limitReached = conversation.length >= chatLimit;
  return `<section class="card narrow chat-card chat-panel">
    ${heading(local ? "수면교육 상담" : "수면교육 AI 챗봇")}
    <p class="muted">영상에서 궁금했던 내용이나 다른 질문을 자유롭게 물어보세요.</p>
    ${activeVideo ? `<div class="chat-context">
      <p><strong>선택한 영상</strong> · ${escape(activeVideo.title)}</p>
      <button type="button" class="button alt" data-action="clear-video" ${awaitingReply ? "disabled" : ""}>선택 해제</button>
    </div>` : ""}
    ${!conversation.length ? `<section class="chat-faq" aria-labelledby="chat-faq-title">
      <h2 id="chat-faq-title">자주 묻는 질문</h2>
      ${suggestions(commonQuestions)}
    </section>` : ""}
    ${conversation.length ? `<div class="chat-history" aria-label="대화 내역" tabindex="-1">
      ${conversation.map(({ question, reply }) => `<article class="chat-message chat-visitor"><h2>나</h2><p>${escape(question)}</p></article>
        ${assistantReply(reply)}`).join("")}
    </div>` : ""}
    ${latestReply?.followUps.length > 0 && !awaitingReply && !limitReached ? `<p class="chat-followup-label">이어서 물어보기</p>${suggestions(latestReply.followUps)}` : ""}
    <form class="chat-form" data-chat-form>
      <label for="chat-input">질문</label>
      <div class="chat-compose">
        <textarea id="chat-input" name="question" rows="2" maxlength="600" required placeholder="예: 수면 부족이 혈당에 어떤 영향을 주나요?" ${awaitingReply || limitReached ? "disabled" : ""}>${escape(draft)}</textarea>
        <button type="submit" class="button" ${awaitingReply || limitReached ? "disabled" : ""}>보내기</button>
      </div>
      ${awaitingReply ? '<p role="status" class="chat-status">답변을 작성하고 있어요.</p>' : ""}
      ${chatError ? `<p role="alert" class="chat-status">${escape(chatError)}</p>` : ""}
      ${limitReached ? '<p class="chat-status">계속하려면 새 대화를 시작해 주세요.</p>' : ""}
    </form>
    <div class="actions chat-actions">
      ${conversation.length && !awaitingReply ? button("새 대화", "new-chat", "alt") : ""}
      ${button("추천 영상 보기", "go-videos", "alt")}
    </div></section>`;
}

async function sendChat(question) {
  const message = question.trim();
  if (!message || awaitingReply || conversation.length >= chatLimit) return;
  draft = message;
  chatError = "";
  if (isLocalChat()) {
    const reply = localReply(message) ?? {
      sentences: [{ text: "수면교육 자료에서 관련 내용을 찾지 못했어요. 궁금한 수면 주제를 구체적으로 입력해 보세요.", evidence: [] }],
      followUps: [], local: true,
    };
    conversation.push({ question: message, reply });
    draft = "";
    render("chat-reply");
    return;
  }
  awaitingReply = true;
  render(null);
  const history = conversation.slice(-8).flatMap(({ question, reply }) => [
    { role: "user", text: question },
    { role: "model", text: [...reply.sentences.map(({ text, kind, evidence }) => [
      kind === "general" ? "일반 안내" : "", text, evidence.length ? "[" + evidence.join(", ") + "]" : "",
    ].filter(Boolean).join(" ")), ...reply.followUps].join("\n") },
  ]);
  let succeeded = false;
  try {
    const response = await fetch("https://worker-sleep-education.moonjeonghui.chatgpt.site/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: message, history, videoId: activeVideo?.id ?? null }),
    });
    if (!response.headers.get("Content-Type")?.includes("application/json")) {
      chatError = "이 화면에서 상담 서버 응답을 받지 못했어요. 서버에서 실행한 사이트에서 질문을 보내 주세요.";
      return;
    }
    const reply = await response.json();
    const fallback = !response.ok && (response.status === 429 || response.status >= 500) ? localReply(message) : null;
    if (response.ok || fallback) {
      conversation.push({ question: message, reply: fallback ?? reply });
      draft = "";
      succeeded = true;
    } else {
      chatError = typeof reply.error === "string" ? reply.error : "답변을 가져오지 못했어요.";
    }
  } catch {
    chatError = "챗봇에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.";
  } finally {
    awaitingReply = false;
    if (tab === "chat") render(succeeded ? "chat-reply" : "chat-input");
  }
}

function render(focus = "heading") {
  for (const element of tabs) {
    if (element.dataset.tab === tab) element.setAttribute("aria-current", "page");
    else element.removeAttribute("aria-current");
  }
  main.innerHTML = tab === "chat" ? chatView() : videosView();
  if (focus) {
    const selector = {
      "chat-input": "#chat-input",
      "chat-reply": ".chat-assistant:last-child", heading: "[data-heading]",
    }[focus];
    const target = main.querySelector(selector);
    if (focus === "chat-reply") target?.setAttribute("tabindex", "-1");
    target?.focus();
  }
}

function chooseTab(next) {
  tab = next;
  render();
}

const actions = {
  "go-videos"() {
    tab = "videos";
  },
  "clear-video"() {
    activeVideo = null;
  },
  "new-chat"() {
    activeVideo = null;
    conversation = [];
    draft = "";
    chatError = "";
  },
};

for (const element of tabs) element.addEventListener("click", () => chooseTab(element.dataset.tab));
main.addEventListener("toggle", (event) => {
  const details = event.target;
  if (!details.matches("[data-video-embed]")) return;
  const summary = details.querySelector("summary");
  summary.setAttribute("aria-label", details.dataset.videoTitle + (details.open ? " · 영상 닫기" : " · 사이트에서 재생"));
  if (!details.open) {
    details.querySelector("iframe")?.remove();
    return;
  }
  for (const player of main.querySelectorAll("[data-video-embed][open]")) {
    if (player !== details) player.open = false;
  }
  if (details.querySelector("iframe")) return;
  const player = document.createElement("iframe");
  player.title = details.dataset.videoTitle;
  player.src = details.dataset.videoEmbed;
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allow = "encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  details.append(player);
}, true);
main.addEventListener("input", (event) => {
  if (event.target.id === "chat-input") draft = event.target.value;
});
main.addEventListener("submit", (event) => {
  if (!event.target.matches("[data-chat-form]")) return;
  event.preventDefault();
  const question = new FormData(event.target).get("question");
  if (typeof question === "string") sendChat(question);
});
main.addEventListener("click", (event) => {
  const control = event.target.closest("button");
  if (!control || control.disabled) return;
  const { action, chatVideo, chatQuestion } = control.dataset;
  if (action) {
    actions[action]();
    render();
  } else if (chatVideo !== undefined && !awaitingReply) {
    const nextVideo = recommendedVideos.find(({ id }) => id === chatVideo);
    if (!nextVideo) return;
    activeVideo = nextVideo;
    draft = "";
    chatError = "";
    tab = "chat";
    render("chat-input");
  } else if (chatQuestion !== undefined) {
    draft = chatQuestion;
    chatError = "";
    render("chat-input");
  }
});

render(null);
