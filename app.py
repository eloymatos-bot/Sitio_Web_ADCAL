from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html", active_page='inicio')


@app.route("/nosotros")
def nosotros():
    return render_template("nosotros.html", active_page='nosotros')


@app.route("/productos")
def productos():
    return render_template("productos.html", active_page='productos')


@app.route("/contacto")
def contacto():
    return render_template("contacto.html", active_page='contacto')


if __name__ == "__main__":
    app.run(debug=True)
