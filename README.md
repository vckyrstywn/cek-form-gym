# Form Check

Aplikasi web untuk menganalisis form gerakan gym (squat, push-up, lunge, biceps curl, overhead press, deadlift) dari kamera live atau video. Semua proses berjalan di perangkat; video tidak diunggah ke mana pun.

- Deteksi pose: MediaPipe Pose (Apache 2.0), file model di folder `mp/` (dari paket npm `@mediapipe/pose@0.5.1675469404`).
- Bisa dipasang ke layar utama (PWA) dan dipakai offline setelah dibuka sekali.
