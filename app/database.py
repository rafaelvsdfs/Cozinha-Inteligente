import sqlite3

def get_conexao():
    return sqlite3.connect('receitas.db')

con = sqlite3.connect('receitas.db')
cur = con.cursor()

# Tabelas (já criadas anteriormente)
cur.execute('''
    CREATE TABLE IF NOT EXISTS receitas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        descricao TEXT NOT NULL,
        imagem BLOB,
        tipo TEXT,
        ingredientes TEXT,
        como_fazer TEXT
    )
''')

con.commit()
con.close()

print("Banco de dados e tabelas criados com sucesso.")