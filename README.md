# SenyuszPay

> A full-stack mobile expense tracker connecting a React Native client to an Express API and PostgreSQL.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

## Overview

SenyuszPay is a learning-focused full-stack application for recording and reviewing personal expenses. The mobile experience is the main focus; the project also gave me hands-on practice designing Express routes, executing parameterized PostgreSQL queries, and connecting client state to remote data.

## Features

- Create an account and sign in
- Keep the active user available on the device
- Add expenses for the signed-in user
- Load a user-specific expense history
- Delete expense records through the API
- Connect the Expo client to a local Node.js server

## Stack

| Layer | Technology |
| --- | --- |
| Mobile frontend | React Native, Expo, Expo Router |
| Language | TypeScript, JavaScript |
| API | Node.js, Express |
| Database | PostgreSQL, node-postgres |
| Client persistence | AsyncStorage |

## API surface

```text
GET    /harcamalar/:kullanici_id
POST   /harcama-ekle
DELETE /harcama-sil/:id
POST   /login
POST   /kayit-ol
```

## Run locally

```bash
git clone https://github.com/mustafasenyusz/SenyuszPay.git
cd SenyuszPay
npm install
node backend.js
npx expo start
```

Create the required PostgreSQL database and update the local database connection and mobile API base URL before starting the app.

## Engineering roadmap

- Move database credentials and API URLs into environment configuration
- Hash passwords and add token-based authentication
- Add request validation and consistent API errors
- Introduce migrations, tests, and a dedicated server structure

This repository represents my current backend learning path. My strongest area is frontend development, and I am actively improving my Node.js, Express, SQL, and database design skills through projects like this one.

## Developer

Built by [Mustafa Şenyüz](https://github.com/mustafasenyusz).
