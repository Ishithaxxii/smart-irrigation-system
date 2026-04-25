import random
import threading
import time
from models import db, SensorData, PumpStatus

INTERVAL = 5

def generate_data():
    soil = random.uniform(0,100)
    temp = random.uniform(20,40)
    hum = random.uniform(30,90)

    data = SensorData(soil_moisture=soil, temperature=temp, humidity=hum)
    db.session.add(data)

    pump = PumpStatus.query.first()
    if not pump:
        pump = PumpStatus(status="OFF")
        db.session.add(pump)

    if soil < 40:
        pump.status = "ON"
    else:
        pump.status = "OFF"

    db.session.commit()


def run_loop(app):
    with app.app_context():
        while True:
            generate_data()
            time.sleep(INTERVAL)


def start_simulation(app):
    thread = threading.Thread(target=run_loop, args=(app,), daemon=True)
    thread.start()
