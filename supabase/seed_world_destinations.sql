-- Optional manual seed for the existing public.destinations table.
-- This script never creates, alters, deletes, or updates a table or row.
-- Review the destination values, image URLs, and schema checks before running.

DO $tripgo_seed$
DECLARE
  v_id_type text;
  v_id_default text;
  v_id_identity text;
  v_id_attnum smallint;
  v_id_expression text;
  v_rows text := $seed_rows$
    ('dubai', 'Dubai', 'United Arab Emirates', 'Desert sunsets, bold architecture and warm Arabian nights.', 'https://images.unsplash.com/photo-1634007626524-f47fa37810a7?auto=format&fit=crop&w=1200&q=85', 28900, 'INR', true),
    ('abu-dhabi', 'Abu Dhabi', 'United Arab Emirates', 'Grand mosque courtyards, a calm Corniche and desert horizons.', 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=85', 31200, 'INR', false),
    ('bali', 'Bali', 'Indonesia', 'Emerald rice terraces, temple visits and ocean air.', 'https://images.unsplash.com/photo-1752153417364-2e41ffac2db3?auto=format&fit=crop&w=1200&q=85', 34500, 'INR', true),
    ('singapore', 'Singapore', 'Singapore', 'A vibrant city break full of gardens, flavour and discovery.', 'https://images.unsplash.com/photo-1483070472046-4defb528eff3?auto=format&fit=crop&w=1200&q=85', 31900, 'INR', true),
    ('tokyo', 'Tokyo', 'Japan', 'Neon-lit avenues, quiet shrines and a city made for wandering.', 'https://images.unsplash.com/photo-1787226883805-be2916f98ae2?auto=format&fit=crop&w=1200&q=85', 58900, 'INR', true),
    ('kyoto', 'Kyoto', 'Japan', 'Temple paths, wooden lanes and gardens that invite a slower pace.', 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85', 62400, 'INR', true),
    ('seoul', 'Seoul', 'South Korea', 'Palace rooftops, lively markets and contemporary city culture.', 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=85', 55700, 'INR', false),
    ('bangkok', 'Bangkok', 'Thailand', 'Riverside temples, food stalls and the energy of the old city.', 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=85', 28700, 'INR', false),
    ('phuket', 'Phuket', 'Thailand', 'Andaman coves, island-hopping days and soft tropical evenings.', 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=85', 32900, 'INR', false),
    ('kuala-lumpur', 'Kuala Lumpur', 'Malaysia', 'Twin towers, leafy streets and a wonderfully varied food scene.', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=85', 26900, 'INR', false),
    ('hong-kong', 'Hong Kong', 'Hong Kong', 'Harbour views, hillside trails and busy neighbourhood markets.', 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=1200&q=85', 46700, 'INR', false),
    ('maldives', 'Maldives', 'Maldives', 'Clear lagoons, quiet islands and days shaped by the water.', 'https://images.unsplash.com/photo-1691853735557-8d0605b9fa13?auto=format&fit=crop&w=1200&q=85', 72900, 'INR', false),
    ('colombo', 'Colombo', 'Sri Lanka', 'Oceanfront promenades, colonial streets and island flavours.', 'https://images.unsplash.com/photo-1588258524675-c7ce5d1f6f48?auto=format&fit=crop&w=1200&q=85', 24800, 'INR', false),
    ('kathmandu', 'Kathmandu', 'Nepal', 'Temple squares, prayer flags and Himalayan foothill scenery.', 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=85', 22400, 'INR', false),
    ('jaipur', 'Jaipur', 'India', 'Old-city lanes, pink facades and a generous helping of Rajasthani food.', 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85', 14900, 'INR', false),
    ('goa', 'Goa', 'India', 'A slower coastal break with village cafes and long beach walks.', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85', 18500, 'INR', false),
    ('kerala', 'Kerala', 'India', 'Palm-lined backwaters, spice gardens and a green coastal calm.', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85', 23800, 'INR', false),
    ('kashmir', 'Kashmir', 'India', 'Mountain lakes, cedar valleys and striking Himalayan views.', 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85', 31600, 'INR', false),
    ('agra', 'Agra', 'India', 'Mughal architecture and the luminous marble of the Taj Mahal.', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85', 11200, 'INR', false),
    ('varanasi', 'Varanasi', 'India', 'Riverfront ghats, temple lanes and a deep sense of history.', 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=85', 13800, 'INR', false),
    ('paris', 'Paris', 'France', 'Neighbourhood cafes, galleries and long walks by the river.', 'https://images.unsplash.com/photo-1449531586198-dc4f236609c4?auto=format&fit=crop&w=1200&q=85', 52900, 'INR', true),
    ('london', 'London', 'United Kingdom', 'Historic landmarks, neighbourhood markets and riverside walks.', 'https://images.unsplash.com/photo-1454793147212-9e7e57e89a4f?auto=format&fit=crop&w=1200&q=85', 61400, 'INR', true),
    ('rome', 'Rome', 'Italy', 'Ancient landmarks, lively piazzas and long Italian lunches.', 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=85', 55700, 'INR', true),
    ('venice', 'Venice', 'Italy', 'Canal-side palaces, quiet bridges and unmistakable lagoon light.', 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=85', 58900, 'INR', false),
    ('barcelona', 'Barcelona', 'Spain', 'Gaudi landmarks, Mediterranean light and lively old-town streets.', 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=85', 53500, 'INR', false),
    ('amsterdam', 'Amsterdam', 'Netherlands', 'Tree-lined canals, narrow houses and relaxed neighbourhood cafes.', 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=85', 57300, 'INR', false),
    ('prague', 'Prague', 'Czech Republic', 'Gothic towers, a historic bridge and winding cobblestone lanes.', 'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=1200&q=85', 44800, 'INR', false),
    ('vienna', 'Vienna', 'Austria', 'Grand palaces, coffee houses and elegant imperial boulevards.', 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=85', 49300, 'INR', false),
    ('santorini', 'Santorini', 'Greece', 'Whitewashed lanes, caldera views and blue Aegean horizons.', 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85', 68400, 'INR', false),
    ('interlaken', 'Interlaken', 'Switzerland', 'Alpine railways, clear lakes and dramatic mountain scenery.', 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=85', 63500, 'INR', false),
    ('zurich', 'Zurich', 'Switzerland', 'A lakeside old town with mountain views and a polished city feel.', 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=1200&q=85', 61900, 'INR', false),
    ('lisbon', 'Lisbon', 'Portugal', 'Trams, tiled facades and sunlit hills above the Tagus.', 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=85', 47900, 'INR', false),
    ('new-york-city', 'New York City', 'United States', 'A skyline of its own, world-class museums and busy avenues.', 'https://images.unsplash.com/photo-1531696198210-11ca2ec07e96?auto=format&fit=crop&w=1200&q=85', 72900, 'INR', false),
    ('los-angeles', 'Los Angeles', 'United States', 'Palm-lined streets, Pacific beaches and far-reaching city views.', 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=1200&q=85', 75800, 'INR', false),
    ('san-francisco', 'San Francisco', 'United States', 'The Golden Gate, steep streets and a distinctive bay-side skyline.', 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=85', 77800, 'INR', false),
    ('las-vegas', 'Las Vegas', 'United States', 'Desert mountains, bright nights and an unmistakable Strip.', 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?auto=format&fit=crop&w=1200&q=85', 69700, 'INR', false),
    ('vancouver', 'Vancouver', 'Canada', 'A harbour city framed by forested mountains and the Pacific.', 'https://images.unsplash.com/photo-1559511260-66a654ae982a?auto=format&fit=crop&w=1200&q=85', 71400, 'INR', false),
    ('banff', 'Banff', 'Canada', 'Turquoise glacial lakes, pine forests and the Canadian Rockies.', 'https://images.unsplash.com/photo-1503614472-8c93d56cd938?auto=format&fit=crop&w=1200&q=85', 79200, 'INR', false),
    ('cancun', 'Cancun', 'Mexico', 'Caribbean beaches, turquoise water and Mayan heritage nearby.', 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85', 63800, 'INR', false),
    ('rio-de-janeiro', 'Rio de Janeiro', 'Brazil', 'Sugarloaf views, sweeping beaches and a lively hillside city.', 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=85', 78900, 'INR', false),
    ('buenos-aires', 'Buenos Aires', 'Argentina', 'Tree-lined avenues, tango halls and grand European-inspired plazas.', 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=1200&q=85', 81200, 'INR', false),
    ('cusco-machu-picchu', 'Cusco / Machu Picchu', 'Peru', 'Andean streets, Inca heritage and a journey to Machu Picchu.', 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=85', 84900, 'INR', false),
    ('cape-town', 'Cape Town', 'South Africa', 'Table Mountain, Atlantic coves and colourful city neighbourhoods.', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=85', 68400, 'INR', false),
    ('marrakech', 'Marrakech', 'Morocco', 'Rose-coloured medina walls, garden courtyards and souk lanes.', 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1200&q=85', 53800, 'INR', false),
    ('cairo', 'Cairo', 'Egypt', 'Nile-side city life and the ancient pyramids on the horizon.', 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1200&q=85', 48900, 'INR', false),
    ('zanzibar', 'Zanzibar', 'Tanzania', 'Stone Town history, spice farms and warm Indian Ocean beaches.', 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85', 69700, 'INR', false),
    ('mauritius', 'Mauritius', 'Mauritius', 'Reef-fringed shores, volcanic peaks and tropical garden paths.', 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85', 73900, 'INR', false),
    ('sydney', 'Sydney', 'Australia', 'Harbour landmarks, coastal walks and golden beaches.', 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=85', 84900, 'INR', false),
    ('melbourne', 'Melbourne', 'Australia', 'Laneway art, cafe culture and a lively waterfront.', 'https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=1200&q=85', 82700, 'INR', false),
    ('queenstown', 'Queenstown', 'New Zealand', 'Lake Wakatipu, alpine peaks and a welcoming lakeside town.', 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=85', 91600, 'INR', false),
    ('fiji', 'Fiji', 'Fiji', 'South Pacific islands, clear lagoons and palm-fringed beaches.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85', 88900, 'INR', false)
$seed_rows$;
  v_sql text;
  v_inserted bigint;
  v_missing_columns text;
BEGIN
  IF to_regclass('public.destinations') IS NULL THEN
    RAISE EXCEPTION 'Expected existing table public.destinations; no changes were made.';
  END IF;

  SELECT string_agg(required.column_name, ', ' ORDER BY required.column_name)
    INTO v_missing_columns
  FROM unnest(ARRAY['id','name','country','description','image_url','starting_price','currency','is_featured']) AS required(column_name)
  WHERE NOT EXISTS (
    SELECT 1 FROM information_schema.columns c
    WHERE c.table_schema = 'public'
      AND c.table_name = 'destinations'
      AND c.column_name = required.column_name
  );
  IF v_missing_columns IS NOT NULL THEN
    RAISE EXCEPTION 'public.destinations is missing required columns: %. No changes were made.', v_missing_columns;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM information_schema.columns c
    WHERE c.table_schema = 'public'
      AND c.table_name = 'destinations'
      AND (
        (c.column_name IN ('name','country','description','image_url','currency') AND c.data_type NOT IN ('text','character varying','character'))
        OR (c.column_name = 'starting_price' AND c.data_type NOT IN ('numeric','smallint','integer','bigint','real','double precision'))
        OR (c.column_name = 'is_featured' AND c.data_type <> 'boolean')
      )
  ) THEN
    RAISE EXCEPTION 'public.destinations has incompatible column types for this seed. No changes were made.';
  END IF;

  SELECT data_type, column_default, is_identity
    INTO v_id_type, v_id_default, v_id_identity
  FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'destinations' AND column_name = 'id';

  SELECT a.attnum INTO v_id_attnum
  FROM pg_attribute a
  WHERE a.attrelid = 'public.destinations'::regclass
    AND a.attname = 'id'
    AND NOT a.attisdropped;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint c
    WHERE c.conrelid = 'public.destinations'::regclass
      AND c.contype IN ('p', 'u')
      AND array_length(c.conkey, 1) = 1
      AND c.conkey[1] = v_id_attnum
  ) THEN
    RAISE EXCEPTION 'public.destinations.id is not a primary key or single-column unique constraint. No changes were made.';
  END IF;

  IF v_id_type IN ('text', 'character varying', 'character') THEN
    v_id_expression := 'seed.slug';
    v_sql := format($insert$
      INSERT INTO public.destinations (id, name, country, description, image_url, starting_price, currency, is_featured)
      SELECT %s, seed.name, seed.country, seed.description, seed.image_url, seed.starting_price, seed.currency, seed.is_featured
      FROM (VALUES %s) AS seed(slug, name, country, description, image_url, starting_price, currency, is_featured)
      WHERE NOT EXISTS (
        SELECT 1 FROM public.destinations existing
        WHERE lower(btrim(existing.name)) = lower(btrim(seed.name))
      )
      ON CONFLICT DO NOTHING
    $insert$, v_id_expression, v_rows);
  ELSIF v_id_type = 'uuid' THEN
    v_id_expression := 'md5(''tripgo-destination:'' || seed.slug)::uuid';
    v_sql := format($insert$
      INSERT INTO public.destinations (id, name, country, description, image_url, starting_price, currency, is_featured)
      SELECT %s, seed.name, seed.country, seed.description, seed.image_url, seed.starting_price, seed.currency, seed.is_featured
      FROM (VALUES %s) AS seed(slug, name, country, description, image_url, starting_price, currency, is_featured)
      WHERE NOT EXISTS (
        SELECT 1 FROM public.destinations existing
        WHERE lower(btrim(existing.name)) = lower(btrim(seed.name))
      )
      ON CONFLICT DO NOTHING
    $insert$, v_id_expression, v_rows);
  ELSIF v_id_type IN ('smallint', 'integer', 'bigint') AND (v_id_default IS NOT NULL OR v_id_identity = 'YES') THEN
    -- For an integer identity/sequence key, let the existing database default assign IDs.
    -- Name matching makes reruns skip rows already added by this seed.
    v_sql := format($insert$
      INSERT INTO public.destinations (name, country, description, image_url, starting_price, currency, is_featured)
      SELECT seed.name, seed.country, seed.description, seed.image_url, seed.starting_price, seed.currency, seed.is_featured
      FROM (VALUES %s) AS seed(slug, name, country, description, image_url, starting_price, currency, is_featured)
      WHERE NOT EXISTS (
        SELECT 1 FROM public.destinations existing
        WHERE lower(btrim(existing.name)) = lower(btrim(seed.name))
      )
      ON CONFLICT DO NOTHING
    $insert$, v_rows);
  ELSE
    RAISE EXCEPTION 'Unsupported public.destinations.id type/default (%, %). No changes were made.', v_id_type, v_id_default;
  END IF;

  EXECUTE v_sql;
  GET DIAGNOSTICS v_inserted = ROW_COUNT;
  RAISE NOTICE 'Inserted % destination rows; existing matching names and unique-key conflicts were left unchanged.', v_inserted;
END
$tripgo_seed$;
