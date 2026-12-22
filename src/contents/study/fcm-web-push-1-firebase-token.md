---
title: 'Firebase Cloud Messaging으로 웹 푸시 구현하기 (1) — 토큰 발급'
date: '2026-12-22'
category: 'study'
keywords: ['FCM', '웹 푸시', 'Firebase']
---

> 이 글은 2025년 9월에 초안을 써 두었다가, 최근 React Native 앱에서 APNs로 푸시를 붙이다 그때 웹 푸시를 구현했던 기억이 떠올라 다시 정리했습니다.

<!--more-->

## 개요

웹 푸시 알림은 사용자의 브라우저에서 중요한 알림을 전달할 수 있는 기능입니다. Firebase Cloud Messaging(FCM)을 활용하면 간단하게 웹 푸시 알림을 구현할 수 있습니다. 본 시리즈에서는 웹 푸시 알림의 전체적인 구현 과정을 FE시점에서 단계별로 설명합니다. 이번 포스트에서는 **Firebase 설정 및 초기화**와 **Firebase Token** **생성**과 관련된 부분을 다루며, 이후 포스트에서는 포그라운드와 백그라운드 환경에서의 메시지 처리 흐름을 살펴봅니다.

## 전체적인 FCM 흐름

![FCM 웹 푸시 전체 흐름 - 토큰 발급과 저장, 포그라운드·백그라운드 메시지 수신](/images/fcm-web-push/fcm-flow.svg)

## Firebase 설정 및 초기화

1. Firebase Messaging 모듈 설치
    
    ```jsx
    npm install firebase
    ```
    
    설정 값은 Firebase 콘솔 > 프로젝트 설정 > 일반 > 내 앱(웹 앱)에서 확인할 수 있습니다.

    ![Firebase 콘솔의 웹 앱 SDK 설정](/images/fcm-web-push/fcm-console-web-sdk-config.png)

2. .env에 할당했던 Firebase sdk 설정 값을 가져와 초기화 해줍니다.
    
    ```jsx
    import { initializeApp } from 'firebase/app'
    
    const firebaseConfig = {
      apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
      authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
      storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.REACT_APP_FIREBASE_APP_ID,
      measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
    }
    
    export const app = initializeApp(firebaseConfig)
    ```
    
    Firebase SDK 설정 값은 원래 브라우저에 공개되는 식별자라 노출돼도 괜찮지만(실제 보호는 보안 규칙과 API 키 제한이 맡습니다) 환경변수를 관리하는 측면에서 `.env` 파일에 할당하는 것을 추천드립니다. (프론트엔드 애플리케이션은 브라우저에서 실행되므로 최종 번들 파일은 누구든지 열어볼 수 있습니다. 따라서 `.env` 파일의 값이 코드에 삽입된 후, 번들 파일에서 해당 값이 노출될 가능성이 있어 민감한 정보는 절대 담지 않습니다.)
    

## Firebase Token 생성 및 관리

Firebase Token(FCM 등록 토큰)은 "이 브라우저로 알림을 보내 달라"는 주소입니다. 서버는 이 토큰을 알아야 특정 사용자의 브라우저로 메시지를 보낼 수 있습니다.

1. 웹 푸시 인증서(VAPID 키) 만들기
    
    Firebase 콘솔의 프로젝트 설정 → 클라우드 메시징 탭에서 웹 푸시 인증서를 생성하고, 공개 키를 `.env`에 넣습니다.
    
    ```
    REACT_APP_FIREBASE_VAPID_KEY=
    ```
    
    VAPID 키는 보내는 쪽(우리 서비스)의 신분증입니다. 사용자가 알림을 허용할 때 브라우저는 공개 키를 함께 등록해 두고, 이후 푸시가 오면 브라우저의 푸시 서비스가 그 푸시가 등록된 공개 키의 짝인 비공개 키로 서명됐는지 확인합니다. 즉, 받아도 되는 푸시인지를 보내는 쪽의 증명으로 가려내는 장치입니다. 사용자마다 다른 FCM 토큰(받는 주소)과 달리, VAPID 키는 프로젝트에 하나입니다.
    
    ![Firebase 콘솔 > 프로젝트 설정 > 클라우드 메시징 > 웹 푸시 인증서](/images/fcm-web-push/fcm-console-web-push-cert.png)

2. 알림 권한 요청하기
    
    ```jsx
    const permission = await Notification.requestPermission()
    
    if (permission !== 'granted') {
      // 거절했거나 닫은 경우
    }
    ```
    
    권한은 로그인 직후에 바로 요청했습니다. 허용하면 그 자리에서 토큰을 발급받아 서버로 보냅니다(4단계).
    
3. `getToken`으로 토큰 발급받기
    
    ```jsx
    import { getMessaging, getToken } from 'firebase/messaging'
    import { app } from './firebase'
    
    const messaging = getMessaging(app)
    
    const token = await getToken(messaging, {
      vapidKey: process.env.REACT_APP_FIREBASE_VAPID_KEY,
    })
    ```
    
    공식 문서에 따르면 처음 호출할 때는 네트워크 요청을 하고, 이후에는 캐시된 토큰을 돌려줍니다. 권한이 없으면 토큰이 나오지 않습니다.
    
4. 서버로 토큰 보내기
    
    토큰은 브라우저 하나를 가리키는 주소일 뿐이라, 서버가 "이 토큰이 어느 판매자의 것인지" 알아야 판매자별로 알림을 보낼 수 있습니다. 그래서 로그인한 판매자가 알림 권한을 허용하면 그 자리에서 토큰을 발급받아 서버로 보내고, 서버는 그 토큰을 판매자 계정 정보(DB)에 저장했습니다. 알림을 보낼 때는 서버가 해당 판매자의 DB에 저장된 토큰으로 FCM에 요청합니다.

    
5. 토큰 관리
    
    프론트에서는 토큰을 따로 관리하지 않았습니다. 권한을 허용할 때 한 번 발급받아 서버에 저장하면 끝이었습니다.

    하지만 토큰은 영원하지 않습니다. 브라우저 데이터를 지우거나 권한을 다시 설정하면 바뀔 수 있고, 로그아웃한 뒤에도 그 브라우저로 알림이 갈 수 있습니다. 이 부분은 2편 "다시 한다면"에서 다룹니다.
    

다음 포스트에서는 발급받은 토큰으로 들어온 메시지를 포그라운드와 백그라운드에서 각각 처리하는 방법을 다룹니다.

[2편: 포그라운드·백그라운드 메시지](/study/fcm-web-push-2-foreground-background/)
