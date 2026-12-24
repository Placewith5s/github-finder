from flask import Flask, render_template
from flask_cors import CORS

app = Flask(
    __name__,
    static_folder="../static",
    template_folder="../templates"
)
CORS(app)


@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404

@app.errorhandler(500)
def internal_server(e):
    return render_template("500.html"), 500


@app.get("/")
def home() -> str:
    return render_template(
        "index.html"
    )


if __name__ == "__main__":
    app.run(port=10000)