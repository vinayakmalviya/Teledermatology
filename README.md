# Teledermatology

> A telemedicine platform for diagnosing patients for the dermatology department using video conferencing, live chat, validated prescriptions and media uploads.

[![React Native](https://img.shields.io/badge/React_Native-%2320232a.svg?logo=react&logoColor=%2361DAFB)](https://reactnative.dev/) [![Firebase](https://img.shields.io/badge/Firebase-039BE5?logo=Firebase&logoColor=white)](#) [![Redux](https://img.shields.io/badge/Redux-764ABC?logo=redux&logoColor=fff)](#) [![WebRTC](https://img.shields.io/badge/WebRTC-white?logo=webrtc&logoColor=black)](#) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000)](#) [![npm](https://img.shields.io/badge/v0.9.2-CB3837?logo=npm&logoColor=fff)](#)

**Teledermatology** - An application designed for dermatologists to conduct remote consultations with patients via video conferencing and live chat. The platform enables seamless, real-time interactions, allowing doctors to provide diagnoses, prescriptions, and personalized feedback from anywhere.

![Teledermatology cover image](https://github.com/vinayakmalviya/Teledermatology/blob/develop/images/github-cover.svg?raw=true)

## Features

Teledermatology enables patients and dermatologists with:

- Appointment scheduling
- Instant feedback on queries
- Video conferencing for appointments
- Media upload for appointments - including photos, videos and audio
- Notifications for appointment updates
- Appointment reminders
- Telemedicine consultation consent

## Getting started

Before getting started, make sure to setup the react native dev environment based on your OS. Head on to [reactnative.dev](https://reactnative.dev/docs/set-up-your-environment) for the detailed instructions.

1. Clone the repo
   ```sh
   git clone https://github.com/vinayakmalviya/Teledermatology.git
   cd Teledermatology
   ```
2. Setup the backend base url under `app/config/API.js`
3. Setup the agora sdk and app-id under `app/config/agora.js`
4. Install npm packages
   ```sh
   npm install # or use pnpm or bun
   ```
5. Start the metro server
   ```sh
   npm start
   ```
6. Build and install on your target platform (iOS or Android)
   ```sh
   npm run android # or ios
   ```

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this project better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/amazing-feature`)
3. Commit your Changes (`git commit -m 'Add something awesome'`)
4. Push to the Branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

Distributed under the MIT license. See `LICENSE` for more information.
