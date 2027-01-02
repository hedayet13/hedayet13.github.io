---
layout: page
title: About Me
permalink: /about/
eyebrow: "ABOUT / BACKGROUND"
description: "My academic journey, research focus, education, recognition, and student mentoring."
---
<section class="section"><div class="container about-grid"><div class="about-photo"><img src="{{ site.profile_image | relative_url }}" alt="Portrait of Md. Hedayetul Islam Chy"></div><div class="about-copy"><div class="eyebrow">HELLO, I'M HEDAYET</div><h2>Researcher by curiosity.<br>Engineer by practice.</h2><p>I am pursuing a Ph.D. in Electrical and Computer Engineering at <strong>Old Dominion University</strong>, where I work with <strong>Dr. Abdullah Al Mamun</strong>. My research brings together artificial intelligence, signal processing, embedded systems, and smart manufacturing.</p><p>My interests include predictive maintenance, acoustic and vibration-based fault diagnostics, agentic AI, computer vision, and cyber-physical systems. I enjoy connecting rigorous analysis with real engineering problems.</p><p>Before my doctoral studies, I completed both my B.Sc. and M.S. in Electrical and Electronic Engineering at the University of Chittagong.</p><div class="about-links"><a href="{{ site.cv_file | relative_url }}" class="button button-primary" target="_blank" rel="noopener noreferrer">View my CV ↗</a><a href="mailto:{{ site.email }}" class="button button-outline">Email me ↗</a></div></div></div></section>
<section class="section soft-section"><div class="container"><div class="section-heading"><div><div class="eyebrow">ACADEMIC PATH</div><h2>Education<span class="accent-dot">.</span></h2></div></div><div class="education-list"><div class="education-row"><div class="education-date">2026 — Present</div><div><h3>Ph.D. in Electrical &amp; Computer Engineering</h3><p>Old Dominion University · Norfolk, Virginia, USA</p><span>Research advisor: Dr. Abdullah Al Mamun</span></div><span class="education-symbol">ODU</span></div><div class="education-row"><div class="education-date">2022 — 2024</div><div><h3>M.S. in Electrical &amp; Electronic Engineering</h3><p>University of Chittagong · Bangladesh</p></div><span class="education-symbol">CU</span></div><div class="education-row"><div class="education-date">2017 — 2022</div><div><h3>B.Sc. in Electrical &amp; Electronic Engineering</h3><p>University of Chittagong · Bangladesh</p></div><span class="education-symbol">CU</span></div></div></div></section>
<section class="section"><div class="container"><div class="section-heading"><div><div class="eyebrow">RECOGNITION</div><h2>Awards &amp; distinctions<span class="accent-dot">.</span></h2></div></div><div class="simple-grid"><div class="simple-card"><span>2026</span><h3>ASEE Travel Award</h3><p>Selected for an $800 travel award associated with ASEE 2026.</p></div><div class="simple-card"><span>2023–2024</span><h3>ICT Fellowship</h3><p>Ministry of Information and Communication Technology, Bangladesh.</p></div><div class="simple-card"><span>2022–2023</span><h3>Academic Scholarship</h3><p>University of Chittagong, Bangladesh.</p></div><div class="simple-card"><span>2020</span><h3>National Hackathon</h3><p>Selected among the top three teams at a national hackathon on frontier technologies.</p></div></div></div></section>
<section class="section soft-section" id="student-mentoring" aria-labelledby="student-mentoring-heading">
  <div class="container">
    <div class="section-heading">
      <h2 id="student-mentoring-heading">Student mentoring<span class="accent-dot">.</span></h2>
    </div>
    <div class="simple-grid">
      {% for mentee in site.data.mentoring %}
      <article class="simple-card mentee-card">
        <span class="mentee-initials" aria-hidden="true">{{ mentee.initials | escape }}</span>
        <div class="mentee-details">
          <h3>{{ mentee.name | escape }}</h3>
          <p>{{ mentee.institution | escape }}</p>
          <p>{{ mentee.period | escape }}</p>
          <a class="text-link" href="https://scholar.google.com/scholar?hl=en&amp;q={{ mentee.scholar_query | url_encode }}" aria-label="Find research by {{ mentee.name | escape }} on Google Scholar">Search Google Scholar <span aria-hidden="true">↗</span></a>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
{% include contact-cta.html %}
