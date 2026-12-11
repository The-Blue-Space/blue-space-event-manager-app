// Shape of GET /v1/fees/preview: one unit at a price, for each answer to "Who pays the Blue Space fee?". Kobo.

export type FeeSide = { guests_pay_kobo: number; you_get_kobo: number };

export type FeePreview = { take_from_price: FeeSide; add_on_top: FeeSide };
