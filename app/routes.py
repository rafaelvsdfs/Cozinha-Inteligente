from flask import render_template, request, redirect, url_for, send_file, current_app
from app import app
from app.database import get_conexao
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.platypus import Table, TableStyle
from reportlab.lib import colors
import matplotlib.pyplot as plt
from flask import send_file
import io


@app.route('/')
def index():
    return render_template('index.html') #para adicionar mais rotas basta copiar e trocar as informaçoes

@app.route('/index.html')
def index_html():
    return render_template('index.html')


@app.route('/imagem_receita/<int:id>')
def imagem_receita(id):
    con = get_conexao()
    cur = con.cursor()
    cur.execute("SELECT imagem FROM receitas WHERE id = ?", (id,))
    img = cur.fetchone()
    con.close()

    if img and img[0]:
        return send_file(io.BytesIO(img[0]), mimetype='image/jpeg')  # ou 'image/png' se for PNG
    else:
        return 'Imagem não encontrada', 404


@app.route('/ADDreceitas.html', methods=['GET', 'POST'])
def adicionar_produto():
    if request.method == 'POST':
        title = request.form['title']
        descricao = request.form['descricao']
        imagem = request.files['imagem']
        tipo = request.form['tipo']
        ingredientes = request.form['ingredientes']
        como_fazer = request.form['como_fazer']

        if imagem:
            imagem_binario = imagem.read()

            con = get_conexao()
            cur = con.cursor()
            cur.execute('''
                INSERT INTO receitas (title, descricao, imagem, tipo, ingredientes, como_fazer)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', (title, descricao, imagem_binario, tipo, ingredientes, como_fazer))
            con.commit()
            con.close()

    return render_template('/ADDreceitas.html')



@app.route('/maisRECEITAS.html')
def listar_maisRECEITAS():
    conexao = get_conexao()
    cursor = conexao.cursor()
    cursor.execute("SELECT id, title, descricao FROM receitas")
    receitas = cursor.fetchall()
    conexao.close()
    return render_template('maisRECEITAS.html', receitas=receitas)


@app.route('/receitas.html')
def receitas_por_tipo():
    tipo = request.args.get('tipo')
    con = get_conexao()
    cur = con.cursor()

    if tipo:
        cur.execute("SELECT id, title, descricao FROM receitas WHERE tipo = ?", (tipo,))
    else:
        cur.execute("SELECT id, title, descricao FROM receitas")

    receitas = cur.fetchall()
    con.close()

    return render_template('maisreceitas.html', receitas=receitas, tipo=tipo)


@app.route('/receita/<int:id>')
def receita(id):
    con = get_conexao()
    cur = con.cursor()
    cur.execute("SELECT id, title, descricao, imagem, tipo, ingredientes, como_fazer FROM receitas WHERE id = ?", (id,))
    receita = cur.fetchone()
    con.close()

    if receita:
        # Converte os campos JSON para listas
        import json
        ingredientes = json.loads(receita[5]) if receita[5] else []
        como_fazer = json.loads(receita[6]) if receita[6] else []
        return render_template('receitas.html', receita=receita, ingredientes=ingredientes, como_fazer=como_fazer)
    else:
        return "Receita não encontrada", 404
