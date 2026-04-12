<?php

declare(strict_types=1);

function renderHead(string $title, string $description, string $canonical, array $schemas = []): void
{
    ?>
    <!doctype html>
    <html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title><?= htmlspecialchars($title) ?></title>
        <meta name="description" content="<?= htmlspecialchars($description) ?>">
        <link rel="canonical" href="<?= htmlspecialchars($canonical) ?>">
        <link rel="stylesheet" href="/assets/css/styles.css">
        <?php foreach ($schemas as $schema): ?>
            <script type="application/ld+json"><?= json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?></script>
        <?php endforeach; ?>
    </head>
    <body>
    <?php
}

function renderFooter(array $data): void
{
    ?>
    <footer class="footer">
        <div class="container footer-grid">
            <div>
                <div class="brand"><?= htmlspecialchars($data['brand']) ?></div>
                <p><?= htmlspecialchars($data['tagline']) ?></p>
            </div>
            <div>
                <h3>Cities (Expansion)</h3>
                <ul>
                    <li><a href="/cincinnati-oh-roofing.php">Cincinnati, OH</a></li>
                    <li><a href="#">Dayton, OH (planned)</a></li>
                    <li><a href="#">Hamilton, OH (planned)</a></li>
                </ul>
            </div>
            <div>
                <h3>Company</h3>
                <ul>
                    <li><a href="/privacy-policy.php">Privacy Policy</a></li>
                    <li><a href="/terms-of-service.php">Terms of Service</a></li>
                    <li><a href="<?= htmlspecialchars($data['phone_href']) ?>">Contact</a></li>
                </ul>
            </div>
        </div>
    </footer>
    <a class="mobile-float-cta" href="#lead-form">Request Estimate</a>
    <script src="/assets/js/main.js" defer></script>
    </body>
    </html>
    <?php
}
