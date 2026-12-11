const JOIN_SETUP_SQL = `
  CREATE TABLE customers (
    customer_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL
  );

  CREATE TABLE orders (
    order_id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    order_date TEXT NOT NULL,
    total REAL NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
  );

  INSERT INTO customers (customer_id, name, city) VALUES
    (1, 'Ava Patel', 'Leeds'),
    (2, 'Ben Carter', 'Bristol'),
    (3, 'Cora Green', 'York');

  INSERT INTO orders (order_id, customer_id, order_date, total) VALUES
    (101, 1, '2026-10-12', 19.99),
    (102, 2, '2026-10-14', 4.50),
    (103, 1, '2026-10-19', 35.00),
    (104, 3, '2026-10-21', 12.25);
`;

export default JOIN_SETUP_SQL;
