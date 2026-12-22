---
title: 'Firebase Cloud Messaging으로 웹 푸시 구현하기 (2) — 포그라운드·백그라운드 메시지'
date: '2026-12-22'
category: 'study'
keywords: ['FCM', '서비스 워커', '웹 푸시']
---

> 발급받은 토큰으로 들어온 FCM 메시지를 포그라운드와 백그라운드에서 각각 처리하는 방법을 정리했습니다.

<!--more-->

## 개요

[지난 포스트](/study/fcm-web-push-1-firebase-token/)에서는 Firebase 설정과 초기화, Firebase Token 생성을 다뤘습니다. 이번 포스트에서는 발급받은 토큰으로 들어온 메시지를 **포그라운드**와 **백그라운드** 환경에서 각각 어떻게 받아 알림으로 보여주는지 살펴봅니다.

이 기능은 판매자가 매출을 확인하는 B2B 구독형 포털에서 요금제 변경과 정산 알림을 보내는 데 사용했습니다. 이 서비스의 알림은 로그인 중인 화면(상단 바 알림 아이콘), 웹 푸시, 앱 푸시, 메일로 이어졌고, 그중 저는 웹 쪽(상단 바 실시간 알림과 FCM 웹 푸시)을 맡았습니다.

## 포그라운드와 백그라운드는 무엇이 다른가

|            | 포그라운드                       | 백그라운드                          |
| ---------- | --------------------------- | ------------------------------ |
| 상황         | 사이트 탭이 열려 있고 보고 있을 때        | 탭이 닫혀 있거나 다른 탭을 보고 있을 때        |
| 메시지를 받는 곳  | 페이지 코드 (`onMessage`)        | 서비스 워커 (`onBackgroundMessage`) |
| 알림을 띄우는 주체 | 내가 직접 (브라우저 알림 또는 화면 안 토스트) | 서비스 워커가 `showNotification`으로   |

탭을 닫으면 페이지와 함께 React 코드도 사라지므로 `onMessage`를 실행할 주체가 없습니다. 서버는 화면 상태와 상관없이 늘 FCM을 거쳐 브라우저로 메시지를 보내는데, 페이지가 없을 때는 브라우저가 페이지와 따로 사는 서비스 워커를 깨워 대신 받게 합니다. 그래서 화면을 보고 있을 때는 페이지가, 아닐 때는 서비스 워커가 받도록 경로가 나뉩니다.

## 포그라운드 메시지 처리

1. 알림 권한 확인
    
    1편에서처럼 권한은 로그인 직후에 요청했고, 허용하면 토큰을 발급받아 서버에 저장했습니다.
    
2. `onMessage`로 메시지 받기
    
    ```jsx
    import { getMessaging, onMessage } from 'firebase/messaging'
    import { app } from './firebase'
    
    const messaging = getMessaging(app)
    
    onMessage(messaging, (payload) => {
      // payload.notification / payload.data
    })
    ```
    
3. 받은 메시지를 알림으로 보여주기
    
    포그라운드에서는 브라우저 알림을 따로 띄우지 않고, 화면 상단 바의 알림 아이콘에 실시간으로 보여 줬습니다. 판매자가 이미 화면을 보고 있으니 화면 안에서 알려 주는 쪽이 자연스럽기 때문입니다.

    ![상단 바의 알림 아이콘](/images/fcm-web-push/topbar-notification-bell.png)

    `onMessage`로 메시지를 받으면 알림 아이콘의 숫자를 바로 올려, 새로고침하지 않아도 새 알림이 생긴 걸 알 수 있게 했습니다.
    

## 백그라운드 메시지 처리

### 공식 문서 방식이 동작하지 않았던 이유

공식 문서의 백그라운드 예제는 서비스 워커에서 `firebase/messaging/sw`를 `import`합니다. 그런데 서비스 워커 파일(`firebase-messaging-sw.js`)은 사이트 최상위 경로에서 제공돼야 해서 `public` 폴더에 두었고, `public` 폴더의 파일은 webpack이 번들링하지 않고 그대로 복사합니다. 그래서 서비스 워커 안에서는 `firebase/messaging/sw` 같은 패키지 이름으로 `import`할 수 없었고, `.env` 환경 변수도 쓸 수 없었습니다.

처음에는 공식 문서처럼 서비스 워커 파일에서 `import`로 Firebase를 불러왔는데, 불러오는 방식이 잘못됐다는 에러가 났습니다. 서비스 워커는 번들링되지 않는 `public` 폴더의 파일이라 `import` 문을 그대로 쓸 수 없었기 때문입니다. 다른 방법으로 바꿔 보니 이번에는 에러는 없는데 알림이 오지 않았습니다.

[참고한 글](https://velog.io/@sang-mini/%EC%9B%B9-%ED%91%B8%EC%8B%9C%EC%95%8C%EB%A6%BC-%EC%A0%81%EC%9A%A9%ED%95%98%EA%B8%B0with.FCM)을 바탕으로 아래처럼 해결했습니다.

1. `public/firebase-messaging-sw.js` 만들기
    
    서비스 워커는 자신이 놓인 경로 아래만 다룰 수 있으므로 사이트 최상위(`/`)에서 열리도록 `public` 폴더에 둡니다.
    
2. `importScripts`로 compat SDK 불러오고 다시 초기화하기
    
    ```jsx
    importScripts('https://www.gstatic.com/firebasejs/<버전>/firebase-app-compat.js')
    importScripts('https://www.gstatic.com/firebasejs/<버전>/firebase-messaging-compat.js')
    
    firebase.initializeApp({
      // 서비스 워커는 .env를 읽지 못하므로, 빌드할 때 .env 값을 채워 이 파일을 만듭니다
    })
    
    const messaging = firebase.messaging()
    ```
    
    서비스 워커는 페이지와 완전히 분리된 실행 환경입니다. 전역 객체부터 다르고(페이지는 `window`, 서비스 워커는 `self`) 메모리를 공유하지 않으므로, 페이지에서 `initializeApp`으로 만든 Firebase 앱은 서비스 워커 쪽에는 존재하지 않습니다. 그래서 서비스 워커에서도 같은 설정으로 한 번 더 초기화해야 합니다. 또 `public` 폴더의 파일은 번들링되지 않아 `.env` 값이 들어가지 않기 때문에, 빌드할 때 `.env` 값을 채워 넣어 서비스 워커 파일을 만드는 방식으로 설정값을 넣었습니다. `<버전>`은 package.json의 firebase 버전과 맞춥니다.
    
3. `onBackgroundMessage`로 받아 알림 띄우기
    
    ```jsx
    messaging.onBackgroundMessage((payload) => {
      self.registration.showNotification(/* 제목 */, {
        body: /* 본문 */,
      })
    })
    ```
    
    참고로 서버가 `notification` 필드를 담아 보내면, 백그라운드에서는 FCM SDK가 알림을 알아서 띄웁니다. 이때 `onBackgroundMessage`에서 `showNotification`을 또 부르면 알림이 두 번 뜹니다. 직접 띄우는 건 `data` 메시지로 받을 때만입니다.

4. 서비스 워커 직접 등록하기

    나중에 알게 된 점이 있습니다. `getToken`에 `serviceWorkerRegistration`을 넘기지 않으면, FCM은 사이트 최상위 경로의 `firebase-messaging-sw.js`를 자기 전용 범위로 한 번 더 등록해서 씁니다. 그래서 위에서 직접 등록한 워커는 실제로는 FCM이 쓰지 않았고, 알림이 온 건 파일 이름과 위치가 FCM의 기본 약속과 맞았기 때문입니다. 직접 등록할 거라면 그 등록 결과를 `getToken`에 넘겨 하나로 맞춰야 합니다.
    
    ```jsx
    navigator.serviceWorker.register('/firebase-messaging-sw.js')
    ```
    
    서비스 워커는 앱을 시작할 때가 아니라 로그인 직후 권한을 요청하는 시점에 등록했습니다. 알림은 로그인한 판매자에게만 보내므로, 로그인하지 않은 방문자에게까지 워커를 등록할 이유가 없었습니다.
    

## 로컬에서 테스트하기

서비스 워커와 푸시 API는 **보안 연결(HTTPS)에서만** 동작합니다. 예외는 `localhost`(와 `127.0.0.1`)뿐입니다.

운영 환경은 HTTPS로 서비스되기 때문에, 서비스 워커와 푸시가 운영과 같은 조건에서 어떻게 동작하는지 로컬에서도 확인해 보고 싶었습니다. 그래서 로컬 도메인(`local.○○.co.kr`)용 자체 서명 인증서를 만들고 macOS 키체인에서 신뢰하도록 등록한 뒤, `https`로 띄워 서비스 워커 등록과 백그라운드 알림을 테스트했습니다.

![키체인에서 신뢰하도록 등록한 로컬 도메인 인증서](/images/fcm-web-push/local-https-keychain-cert.png)

Firebase 콘솔에서도 등록한 토큰으로 테스트 메시지를 보내 백그라운드 알림을 확인할 수 있습니다.

![Firebase 콘솔에서 보낸 테스트 메시지 기록](/images/fcm-web-push/fcm-console-test-message.png)

## 알림 클릭 처리

알림을 누르면 내용에 맞는 화면이 열리도록 했습니다. 결제·정산 알림은 결제 완료 화면으로, 요금제 변경 알림은 요금제 화면으로 이동합니다.

공식 문서 주의사항: `notificationclick` 이벤트는 **FCM을 불러오기 전에** 등록해야 FCM이 덮어쓰지 않습니다.

## 실제로 보낸 알림

| 알림 | 언제 | 내용 |
|---|---|---|
| 요금제 변경 | 판매자가 구독 요금제를 바꿨을 때 | 결제 주기 중간에 바꾸면 다음 정기 결제부터 새 요금제가 적용된다는 안내 |
| 정산 | 정해 둔 정산일 | 결제·정산이 끝나고 세금계산서가 발행됐다는 안내 |

알림은 서버에서 보냅니다. 서버가 해당 판매자의 DB에 저장된 토큰으로 FCM에 요청하면, 판매자가 화면을 보고 있을 때는 상단 바 알림 아이콘에, 탭이 뒤에 있거나 닫혀 있을 때는 브라우저 알림으로 도착합니다.

## 다시 한다면

- 포그라운드와 백그라운드에서 같은 자리의 값을 읽기. 참고한 글을 그대로 따라 포그라운드는 `payload.notification.title`, 백그라운드는 `payload.title`을 읽었는데, 서버가 보내는 메시지는 하나이므로 형식을 하나로 정하고 양쪽이 같은 필드를 읽어야 합니다.
- 직접 등록한 서비스 워커를 `getToken`의 `serviceWorkerRegistration` 옵션으로 넘기기. 넘기지 않아 FCM이 같은 파일을 따로 한 번 더 등록하는 중복을 없앱니다.
- 브라우저 권한 팝업을 바로 띄우지 않고, 먼저 화면 안 배너로 묻기. 로그인 직후 "정산·요금제 알림을 받으시겠어요? [받기] [나중에]"를 보여 주고, [받기]를 눌렀을 때만 브라우저 권한을 요청합니다. 브라우저 권한은 한 번 거절되면 사이트가 다시 물을 수 없지만, 화면 안 배너는 [나중에]를 눌러도 다음에 다시 보여 줄 수 있습니다. Safari·Firefox처럼 사용자 동작 없이 권한 요청을 막는 브라우저에서도 동작합니다.
- 토큰을 브라우저별로 여러 개 저장하고 상태를 관리하기. 판매자가 여러 브라우저를 쓰면 모두 받을 수 있게 하고, 토큰이 바뀌면 갱신하고, 로그아웃하거나 FCM이 유효하지 않은 토큰이라고 응답하면 지웁니다.

## 마치며

이번 편에서는 FCM 메시지를 화면을 보고 있을 때(포그라운드)와 아닐 때(백그라운드)로 나눠 처리했습니다. 두 경로가 나뉘는 이유도, 서비스 워커에서 Firebase를 다시 초기화하고 `.env` 값을 빌드할 때 채워 넣어야 했던 이유도 결국 하나였습니다. 서비스 워커는 페이지와 따로 사는 실행 환경이라는 점입니다.

공식 예제가 그대로 동작하지 않아 한참 헤맸지만, 그 덕분에 서비스 워커가 어떻게 동작하는지 제대로 이해하게 됐습니다. 지금 다시 만든다면 권한 요청 방식과 토큰 저장 구조부터 바꾸겠습니다.

이 시리즈는 여기까지 두 편으로 마칩니다.

## 참고

- [Firebase 공식 문서 - 웹에서 메시지 수신](https://firebase.google.com/docs/cloud-messaging/web/receive-messages)
- [Firebase 공식 문서 - 웹 시작하기](https://firebase.google.com/docs/cloud-messaging/web/get-started)
- [웹 푸시알림 적용하기(with.FCM)](https://velog.io/@sang-mini/%EC%9B%B9-%ED%91%B8%EC%8B%9C%EC%95%8C%EB%A6%BC-%EC%A0%81%EC%9A%A9%ED%95%98%EA%B8%B0with.FCM)
