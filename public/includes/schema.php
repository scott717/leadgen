<?php

declare(strict_types=1);

function buildCitySchemas(array $data): array
{
    $url = 'https://homeimprovement.bid/' . $data['slug'] . '.php';

    return [
        [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => $data['brand'],
            'url' => 'https://homeimprovement.bid',
            'slogan' => $data['tagline'],
            'areaServed' => $data['city'] . ', ' . $data['state_code'],
        ],
        [
            '@context' => 'https://schema.org',
            '@type' => ['LocalBusiness', 'RoofingContractor'],
            'name' => $data['brand'] . ' ' . $data['city'] . ' Roofing Lead Network',
            'telephone' => $data['phone_display'],
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => '123 Placeholder Ave',
                'addressLocality' => $data['city'],
                'addressRegion' => $data['state_code'],
                'postalCode' => '45202',
                'addressCountry' => 'US',
            ],
            'areaServed' => $data['neighborhoods'],
            'url' => $url,
        ],
        [
            '@context' => 'https://schema.org',
            '@type' => 'Service',
            'serviceType' => 'Roofing lead generation and quote matching',
            'areaServed' => $data['city'] . ', ' . $data['state'],
        ],
        [
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => array_map(static fn ($faq) => [
                '@type' => 'Question',
                'name' => $faq['q'],
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => $faq['a'],
                ],
            ], $data['faqs']),
        ],
        [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => [
                ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => 'https://homeimprovement.bid/index.php'],
                ['@type' => 'ListItem', 'position' => 2, 'name' => $data['city'] . ' Roofing', 'item' => $url],
            ],
        ],
    ];
}
