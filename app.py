from flask import Flask, render_template

app = Flask(__name__)

# Dados de exemplo para os produtos
produtos = [
    {"id": 1, "nome": "Bota Preta", "preco": 49.90, "imagem": "botapreta.jpg"},
    {"id": 2, "nome": "Jaqueta Branca", "preco": 129.90, "imagem": "jaquetabranca.jpg"},
    {"id": 3, "nome": "Jaqueta Preta", "preco": 199.90, "imagem": "jaquetapreta.jpg"},
    {"id": 4, "nome": "Jaquet Vermelha", "preco": 299.90, "imagem": "jaquetavermelha.jpg"},
]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/produtos')
def mostrar_produtos():
    return render_template('produtos.html', produtos=produtos)

@app.route('/sobre')
def sobre():
    return render_template('sobre.html')

@app.route('/contato')
def contato():
    return render_template('contato.html')

if __name__ == '__main__':
    app.run(debug=True)