from flask import Flask, jsonify, request
from flask_cors import CORS
from models import db, SensorData, PumpStatus
from simulator import start_simulation

app = Flask(__name__)

# 🔥 CHANGE: MySQL connection
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:II11$$ii@localhost/irrigation_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
db.init_app(app)

with app.app_context():
    db.create_all()
    start_simulation(app)

@app.route('/api/latest', methods=['GET'])
def get_latest():
    data = SensorData.query.order_by(SensorData.timestamp.desc()).first()
    return jsonify(data.to_dict() if data else {})

@app.route('/api/history', methods=['GET'])
def get_history():
    data = SensorData.query.order_by(SensorData.timestamp.desc()).limit(50).all()
    return jsonify([d.to_dict() for d in data])

@app.route('/api/pump', methods=['GET'])
def get_pump():
    pump = PumpStatus.query.first()
    return jsonify({"status": pump.status if pump else "OFF"})

@app.route('/api/pump', methods=['POST'])
def set_pump():
    state = request.json.get("status")
    pump = PumpStatus.query.first()

    if not pump:
        pump = PumpStatus(status=state)
        db.session.add(pump)
    else:
        pump.status = state

    db.session.commit()
    return jsonify({"message": "updated"})

@app.route('/api/simulate', methods=['POST'])
def trigger():
    from simulator import generate_data
    generate_data()
    return jsonify({"message": "generated"})

if __name__ == '__main__':
    app.run(debug=True)