<?php
require __DIR__ . '/includes/city-data.php';
require __DIR__ . '/includes/layout.php';
$data = getCincinnatiPageData();
renderHead('Privacy Policy | homeimprovement.bid', 'Privacy policy for homeimprovement.bid', 'https://homeimprovement.bid/privacy-policy.php');
?>
<main class="section container legal">
    <h1>Privacy Policy</h1>
    <p><strong>Effective Date:</strong> April 12, 2026</p>
    <p>homeimprovement.bid collects contact and project details submitted through quote forms to connect users with relevant service providers.</p>
    <p>Submitted information may be shared with participating local contractors for estimate fulfillment and project communications.</p>
    <p>We apply reasonable safeguards; however, no transmission/storage method is guaranteed 100% secure.</p>
    <p>You may request access, correction, or deletion of personal information via our contact channel.</p>
</main>
<?php renderFooter($data); ?>
