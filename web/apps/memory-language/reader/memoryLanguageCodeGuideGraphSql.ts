import { guideEntry, type CodeGuideEntry } from './memoryLanguageCodeGuideTypes';

export const CODE_GUIDE_SQL_ENTRIES: readonly CodeGuideEntry[] = [
  guideEntry(
    'sql-join',
    'SQL inner join',
    'Match rows from two tables on the same key, then carry both values forward.',
    'sql-join-v1.webp',
    'Two blue-circle keys connect across tables and make one combined output row.',
    `String sql = "SELECT u.name, o.amount " +
    "FROM users u JOIN orders o " +
    "ON o.user_id = u.id";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT u.name, o.amount "
       "FROM users u JOIN orders o "
       "ON o.user_id = u.id")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT u.name, o.amount " +
    "FROM users u JOIN orders o " +
    "ON o.user_id = u.id"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'The SQL is the same in each language; examples assume an open connection. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-group-by',
    'SQL group and count',
    'Group rows into shared-key trays, then count each tray once.',
    'sql-group-v1.webp',
    'Red and blue rows flow into two category trays, each holding a count of two.',
    `String sql = "SELECT category, COUNT(*) " +
    "AS total FROM items GROUP " +
    "BY category";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT category, COUNT(*) "
       "AS total FROM items GROUP "
       "BY category")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT category, COUNT(*) " +
    "AS total FROM items GROUP " +
    "BY category"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'COUNT(*) counts every row in each group. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-window-rank',
    'SQL window rank',
    'Rank rows within each department while keeping every original row.',
    'sql-window-rank-v1.webp',
    'Two department trays each have their own salary podium ranked one through three.',
    `String sql = "SELECT department, salary, " +
    "ROW_NUMBER() OVER " +
    "(PARTITION BY department " +
    "ORDER BY salary DESC) AS " +
    "rank FROM employees";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT department, salary, "
       "ROW_NUMBER() OVER "
       "(PARTITION BY department "
       "ORDER BY salary DESC) AS "
       "rank FROM employees")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT department, salary, " +
    "ROW_NUMBER() OVER " +
    "(PARTITION BY department " +
    "ORDER BY salary DESC) AS " +
    "rank FROM employees"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'PARTITION BY restarts numbering for each department; equal salaries still get distinct ROW_NUMBER values. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-cte',
    'SQL named step (CTE)',
    'Name an intermediate result so a later query can filter it again.',
    'sql-cte-v1.webp',
    'Five input rows narrow to three in a named middle tray, then two in the final tray.',
    `String sql = "WITH active AS (SELECT " +
    "name, score FROM players " +
    "WHERE active = TRUE) " +
    "SELECT name FROM active " +
    "WHERE score >= 80";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("WITH active AS (SELECT "
       "name, score FROM players "
       "WHERE active = TRUE) "
       "SELECT name FROM active "
       "WHERE score >= 80")
rows = connection.execute(sql).fetchall()`,
    `query := "WITH active AS (SELECT " +
    "name, score FROM players " +
    "WHERE active = TRUE) " +
    "SELECT name FROM active " +
    "WHERE score >= 80"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'A CTE names a query result for this statement; the database may inline it rather than store a physical tray. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-left-join-count',
    'SQL left join and count',
    'Keep every customer, then count only real matching order IDs.',
    'sql-left-join-count-v1.webp',
    'Three customers remain with order counters two, one, and zero.',
    `String sql = "SELECT c.name, COUNT(o.id) " +
    "AS order_count FROM " +
    "Customer c LEFT JOIN " +
    "Orders o ON o.customerId = " +
    "c.id GROUP BY c.id, c.name";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT c.name, COUNT(o.id) "
       "AS order_count FROM "
       "Customer c LEFT JOIN "
       "Orders o ON o.customerId = "
       "c.id GROUP BY c.id, c.name")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT c.name, COUNT(o.id) " +
    "AS order_count FROM " +
    "Customer c LEFT JOIN " +
    "Orders o ON o.customerId = " +
    "c.id GROUP BY c.id, c.name"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'COUNT(o.id) gives a customer with no orders zero; COUNT(*) would count the placeholder row. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-anti-join',
    'SQL NOT EXISTS',
    'Keep a customer only when no order with the same key exists.',
    'sql-anti-join-v1.webp',
    'The customer with an order stops; two customers without orders pass into the output.',
    `String sql = "SELECT c.name FROM " +
    "Customer c WHERE NOT " +
    "EXISTS (SELECT 1 FROM " +
    "Orders o WHERE " +
    "o.customerId = c.id)";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT c.name FROM "
       "Customer c WHERE NOT "
       "EXISTS (SELECT 1 FROM "
       "Orders o WHERE "
       "o.customerId = c.id)")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT c.name FROM " +
    "Customer c WHERE NOT " +
    "EXISTS (SELECT 1 FROM " +
    "Orders o WHERE " +
    "o.customerId = c.id)"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'NOT EXISTS tests each customer key independently, so equal names remain separate rows. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-having',
    'SQL HAVING threshold',
    'Filter input rows, group by email, then retain groups meeting a count rule.',
    'sql-having-v1.webp',
    'Three matching envelopes and two matching envelopes pass the two-plus gate; a singleton stops.',
    `String sql = "SELECT email, COUNT(*) AS " +
    "total FROM Users WHERE " +
    "isActive = TRUE AND email " +
    "<> '' GROUP BY email " +
    "HAVING COUNT(*) >= 2";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT email, COUNT(*) AS "
       "total FROM Users WHERE "
       "isActive = TRUE AND email "
       "<> '' GROUP BY email "
       "HAVING COUNT(*) >= 2")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT email, COUNT(*) AS " +
    "total FROM Users WHERE " +
    "isActive = TRUE AND email " +
    "<> '' GROUP BY email " +
    "HAVING COUNT(*) >= 2"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'WHERE filters rows before grouping; HAVING filters complete groups. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-dense-rank',
    'SQL dense rank',
    'Give equal salaries the same rank, with no gap before the next distinct salary.',
    'sql-dense-rank-v1.webp',
    'Two workers share rank one, followed by distinct salaries at ranks two and three.',
    `String sql = "SELECT name, salary FROM " +
    "(SELECT name, salary, " +
    "DENSE_RANK() OVER " +
    "(PARTITION BY departmentId " +
    "ORDER BY salary DESC) AS " +
    "salary_rank FROM Employee) " +
    "ranked WHERE salary_rank " +
    "<= 3";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT name, salary FROM "
       "(SELECT name, salary, "
       "DENSE_RANK() OVER "
       "(PARTITION BY departmentId "
       "ORDER BY salary DESC) AS "
       "salary_rank FROM Employee) "
       "ranked WHERE salary_rank "
       "<= 3")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT name, salary FROM " +
    "(SELECT name, salary, " +
    "DENSE_RANK() OVER " +
    "(PARTITION BY departmentId " +
    "ORDER BY salary DESC) AS " +
    "salary_rank FROM Employee) " +
    "ranked WHERE salary_rank " +
    "<= 3"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'DENSE_RANK includes every employee tied at one of the three highest distinct salary levels in a department. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-conditional-sum',
    'SQL conditional totals',
    'Send each payment into the sum for its status; pending adds zero.',
    'sql-conditional-sum-v1.webp',
    'Two paid coins fill the green total, one refund fills the blue total, and pending coins bypass both.',
    `String sql = "SELECT month, SUM(CASE " +
    "WHEN status = 'paid' THEN " +
    "amount ELSE 0 END) AS " +
    "paid_total, SUM(CASE WHEN " +
    "status = 'refunded' THEN " +
    "amount ELSE 0 END) AS " +
    "refunded_total FROM " +
    "Payments GROUP BY month";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("SELECT month, SUM(CASE "
       "WHEN status = 'paid' THEN "
       "amount ELSE 0 END) AS "
       "paid_total, SUM(CASE WHEN "
       "status = 'refunded' THEN "
       "amount ELSE 0 END) AS "
       "refunded_total FROM "
       "Payments GROUP BY month")
rows = connection.execute(sql).fetchall()`,
    `query := "SELECT month, SUM(CASE " +
    "WHEN status = 'paid' THEN " +
    "amount ELSE 0 END) AS " +
    "paid_total, SUM(CASE WHEN " +
    "status = 'refunded' THEN " +
    "amount ELSE 0 END) AS " +
    "refunded_total FROM " +
    "Payments GROUP BY month"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'The two CASE expressions aggregate over the same month group while choosing different rows. Close Java statement and rows after use.',
  ),
  guideEntry(
    'sql-recursive-cte',
    'SQL recursive hierarchy',
    'Start at manager roots, then repeatedly add their direct reports with depth plus one.',
    'sql-recursive-cte-v1.webp',
    'A manager at depth zero connects to two direct reports at one, then a grandchild at two.',
    `String sql = "WITH RECURSIVE hierarchy " +
    "AS (SELECT id, name, 0 AS " +
    "depth FROM Employee WHERE " +
    "managerId = 0 UNION ALL " +
    "SELECT e.id, e.name, " +
    "h.depth + 1 FROM Employee " +
    "e JOIN hierarchy h ON " +
    "e.managerId = h.id) SELECT " +
    "name, depth FROM hierarchy";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
    `sql = ("WITH RECURSIVE hierarchy "
       "AS (SELECT id, name, 0 AS "
       "depth FROM Employee WHERE "
       "managerId = 0 UNION ALL "
       "SELECT e.id, e.name, "
       "h.depth + 1 FROM Employee "
       "e JOIN hierarchy h ON "
       "e.managerId = h.id) SELECT "
       "name, depth FROM hierarchy")
rows = connection.execute(sql).fetchall()`,
    `query := "WITH RECURSIVE hierarchy " +
    "AS (SELECT id, name, 0 AS " +
    "depth FROM Employee WHERE " +
    "managerId = 0 UNION ALL " +
    "SELECT e.id, e.name, " +
    "h.depth + 1 FROM Employee " +
    "e JOIN hierarchy h ON " +
    "e.managerId = h.id) SELECT " +
    "name, depth FROM hierarchy"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
    'The anchor query finds roots; UNION ALL repeats the join for each new level. The input hierarchy is acyclic. Close Java statement and rows after use.',
  ),
];
