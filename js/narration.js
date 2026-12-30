(() => {
  const paragraphs = [
    "Hi, Bhe! Happy New Year, my love!",
    "As we welcome another year, gusto ko lang ipaalala sa'yo kung gaano ako ka-thankful na nandiyan ka sa buhay ko.",
    "Hindi man naging perfect ang 2026, sobrang saya ko na nakasama kita for another year. Yung little moments natin, random conversations, tawanan, at memories—treasure ko lahat ng 'yon.",
    "Isa sa mga bagay na lagi kong maa-appreciate ay yung simple moments natin. Kahit yung Sunday church together means so much to me. Hindi lang dahil magkasama tayong pumupunta, kundi dahil we get to share a little part of our lives and grow together.",
    "Bhe, thank you for being part of my life. Thank you sa love, patience, understanding, at sa lahat ng little things na ginagawa mo. Baka hindi ko laging nasasabi, pero mas naa-appreciate kita kaysa sa alam mo.",
    "As we welcome 2027, hindi ko alam exactly kung ano ang naghihintay sa atin. May challenges, unexpected moments, at mga araw na hindi ayon sa plano.",
    "Pero may isang bagay akong gustong lagi nating tandaan: I want us to keep choosing each other. Hindi lang sa happy days, pati sa mahihirap na araw. Gusto kong patuloy tayong mag-intindihan, mag-support sa dreams ng isa't isa, at sabay na maging better.",
    "Gusto ko pa ng mas maraming Sunday kasama ka, random laughs, pictures, dates, little adventures, at memories na babalikan natin balang araw nang nakangiti.",
    "Sana dalhan ka ng 2027 ng happiness, good health, peace, at success. Sana maabot mo lahat ng ipinagpe-pray mo. At kapag napagod o na-overwhelm ka, sana maalala mong may isang taong naniniwala sa'yo at laging cheerleader mo.",
    "So here's to another year of us, Bhe. Another chapter, another set of memories, at another year para sabay tayong mag-grow. Happy New Year, KC, my Bhe, my favorite person. I love you, and excited ako sa lahat ng mararanasan natin together. Lagi mong tandaan: I'll keep choosing you."
  ];
  const text = document.getElementById("letterText"), status = document.getElementById("voiceStatus");
  const play = document.getElementById("readLetter"), pause = document.getElementById("pauseNarration");
  const resume = document.getElementById("resumeNarration"), restart = document.getElementById("restartNarration");
  const sentences = [];
  let cursor = 0, runId = 0, voices = [];
  function splitSentences(value) {
    if (window.Intl && Intl.Segmenter) return [...new Intl.Segmenter("en", {granularity:"sentence"}).segment(value)].map(x => x.segment.trim()).filter(Boolean);
    return value.match(/[^.!?]+(?:[.!?]+["')\]]*|$)/g)?.map(x => x.trim()).filter(Boolean) || [value];
  }
  paragraphs.forEach((paragraph, pi) => {
    const p = document.createElement("p"); p.className = "letter-paragraph";
    splitSentences(paragraph).forEach(sentence => {
      const span = document.createElement("span"); span.className = "letter-sentence"; span.textContent = sentence + " ";
      p.appendChild(span); sentences.push(span);
    });
    text.appendChild(p);
  });
  function loadVoices() { if ("speechSynthesis" in window) voices = speechSynthesis.getVoices(); }
  function chooseVoice() {
    const score = v => /^fil(?:-|$)/i.test(v.lang) ? 5 : /^tl(?:-|$)/i.test(v.lang) ? 4 : /^en-PH/i.test(v.lang) ? 3 : /^en/i.test(v.lang) ? 2 : 0;
    return [...voices].sort((a,b) => score(b)-score(a))[0] || null;
  }
  function clearHighlight() { sentences.forEach(node => node.classList.remove("speaking")); }
  function setControlState(mode) { pause.disabled = mode !== "playing"; resume.disabled = mode !== "paused"; }
  function speakNext(id) {
    if (id !== runId) return;
    if (cursor >= sentences.length) { clearHighlight(); setControlState("done"); status.textContent = "That's everything, Bhe. Happy New Year! ♡"; play.textContent = "Play again"; return; }
    clearHighlight(); const node = sentences[cursor]; node.classList.add("speaking"); const box=text.getBoundingClientRect(), line=node.getBoundingClientRect(); text.scrollTo({top:text.scrollTop+line.top-box.top-text.clientHeight*.34,behavior:"smooth"});
    const utterance = new SpeechSynthesisUtterance(node.textContent.trim());
    const voice = chooseVoice(); if (voice) { utterance.voice = voice; utterance.lang = voice.lang; } else utterance.lang = "en-PH";
    utterance.rate = 0.88; utterance.pitch = 1.03;
    utterance.onstart = () => { if (id === runId) { setControlState("playing"); status.textContent = "Reading your letter..."; } };
    utterance.onend = () => { if (id !== runId) return; cursor++; speakNext(id); };
    utterance.onerror = event => { if (id !== runId || event.error === "canceled" || event.error === "interrupted") return; clearHighlight(); setControlState("done"); status.textContent = "Narration stopped. Your complete letter is still here to read."; };
    speechSynthesis.speak(utterance);
  }
  function start(fromBeginning) {
    if (!("speechSynthesis" in window)) { status.textContent = "Text-to-speech isn't available in this browser. You can still read the full letter."; return; }
    runId++; const id = runId; speechSynthesis.cancel(); if (fromBeginning) cursor = 0; clearHighlight(); setControlState("playing");
    if (!voices.length) loadVoices(); play.textContent = "Play letter"; speakNext(id);
  }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.addEventListener?.("voiceschanged", loadVoices); }
  play.addEventListener("click", () => start(true));
  restart.addEventListener("click", () => start(true));
  pause.addEventListener("click", () => { if ("speechSynthesis" in window && !speechSynthesis.paused && speechSynthesis.speaking) { speechSynthesis.pause(); setControlState("paused"); status.textContent = "Narration paused."; } });
  resume.addEventListener("click", () => { if (!("speechSynthesis" in window)) return; if (speechSynthesis.paused) { speechSynthesis.resume(); setControlState("playing"); status.textContent = "Reading your letter..."; } });
  window.stopLetterNarration = () => { runId++; if ("speechSynthesis" in window) speechSynthesis.cancel(); clearHighlight(); setControlState("done"); status.textContent = "Narration stopped. Your complete letter is still here to read."; };
  window.startLetterNarration = () => start(true);
})();
