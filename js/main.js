const { agentProfile } = window;

const heroMetrics = document.getElementById("heroMetrics");
const agentFacts = document.getElementById("agentFacts");
const featureGrid = document.getElementById("featureGrid");
const propertyGrid = document.getElementById("propertyGrid");
const contactList = document.getElementById("contactList");
const enquiryForm = document.getElementById("enquiryForm");

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function renderHeroMetrics() {
  heroMetrics.innerHTML = agentProfile.stats
    .map(
      (stat) => `
        <article class="metric-card reveal">
          <div class="metric-card__value">${stat.value}</div>
          <div class="metric-card__label">${stat.label}</div>
        </article>
      `,
    )
    .join("");
}

function renderFacts() {
  agentFacts.innerHTML = agentProfile.facts
    .map(
      (fact) => `
        <div class="info-chip reveal">
          <span>${fact.label}</span>
          <span>${fact.value}</span>
        </div>
      `,
    )
    .join("");
}

function renderFeatures() {
  featureGrid.innerHTML = agentProfile.features
    .map(
      (feature) => `
        <article class="feature-card reveal">
          <div class="feature-card__icon">${feature.icon}</div>
          <h4>${feature.title}</h4>
          <p>${feature.text}</p>
        </article>
      `,
    )
    .join("");
}

function renderProperties() {
  propertyGrid.innerHTML = agentProfile.properties
    .map(
      (property, index) => `
        <div class="col-md-6 col-xl-4">
          <article class="property-card reveal" style="transition-delay: ${index * 70}ms;">
            <div class="property-card__media" data-index="${String(index + 1).padStart(2, "0")}" style="background-image: linear-gradient(180deg, rgba(5, 12, 25, 0.08), rgba(5, 12, 25, 0.22)), url('${property.image}');"></div>
            <div class="property-card__body">
              <div class="property-tag">${property.type}</div>
              <h3>${property.title}</h3>
              <div class="property-details">
                <span>${property.location}</span>
                <span>${property.beds} · ${property.area}</span>
                <span>${property.status}</span>
              </div>
              <div class="property-footer">
                <div class="property-price">${property.price}</div>
                <a class="property-action" href="${property.href}" target="_blank" rel="noopener noreferrer">View listing</a>
              </div>
            </div>
          </article>
        </div>
      `,
    )
    .join("");
}

function renderContacts() {
  contactList.innerHTML = agentProfile.contacts
    .map(
      (contact) => {
        const isExternal = /^https?:/i.test(contact.href);
        const attrs = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
        <a class="contact-chip reveal" href="${contact.href}" ${attrs}>
          <div>
            <strong>${contact.label}</strong>
            <span>${contact.value}</span>
          </div>
          <small class="text-uppercase text-white-50 align-self-end">${contact.note}</small>
        </a>
      `;
      },
    )
    .join("");
}

function wireContent() {
  setText("[data-agent-name]", agentProfile.name);
  setText("[data-agent-tagline]", agentProfile.tagline);
  setText("[data-agent-about]", agentProfile.about);
  setText("[data-agent-count]", agentProfile.propertiesCount);

  renderHeroMetrics();
  renderFacts();
  renderFeatures();
  renderProperties();
  renderContacts();
}

function setupRevealObservers() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupParallax() {
  const parallaxNodes = document.querySelectorAll("[data-parallax]");
  const syncParallax = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    document.documentElement.style.setProperty("--scroll-y", `${scrollY}px`);

    parallaxNodes.forEach((node) => {
      const speed = Number(node.dataset.parallax || 0);
      node.style.transform = `translate3d(0, ${scrollY * speed * 0.18}px, 0)`;
    });
  };

  syncParallax();
  window.addEventListener("scroll", syncParallax, { passive: true });
  window.addEventListener("resize", syncParallax);
}

function setupForm() {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = enquiryForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Submitted";

    window.setTimeout(() => {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
      enquiryForm.reset();
    }, 1200);
  });
}

wireContent();
setupRevealObservers();
setupParallax();
setupForm();
