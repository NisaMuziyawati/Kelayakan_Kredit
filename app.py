from flask import Flask, render_template, request
import joblib
import numpy as np

app = Flask(__name__)

model_obj = joblib.load('models/logistic_credit_model.pkl')
model = model_obj['model']
scaler = model_obj['scaler']
features = model_obj['features']

@app.route('/')
def home():
    return render_template('index.html', features=features)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = [float(request.form.get(f)) for f in features]
        X = np.array(data).reshape(1, -1)
        X_scaled = scaler.transform(X)
        prob = model.predict_proba(X_scaled)[0, 1]
        pred = int(model.predict(X_scaled)[0])
        label = "⚠️ Berisiko Gagal Bayar" if pred == 1 else "✅ Tidak Berisiko"
        return render_template('result.html', label=label, prob=f"{prob*100:.2f}%")
    except Exception as e:
        return render_template('result.html', error=str(e))

if __name__ == '__main__':
    app.run(debug=True)
