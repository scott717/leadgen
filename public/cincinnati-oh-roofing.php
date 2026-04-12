<?php

declare(strict_types=1);

require __DIR__ . '/includes/city-data.php';
require __DIR__ . '/includes/schema.php';
require __DIR__ . '/includes/layout.php';

$data = getCincinnatiPageData();
$schemas = buildCitySchemas($data);

renderHead(
    'Cincinnati Roofing Quotes | Fast Roof Repair & Replacement Estimates',
    'Compare Cincinnati roofing quotes for repair, replacement, storm and hail damage. Serving Hyde Park, Oakley, Mason, and nearby communities.',
    'https://homeimprovement.bid/cincinnati-oh-roofing.php',
    $schemas
);
?>
<header class="site-header">
    <div class="container header-inner">
        <div>
            <p class="brand">homeimprovement.bid</p>
            <p class="tagline">Get Connected. Get Quotes.</p>
        </div>
        <div class="header-actions">
            <a class="btn btn-outline" href="<?= htmlspecialchars($data['phone_href']) ?>">Call Now</a>
            <a class="btn btn-primary" href="#lead-form">Request Estimate</a>
        </div>
    </div>
</header>

<main>
    <section class="hero">
        <div class="hero-overlay"></div>
        <div class="container hero-content">
            <p class="pill">Cincinnati, Ohio Roofing Lead Network</p>
            <h1><?= htmlspecialchars($data['hero_title']) ?></h1>
            <p class="subhead"><?= htmlspecialchars($data['hero_subtitle']) ?></p>
            <div class="hero-actions">
                <a class="btn btn-primary" href="#lead-form">Request a Free Estimate</a>
                <a class="btn btn-outline-light" href="<?= htmlspecialchars($data['phone_href']) ?>">Tap to Call <?= htmlspecialchars($data['phone_display']) ?></a>
            </div>
            <div class="trust-badges">
                <span>4.8★ Rating*</span>
                <span>Local Network</span>
                <span>Fast Scheduling</span>
                <span>No Obligation Quotes</span>
            </div>
            <p class="micro">*Rating badge is a placeholder pending verified profile integrations.</p>
        </div>
    </section>

    <section class="trustbar">
        <div class="container trustbar-grid">
            <div>Licensed &amp; Insured</div>
            <div>Insurance Claim Experts</div>
            <div>Serving Cincinnati Area</div>
            <div>Fast Response Times</div>
        </div>
    </section>

    <section class="section container">
        <h2>Roofing Services in Cincinnati, OH</h2>
        <p>Built for homeowners comparing trusted roofing options after leaks, storms, or aging roof systems.</p>
        <div class="cards">
            <?php foreach ($data['services'] as $service): ?>
                <article class="card">
                    <h3><?= htmlspecialchars($service['name']) ?></h3>
                    <p><?= htmlspecialchars($service['description']) ?></p>
                    <a href="#">Explore <?= htmlspecialchars($service['name']) ?> →</a>
                </article>
            <?php endforeach; ?>
        </div>
    </section>

    <section class="section section-gray">
        <div class="container grid-2">
            <div>
                <h2>Why Homeowners Choose homeimprovement.bid</h2>
                <ul>
                    <li>Local-first matching for Cincinnati roofing projects with quote comparison workflows.</li>
                    <li>Storm workflow support designed to reduce confusion after hail or wind incidents.</li>
                    <li>Transparent process from request through completion milestones.</li>
                    <li>Coverage and eligibility outcomes are always determined by your insurance provider.</li>
                    <li><strong>Verification note:</strong> Contractor-specific certifications and manufacturer badges require individual verification before publication.</li>
                </ul>
            </div>
            <div class="card">
                <h3>How It Works</h3>
                <ol>
                    <li><strong>Request Estimate:</strong> Submit project details in under 2 minutes.</li>
                    <li><strong>Inspection:</strong> A local pro contacts you to schedule assessment.</li>
                    <li><strong>Quote:</strong> Receive scope, timeline, and pricing details.</li>
                    <li><strong>Work Completion:</strong> Approve your preferred option and move forward.</li>
                </ol>
            </div>
        </div>
    </section>

    <section class="section container">
        <h2>Cincinnati Roofing Conditions &amp; Service Area</h2>
        <p>Southwest Ohio roofs face freeze-thaw cycles, humidity, heavy rain, and seasonal hail risk. These conditions can accelerate shingle wear, flashing issues, and hidden leak points.</p>
        <p>Common systems include architectural asphalt shingles and metal roofing depending on budget and home style.</p>
        <div class="card">
            <h3>Neighborhoods &amp; Nearby Communities</h3>
            <p><?= htmlspecialchars(implode(', ', $data['neighborhoods'])) ?></p>
        </div>
        <div class="grid-2 top-gap">
            <div class="card">
                <h3>Business Info (Placeholder NAP)</h3>
                <p>homeimprovement.bid</p>
                <p>123 Placeholder Ave, Cincinnati, OH 45202</p>
                <p><?= htmlspecialchars($data['phone_display']) ?></p>
            </div>
            <div class="card">
                <h3>Map Placeholder</h3>
                <div class="map-placeholder">Embed Google Map here for Cincinnati office/service centroid.</div>
            </div>
        </div>
    </section>

    <section class="section section-gray">
        <div class="container">
            <h2>Recent Homeowner Feedback</h2>
            <div class="cards cards-3">
                <article class="card"><p>“Placeholder testimonial for future verified review ingestion.”</p><small>Cincinnati Homeowner #1</small></article>
                <article class="card"><p>“Placeholder testimonial for future verified review ingestion.”</p><small>Cincinnati Homeowner #2</small></article>
                <article class="card"><p>“Placeholder testimonial for future verified review ingestion.”</p><small>Cincinnati Homeowner #3</small></article>
            </div>
        </div>
    </section>

    <section class="section container" id="faq">
        <h2>Cincinnati Roofing FAQs</h2>
        <p>Quick answers built for featured snippets, voice assistants, and AI extraction.</p>
        <?php foreach ($data['faqs'] as $faq): ?>
            <article class="answer-block">
                <h3><?= htmlspecialchars($faq['q']) ?></h3>
                <p><?= htmlspecialchars($faq['a']) ?></p>
            </article>
        <?php endforeach; ?>
    </section>

    <section class="section container" id="lead-form">
        <div class="grid-2">
            <div>
                <h2>Get Roofing Quotes Without the Runaround</h2>
                <p>If your roof has storm damage, active leaks, or visible aging, now is the time to act.</p>
                <p class="micro">Submission disclaimer: estimate requests are routed through a lead-generation platform and matched with local partners based on availability.</p>
            </div>
            <form class="card" method="post" action="/api/lead.php" id="estimateForm" novalidate>
                <h3>Request Your Free Estimate</h3>
                <label>Name<input type="text" name="name" required minlength="2"></label>
                <label>Phone<input type="tel" name="phone" required pattern="[0-9+()\-\s]{7,20}"></label>
                <label>Email<input type="email" name="email" required></label>
                <label>Message<textarea name="message" rows="4" required minlength="20"></textarea></label>
                <input type="hidden" name="city_slug" value="cincinnati-oh-roofing">
                <button class="btn btn-primary" type="submit">Request a Free Estimate</button>
                <p class="micro">Email notifications and CRM/database persistence are stub-ready in the backend handler.</p>
                <div id="formMessage" class="micro"></div>
            </form>
        </div>
    </section>

    <section class="section dark-cta">
        <div class="container center">
            <h2>Protect Your Home Before the Next Cincinnati Storm</h2>
            <p>Every delay can turn minor roof damage into major interior costs. Get connected and secure quote options today.</p>
            <a class="btn btn-accent" href="#lead-form">Request a Free Estimate</a>
        </div>
    </section>
</main>
<?php renderFooter($data); ?>
