<?php
require __DIR__ . '/includes/city-data.php';
require __DIR__ . '/includes/layout.php';
$data = getCincinnatiPageData();
renderHead('Terms of Service | homeimprovement.bid', 'Terms of service for homeimprovement.bid', 'https://homeimprovement.bid/terms-of-service.php');
?>
<main class="section container legal">
    <h1>Terms of Service</h1>
    <p><strong>Effective Date:</strong> April 12, 2026</p>
    <p>homeimprovement.bid is a lead-generation platform and is not a direct roofing contractor.</p>
    <p>Project scope, pricing, scheduling, licensing, warranties, and insurance outcomes are handled by independent providers.</p>
    <p>Site information is general and does not constitute legal, insurance, or financial advice.</p>
    <p>By submitting a request, you consent to contact by phone, email, or SMS regarding your project, subject to applicable laws.</p>
</main>
<?php renderFooter($data); ?>
