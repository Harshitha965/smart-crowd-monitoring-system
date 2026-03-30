# Technical Documentation: Smart Crowd Monitoring & Stampede Risk Prediction System

## 1. Executive Summary
### What is our project?
The **Smart Crowd Monitoring & Stampede Risk Prediction System** is an advanced AI surveillance solution designed to monitor crowd dynamics in real-time. It uses deep learning to detect individuals, calculate density, and predict potential hazards (like stampedes) before they occur. It transforms standard video/image feeds into actionable safety data.

### How is it useful?
- **Public Safety**: Prevents tragedies at religious gatherings, concerts, or protests by alerting authorities to overcrowding.
- **Data-Driven Planning**: Helps event organizers optimize space and exit routes based on historical density trends.
- **Resource Optimization**: Allows security personnel to be deployed precisely where crowd risk is highest, rather than spreading resources thin.
- **Real-Time Response**: Provides immediate "High Risk" alerts, enabling rapid intervention during critical situations.

---

## 2. Technical Stack & Dependencies
The project is built on a distributed architecture combining high-performance AI processing with modern web interfaces.

| Layer | Component | Description |
| :--- | :--- | :--- |
| **Model** | **YOLOv8 (Nano)** | Deep learning object detection chosen for its speed (FPS) and low memory footprint. |
| **Logic** | **Python 3.9+** | Core processing language handling frame extraction and data logic. |
| **Backend UI** | **Streamlit** | Data-focused framework for the real-time monitoring dashboard. |
| **Frontend UI** | **React 18 + Vite** | High-performance landing and auth interface on Port 8080. |
| **Database** | **PostgreSQL (Supabase)** | Cloud database for real-time data persistence and user history. |
| **Auth** | **JWT & RLS** | JSON Web Tokens for secure access and Row Level Security for data privacy. |
| **Processing** | **OpenCV & NumPy** | Image manipulation, BGR-to-RGB conversion, and statistical averaging of counts. |

---

## 3. Core Algorithms & Logic
### A. Computer Vision Logic
The system uses the `ultralytics` YOLO implementation. 
- **Model Loading**: The model is loaded once into cache (`@st.cache_resource`) to prevent repeated I/O overhead.
- **Class Filtering**: The system filters detections to only `Class 0` (Person).
- **Confidence Threshold**: Set at `0.3` to balance between detecting distant individuals and avoiding false positives.

### B. Risk Prediction Formula
The system dynamic predicts situational risk using the following mathematical model:
1. **Head Count ($C$)**: Detected persons in a frame.
2. **Capacity ($K$)**: Defined maximum safe limit for the area.
3. **Density ($D$)**: Calculated as $D = \frac{C}{K} \times 100$.
4. **Risk Categorization ($R$)**:
   - $D < 30\%$: **LOW RISK** (Normal flow)
   - $30\% \le D < 70\%$: **MEDIUM RISK** (Crowded, monitoring required)
   - $D \ge 70\%$: **HIGH RISK** (Potential stampede danger - immediate action required)

---

## 4. System Interoperability
The system maintains a stateful connection between a **Node.js Frontend** and a **Python Backend**:
1. **Token Passing**: Upon login, the Vite app passes the Supabase JWT via a URL query parameter (`?token=...`).
2. **Identity Handshake**: Streamlit captures this token and performs a `get_user()` call to Supabase to verify the identity without requiring a second login.
3. **Authenticated Persistence**: The `uploads` table uses Row Level Security (RLS) ensuring that $D_{user_A}$ is never visible to $User_B$.

---

## 5. Database Architecture (ERD Context)

### Table: `profiles`
| Column | Type | Utility |
| :--- | :--- | :--- |
| `id` | UUID | Primary Key (Supabase Auth ID) |
| `full_name` | TEXT | Displayed in profile card |
| `purpose` | TEXT | User category (Personal/Org) |

### Table: `uploads` (The "Usage History" Engine)
| Column | Type | Utility |
| :--- | :--- | :--- |
| `user_id` | UUID | Links history to the correct user |
| `file_type` | TEXT | Format (Image, Video, or Webcam) |
| `people_count` | BIGINT | The raw result of the YOLO scan |
| `density` | FLOAT | The percentage of area filled |
| `risk_level` | TEXT | Safety status (HIGH/MEDIUM/LOW) |
| `uploaded_at` | TIMESTAMPTZ | Automated record of when the scan occurred |

---

## 6. Implementation Milestones
- **Dedent Rendering**: Fixed Streamlit's markdown parsing to ensure HTML tables render as UI, not as raw code.
- **Resource Caching**: Implemented `@st.cache_resource` for both YOLO and Supabase clients, reducing Profile page latency by ~85%.
- **Responsive Tables**: Used inline CSS and `word-break` properties to ensure the Usage History is readable on all screen sizes.
- **Clean Redirects**: Configured the logout module to perform a meta-refresh redirect to Port 8080 for a seamless return to the landing page.

---

**Author**: Harshitha Kosana  
**Technical Role**: Lead Developer  
**Status**: Production Ready  
**Location**: Smart Monitoring Project Workspace
