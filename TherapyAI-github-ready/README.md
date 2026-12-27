# TherapyAI: Online Therapy Platform for Baze University Students

Final year project (B.Sc. Computer Science, Information Technology, Baze University, 2024).
A web platform that gives students private, always-available mental health support through an AI chat companion, plus self-help resources.

## What it does
- Student sign-up and login (JWT in HTTP-only signed cookies, hashed passwords)
- AI chat sessions backed by the OpenAI API, with chat history stored per user
- Self-help material such as blogs and videos

## Stack
React + TypeScript + Vite (frontend), Node.js + Express + TypeScript (backend), MongoDB (database), OpenAI API.

## Run it
1. `cd backend`, copy `.env.example` to `.env`, fill in your own keys, then `npm install` and `npm run dev`
2. `cd frontend`, then `npm install` and `npm run dev`

## Notes
- This is an academic project and not a substitute for professional care. Planned work: crisis-response handling and human therapist hand-off.
- The project builds on an open-source MERN AI chatbot starter. Add credit to the original author here before sharing.
