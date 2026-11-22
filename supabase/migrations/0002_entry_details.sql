-- ============================================================
-- Sprint 3 — detailed entry content (ingredients, how-to, meaning)
-- ============================================================
-- Adds three detail columns to the entries table and fills them for the
-- eight seed cakes, together with each entry's curator-supplied English
-- title, contributor name, and province. Rows are matched by their Khmer
-- title, which is unique and stable. Re-running is safe: the column guards
-- (IF NOT EXISTS) and the UPDATEs are idempotent.
--
-- Run this once in the Supabase project used by the live URL:
--   Dashboard → SQL Editor → New query → paste → Run.
-- ============================================================

alter table public.entries
  add column if not exists ingredients text,
  add column if not exists how_it_is_made text,
  add column if not exists meaning text;

-- The form treats Title (English) as optional, so it may be empty ('').
-- The original check demanded 1-120 chars or NULL, which conflicts with a
-- NOT NULL title column storing ''. Relax it to allow 0-120 chars.
alter table public.entries
  drop constraint if exists entries_title_length_check;
alter table public.entries
  add constraint entries_title_length_check check (
    char_length(btrim(title)) <= 120
  );

-- 1. Num Bot — នំបទ
update public.entries set
  title = 'Num Bot',
  contributor = 'Sovichey RIM',
  place = 'Battambang',
  ingredients = 'Rice flour, coconut milk, water, salt, minced pork, steamed split mung beans, garlic, shallots, fish sauce, palm sugar, black pepper, cooking oil, and banana leaves, served with sweet-sour fish sauce.',
  how_it_is_made = 'Split mung beans are steamed until tender and mashed, then mixed with minced pork stir-fried with garlic, shallots, fish sauce, palm sugar, and black pepper. Separately, rice flour, coconut milk, water, and salt are whisked into a smooth, thin batter. Softened banana leaf squares are brushed with oil, coated with a thin layer of batter, topped with the savory pork-bean filling, folded neatly into flat rectangular packets, and steamed until translucent and tender.',
  meaning = 'Served warm with sweet-sour fish sauce, Num Bot reminds me of early mornings at Battambang''s local markets and the comforting simplicity of homemade Khmer breakfasts.'
where title_khmer = 'នំបទ';

-- 2. Num Korm — នំគម
update public.entries set
  title = 'Num Korm',
  contributor = 'Sovichey RIM',
  place = 'Kampong Cham',
  ingredients = 'Glutinous rice flour, warm water, freshly grated coconut, palm sugar, fragrant pandan leaf, a pinch of salt, cooking oil, and fresh banana leaves.',
  how_it_is_made = 'Freshly grated coconut is simmered slowly over low heat with palm sugar, pandan leaf, and a pinch of salt until thick, sticky, and caramelized, then cooled and shaped into small balls. Glutinous rice flour is kneaded with warm water into a smooth, pliable dough, flattened by hand into discs, and wrapped neatly around the sweet coconut filling. Each ball is tucked into oiled banana leaves folded into a pointed pyramid cone and steamed until tender and glossy.',
  meaning = 'Paired with Num Ansom at Pchum Ben and Khmer weddings, Num Korm symbolizes maternal and paternal heritage (Mea Ba) and deep gratitude toward our ancestors.'
where title_khmer = 'នំគម';

-- 3. Num Krolan — នំក្រឡាន
update public.entries set
  title = 'Num Krolan',
  contributor = 'Sovichey RIM',
  place = 'Battambang',
  ingredients = 'Glutinous (sticky) rice, coconut cream, sugar, a pinch of salt, small coconut pieces, boiled black beans, bamboo tubes, and a coconut-husk or banana-leaf stopper.',
  how_it_is_made = 'Washed glutinous rice is mixed with coconut cream, sugar, a pinch of salt, small pieces of coconut meat, and pre-boiled black beans, and folded until everything is well coated. The mixture is packed firmly into cleaned bamboo tubes, and each mouth is plugged with a coconut-husk or banana-leaf stopper. The filled tubes are roasted over a low fire and turned continuously until the rice cooks through and the bamboo releases its fragrance, then the thin charred shell is scraped away to peel and eat.',
  meaning = 'A traditional Khmer cake with a long history, Num Krolan is made and shared during festivals and is a beloved roadside treat that reflects the patient skill of cooking rice inside bamboo.'
where title_khmer = 'នំក្រឡាន';

-- 4. Num Ansom Chek — នំអន្សមចេក
update public.entries set
  title = 'Num Ansom Chek',
  contributor = 'Sovichey RIM',
  place = 'Siem Reap',
  ingredients = 'Glutinous rice, coconut milk, salt, ripe sugar bananas (chek namva), sugar, fresh banana leaves, and twine.',
  how_it_is_made = 'Washed and soaked glutinous rice is mixed with coconut milk and salt, while peeled ripe sugar bananas are coated in sugar and salt so they turn reddish during cooking. Overlapping banana leaves are wiped clean and softened, spread with an even layer of seasoned sticky rice, and topped with a whole banana in the center. The leaves are rolled tightly into a firm cylinder, folded at both ends, bound securely with twine, and boiled for hours until tender.',
  meaning = 'An essential offering during Pchum Ben and Khmer New Year, Num Ansom Chek represents harvest gratitude, family unity, and devotion to elders and ancestors.'
where title_khmer = 'នំអន្សមចេក';

-- 5. Num Treap — នំទ្រាប
update public.entries set
  title = 'Num Treap',
  contributor = 'Sovichey RIM',
  place = 'Kampong Speu',
  ingredients = 'Glutinous (sticky) rice, palm sugar, coconut milk, sesame seeds, a pinch of salt, and banana leaves.',
  how_it_is_made = 'Soaked glutinous rice is cooked until tender. In a pan over heat, palm sugar is melted together with coconut milk and a pinch of salt until rich and fragrant. The cooked sticky rice is folded into the mixture and stirred continuously until thick, glossy, and caramelized. It is then pressed evenly into a tray lined with banana leaves, topped with toasted sesame seeds, cooled until firm, and sliced into diamond-shaped pieces.',
  meaning = 'Shared at pagodas during Pchum Ben, Num Treap''s rich palm-sugar sweetness symbolizes generosity, warmth, and community togetherness.'
where title_khmer = 'នំទ្រាប';

-- 6. Num Ah-Kor — នំអាកោ
update public.entries set
  title = 'Num Ah-Kor',
  contributor = 'Sovichey RIM',
  place = 'Kampong Speu',
  ingredients = 'Rice flour, water, yeast fermentation starter, sugar, coconut milk, a pinch of salt, and freshly grated coconut for topping.',
  how_it_is_made = 'Rice flour is whisked with water, yeast starter, and sugar, then left to rest and ferment for several hours until the batter becomes light, bubbly, and airy. Coconut milk and a pinch of salt are gently stirred into the fermented mixture before ladling it into small steaming cups. The cups are steamed over briskly boiling water until spongy and fluffy with a signature bloomed top, then served garnished with fresh grated coconut.',
  meaning = 'Num Ah-Kor captures the nostalgic charm of bustling Khmer markets, where its rising, blooming shape symbolizes happiness and growth.'
where title_khmer = 'នំអាកោ';

-- 7. Num Krok — នំគ្រក់
update public.entries set
  title = 'Num Krok',
  contributor = 'Sovichey RIM',
  place = 'Battambang',
  ingredients = 'Rice flour, coconut milk, water, sugar, salt, finely sliced green scallions, and cooking oil, served with sweet-sour fish sauce dip.',
  how_it_is_made = 'Rice flour, coconut milk, water, sugar, and salt are whisked together into a smooth, pourable batter, then mixed with finely sliced green scallions. A dimpled cast-iron or clay pan is heated over medium heat, brushed generously with oil in each half-sphere mold, and filled with batter. Covered with a lid, the cakes cook until the bottoms turn golden and crispy while the centers stay soft and creamy.',
  meaning = 'Served warm with sweet-sour fish sauce, Num Krok reflects Cambodia''s welcoming street-food culture, bringing neighbors together around sizzling pans.'
where title_khmer = 'នំគ្រក់';

-- 8. Num Kuchai — នំគូឆាយ
update public.entries set
  title = 'Num Kuchai',
  contributor = 'Sovichey RIM',
  place = 'Phnom Penh',
  ingredients = 'Rice flour, tapioca starch, boiling water, oil, fresh garlic chives (kuchai), salt, sugar, and baking soda, served with a dipping sauce of soy sauce, palm sugar, vinegar, garlic, and chili.',
  how_it_is_made = 'Boiling water and oil are mixed into rice flour and tapioca starch and kneaded into a smooth, pliable dough. Chopped fresh garlic chives are tossed with salt, sugar, and a pinch of baking soda to preserve their bright green color, then enclosed inside thinly rolled dough rounds. The sealed cakes are steamed until translucent and chewy, then pan-fried in an oiled skillet until golden and crispy on the edges.',
  meaning = 'Num Kuchai celebrates Phnom Penh''s vibrant street-food heritage, uniting fragrant chives with an addictive crispy-and-chewy texture.'
where title_khmer = 'នំគូឆាយ';