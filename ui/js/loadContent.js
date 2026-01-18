fetch('/content/home.json')
  .then(res => res.json())
  .then(data => {
    document.getElementById("title").innerText = data.title;
    document.getElementById("subtitle").innerText = data.subtitle;
    document.getElementById("date").innerText =
      "Last updated: " + data.last_updated;
  });
