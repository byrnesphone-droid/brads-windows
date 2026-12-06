(function () {
  var cfg = window.BRADS_CONFIG || {};

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var kind = el.getAttribute("data-contact");
    var value = kind === "email" ? String(cfg.CONTACT_EMAIL || "").trim() : String(cfg.CONTACT_PHONE || "").trim();
    if (!value) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = "";
    if (kind === "email") {
      el.appendChild(document.createTextNode("Email "));
      var mail = document.createElement("a");
      mail.href = "mailto:" + value;
      mail.textContent = value;
      el.appendChild(mail);
    } else {
      el.appendChild(document.createTextNode("Telephone " + value));
    }
  });

  var form = document.getElementById("quote-form");
  if (!form) return;

  var itemsRoot = document.getElementById("items");
  var template = document.getElementById("item-template");
  var addButton = document.getElementById("add-item");
  var errorsBox = document.getElementById("form-errors");
  var statusBox = document.getElementById("form-status");
  var submitButton = form.querySelector("[type=submit]");
  var count = 0;
  var MAX_ITEMS = 12;

  function endpointReady(url) {
    if (typeof url !== "string") return false;
    var trimmed = url.trim();
    if (!trimmed || /YOUR_FORM_ID/i.test(trimmed)) return false;
    return /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(trimmed);
  }

  function addItem() {
    if (count >= MAX_ITEMS) return;
    count += 1;
    var node = template.content.firstElementChild.cloneNode(true);
    node.dataset.index = String(count);
    itemsRoot.appendChild(node);
    renumber();
  }

  function renumber() {
    var items = itemsRoot.querySelectorAll(".item");
    items.forEach(function (item, index) {
      var legend = item.querySelector(".item-legend");
      if (legend) legend.textContent = "Item " + (index + 1);
      item.querySelectorAll("[name]").forEach(function (field) {
        var base = field.getAttribute("name").replace(/-\d+$/, "");
        var id = base + "-" + (index + 1);
        field.id = id;
        field.setAttribute("name", base);
        var label = field.closest("label");
        if (label) label.setAttribute("for", id);
      });
      var remove = item.querySelector(".remove-item");
      if (remove) {
        remove.hidden = items.length === 1;
        remove.setAttribute("aria-label", "Remove item " + (index + 1));
      }
    });
    if (addButton) addButton.disabled = items.length >= MAX_ITEMS;
  }

  itemsRoot.addEventListener("click", function (event) {
    var button = event.target.closest(".remove-item");
    if (!button) return;
    var item = button.closest(".item");
    if (!item) return;
    if (itemsRoot.querySelectorAll(".item").length === 1) return;
    item.remove();
    renumber();
  });

  if (addButton) {
    addButton.addEventListener("click", function () {
      addItem();
      var items = itemsRoot.querySelectorAll(".item");
      var last = items[items.length - 1];
      var firstField = last && last.querySelector("select, input, textarea");
      if (firstField) firstField.focus();
    });
  }

  function setFieldError(field, message) {
    field.setAttribute("aria-invalid", message ? "true" : "false");
    var slot = field.parentElement.querySelector(".field-error");
    if (!slot) return;
    slot.textContent = message || "";
    if (message) {
      if (!slot.id) slot.id = field.id + "-error";
      field.setAttribute("aria-describedby", slot.id);
    } else {
      field.removeAttribute("aria-describedby");
    }
  }

  function valueOf(field) {
    return (field.value || "").trim();
  }

  function checkField(field) {
    var name = field.getAttribute("name");
    var value = valueOf(field);
    if (field.required && !value) return "Enter this so we can quote it.";
    if (name === "width" || name === "height") {
      if (!/^\d+$/.test(value)) return "Use whole millimetres, with no units typed in.";
      var n = Number(value);
      var max = name === "width" ? 10000 : 4000;
      if (n < 300 || n > max) {
        return "Enter a " + name + " between 300 and " + max + " mm.";
      }
    }
    if (name === "quantity") {
      if (!/^\d+$/.test(value)) return "Enter a whole number.";
      var qty = Number(value);
      if (qty < 1 || qty > 50) return "Enter a quantity from 1 to 50.";
    }
    if (name === "colour" && value.length < 2) return "Tell us the frame colour or finish.";
    if (name === "opening" && value.length < 2) return "Describe how it opens.";
    if (name === "customer_name" && value.length < 2) return "Enter your name.";
    if (name === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
    }
    if (name === "phone") {
      var digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) return "Enter a telephone number, including the dialling code if it is not a UK number.";
    }
    if (name === "postcode") {
      var pc = value.toUpperCase().replace(/\s+/g, " ").trim();
      if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(pc)) return "Enter a UK postcode, for example SW1A 1AA.";
    }
    if (name === "notes" && value.length > 2000) return "Keep notes to 2,000 characters.";
    return "";
  }

  function showStatus(kind, message) {
    statusBox.hidden = false;
    statusBox.className = "form-status " + (kind === "ok" ? "is-ok" : "is-pending");
    statusBox.textContent = message;
  }

  function clearStatus() {
    statusBox.hidden = true;
    statusBox.textContent = "";
    statusBox.className = "form-status";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearStatus();
    var problems = [];
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      if (field.name === "_gotcha" || field.type === "hidden") return;
      var message = checkField(field);
      setFieldError(field, message);
      if (message) {
        var legend = field.closest(".item");
        var prefix = legend ? legend.querySelector(".item-legend").textContent + ", " : "";
        var label = field.closest("label");
        var labelEl = label && label.querySelector(".lbl");
        var labelText = labelEl ? labelEl.textContent.trim() : field.name;
        problems.push({ id: field.id, text: prefix + labelText + ": " + message });
      }
    });

    if (problems.length) {
      errorsBox.hidden = false;
      errorsBox.innerHTML = "<h2>Please check the following</h2><ul></ul>";
      var list = errorsBox.querySelector("ul");
      problems.forEach(function (problem) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + problem.id;
        a.textContent = problem.text;
        li.appendChild(a);
        list.appendChild(li);
      });
      errorsBox.focus();
      return;
    }

    errorsBox.hidden = true;
    errorsBox.innerHTML = "";

    var honeypot = form.querySelector("[name=_gotcha]");
    if (honeypot && honeypot.value) {
      showStatus("ok", "Thank you. If this was a genuine request, please send it again without the extra company field filled in.");
      return;
    }

    if (!endpointReady(cfg.FORM_ENDPOINT)) {
      showStatus(
        "pending",
        "Online ordering is being set up, so these details could not be sent yet. Your entries are still on this page. Once ordering is live, we will confirm your quote and send an invoice."
      );
      statusBox.focus();
      return;
    }

    var items = [];
    itemsRoot.querySelectorAll(".item").forEach(function (item, index) {
      var data = { item: index + 1 };
      item.querySelectorAll("input, select, textarea").forEach(function (field) {
        data[field.name] = valueOf(field);
      });
      items.push(data);
    });

    var payload = {
      name: valueOf(form.querySelector("[name=customer_name]")),
      email: valueOf(form.querySelector("[name=email]")),
      phone: valueOf(form.querySelector("[name=phone]")),
      postcode: valueOf(form.querySelector("[name=postcode]")).toUpperCase(),
      notes: valueOf(form.querySelector("[name=notes]")),
      items: items.map(function (item) {
        return (
          item.item + ". " + item.product + ", " + item.style +
          ", " + item.width + " mm wide by " + item.height + " mm high" +
          ", colour " + item.colour +
          ", " + item.glazing +
          ", opening: " + item.opening +
          ", quantity " + item.quantity
        );
      }).join("\n"),
      _subject: "Quote request — Brads Windows"
    };

    submitButton.disabled = true;
    showStatus("pending", "Sending your request…");

    fetch(cfg.FORM_ENDPOINT.trim(), {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (response) {
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      itemsRoot.innerHTML = "";
      count = 0;
      addItem();
      showStatus("ok", "Thank you. We have your request. We will confirm your quote and send an invoice. Nothing is paid on this page.");
    }).catch(function () {
      showStatus("pending", "We could not send your request just now. Please try again in a moment. Your entries are still on this page.");
    }).finally(function () {
      submitButton.disabled = false;
    });
  });

  addItem();
})();
