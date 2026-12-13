
# RythuMitra - Database Planning

## Initial Entities
1. Farmers
2. Farms
3. Soil Reports
4. Crops
5. Crop Records
6. Market Prices
7. Farm Expenses
8. Weather Records
9. Farming Activities
10. Feedback

## Relationships
- One farmer can own multiple farms.
- One farm can have multiple soil reports.
- One farm can contain multiple crop records.
- One crop can be associated with multiple crop records.
- One crop record can have multiple expense records.

## Database Plan
- Start with SQLite.
- Use relational identifiers.
- Define primary and foreign keys.
- Validate stored information.
- Plan PostgreSQL migration later.

## Important Rules
- Do not store passwords as plain text.
- Do not store API secrets in the database without a clear reason.
- Do not put large image files directly into relational tables.
- Store timestamps for historical records.
