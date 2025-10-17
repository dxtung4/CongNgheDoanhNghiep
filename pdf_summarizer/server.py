from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai

app = Flask(__name__)
CORS(app)

# 🔑 Thay YOUR_GEMINI_API_KEY bằng key bạn lấy ở AI Studio
genai.configure(api_key='AIzaSyBexOqDBATZjLaFYOUdIlvFleQhZu-dwp4')

@app.route("/summarize", methods=["POST"])
def summarize():
    try:
        data = request.json
        text = data.get("text", "")

        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(f"Tóm tắt văn bản sau:\n\n{text}")

        return jsonify({"summary": response.text})
    except Exception as e:
        print("❌ Error in /summarize:", e)
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
