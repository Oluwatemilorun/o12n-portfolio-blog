---
layout: home
title: Works
showComment: false
markdownStyles: false
projects: true # the Works cards, from .vitepress/config/projects.ts

# Newest first. A job without `end` is the current one. Add `url` to link the company name, and `remote: true` for a Remote badge.
# `highlights` and `stack` are optional. Each `stack` entry links to its tag on the Tags & Labels page.
experience:
  - company: Shortform
    url: https://shortform.com/about
    role: Fullstack Software Engineer
    location: California, US
    remote: true
    start: Jan 2022
    summary: I worked across the web app, the iOS and Android apps, the blog and marketing sites and internal tools for writers, dealing mostly on growth experiments and the infrastructure behind content and SEO.
    highlights:
      - Built more than a dozen A/B experiments from prototype to wrap-up, across billing, onboarding, user engagement flows and mobile platforms using Mixpanel and GA4 for tracking and analysis.
      - Managed the company's blog and it's infrastructure by making necessary upgrades to WordPress, PHP, and MySQL, and ensuring smooth operation on Elastic Beanstalk and RDS.
      - Fixed recurring 502 and 504 errors by tuning PHP-FPM workers and memory limits, sent server logs to CloudWatch, and wrote a script that upgrades plugins across all sites.
      - Wrote scripts to help fix and manage canonical tags and sitemaps, set which pages search engines index, and ensure appropriate return responses for removed pages.
      - Led the upgrade of the iOS and Android apps while fixing mobile specific bugs and ensuring compatibility with the latest OS versions.
      - Build MCP servers and Claude integrations, and helped set up the team's Claude Code workflow.
    stack: [Vue, TypeScript, Python, Bash, AWS, PostgreSQL, MySQL, Docker, Claude, MCP, PHP, WordPress, Mixpanel, Capacitor, Cordova, Swift, Kotlin, Android, iOS]

  - company: CleanMeter
    role: Lead Software Engineer
    location: Fredericton, Canada
    remote: true
    start: Oct 2022
    end: Jul 2023
    summary: I led the engineering team and owned the architecture and technical direction of every app.
    highlights:
      - Led architecture decisions, code reviews and hiring input, and set up conventional commits, linting and pre-commit checks for the team.
      - Designed the backend as separate admin, partner, user and webhook services on Firebase Cloud Functions, using Express and routing-controllers with shared middleware and error handling.
      - Built role-based access control for employees, partners and customers with Firebase Auth custom claims, blocking functions and Firestore security rules.
      - Built the partner onboarding, customer, device, contract, billing and work order features on Firestore.
      - Integrated Paystack for payments, BoldSign for customer contracts and Microsoft Graph for email, with webhooks for payment and signing events.
      - Set up GitHub Actions pipelines that deploy the backend to separate development and production Firebase projects.
    stack: [TypeScript, Node.js, Express, Firebase, Paystack, GitHub Actions]

  - company: Rhics Technology
    url: https://rhics.io/about
    role: Software Engineer / Team Lead
    location: London, UK
    remote: true
    start: Nov 2019
    end: Mar 2022
    summary: I led a team of 2-5 developers building mobile and web apps for clients, overseeing project delivery and mentoring junior developers.
    highlights:
      - Was the main developer of a fintech app in React Native and TypeScript, building wallets, bank and peer-to-peer transfers, a currency exchange market, and KYC and BVN verification.
      - Integrated card payments with Checkout.com and 3-D Secure, direct debit and biometric login, and upgraded the app to React Native 0.63 and React Navigation 5.
      - Set up development, test and production environments with Android and iOS release builds, and published the app store releases.
      - Built an investment app in Flutter with risk profiling, product recommendations, investment mixes and KYC, and reviewed and merged most of the team's pull requests.
      - Designed a health facility directory API in Node.js, Express and MongoDB, and later moved it and its Nuxt web app to TypeScript and GraphQL.
      - Set up linting, Husky and commitlint, and wrote unit and API tests with Jest, Jasmine and Supertest.
    stack: [React Native, Flutter, Vue, Nuxt, Node.js, GraphQL, MongoDB, Java, Objective-C, .Net, Android, iOS, Python, Flask]

  - company: Rainbow Hub
    url: https://www.rainbowhub.studio/
    role: Software Engineer / Project Lead
    location: Akure, Nigeria
    start: May 2017
    end: Nov 2019
    summary: I founded the company at university to build web and mobile apps for small businesses and local clients from design to deployment and launch. Led a team of five developers training and mentoring them throughout projects.
    highlights:
      - Led client consulting, project scoping and delivery, and was the only engineer on a client's real-money trivia game across its API, mobile app and admin dashboard.
      - Built the game backend in Node.js, Express and MongoDB, with single-player, private and multiplayer modes over Socket.io, live leaderboards, and scheduled games that recover after a server restart.
      - Built wallet funding, saved cards, bank transfers and cashouts with Paystack, secured with OTP checks and JWT auth that blocks two logins at once.
      - Built the Android and iOS app in Vue, Vuex and Cordova, with Firebase Cloud Messaging push notifications and an in-app browser for payments.
      - Built admin tools for bulk CSV question uploads, user management and transaction reports, and deployed the API to Heroku.
      - Moved a training marketplace's public site to Nuxt, and built its course, sign-up and login pages.
      - Built web servers and reusable microservices in Ruby on Rails.
    stack: [Node.js, Express, TypeScript, JavaScript, MongoDB, Socket.io, Vue, Nuxt, Cordova, Paystack, Heroku, Ruby on Rails, Android, iOS, Flutter, Swift, Kotlin, PHP, MySQL, AWS]
---

<HomeSectionHeader title="Experience" subtitle="Where I Have Worked.">
  <ExperienceTimeline :jobs="$frontmatter.experience" />
</HomeSectionHeader>
