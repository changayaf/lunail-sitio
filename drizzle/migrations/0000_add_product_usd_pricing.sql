ALTER TABLE public.products
  ADD COLUMN price_usd numeric DEFAULT NULL,
  ADD COLUMN published_currency text NOT NULL DEFAULT 'MN';

ALTER TABLE public.products
  ADD CONSTRAINT products_published_currency_valid CHECK (published_currency IN ('MN', 'USD')),
  ADD CONSTRAINT products_price_usd_nonnegative CHECK (price_usd IS NULL OR price_usd >= 0),
  ADD CONSTRAINT products_usd_publication_requires_price CHECK (published_currency <> 'USD' OR price_usd IS NOT NULL);

COMMENT ON COLUMN public.products.price IS 'Product price in MN; existing prices retained unchanged.';
COMMENT ON COLUMN public.products.price_usd IS 'Independently entered USD price; no automatic currency conversion.';
COMMENT ON COLUMN public.products.published_currency IS 'Currency chosen by the administrator for this product publication.';