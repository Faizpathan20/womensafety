# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from twilio.rest import Client
# import os
# from dotenv import load_dotenv

# load_dotenv()

# app = Flask(__name__)
# CORS(app)

# client = Client(
#     os.getenv("TWILIO_SID"),
#     os.getenv("TWILIO_AUTH")
# )

# @app.route("/chat", methods=["POST"])
# def chat():
#     data = request.json
#     message = data.get("message", "").lower()

#     if "hello" in message:
#         reply = "Hello! How can I help you?"
#     else:
#         reply = "Ask about safety."

#     return jsonify({"reply": reply})

# @app.route("/send-sms", methods=["POST"])
# def send_sms():
#     data = request.json

#     msg = client.messages.create(
#         body=data["message"],
#         from_=os.getenv("TWILIO_PHONE"),
#         to=data["to"]
#     )

#     return jsonify({"status": "sent"})

# if __name__ == "__main__":
#     app.run(port=5000, debug=True)



# # server.py
# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from twilio.rest import Client
# import os
# from dotenv import load_dotenv

# load_dotenv()

# app = Flask(__name__)
# CORS(app)

# try:
#     client = Client(os.getenv("TWILIO_SID"), os.getenv("TWILIO_AUTH"))
# except Exception as e:
#     print("Twilio client init failed:", e)
#     client = None

# @app.route("/send-sms", methods=["POST"])
# def send_sms():
#     if not client:
#         return jsonify({"error": "Twilio not initialized"}), 500
#     data = request.json
#     to = data.get("to")
#     message = data.get("message")
#     if not to or not message:
#         return jsonify({"error": "Missing 'to' or 'message'"}), 400
#     try:
#         msg = client.messages.create(body=message, from_=os.getenv("TWILIO_PHONE"), to=to)
#         print("SMS sent SID:", msg.sid)
#         return jsonify({"status": "sent", "sid": msg.sid})
#     except Exception as e:
#         print("SMS send error:", e)
#         return jsonify({"error": str(e)}), 500

# if __name__ == "__main__":
#     app.run(host="0.0.0.0", port=5000, debug=True)


from flask import Flask, request, jsonify
from flask_cors import CORS
from twilio.rest import Client
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Twilio setup
account_sid = os.getenv("TWILIO_SID")
auth_token = os.getenv("TWILIO_AUTH")
twilio_phone = os.getenv("TWILIO_PHONE")

try:
    client = Client(account_sid, auth_token)
    print("✅ Twilio Connected")
except Exception as e:
    print("❌ Twilio Error:", e)
    client = None


# Home route (test)
@app.route("/")
def home():
    return "Backend is running ✅"


# Send SMS route
@app.route("/send-sms", methods=["POST"])
def send_sms():
    if not client:
        return jsonify({"error": "Twilio not initialized"}), 500

    data = request.json
    to = data.get("to")
    message = data.get("message")

    if not to or not message:
        return jsonify({"error": "Missing data"}), 400

    try:
        msg = client.messages.create(
            body=message,
            from_=twilio_phone,
            to=to
        )
        return jsonify({"status": "sent", "sid": msg.sid})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)