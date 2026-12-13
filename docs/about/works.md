---
layout: home
title: Works
showComment: false
markdownStyles: false
projects: true # the Works cards, from .vitepress/config/projects.ts

# Newest first. A job without `end` is the current one. Add `url` to link the company name.
experience:
  - role: Senior Software Engineer
    company: Shortform
    location: Remote, California, US
    start: Jan 2022
    highlights:
      - Build MCP servers and Claude integrations that the engineering and content teams use every day.
      - Built the AI browser extension that summarizes web pages, with a TypeScript frontend and a Python backend on the OpenAI and Claude APIs.
      - Work on the core platform in Vue.js, TypeScript, Python and AWS, and run zero-downtime PostgreSQL and MySQL upgrades with RDS blue-green deployments.
      - Mentor junior developers through code reviews and technical specifications.

  - role: Senior Software Engineer (Contract)
    company: Paystack & Federal Airport Authority of Nigeria
    location: Remote, Lagos, Nigeria
    start: Feb 2025
    end: Feb 2026
    highlights:
      - Led the design and build of FAAN GoCashless, the cashless payment platform for Nigerian airports, covering checkout, bookings and POS terminals.
      - Built the Node.js and Express backend, and the user and admin web apps in React and Vite.
      - Set up CI/CD with GitHub Actions and Docker to deploy to AWS Elastic Beanstalk, and wrote the reliability plan with go/no-go checks for each deployment.

  - role: Lead Software Engineer
    company: CleanMeter
    location: Remote, Fredericton, Canada
    start: Oct 2022
    end: Jul 2023
    highlights:
      - Led the engineering team, with ownership of architecture decisions, code reviews, hiring input and technical direction.
      - Designed the event-driven microservices on Google Cloud in TypeScript and Node.js.
      - Built tools in Rust and TypeScript that generate client libraries from Protobuf schemas, so every service uses the same API types.

  - role: Senior Software Engineer
    company: Rhics Technology
    location: Remote, London, UK
    start: Nov 2019
    end: Mar 2022
    highlights:
      - Built Android and iOS apps in React Native and Flutter, and web apps in React and Vue.
      - Packaged apps with Docker, built serverless setups that other projects reuse, and wrote unit and end-to-end tests with Jest, Mocha and Cypress.
      - Mentored junior developers, and assigned, reviewed and tested their feature work.

  - role: Senior Software Engineer (Contract)
    company: Hinge Systems
    location: Remote
    start: Jun 2020
    end: Feb 2021
    highlights:
      - Built React Native apps for real-time IoT utility monitoring, with a Ruby on Rails backend that talks to the hardware over WebSockets.
      - Built Node.js and Flask servers with GraphQL, Firebase and Google Maps, and led a team of 3 developers.

  - role: Project Lead / Software Engineer
    company: Rainbow Hub
    location: Akure, Nigeria
    start: May 2017
    end: Nov 2019
    highlights:
      - Led client consulting, project scoping and delivery for enterprise clients, and supervised developers and interns.
      - Built web servers and reusable microservices in Ruby on Rails.
---

<HomeSectionHeader title="Experience" subtitle="Where I Have Worked.">
  <ExperienceTimeline :jobs="$frontmatter.experience" />
</HomeSectionHeader>
