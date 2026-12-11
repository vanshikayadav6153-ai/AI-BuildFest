from ml.predict import predict_params

text = ("We are hiring a Python intern. Pay Rs 999 registration fee. "
        "Send your Aadhaar on WhatsApp. Apply today!")

for item in predict_params(text):
    print(item)