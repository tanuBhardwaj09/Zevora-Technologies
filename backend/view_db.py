import sqlite3
import pandas as pd

# Connect to DB
conn = sqlite3.connect(r"C:\Users\ASUS\Desktop\ZT\backend\test.db")

# Contacts
try:
    df_contacts = pd.read_sql_query("SELECT * FROM contacts;", conn)
    print("\n📌 Contacts Table:")
    print(df_contacts)
except Exception as e:
    print("⚠️ Contacts table not found:", e)

# Enquiries
try:
    df_enquiries = pd.read_sql_query("SELECT * FROM enquiries;", conn)
    print("\n📌 Enquiries Table:")
    print(df_enquiries)
except Exception as e:
    print("⚠️ Enquiries table not found:", e)

# Registrations
try:
    df_regs = pd.read_sql_query("SELECT * FROM registrations;", conn)
    print("\n📌 Registrations Table:")
    print(df_regs)
except Exception as e:
    print("⚠️ Registrations table not found:", e)

conn.close()
