
# RythuMitra - Data Dictionary

## 1. Farmer Data

| Field | Description | Type |
|---|---|---|
| farmer_id | Unique farmer identifier | Integer |
| name | Farmer name | String |
| phone | Contact number | String |
| preferred_language | Selected language | String |

## 2. Farm Data

| Field | Description | Type |
|---|---|---|
| farm_id | Unique farm identifier | Integer |
| farmer_id | Owner identifier | Integer |
| location | Farm location | String |
| area | Farm area | Numeric |
| area_unit | Acre/hectare | String |
| soil_type | Soil classification | String |

## 3. Soil Data

| Field | Description | Type |
|---|---|---|
| soil_report_id | Unique report identifier | Integer |
| farm_id | Related farm | Integer |
| nitrogen | Nitrogen measurement | Numeric |
| phosphorus | Phosphorus measurement | Numeric |
| potassium | Potassium measurement | Numeric |
| ph | Soil pH | Numeric |
| moisture | Soil moisture | Numeric |
| temperature | Temperature | Numeric |
| humidity | Relative humidity | Numeric |
| rainfall | Rainfall measurement | Numeric |
| measurement_date | Date of measurement | Date |
| data_source | Farmer/lab/sensor | String |

Measurement units and methods must be defined before
real recommendations are implemented.

## 4. Crop Data

| Field | Description | Type |
|---|---|---|
| crop_id | Unique crop identifier | Integer |
| crop_name | Crop name | String |
| crop_category | Crop category | String |
| season | Growing season | String |
| duration_days | Growth duration | Integer |
| soil_requirements | Suitable soil information | Text |
| water_requirements | Water guidance | Text |
| disease_information | Common diseases | Text |

## 5. Market Data

| Field | Description | Type |
|---|---|---|
| market_id | Market identifier | Integer |
| commodity | Crop/commodity | String |
| market_name | Market name | String |
| minimum_price | Minimum reported price | Numeric |
| maximum_price | Maximum reported price | Numeric |
| modal_price | Modal reported price | Numeric |
| price_unit | Source-reported unit | String |
| report_date | Price date | Date |
| source | Data provider | String |

## 6. Expense Data

| Field | Description | Type |
|---|---|---|
| expense_id | Unique expense identifier | Integer |
| crop_record_id | Related crop record | Integer |
| expense_category | Expense type | String |
| amount | Expense amount | Numeric |
| currency | Currency | String |
| expense_date | Expense date | Date |

## 7. Data Quality Rules
- Store measurement units.
- Record source information.
- Distinguish estimates from measured values.
- Store dates for time-sensitive information.
- Validate numeric ranges.
- Keep sample data separate from real data.
- Respect dataset licences and usage restrictions.
