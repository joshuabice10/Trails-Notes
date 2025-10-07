from flask import Flask
from flask import request
from dummydb import DummyDB

app = Flask(__name__)

@app.route("/trails", methods=["GET"])
def get_trail():
    db = DummyDB("sampledb.txt")
    trails = db.readAllRecords()
    return trails, {"Access-Control-Allow-Origin":"*"}

@app.route("/trails", methods=["POST"])
def create_trail():
    db = DummyDB("sampledb.txt")
    print(request.form)
    # trails.append(request.form['name'])
    d = {"name": request.form["name"],
    "description": request.form["description"],
    "length": request.form["length"],
    "rating": request.form["rating"]}
    db.saveRecord(d)

    return "Created", 201, {"Access-Control-Allow-Origin":"*"}

@app.route("/home")
def home():
    return "YOU ARE HOME"

def main():
    app.run()

main()
