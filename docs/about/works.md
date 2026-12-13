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
    role: Senior Software Engineer
    location: California, US
    remote: true
    start: Jan 2022
    summary: I work with the core and growth teams on features, products and internal tools for readers and writers.
    highlights:
      - Build MCP servers and Claude integrations that the engineering and content teams use every day.
      - Built the AI browser extension that summarizes web pages, with a TypeScript frontend and a Python backend on the OpenAI and Claude APIs.
      - Run zero-downtime PostgreSQL and MySQL upgrades with RDS blue-green deployments.
      - Mentor junior developers through code reviews and technical specifications.
    stack: [Vue, TypeScript, Python, AWS, PostgreSQL, MySQL, Claude, MCP]

  - company: CleanMeter
    role: Lead Software Engineer
    location: Fredericton, Canada
    remote: true
    start: Oct 2022
    end: Jul 2023
    summary: I led the engineering team and owned the architecture and technical direction of every app.
    highlights:
      - Led architecture decisions, code reviews and hiring input.
      - Designed the event-driven microservices on Google Cloud in TypeScript and Node.js.
      - Built tools in Rust and TypeScript that generate client libraries from Protobuf schemas, so every service uses the same API types.
    stack: [TypeScript, Node.js, Rust, Protobuf, Google Cloud]

  - company: Rhics Technology
    url: https://rhics.io/about
    role: Senior Software Engineer
    location: London, UK
    remote: true
    start: Nov 2019
    end: Mar 2022
    summary: I built mobile and web apps for clients, and mentored the junior developers on the team.
    highlights:
      - Built Android and iOS apps in React Native and Flutter, and web apps in React and Vue.
      - Packaged apps with Docker and built serverless setups that other projects reuse.
      - Wrote unit and end-to-end tests with Jest, Mocha and Cypress.
    stack: [React Native, Flutter, React, Vue, Docker, Serverless, Cypress]

  - company: Rainbow Hub
    url: https://www.rainbowhub.studio/
    role: Project Lead / Software Engineer
    location: Akure, Nigeria
    start: May 2017
    end: Nov 2019
    summary: I led client projects from scoping to delivery, and supervised developers and interns.
    highlights:
      - Led client consulting, project scoping and delivery for enterprise clients.
      - Built web servers and reusable microservices in Ruby on Rails.
    stack: [Ruby on Rails, Ruby]
---

<HomeSectionHeader title="Experience" subtitle="Where I Have Worked.">
  <ExperienceTimeline :jobs="$frontmatter.experience" />
</HomeSectionHeader>
