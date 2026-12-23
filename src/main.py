from os import environ
from flask import Flask, render_template

app = Flask(
    __name__,
    static_folder="../static",
    template_folder="../templates"
)

GITHUB_TOKEN = environ.get("GITHUB_TOKEN")


@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404

@app.errorhandler(500)
def internal_server(e):
    return render_template("500.html"), 500


@app.get("/")
def home() -> str:
    if not GITHUB_TOKEN:
        return render_template("500.html")

    return render_template(
        "index.html",
        GITHUB_TOKEN=GITHUB_TOKEN
    )


if __name__ == "__main__":
    app.run(port=10000)