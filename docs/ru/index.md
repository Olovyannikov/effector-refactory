---
layout: home

hero:
  name: effector-refactory
  text: Переиспользуемые фабрики Effector
  tagline: Headless-паттерны состояния, которые вы пишете заново в каждом проекте — disclosure, counter, ref store и не только. Обычные функции, никакой церемонии, SSR-safe.
  image:
    src: /logo.svg
    alt: effector-refactory
  actions:
    - theme: brand
      text: Начать
      link: /ru/guide/getting-started
    - theme: alt
      text: API
      link: /ru/api/disclosure
    - theme: alt
      text: GitHub
      link: https://github.com/Olovyannikov/effector-refactory

features:
  - title: Никакой церемонии
    details: Фабрики — обычные функции createDisclosure(), invoke() руками звать не нужно. Уникальные sid проставляет compiler-плагин effector.
  - title: '@@unitShape из коробки'
    details: Каждая фабрика работает с useUnit(instance) в React, Vue и Solid — без ручного разбора сторов и событий.
  - title: SSR-safe
    details: Добавьте пакет в список factories плагина — и каждый инстанс получит стабильные уникальные sid при fork() и гидрации.
  - title: Не лезет на чужую территорию
    details: Только headless-состояние. Операторы — в patronum, браузерные API — в @withease/web-api, фетчинг — в farfetched.
---
