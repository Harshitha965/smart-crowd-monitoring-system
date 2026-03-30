import streamlit as st

# ---------------- PAGE CONFIG (MUST be first Streamlit command) ----------------
st.set_page_config(
    page_title="Smart Crowd Monitoring",
    layout="wide"
)

import cv2
import numpy as np
import datetime
import time
import base64
from ultralytics import YOLO
from supabase import create_client, Client

# ---------------- CONFIGURATION ----------------
SUPABASE_URL = "https://jvghivbmcsrtzslkwgwy.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2Z2hpdmJtY3NydHpzbGt3Z3d5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyNzE0MTgsImV4cCI6MjA4NTg0NzQxOH0.3z89k1fGbiJSiottM7eL8JGaylvBbOBYaU5NnqRvgiA"

@st.cache_resource
def init_supabase():
    try:
        return create_client(SUPABASE_URL, SUPABASE_KEY)
    except Exception as e:
        st.error(f"Failed to initialize Supabase: {e}")
        return None

supabase: Client = init_supabase()

# Auto-login via token passed from Frontend
token_from_url = st.query_params.get("token")
if token_from_url and 'access_token' not in st.session_state:
    st.session_state.access_token = token_from_url

# ---------------- CUSTOM CSS (Orange & Cream Theme + Bubble Animation) ----------------
st.markdown("""
<style>
    /* Background gradient animation */
    @keyframes gradientShift {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }

    /* Bubble floating animations */
    @keyframes bubbleUp1 {
        0%   { transform: translateY(0) scale(1); }
        50%  { transform: translateY(-30px) scale(1.08); }
        100% { transform: translateY(0) scale(1); }
    }
    @keyframes bubbleUp2 {
        0%   { transform: translateY(0) scale(1); }
        50%  { transform: translateY(-20px) scale(0.92); }
        100% { transform: translateY(0) scale(1); }
    }
    @keyframes bubbleUp3 {
        0%   { transform: translateY(0) scale(1); }
        50%  { transform: translateY(-25px) scale(1.05); }
        100% { transform: translateY(0) scale(1); }
    }

    .stApp {
        background: linear-gradient(-45deg, #fffaf0, #fff7ed, #fef3c7, #fff7ed) !important;
        background-size: 400% 400% !important;
        animation: gradientShift 8s ease infinite !important;
    }

    /* Bubble container */
    .bubbles-container {
        position: fixed;
        top: 0; left: 0;
        width: 100%; height: 100%;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    }
    .bubble {
        position: absolute;
        border-radius: 50%;
        border: 1px solid rgba(249, 115, 22, 0.15);
    }
    .bubble-1 {
        top: 8%; left: 5%;
        width: 160px; height: 160px;
        background: radial-gradient(circle, rgba(249,115,22,0.32), transparent 70%);
        animation: bubbleUp1 8s ease-in-out infinite;
    }
    .bubble-2 {
        top: 45%; right: 8%;
        width: 220px; height: 220px;
        background: radial-gradient(circle, rgba(251,146,60,0.28), transparent 70%);
        animation: bubbleUp2 10s ease-in-out infinite;
    }
    .bubble-3 {
        bottom: 10%; left: 35%;
        width: 180px; height: 180px;
        background: radial-gradient(circle, rgba(253,186,116,0.35), transparent 70%);
        animation: bubbleUp3 12s ease-in-out infinite;
    }
    .bubble-4 {
        top: 25%; left: 60%;
        width: 120px; height: 120px;
        background: radial-gradient(circle, rgba(249,115,22,0.25), transparent 70%);
        animation: bubbleUp1 14s ease-in-out infinite;
    }
    .bubble-5 {
        top: 70%; left: 15%;
        width: 140px; height: 140px;
        background: radial-gradient(circle, rgba(251,146,60,0.3), transparent 70%);
        animation: bubbleUp2 9s ease-in-out infinite;
    }
    .bubble-6 {
        top: 15%; right: 25%;
        width: 100px; height: 100px;
        background: radial-gradient(circle, rgba(253,186,116,0.3), transparent 70%);
        animation: bubbleUp3 11s ease-in-out infinite;
    }

    /* Dashboard title */
    h1 {
        color: #ea580c !important;
        font-weight: 800 !important;
        text-align: center;
        margin-bottom: 2rem !important;
    }
    /* Subheadings and text */
    h2, h3, p, label, .stMarkdown, span, small {
        color: #431407 !important;
        font-weight: 500 !important;
    }
    /* Buttons */
    button, .stButton>button {
        background-color: #f97316 !important;
        color: white !important;
        border-radius: 12px !important;
        border: none !important;
        padding: 0.6rem 2.5rem !important;
        font-weight: 700 !important;
        transition: all 0.2s ease !important;
        width: 100% !important;
        font-size: 16px !important;
    }
    button:hover, .stButton>button:hover {
        background-color: #ea580c !important;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
    }
    /* Input fields */
    div[data-baseweb="input"], input {
        background-color: white !important;
        border: 1px solid #fed7aa !important;
        border-radius: 8px !important;
        color: #431407 !important;
    }
    /* Hide Streamlit elements */
    [data-testid="stSidebar"] {display:none;}
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}
    header {visibility: hidden;}
</style>

<!-- Floating Bubbles -->
<div class="bubbles-container">
    <div class="bubble bubble-1"></div>
    <div class="bubble bubble-2"></div>
    <div class="bubble bubble-3"></div>
    <div class="bubble bubble-4"></div>
    <div class="bubble bubble-5"></div>
    <div class="bubble bubble-6"></div>
</div>
""", unsafe_allow_html=True)

# ---------------- LOAD YOLO ----------------
@st.cache_resource
def load_model():
    return YOLO("crowd_head_yolov8n.pt")

model = load_model()

# ---------------- STORAGE LOGIC ----------------
def save_prediction(media_type, count, dens, risk, filename="Capture"):
    # If we have a token from the frontend, use it to authenticate the request
    if 'access_token' in st.session_state and st.session_state.access_token:
        try:
            # Set the auth token so RLS policies allow the insert
            supabase.postgrest.auth(st.session_state.access_token)
            
            user_res = supabase.auth.get_user(st.session_state.access_token)
            if user_res and user_res.user:
                data = {
                    "user_id": user_res.user.id,
                    "file_type": media_type.lower(),
                    "file_path": filename,
                    "people_count": count,
                    "density": dens,
                    "risk_level": risk,
                    "uploaded_at": datetime.datetime.now().isoformat()
                }
                supabase.table("uploads").insert(data).execute()
                st.toast(f"✅ Result saved to history!", icon="💾")
        except Exception as e:
            print(f"DEBUG Save Error: {e}")

# ---------------- FUNCTIONS ----------------
def head_count(frame):
    results = model(frame, conf=0.3, verbose=False)
    if results and results[0].boxes is not None:
        classes = results[0].boxes.cls.cpu().numpy()
        return int(np.sum(classes == 0))
    return 0

def density(count, capacity):
    return min((count / capacity) * 100, 100)

def risk_level(d):
    if d < 30:
        return "LOW"
    elif d < 70:
        return "MEDIUM"
    return "HIGH"

# ---------------- TITLE ----------------
st.markdown("<h1 style='text-align:center'>Smart Crowd Monitoring & Stampede Risk Prediction System</h1>", unsafe_allow_html=True)

# ---------------- INPUT MODE ----------------
mode = st.radio("Select Input Mode", ["Image", "Webcam"])

capacity = st.number_input("Maximum Area Capacity", min_value=1, value=1000)

now = datetime.datetime.now()
st.write(f"Date: {now.strftime('%d-%m-%Y')}")
st.write(f"Time: {now.strftime('%H:%M:%S')}")

# ---------------- IMAGE MODE ----------------
if mode == "Image":

    file = st.file_uploader("Upload Image", ["jpg","jpeg","png"])

    if file:
        img = cv2.imdecode(np.frombuffer(file.read(), np.uint8), 1)
        count = head_count(img)
        dens = density(count, capacity)
        risk = risk_level(dens)
        
        # Save to DB
        save_prediction("Image", count, dens, risk, file.name)

        st.subheader("Results")
        st.write(f"People Count: {count}")
        st.write(f"Density: {dens:.2f}%")
        if risk == "LOW":
            st.markdown("<h4 style='color:#00ff00'>Risk Level: LOW</h4>", unsafe_allow_html=True)
        elif risk == "MEDIUM":
            st.markdown("<h4 style='color:#ffcc00'>Risk Level: MEDIUM</h4>", unsafe_allow_html=True)
        else:
            st.markdown("<h4 style='color:#ff3333'>Risk Level: HIGH</h4>", unsafe_allow_html=True)
        if count > capacity:
            st.markdown(
                "<h4 style='color:red'>⚠ ALERT: Crowd exceeds maximum capacity!</h4>",
                unsafe_allow_html=True
            )

# ---------------- WEBCAM MODE ----------------
elif mode == "Webcam":

    st.info("Capturing every 3 seconds for 15 seconds")

    cam = cv2.VideoCapture(0)
    frame_box = st.empty()
    counts = []

    start = time.time()
    last = time.time()

    while True:
        ret, frame = cam.read()
        if not ret:
            break

        frame_box.image(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB), channels="RGB")

        if time.time() - last >= 3:
            counts.append(head_count(frame))
            last = time.time()

        if time.time() - start > 15:
            break

    cam.release()

    if counts:
        avg = int(np.mean(counts))
        dens = density(avg, capacity)
        risk = risk_level(dens)

        # Save to DB
        save_prediction("Webcam", avg, dens, risk, "Live Stream")

        st.subheader("Results")
        st.write(f"People Count: {avg}")
        st.write(f"Density: {dens:.2f}%")
        st.write(f"Risk Level: {risk}")
