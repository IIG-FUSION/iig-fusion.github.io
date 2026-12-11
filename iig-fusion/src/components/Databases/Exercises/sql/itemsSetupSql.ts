const ITEMS_SETUP_SQL = `
  CREATE TABLE items (
    item_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER NOT NULL
  );

  INSERT INTO items (name, category, price, stock) VALUES
    ('Notebook', 'Stationery', 2.50, 42),
    ('Desk lamp', 'Lighting', 18.99, 8),
    ('Water bottle', 'Kitchen', 9.50, 15),
    ('Pencil case', 'Stationery', 4.25, 21),
    ('Wall clock', 'Home', 12.00, 5);
`;

export default ITEMS_SETUP_SQL;
