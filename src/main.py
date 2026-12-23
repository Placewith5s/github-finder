from os import environ
from flask import Flask, render_template

app = Flask(__name__)

GITHUB_TOKEN = environ.get("GITHUB_TOKEN")


@app.get("/")
def home() -> str:
    return render_template(
        "index.html",
        GITHUB_TOKEN=GITHUB_TOKEN
    )


if __name__ == "__main__":
    app.run(port=10000)