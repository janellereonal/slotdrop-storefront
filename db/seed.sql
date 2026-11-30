-- SlotDrop seed: the 8 real studio workshops our group lists (Katipunan, Cubao, Tandang Sora,
-- Scout Tobias, Makati). Names and peso prices are the studios' published per-person prices
-- (checked Oct 30, 2026). Seat counts are simulated releases for the course demo.
-- Bumi & Ashe's mug-making is the sold-out row; AMT's hand-building is the low-stock row.

insert into products (sku, name, category, studio, area, duration_minutes, price, stock) values
 ('LARO-MUG-01',  'Mug-making + painting',                       'handbuilding',   'Laro Ceramics',                 'Katipunan',    180, 3000.00,  6),
 ('LARO-WHL-02',  'Beginner''s wheel-throwing',                  'wheel-throwing', 'Laro Ceramics',                 'Katipunan',    180, 3200.00,  4),
 ('BUMI-MUG-01',  'Mug-making workshop',                         'handbuilding',   'Bumi & Ashe',                   'Cubao Expo',   120, 2650.00,  0),
 ('BUMI-FRE-02',  'Free Form Pottery + Paint',                   'handbuilding',   'Bumi & Ashe',                   'Cubao Expo',   180, 3200.00,  5),
 ('AMT-HND-01',   'Hand-Building single session',                'handbuilding',   'AMT Ceramics',                  'Tandang Sora', 180, 2900.00,  2),
 ('AMT-WHL-02',   'Wheel-Throwing Exploratory single session',   'wheel-throwing', 'AMT Ceramics',                  'Tandang Sora', 180, 2900.00,  8),
 ('SIPG-OPN-01',  'Open Session painting',                       'painting',       'Sip & Gogh',                    'Century City', 180, 1400.00, 10),
 ('TAHN-WHL-01',  'Exploratory Wheel Workshop',                  'wheel-throwing', 'Tahanan Pottery Shop & Studio', 'Scout Tobias', 180, 2500.00,  6);
