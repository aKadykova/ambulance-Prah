import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="Práh domů">
      <span class="brand-logo">Psychiatrická a psychologická<br />ambulance Práh</span>
    </a>

    <button class="menu-toggle" aria-label="Otevřít menu" aria-expanded="false">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <div class="navigation">
      <nav class="nav" aria-label="Hlavní navigace">
        <a href="#ordinaci_hodiny">Ordinační Hodiny</a>
        <a href="#kontakt">Kontakty</a>
        <a href="#pojistovny">Smluvní zdravotní pojišťovny</a>
      </nav>
      <div class="header-stripe" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero-art"><img src="/budova.png" alt="MUDr. Marta Lendlová" /></div>
      <div class="hero-copy">
        <h1>Pomáháme Vám překročit práh ke zdraví.</h1>
        <div class="hero-meta">
          <img class="hero-logo" src="/prah-logo.png" alt="Práh logo" />
          <p class="hero-attribution">
            <a href="https://www.prahjm.cz" target="_blank" rel="noopener noreferrer">
              Práh jižní Morava, z.ú. (www.prahjm.cz)
            </a>
          </p>
        </div>
        <p class="hero-support">Práh jižní Morava, z.ú. podporuje lidi s psychickými potížemi při zvládání jejich obtíží již více než 25 let. Chceme pomoci i Vám.</p>
      </div>
    </section>

    <section class="quote-band">
    </section>

    <section class="hours section-wrap" id="ordinaci_hodiny">
      <h4 class="hours-title">Ordinační Hodiny</h4>
      <div class="hours-grid">
        <div class="hours-image" aria-hidden="true"></div>
        <div class="schedule-columns">
          <div class="schedule-clinic">
            <h3>Psychiatrická ambulance</h3>
            <div class="schedule-row"><span>Pondělí</span><strong>8:00 – 12:00,<br />12:30 – 16:30</strong></div>
            <div class="schedule-row"><span>Středa</span><strong>8:00 – 12:00,<br />12:30 – 16:30</strong></div>
            <div class="schedule-row"><span>Pátek</span><strong>8:00 – 10:00</strong></div>
          </div>
          <div class="schedule-clinic">
            <h3>Psychologická ambulance</h3>
            <div class="schedule-row"><span>Pondělí</span><strong>8:00 – 12:00,<br />12:30 – 16:30</strong></div>
            <div class="schedule-row"><span>Úterý</span><strong>8:00 – 12:00,<br />12:30 – 16:30</strong></div>
            <div class="schedule-row"><span>Středa</span><strong>8:00 – 12:00,<br />12:30 – 16:30</strong></div>
            <div class="schedule-row"><span>Čtvrtek</span><strong>8:00 – 12:00,<br />12:30 – 16:30</strong></div>
            <div class="schedule-row"><span>Pátek</span><strong>10:00 – 12:30,<br />13:00 – 14:30</strong></div>
          </div>
        </div>
      </div>
    </section>

    <section class="contact section-wrap" id="kontakt">
      <div class="contact-grid">
        <div class="contact-col contact-col-title">
          <h4 class="contact-title">
            Kontakty
            <span>Psychiatrická a psychologická ambulance. <br />IČO 70288101</span>
          </h4>
        </div>
        <div class="contact-col contact-col-info">
          <div class="contact-info">
            <a class="address" href="https://maps.google.com/?q=Tuřanská+12,+Brno" target="_blank" rel="noreferrer">
              Tuřanská 12, Brno 620 00 
            </a>
            <a class="contact-detail" href="tel:+420734152545">Tel.:  +420734152545</a>
            <a class="contact-detail" href="mailto:info@prahjm.cz">Email: info@prahjm.cz</a>
          </div>
        </div>
      </div>

      <div class="map-wrapper" style="-webkit-filter: grayscale(100%), contrast(100%); filter: grayscale(100%) contrast(100%);">
        <iframe 
          class="map-section" 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2609.5685225751813!2d16.653431076672387!3d49.15181617137346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4712eab3e936e5d7%3A0xc424b61f4a5ebdfe!2zUHLDoWggamnFvm7DrSBNb3JhdmEsIHouw7ou!5e0!3m2!1scs!2suk!4v1791542018781!5m2!1scs!2suk" 
          width="100%" 
          height="380" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy" 
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </section>

    <section class="insurance section-wrap" id="pojistovny">
      <div class="insurance-content">
        <h2>Smluvní<br /><em>zdravotní pojišťovny.</em></h2>

        <div class="insurers-grid">
          <div class="insurer"><span class="insurer-code">111</span><span class="insurer-name">Všeobecná zdravotní pojišťovna České republiky</span></div>
          <div class="insurer"><span class="insurer-code">205</span><span class="insurer-name">Česká průmyslová zdravotní pojišťovna</span></div>
          <div class="insurer"><span class="insurer-code">201</span><span class="insurer-name">Vojenská zdravotní pojišťovna České republiky</span></div>
          <div class="insurer"><span class="insurer-code">211</span><span class="insurer-name">Zdravotní pojišťovna ministerstva vnitra České republiky</span></div>
          <div class="insurer"><span class="insurer-code">207</span><span class="insurer-name">Oborová zdravotní pojišťovna zaměstnanců bank, pojišťoven a stavebnictví</span></div>
          <div class="insurer"><span class="insurer-code">213</span><span class="insurer-name">RBP, zdravotní pojišťovna</span></div>
        </div>
      </div>
    </section>

    <section class="form-section" id="formular">
      <div class="form-container">
        <div class="form-title-col">
          <h2>Napište nám</h2>
        </div>

        <div class="form-content-col">
          <form id="contactForm" class="custom-form">
            <div class="form-group">
              <input type="text" id="surname" name="surname" placeholder="Příjmení" required>
            </div>

            <div class="form-group">
              <input type="text" id="firstname" name="firstname" placeholder="Jméno" required>
            </div>

            <div class="form-group">
              <input type="tel" id="phone" name="phone" placeholder="Telefon">
            </div>

            <div class="form-group">
              <input type="email" id="email" name="email" placeholder="Email" required>
            </div>

            <div class="form-group textarea-group">
              <textarea id="message" name="message" placeholder="Napište nám" rows="4" required></textarea>
            </div>

            <div class="form-submit">
              <button type="submit" id="submitBtn">Odeslat</button>
            </div>

            <div id="formStatus" class="form-status"></div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="footer-legal">
      <p class="footer-statement">
        „Psychiatrickou a psychologickou ambulanci Práh“ provozuje organizace </br>
        <a href="https://prahjm.cz" target="_blank" rel="noopener noreferrer">Práh jižní Morava – www.prahjm.cz</a>
      </p>
      <p class="footer-copyright">© 2026 Práh. Všechna práva vyhrazena.</p>
    </div>
    <a href="#top" class="scroll-up">Nahoru ↑</a>
  </footer>
`

const heroArt = document.querySelector('.hero-art img')
const heroSection = document.querySelector('.hero')
const heroCopy = document.querySelector('.hero-copy')
const heroSupport = document.querySelector('.hero-support')

let parallaxFrame = 0
const ART_SPEED = 0.08
const TEXT_SPEED = 0.55
const TEXT_MAX_OFFSET = 400

const TEXT_SCROLL_DONE = TEXT_MAX_OFFSET / TEXT_SPEED

const updateParallax = () => {
  parallaxFrame = 0
  if (!heroArt || !heroSection) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isMobile = window.innerWidth <= 800

  if (reduceMotion || isMobile) {
    heroArt.style.transform = ''
    if (heroCopy) heroCopy.style.transform = ''
    return
  }

  const scrollY = Math.min(window.scrollY, heroSection.offsetHeight)

  const scrollAfterText = Math.max(scrollY - TEXT_SCROLL_DONE, 0)
  const artShift = Math.min(scrollAfterText * ART_SPEED, 90)
  heroArt.style.transform = `translateY(-${artShift}px)`

  if (heroCopy) {
    const textShift = Math.min(scrollY * TEXT_SPEED, TEXT_MAX_OFFSET)
    heroCopy.style.transform = `translateY(-${textShift}px)`
  }
}

const SUPPORT_REVEAL_DELAY = 1500 

const updateSupportTextVisibility = () => {
  if (!heroSupport) return
  heroSupport.classList.add('is-visible')
}

window.addEventListener('load', () => {
  updateParallax()
  setTimeout(updateSupportTextVisibility, SUPPORT_REVEAL_DELAY)
})

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const statusDiv = document.getElementById('formStatus');
    const btn = document.getElementById('submitBtn');

    const emailInput = document.getElementById('email');
    const emailValue = emailInput.value.trim().toLowerCase();

    const hasAtSymbol = emailValue.includes('@');
    const hasValidEnding = emailValue.endsWith('.com') || emailValue.endsWith('.cz');

    if (!hasAtSymbol || !hasValidEnding) {
      statusDiv.textContent = 'Zadejte platný email obsahující @ a končící na .com nebo .cz';
      statusDiv.className = 'form-status error';
      return; 
    }

    btn.disabled = true;
    statusDiv.textContent = 'Odesílám...';
    statusDiv.className = 'form-status';

    const formData = {
      surname: document.getElementById('surname').value,
      firstname: document.getElementById('firstname').value,
      phone: document.getElementById('phone').value,
      email: emailValue,
      message: document.getElementById('message').value
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        statusDiv.textContent = 'Zpráva byla úspěšně odeslána!';
        statusDiv.classList.add('success');
        contactForm.reset();
      } else {
        statusDiv.textContent = result.message || 'Chyba při odesílání.';
        statusDiv.classList.add('error');
      }
    } catch (err) {
      statusDiv.textContent = 'Chyba připojení k serveru.';
      statusDiv.classList.add('error');
    } finally {
      btn.disabled = false;
    }
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const navLinks = document.querySelectorAll('.nav a');

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
