---
layout: home

hero:
  name: effector-refactory
  text: Reusable Effector factories
  tagline: Headless state patterns you re-create in every app — disclosure, counter, ref store and more. Plain functions, zero ceremony, SSR-safe.
  image:
    src: /logo.svg
    alt: effector-refactory
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: API
      link: /api/disclosure
    - theme: alt
      text: GitHub
      link: https://github.com/Olovyannikov/effector-refactory

features:
  - title: Zero ceremony
    details: Factories are plain functions — createDisclosure(), no invoke() to call by hand. The effector compiler plugin wires unique sids for you.
  - title: '@@unitShape built in'
    details: Every factory works with useUnit(instance) in React, Vue and Solid out of the box — no manual destructuring of stores and events.
  - title: SSR-safe
    details: Register the package in the plugin's factories list and every instance gets stable, unique sids across fork() and hydration.
  - title: Stays in its lane
    details: Headless state only. Operators go to patronum, browser APIs to @withease/web-api, fetching to farfetched — no duplication.
---
