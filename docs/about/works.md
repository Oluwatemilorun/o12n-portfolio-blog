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
    url: https://shortform.com/about
    location: Remote, California, US
    start: Jan 2022
    summary: >-
      I build MCP servers and Claude integrations that the engineering and content teams use every day, and I built the AI browser extension that summarizes web pages, with a TypeScript frontend and a Python backend on the OpenAI and Claude APIs. I also work on the core platform in Vue.js, TypeScript, Python and AWS, run zero-downtime PostgreSQL and MySQL upgrades with RDS blue-green deployments, and mentor junior developers through code reviews and technical specifications.

  - role: Lead Software Engineer
    company: CleanMeter
    location: Remote, Fredericton, Canada
    start: Oct 2022
    end: Jul 2023
    summary: >-
      I led the engineering team and owned architecture decisions, code reviews, hiring input and technical direction. I designed the event-driven microservices on Google Cloud in TypeScript and Node.js, and built tools in Rust and TypeScript that generate client libraries from Protobuf schemas, so every service uses the same API types.

  - role: Senior Software Engineer
    company: Rhics Technology
    url: https://rhics.io/about
    location: Remote, London, UK
    start: Nov 2019
    end: Mar 2022
    summary: >-
      I built Android and iOS apps in React Native and Flutter, and web apps in React and Vue. I packaged apps with Docker, built serverless setups that other projects reuse, and wrote unit and end-to-end tests with Jest, Mocha and Cypress. I also mentored junior developers, and assigned, reviewed and tested their feature work.

  - role: Project Lead / Software Engineer
    company: Rainbow Hub
    url: https://www.rainbowhub.studio/
    location: Akure, Nigeria
    start: May 2017
    end: Nov 2019
    summary: >-
      I led client consulting, project scoping and delivery for enterprise clients, and supervised developers and interns. I also built web servers and reusable microservices in Ruby on Rails.
---

<HomeSectionHeader title="Experience" subtitle="Where I Have Worked.">
  <ExperienceTimeline :jobs="$frontmatter.experience" />
</HomeSectionHeader>
