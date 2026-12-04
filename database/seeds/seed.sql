-- =============================================================================
-- Romeo & Juliet Database Seeds
-- =============================================================================

-- Seed Demo Users (bcrypt hashes for admin123 & customer123)
INSERT INTO users (id, name, email, password_hash, role) VALUES
('usr_demo_admin', 'Avanthi De Silva', 'admin@romeoandjuliet.lk', '$2b$10$pcY9mUv69eRt42q2qlSQ3OChPgd/b.b.svduvmAESgAlLzRGejx/m', 'admin'),
('usr_demo_customer', 'Kasun Perera', 'customer@romeoandjuliet.lk', '$2b$10$Wk1p.SqmV6KcMAGvH0wdXeQHhrh83VugPQWrc1XpfiGjSEfY2/WHy', 'customer')
ON CONFLICT (id) DO NOTHING;

-- Seed Romeo Categories
INSERT INTO categories (id, collection, name, slug, display_order) VALUES
('cat_rom_1', 'romeo', 'Fashion & Clothing', 'fashion-clothing', 1),
('cat_rom_2', 'romeo', 'Watches', 'watches', 2),
('cat_rom_3', 'romeo', 'Accessories', 'accessories', 3),
('cat_rom_4', 'romeo', 'Grooming & Personal Care', 'grooming-personal-care', 4),
('cat_rom_5', 'romeo', 'Wallets & Belts', 'wallets-belts', 5),
('cat_rom_6', 'romeo', 'Shoes', 'shoes', 6),
('cat_rom_7', 'romeo', 'Gadgets & Lifestyle', 'gadgets-lifestyle', 7),
('cat_rom_8', 'romeo', 'Gifts & Special Collections', 'gifts-special-collections', 8)
ON CONFLICT (id) DO NOTHING;

-- Seed Juliet Categories
INSERT INTO categories (id, collection, name, slug, display_order) VALUES
('cat_jul_1', 'juliet', 'Dresses & Fashion', 'dresses-fashion', 1),
('cat_jul_2', 'juliet', 'Jewelry', 'jewelry', 2),
('cat_jul_3', 'juliet', 'Handbags', 'handbags', 3),
('cat_jul_4', 'juliet', 'Beauty & Skincare', 'beauty-skincare', 4),
('cat_jul_5', 'juliet', 'Accessories', 'accessories', 5),
('cat_jul_6', 'juliet', 'Watches', 'watches', 6),
('cat_jul_7', 'juliet', 'Shoes', 'shoes', 7),
('cat_jul_8', 'juliet', 'Gifts & Special Collections', 'gifts-special-collections', 8)
ON CONFLICT (id) DO NOTHING;


-- Seed Sample Products (2 items per category for Romeo and Juliet)
INSERT INTO products (id, slug, name, subtitle, description, price, original_price, collection, category, image, rating, review_count, featured, romantic_note) VALUES
-- Romeo: Fashion & Clothing
('ROM-FASH-001', 'atelier-heavyweight-oversized-black-tee', 'Atelier Heavyweight Oversized Black T-Shirt', '280 GSM luxury combed cotton with dropped shoulders', 'The definitive luxury staple for his casual wardrobe.', 8900.00, 11500.00, 'romeo', 'Fashion & Clothing', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80', 4.9, 38, TRUE, 'The ultra-soft tee you will secretly love borrowing from him on cozy weekends.'),
('ROM-FASH-002', 'milano-tailored-charcoal-casual-shirt', 'Milano Tailored Charcoal Casual Button-Down Shirt', 'Fine-twill garment-washed cotton with mother-of-pearl buttons', 'Designed for memorable date nights and relaxed evenings.', 13500.00, 16500.00, 'romeo', 'Fashion & Clothing', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80', 4.8, 24, FALSE, 'Sharp enough to take your breath away the moment he walks through the door.'),

-- Romeo: Watches
('ROM-WATCH-001', 'astral-chronograph-onyx-watch', 'Astral Chronograph Onyx Dial Watch', 'Dual-timezone horology with sapphire crystal and leather strap', 'A handsome blend of athletic precision and black-tie elegance.', 38500.00, 45000.00, 'romeo', 'Watches', 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80', 5.0, 42, TRUE, 'Every passing second is a reminder of the precious moments you share together.'),
('ROM-WATCH-002', 'vanguard-skeleton-automatic-watch', 'Vanguard Skeleton Automatic Watch', 'Exhibition caseback, 42-hour power reserve, brushed stainless steel', 'Witness the heartbeat of fine mechanics through the dual-sided openwork dial.', 52000.00, 59000.00, 'romeo', 'Watches', 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80', 4.9, 19, FALSE, 'Timeless craftsmanship for a love that never stops ticking.'),

-- Romeo: Accessories
('ROM-ACC-001', 'sterling-silver-minimalist-cuff', 'Sterling Silver Minimalist Cuff Bracelet', 'Hand-finished 925 solid sterling silver with discreet inner engraving', 'Understated masculinity in brushed 925 solid sterling silver.', 14500.00, 18000.00, 'romeo', 'Accessories', 'https://images.unsplash.com/photo-1611591475836-8a7065e1d441?auto=format&fit=crop&w=1000&q=80', 4.8, 31, FALSE, 'A constant gentle touch of silver around his wrist carrying your warmth.'),
('ROM-ACC-002', 'nocturne-matte-black-aviator-sunglasses', 'Nocturne Matte Black Aviator Sunglasses', 'Polarized CR-39 scratch-resistant lenses with titanium alloy frame', 'A modern aerodynamic reinterpretation of the iconic aviator silhouette.', 16800.00, 21000.00, 'romeo', 'Accessories', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80', 4.9, 27, TRUE, 'Effortlessly cool on sunny afternoon coastal road trips together.'),

-- Romeo: Grooming & Personal Care
('ROM-GROOM-001', 'gentlemans-reserve-amber-cedarwood-cologne', 'Gentlemans Reserve Amber & Cedarwood Cologne', 'Artisanal Eau de Parfum with smoky bourbon, sandalwood, and amber notes', 'An intoxicating masculine fragrance crafted in Grasse, France.', 19500.00, 24000.00, 'romeo', 'Grooming & Personal Care', 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=80', 5.0, 49, TRUE, 'The irresistible scent on his collar that stays with you long after saying goodbye.'),
('ROM-GROOM-002', 'executive-sandalwood-shaving-suite', 'Executive Sandalwood Shaving & Beard Care Suite', 'Double-edge safety razor, silvertip brush, and organic cedar oil', 'Elevate his morning ritual to a barbershop luxury experience.', 15900.00, 19000.00, 'romeo', 'Grooming & Personal Care', 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=1000&q=80', 4.8, 22, FALSE, 'For smooth mornings and soft kisses that make waking up together sweeter.'),

-- Romeo: Wallets & Belts
('ROM-WB-001', 'sovereign-full-grain-bifold-leather-wallet', 'Sovereign Full-Grain Bifold Leather Wallet', 'Hand-stitched Tuscan vegetable-tanned leather with RFID shielding', 'Masterfully crafted from vegetable-tanned Italian leather.', 12500.00, 15000.00, 'romeo', 'Wallets & Belts', 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80', 4.9, 35, TRUE, 'Slip a tiny handwritten love note into the hidden inner pocket for him to discover.'),
('ROM-WB-002', 'monaco-reversible-italian-leather-belt', 'Monaco Reversible Italian Leather Belt', 'Dual-sided black/cognac bridle leather with brushed palladium buckle', 'Versatility meets European elegance.', 11000.00, 13500.00, 'romeo', 'Wallets & Belts', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80', 4.8, 20, FALSE, 'A timeless accessory that finishes every dashing look he wears for you.'),

-- Romeo: Shoes
('ROM-SHOE-001', 'florence-double-monk-strap-shoes', 'Florence Double Monk Strap Leather Shoes', 'Hand-burnished calfskin with Goodyear welted leather sole', 'The pinnacle of sartorial footwear.', 36000.00, 42000.00, 'romeo', 'Shoes', 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1000&q=80', 5.0, 16, TRUE, 'For confident strides when walking hand-in-hand beneath evening city lights.'),
('ROM-SHOE-002', 'mayfair-minimalist-white-leather-sneakers', 'Mayfair Minimalist White Leather Sneakers', 'Italian Nappa leather low-tops with cushioned Margom rubber sole', 'Clean, understated, and impeccably constructed.', 24500.00, 29000.00, 'romeo', 'Shoes', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80', 4.9, 30, FALSE, 'The freshest kicks for relaxed Sunday brunch dates and seaside walks.'),

-- Romeo: Gadgets & Lifestyle
('ROM-GADGET-001', 'acoustic-horizon-leather-wireless-headphones', 'Acoustic Horizon Leather Wireless Headphones', 'Custom 40mm beryllium drivers, ANC, and lambskin ear cushions', 'Audiophile-grade acoustic fidelity paired with uncompromising luxury.', 44000.00, 49500.00, 'romeo', 'Gadgets & Lifestyle', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80', 4.9, 28, TRUE, 'So he can listen to the shared playlist of all the songs that remind him of you.'),
('ROM-GADGET-002', 'valet-pro-wireless-charging-tray', 'Valet Pro Wireless Charging Valet Tray', 'Dual fast Qi wireless charging pads encased in saddle leather', 'Streamline his nightstand or executive desk.', 18500.00, 22000.00, 'romeo', 'Gadgets & Lifestyle', 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&w=1000&q=80', 4.8, 19, FALSE, 'Keeps his daily treasures organized, so he never forgets to wear his favorite gift.'),

-- Romeo: Gifts & Special Collections
('ROM-GIFT-001', 'romeo-whiskey-cigar-decanter-box', 'Romeo Connoisseur Whiskey & Decanter Box', 'Lead-free crystal decanter, tumbler glasses, chilling stones, walnut case', 'The ultimate celebratory centerpiece for special milestones.', 28900.00, 34000.00, 'romeo', 'Gifts & Special Collections', 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1000&q=80', 5.0, 54, TRUE, 'Raise a glass and toast to all the unforgettable memories still waiting to unfold.'),
('ROM-GIFT-002', 'eternal-promise-leather-journal-fountain-pen', 'Eternal Promise Leather Keepsake Journal & Pen', 'Refillable calfskin journal with 24k gold-nib fountain pen and brass bookmark', 'An intimate heirloom set designed to capture love letters.', 16500.00, 19500.00, 'romeo', 'Gifts & Special Collections', 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80', 4.9, 26, FALSE, 'Write your first promise on page one before you wrap it for him.'),

-- Juliet: Dresses & Fashion
('JUL-DRESS-001', 'midnight-silk-wrap-evening-gown', 'Midnight Silk Wrap Evening Gown', '100% pure mulberry silk with cascading draped silhouette', 'An exquisite expression of graceful romance.', 29500.00, 35000.00, 'juliet', 'Dresses & Fashion', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80', 5.0, 46, TRUE, 'The moment she wears this, every room will feel like it was made just for her.'),
('JUL-DRESS-002', 'rose-velvet-backless-cocktail-dress', 'Rose Velvet Backless Cocktail Dress', 'Lustrous blush rose stretch-velvet with delicate criss-cross strap detailing', 'Sublime glamour designed for candlelight dinners.', 22000.00, 26500.00, 'juliet', 'Dresses & Fashion', 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80', 4.8, 29, FALSE, 'A dress made for candlelit dinners and stolen whispers across the table.'),

-- Juliet: Jewelry
('JUL-JEWEL-001', 'astoria-18k-rose-gold-diamond-pendant', 'Astoria 18K Rose Gold Diamond Pendant', 'Solitaire brilliant-cut diamond on delicate 18k rose gold chain', 'Timeless sparkle close to her heart.', 48000.00, 56000.00, 'juliet', 'Jewelry', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80', 5.0, 61, TRUE, 'She will reach for this necklace every single morning and think of your love.'),
('JUL-JEWEL-002', 'seraphina-freshwater-pearl-drop-earrings', 'Seraphina Freshwater Pearl Drop Earrings', 'Baroque freshwater pearls suspended from 14k gold pave huggies', 'Natural organic elegance.', 18500.00, 22000.00, 'juliet', 'Jewelry', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80', 4.9, 33, FALSE, 'Soft, radiant pearls that illuminate her smile every time she turns to look at you.'),

-- Juliet: Handbags
('JUL-BAG-001', 'palermo-quilted-lambskin-chain-bag', 'Palermo Quilted Lambskin Chain Shoulder Bag', 'Ultra-supple quilted nappa leather with polished gold turn-lock closure', 'An iconic silhouette tailored for daytime chic and evening soirees.', 38000.00, 44000.00, 'juliet', 'Handbags', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80', 4.9, 39, TRUE, 'The dream luxury handbag she has been subtly bookmarking for months.'),
('JUL-BAG-002', 'verona-structured-top-handle-mini-bag', 'Verona Structured Top-Handle Mini Bag', 'Smooth calfskin leather with detachable strap and blush satin lining', 'Architectural refinement in a darling petite proportion.', 26500.00, 31000.00, 'juliet', 'Handbags', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80', 4.8, 21, FALSE, 'Petite, charming, and utterly delightful - just like her favorite moments.'),

-- Juliet: Beauty & Skincare
('JUL-BEAUTY-001', 'rose-de-mai-radiance-elixir-oil', 'Rose De Mai Radiance Elixir Face Oil', 'Precious botanical nectar infused with real damask rose petals and squalane', 'Liquid silk for glowing, velvety skin.', 14500.00, 17500.00, 'juliet', 'Beauty & Skincare', 'https://images.unsplash.com/photo-1608248597359-49725832a818?auto=format&fit=crop&w=1000&q=80', 5.0, 52, TRUE, 'Give her the luxury of a soothing evening beauty ritual wrapped in roses.'),
('JUL-BEAUTY-002', 'lumiere-velvet-matte-lip-cheek-set', 'Lumiere Velvet Matte Lip & Cheek Harmony Set', 'Three iconic romantic shades in gold-engraved fluted bullet tubes', 'Hydrating cashmere-matte formulas that glide on weightlessly.', 12900.00, 15500.00, 'juliet', 'Beauty & Skincare', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1000&q=80', 4.8, 28, FALSE, 'Three stunning shades to complement every sweet kiss you share.'),

-- Juliet: Accessories
('JUL-ACC-001', 'venetian-floral-mulberry-silk-scarf', 'Venetian Floral Mulberry Silk Scarf', 'Hand-rolled edges with romantic floral illustrations on 100% twill silk', 'An artisanal canvas of elegance.', 13500.00, 16000.00, 'juliet', 'Accessories', 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1000&q=80', 4.9, 24, FALSE, 'Can be draped around her neck, woven into her hair, or tied to her favorite purse.'),
('JUL-ACC-002', 'mon-amour-tortoiseshell-cat-eye-sunglasses', 'Mon Amour Tortoiseshell Cat-Eye Sunglasses', 'Classic oversized silhouette with UV400 gradient rose lenses', 'Playful Parisian chic for sun-drenched resort afternoons.', 15500.00, 18500.00, 'juliet', 'Accessories', 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=80', 4.8, 31, TRUE, 'For her glamorous glances on tropical island getaways together.'),

-- Juliet: Watches
('JUL-WATCH-001', 'aria-petite-mother-of-pearl-rose-gold-watch', 'Aria Petite Mother-of-Pearl Rose Gold Watch', 'Shimmering natural mother-of-pearl dial with crystal markers & mesh bracelet', 'Jewelry and watchmaking harmonized into one delicate timepiece.', 28500.00, 34000.00, 'juliet', 'Watches', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80', 5.0, 47, TRUE, 'Every hour reminds her of how deeply and tenderly she is cherished.'),
('JUL-WATCH-002', 'celeste-diamond-bezel-white-ceramic-watch', 'Celeste Diamond-Bezel White Ceramic Watch', 'High-tech scratchproof white ceramic with sparkling pave crystal halo', 'Radiant modern luxury.', 36000.00, 42000.00, 'juliet', 'Watches', 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1000&q=80', 4.9, 22, FALSE, 'Pure, luminous, and shining brightly - just like the light she brings to your world.'),

-- Juliet: Shoes
('JUL-SHOE-001', 'cinderella-crystal-bow-satin-stilettos', 'Cinderella Crystal Bow Satin Stilettos', 'D Orsay pointed-toe pumps with handcrafted Swarovski crystal bow brooch', 'A fairy-tale entrance come to life.', 32000.00, 38000.00, 'juliet', 'Shoes', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80', 5.0, 43, TRUE, 'Her very own glass slipper moment to dance through your happiest celebrations.'),
('JUL-SHOE-002', 'amalfi-strappy-metallic-rose-gold-block-heels', 'Amalfi Strappy Metallic Rose Gold Block Heels', 'Delicate ankle tie straps with cushioned memory foam insole for evening comfort', 'All-night dancing comfort meets Mediterranean romance.', 21500.00, 25000.00, 'juliet', 'Shoes', 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=1000&q=80', 4.8, 25, FALSE, 'Stunning heels that will never hurt her feet as you slow-dance into midnight.'),

-- Juliet: Gifts & Special Collections
('JUL-GIFT-001', 'lamour-preserved-everlasting-rose-dome', 'Lamour Preserved Everlasting Rose in Glass Dome', 'Real Ecuadorian ruby red rose preserved for 3-5 years with warm LED fairy lights', 'Inspired by timeless romance tales.', 19500.00, 24000.00, 'juliet', 'Gifts & Special Collections', 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80', 5.0, 68, TRUE, 'A flower that never withers, mirroring the promises and memories you share.'),
('JUL-GIFT-002', 'juliet-secret-love-letter-musical-jewelry-box', 'Juliet Secret Love Letter Musical Jewelry Box', 'Handcrafted velvet-lined lacquered wood box with Swiss musical movement and key', 'An enchanting treasure chest for all her precious keepsakes.', 24500.00, 29000.00, 'juliet', 'Gifts & Special Collections', 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80', 4.9, 37, FALSE, 'Tuck your love letter inside the secret drawer before giving it to her.')
ON CONFLICT (id) DO NOTHING;
