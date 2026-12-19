


# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from openai import OpenAI
# from dotenv import load_dotenv
# import os

# load_dotenv()  # load .env file

# app = Flask(__name__)
# CORS(app, resources={r"/*": {"origins": "*"}})


# client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# @app.route("/", methods=["GET"])
# def home():
#     return "Backend is running..."

# @app.route("/chat", methods=["POST"])
# def chat():
#     data = request.json
#     user_message = data.get("message", "")

#     try:
#         response = client.chat.completions.create(
#             model="gpt-4o-mini",
#             messages=[
#                 {"role": "system", "content": "You are a women safety assistant."},
#                 {"role": "user", "content": user_message},
#             ]
#         )

#         bot_reply = response.choices[0].message["content"]
#         return jsonify({"reply": bot_reply})

#     except Exception as e:
#         print("Error:", e)
#         return jsonify({"reply": "⚠️ Unable to connect to AI."})


# if __name__ == "__main__":
#     app.run(port=5000, debug=True)
