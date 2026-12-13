
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

# Allow frontend requests during development
CORS(app)


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "success",
        "message": "Welcome to RythuMitra Backend!",
        "application": "RythuMitra"
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)

from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

# Allow frontend requests during development
CORS(app)


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "success",
        "message": "Welcome to RythuMitra Backend!",
        "application": "RythuMitra"
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
