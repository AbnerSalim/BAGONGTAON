(() => {
  // New Year's Day 2027 in Philippine time (UTC+8).
  const target = new Date("2027-01-01T00:00:00+08:00").getTime();
  const ids = ["days", "hours", "minutes", "seconds"];
  const label = document.getElementById("countdownLabel");
  function update() {
    let remaining = Math.max(0, target - Date.now());
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    ids.forEach((id, i) => document.getElementById(id).textContent = String(values[i]).padStart(2, "0"));
    if (remaining === 0) label.textContent = "A NEW CHAPTER HAS BEGUN ♡";
  }
  update();
  setInterval(update, 1000);
})();