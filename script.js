
let leads = JSON.parse(localStorage.getItem("leads")) || [];

const form = document.getElementById("leadForm");
const list = document.getElementById("leadList");

function save() {
  localStorage.setItem("leads", JSON.stringify(leads));
}

function render() {
  document.getElementById("total").textContent = leads.length;

  document.getElementById("interested").textContent =
    leads.filter(lead => lead.status === "Interested").length;

  document.getElementById("followups").textContent =
    leads.filter(lead => lead.status === "Contacted").length;

  list.innerHTML = "";

  if (leads.length === 0) {
    list.innerHTML = '<div class="empty">No leads yet. Add your first business!</div>';
    return;
  }

  leads.forEach(lead => {
    const item = document.createElement("div");
    item.className = "lead";

    const details = document.createElement("div");
    const name = document.createElement("strong");
    const phone = document.createElement("p");

    name.textContent = lead.business;
    phone.textContent = lead.phone;
    details.append(name, phone);

    const actions = document.createElement("div");
    actions.className = "lead-actions";

    const badge = document.createElement("span");
    badge.className = "status";
    badge.textContent = lead.status;

    const remove = document.createElement("button");
    remove.className = "delete";
    remove.textContent = "Delete";

    remove.addEventListener("click", () => {
      leads = leads.filter(item => item.id !== lead.id);
      save();
      render();
    });

    actions.append(badge, remove);
    item.append(details, actions);
    list.append(item);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();

  leads.push({
    id: crypto.randomUUID(),
    business: document.getElementById("business").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    status: document.getElementById("status").value
  });

  save();
  render();
  form.reset();
});

render();
