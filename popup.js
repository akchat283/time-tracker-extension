chrome.storage.local.get(null, (data) => {
  const list = document.getElementById("list");
  const entries = Object.entries(data);

  entries.sort((a, b) => b[1] - a[1]);

  for (const [domain, time] of entries) {
    const li = document.createElement("li");
    li.textContent = `${domain} — ${(time / 1000 / 60).toFixed(2)} min`;
    list.appendChild(li);
  }

  if (entries.length === 0) {
    list.innerHTML = "<li>No data available yet</li>";
  }
});