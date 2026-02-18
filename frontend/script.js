async function loadAnalytics() {
  const response = await fetch("/api/analytics");
  const data = await response.json();

  document.getElementById("totalCampaigns").innerText = data.totalCampaigns;
  document.getElementById("avgScore").innerText = data.averagePerformanceScore;
  document.getElementById("highPerforming").innerText = data.highPerformingCampaigns;
}

async function createCampaign() {
  const name = document.getElementById("name").value;
  const category = document.getElementById("category").value;
  const reach = Number(document.getElementById("reach").value);
  const clicks = Number(document.getElementById("clicks").value);
  const conversions = Number(document.getElementById("conversions").value);
  const engagement = Number(document.getElementById("engagement").value);

  if (!name || !reach || !clicks || !conversions || !engagement) {
    alert("Please fill all fields");
    return;
  }

  document.getElementById("result").innerHTML =
    "<p style='color:#38bdf8'>Running AI Performance Analysis...</p>";

  const response = await fetch("/api/campaign/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      category,
      reach,
      clicks,
      conversions,
      engagement
    })
  });

  const data = await response.json();

  if (response.ok) {
    document.getElementById("result").innerHTML = `
      <div class="result-card">
        <h3>AI Campaign Report</h3>
        <p><strong>Score:</strong> ${data.campaign.score}</p>
        <p><strong>Status:</strong> ${data.campaign.status}</p>
      </div>
    `;
    loadAnalytics();
  } else {
    alert(data.error);
  }
}

loadAnalytics();

