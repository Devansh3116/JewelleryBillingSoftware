CREATE TABLE IF NOT EXISTS settings (

id INTEGER PRIMARY KEY AUTOINCREMENT,

shopName TEXT,

ownerName TEXT,

address TEXT,

mobile TEXT,

gstNumber TEXT,

logo TEXT,

footer TEXT

);



CREATE TABLE IF NOT EXISTS customers (

id INTEGER PRIMARY KEY AUTOINCREMENT,

name TEXT,

mobile TEXT,

address TEXT,

pendingAmount REAL DEFAULT 0,

pendingFine REAL DEFAULT 0

);



CREATE TABLE IF NOT EXISTS products (

id INTEGER PRIMARY KEY AUTOINCREMENT,

productName TEXT,

defaultLabour REAL DEFAULT 0,

status TEXT DEFAULT 'Active'

);



CREATE TABLE IF NOT EXISTS bills (

id INTEGER PRIMARY KEY AUTOINCREMENT,

billNumber TEXT,

customerId INTEGER,

billDate TEXT,

gstEnabled INTEGER,

remark TEXT,

totalFine REAL,

totalAmount REAL,

receivedAmount REAL,

receivedFine REAL,

pendingAmount REAL,

pendingFine REAL

);



CREATE TABLE IF NOT EXISTS billItems (

id INTEGER PRIMARY KEY AUTOINCREMENT,

billId INTEGER,

product TEXT,

weight REAL,

touch REAL,

fine REAL,

pcs INTEGER,

labour REAL,

amount REAL

);
CREATE TABLE IF NOT EXISTS settings (

id INTEGER PRIMARY KEY AUTOINCREMENT,

shopName TEXT,

ownerName TEXT,

address TEXT,

mobile TEXT,

gstNumber TEXT,

invoicePrefix TEXT,

footer TEXT,

logo TEXT,

gstEnabled INTEGER DEFAULT 0

);