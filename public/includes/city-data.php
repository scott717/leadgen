<?php

declare(strict_types=1);

function getCincinnatiPageData(): array
{
    return [
        'brand' => 'homeimprovement.bid',
        'tagline' => 'Get Connected. Get Quotes.',
        'city' => 'Cincinnati',
        'state' => 'Ohio',
        'state_code' => 'OH',
        'slug' => 'cincinnati-oh-roofing',
        'phone_display' => '(513) 000-0000',
        'phone_href' => 'tel:+15130000000',
        'hero_title' => 'Cincinnati Roofing Quotes in Minutes — Repair, Replacement & Storm Recovery',
        'hero_subtitle' => 'Connect with vetted local roofing pros serving Cincinnati neighborhoods with fast inspection scheduling and competitive quote options.',
        'services' => [
            ['name' => 'Roof Repair', 'slug' => 'roof-repair', 'description' => 'Leak detection, flashing repair, and shingle fixes for Cincinnati homes.'],
            ['name' => 'Roof Replacement', 'slug' => 'roof-replacement', 'description' => 'Full tear-off and replacement planning with clear scopes and material options.'],
            ['name' => 'Storm Damage', 'slug' => 'storm-damage', 'description' => 'Wind and heavy rain damage assessments after severe Ohio weather events.'],
            ['name' => 'Hail Damage', 'slug' => 'hail-damage', 'description' => 'Impact indicators, granule loss review, and restoration estimate support.'],
            ['name' => 'Insurance Claims Assistance', 'slug' => 'insurance-claims', 'description' => 'Documentation guidance and adjuster coordination support. Coverage decisions remain with your insurer.'],
            ['name' => 'Gutters', 'slug' => 'gutters', 'description' => 'Drainage upgrades, replacement gutters, and guards to protect your home.'],
            ['name' => 'Siding', 'slug' => 'siding', 'description' => 'Siding repair and replacement options for durability and curb appeal.'],
        ],
        'neighborhoods' => ['Hyde Park', 'Oakley', 'Mason', 'Anderson Township', 'West Chester', 'Blue Ash', 'Norwood', 'Loveland'],
        'faqs' => [
            ['q' => 'How much does roof replacement cost in Cincinnati?', 'a' => 'Pricing varies by roof size, material, slope, and decking condition. Requesting multiple written quotes gives the most accurate estimate for your home.'],
            ['q' => 'Will insurance cover storm damage to my roof?', 'a' => 'Insurance may cover sudden storm-related damage, but policy terms, deductibles, and approvals vary. Always confirm coverage with your insurer.'],
            ['q' => 'How fast can I get an inspection?', 'a' => 'Inspections are often scheduled within 24–72 hours, depending on weather, season demand, and contractor availability.'],
            ['q' => 'What roofing materials are common in Southwest Ohio?', 'a' => 'Architectural asphalt shingles are common for value and performance, while metal roofing is selected for longevity and energy efficiency.'],
            ['q' => 'Can I repair my roof instead of replacing it?', 'a' => 'Localized damage may be repairable. Widespread wear, recurring leaks, or structural concerns may require replacement after inspection.'],
            ['q' => 'Do you serve areas outside downtown Cincinnati?', 'a' => 'Yes. Service matching includes Cincinnati and nearby communities within roughly a 50-mile radius.'],
            ['q' => 'What happens after I submit the estimate form?', 'a' => 'Your request is reviewed and routed to relevant local partners so you can compare responsiveness, scope, and pricing.'],
        ],
    ];
}
