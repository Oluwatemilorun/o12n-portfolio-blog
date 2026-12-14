---
title: "Bringing Internet to a Remote Community in Idanre: My First Network Engineering Gig"
description: "How a Starlink dish and one TP-Link outdoor access point brought internet to a remote solar-powered community in Idanre, and what we cut to fit the budget."
excerpt: "The solar power in a remote Idanre community only switches on after a payment, and the payments need internet that the community did not have. This is how we fixed that with Starlink and one outdoor access point, and why we cut the first network design to fit the budget."
author: Isaac Oluwatemilorun
date: 2026/12/14 17:00
labels:
 - Stories
tags:
 - Networking
 - Starlink
 - TP-Link
 - Wi-Fi
 - Ethernet
 - Router
 - Solar
 - Okra solar
 - Access Point
image: ./assets/hero.webp
imageAlt: "A man on a corrugated iron roof setting up a Starlink dish above a mud-brick wall in Idanre"
---

# Bringing Internet to a Remote Community in Idanre: My First Network Engineering Gig

![A man on a corrugated iron roof setting up a Starlink dish above a mud-brick wall](./assets/hero.webp "Me on the rusty roof, mounting the Starlink dish")

I have been interested in network engineering for a while. I want to move into cybersecurity, and I see networking as the place to start. It is hard to protect a network if you do not understand how traffic moves through it.

So I started learning. I took a networking course (which I have not finished yet), bought hardware to experiment with, and set up a small network in my apartment. At work, I set up and maintained web servers. But all of it was either a home experiment or a small part of a bigger job. I had never designed and built a network for someone else.

## How I Got the Gig

My first real network engineering job was not in an office or a data centre. It was in one of the most remote communities in Idanre, where every home has solar power but there is no cell signal. None of the Nigerian mobile networks or internet providers cover the area.

The community is a small camp in Legbira, Idanre, with about 100 people. My client, the company that runs the camp's solar system, needed engineers based near Idanre, which in practice meant Akure, to design and build a network there. A friend reached out to ask if I knew anyone who could do it.

This was my chance to work on a real project, so I said I would do it myself.

## Paying for Power with No Signal

The community gets its electricity from an [Okra Solar mesh grid](https://www.okrasolar.com/what-is-a-mesh-grid). Instead of coming from one large power plant, the power is generated and stored across the community and mostly used where it is made. At the camp, each home has its own solar panels, battery and inverter, and the homes are wired together so they can share power.

::: side-by-side
![An Okra inverter mounted on a mud wall, with a plug and cables connected to it](./assets/okra-inverter.webp "An Okra inverter in one of the homes")

Each household pays for its power in advance. When a household's credit runs out, its inverter switches off until the household pays again.

Paying is the hard part. There is no phone signal at the camp, so when the credit runs out, someone has to travel to a town far away, where the mobile network is a little better, to make the payment.
:::

The grid also has its own network, [OkraNet](https://www.okrasolar.com/okranet). The Okra devices in each home form a wireless mesh, and the Okra beacon sends the data from that mesh to Okra's servers for billing and monitoring.

::: side-by-side
![An Okra beacon with three antennas mounted near the top of a metal pole](./assets/okra-beacon-mounted.webp "The Okra beacon on its pole")

The beacon can use a SIM card or a satellite connection. With no mobile network in the area, a SIM card was not an option.

So the beacon needed a satellite connection, and the people paying for power needed a connection they could use without leaving the camp. One internet connection could fix both.
:::

## Sharing One Starlink Connection with the Community

Satellite internet was the only choice, and the client chose Starlink.

A Starlink subscription costs about ₦57,000 a month, which is a lot to pay just to keep one beacon online. So the client proposed sharing the connection with the community. Starlink would serve far more than the beacon, and the people using it could help pay for the subscription. We estimated that 50 to 70 of the 100 people in the community would want to get online.

My design kept the payment system and the community network separate, with a gateway router deciding who gets online.

```mermaid
flowchart TB
    dish["Starlink dish"] --> starlink["Starlink router"]
    starlink -- Ethernet --> beacon["Okra beacon<br/>(solar payments)"]
    starlink -- Ethernet --> gateway["Gateway router with PoE ports<br/>TP-Link ER7212PC or ER706WP-4G<br/>(user logins)"]
    gateway -- "Ethernet + power" --> ap1["Outdoor access point 1"]
    gateway -- "Ethernet + power" --> ap2["Outdoor access point 2"]
    ap1 -. Wi-Fi .-> users["Community users<br/>(username & password)"]
    ap2 -. Wi-Fi .-> users
```

1. **The Okra beacon connects to the Starlink router.** It would not depend on the gateway router or the access points, so a fault on the community side could not stop the beacon.
2. **A gateway router would handle logins.** Each person would get their own username and password. That way we could see who uses the network, cut off unpaid accounts and share the Starlink cost fairly.
3. **The gateway router would power the access points.** Its PoE (Power over Ethernet) ports send power down the same cable as the data, so we would not need a separate power line to each access point.
4. **Two outdoor access points.** Two units placed apart would reach more homes than one.

I suggested two TP-Link Omada routers for the gateway. Both have PoE+ ports and a hotspot login page that supports a local account for each user:

- **[ER7212PC](https://www.omadanetworks.com/us/business-networking/omada-router-integrated-router/er7212pc/).** This was my first choice. It combines a router, an 8-port PoE+ switch and an Omada controller in one box, so we could manage the access points without a separate device.
- **[ER706WP-4G](https://www.omadanetworks.com/us/business-networking/omada-router-4g-wifi-router/er706wp-4g/).** This is a cheaper alternative with 4 PoE+ ports, which is enough for two access points. Its 4G modem would go unused at the camp.

For the access points, the client already had one [TP-Link EAP225-Outdoor](https://www.omadanetworks.com/us/business-networking/omada-wifi-outdoor/eap225-outdoor/). The EAP225-Outdoor is weatherproof, works with the Omada routers and gets its power through its Ethernet cable, so it suited the setup. I suggested adding a second one to give the community better coverage.

On paper, this design was easy to extend: a third access point would only need another cable from the gateway router.

## Cutting the Design to Fit the Budget

Then the client priced it. On top of the Starlink kit and subscription, the gateway router and the second access point added a lot:

| Item | Price on Jumia (December 2026) |
|---|---|
| TP-Link ER7212PC | ₦310,000 to ₦400,000 |
| [Second TP-Link EAP225-Outdoor](https://www.jumia.com.ng/slp/tp-link-eap225/) | ₦134,000 to ₦165,000 |
| **Extra cost of the first design** | **₦444,000 to ₦565,000** |

The client asked for something cheaper that still kept the beacon online and gave the community internet. So I cut the design down to what it needed to work:

- **No gateway router.** The access point connects to the Starlink router directly.
- **One access point instead of two.** A single outdoor access point covers the community.
- **One shared Wi-Fi password.** Everyone uses the same password instead of their own login.

The final setup is the Starlink kit, one access point and two Ethernet cables:

- **Starlink Standard kit (Gen3 router, v4 dish).** The Gen3 router has two Ethernet ports: one for the Okra beacon and one for the community Wi-Fi.
- **TP-Link EAP225-Outdoor.** This is a weatherproof Wi-Fi access point. It comes with a PoE adapter that powers it through its Ethernet cable.
- **A short Cat6 cable** from the Starlink router to the PoE adapter.
- **A 45 m Starlink Ethernet cable** from the PoE adapter indoors to the access point outside. The client had already bought this with the Starlink kit.

```mermaid
flowchart TB
    dish["Starlink dish (v4)"] --> starlink["Starlink Gen3 router"]
    starlink -- "Ethernet port 1" --> beacon["Okra beacon<br/>(solar payments)"]
    starlink -- "Ethernet port 2" --> poe["PoE adapter<br/>(comes with the EAP225-Outdoor)"]
    power(["Power socket"]) --> poe
    poe -- "45 m Starlink Ethernet cable<br/>(data + power)" --> ap["TP-Link EAP225-Outdoor<br/>(mounted outside)"]
    ap -. Wi-Fi .-> users["Community users<br/>(one shared password)"]
```

::: side-by-side
![A small white PoE adapter with two Ethernet ports labelled PoE and LAN](./assets/eap225-poe-adapter.webp "The PoE adapter that comes with the EAP225-Outdoor (image: TP-Link)")

The PoE adapter plugs into a power socket and has two ports. The short Cat6 cable goes from the Starlink router to the adapter's LAN port. The Starlink Ethernet cable goes from the adapter's PoE port to the access point and carries both data and power. The access point only needs one cable, even when it is mounted high up and far from a socket.
:::

The Okra beacon has its own port on the Starlink router in both designs. Everything that changed is on the community side.

## What the Cheaper Setup Cannot Do

The new setup works, but it has limits.

::: side-by-side
**No login for each person.** On its own, the EAP225-Outdoor cannot store a list of usernames and passwords. To give each person their own login, it needs an external authentication server, and the gateway router's login page would have done that job. With one shared password, we cannot cut off one person who has not paid without changing the password for everyone. Once the password spreads, anyone who has it can connect, which makes it hard to collect money from users.

![A white TP-Link outdoor access point with antennas and a mounting bracket](./assets/eap225-outdoor.webp "The TP-Link EAP225-Outdoor access point (image: TP-Link)")
:::

**Everyone shares the same bandwidth.** All users share one Starlink connection through one access point. When a few people stream videos or download large files, the connection slows down for everyone else.

**Coverage is limited.** One access point can only reach so far, so homes at the edge of the camp get a weaker signal.

**The beacon shares the network.** The beacon is on just another port of the Starlink router. It does not depend on the access point, but it is on the same network as every Wi-Fi user and shares the same connection. Its payment data is small, so a slow connection affects it less. But anyone with the Wi-Fi password can reach the beacon.

## Getting to Legbira and Installing the Network

### The trip to Idanre

I had never been to Idanre before. The town is known for its hills and historical sites, and people go there to hike. It is 30 to 45 minutes' drive from Akure, on a road that is mostly paved with a few rough patches.

Idanre was only the first part of the journey. The camp is further out, in Legbira, and I did not know the way. So I arranged for a contact person from the camp to meet me at the roundabout on Commissioner Road, where you enter Idanre, and guide me the rest of the way.

I wanted to make a day of it: finish the installation, hike the hills, and have drinks with the locals before heading back. I told two friends, Matthew and Feranmi, about the plan and asked if they wanted to come. They agreed.

On the day, I packed the equipment and the things we needed for the hike: ice in a flask, bottles of water and snacks. Then I picked up my friends and we set off.

![A selfie of three men in front of a mud wall, one of them sitting on a bench](./assets/isaac-matthew-feranmi.webp "L-R Isaac, Matthew and Feranmi")

I am glad they came, because they were a big help with the installation. They may still feel I used the hike and the drinks as bait to get them to work.

### The road to the camp

Things did not go as planned. When we got to the roundabout, we could not reach the contact person, because there was no mobile network where they were. I should have guessed that, since it was the reason for the whole project. I called the client instead, and they got someone from another camp to meet us. After a delay, our new guide arrived and got in the car to show us the way.

The road to the camp was rough, with tall crops on both sides, and it felt like it would never end. About five minutes in, our phones lost signal completely. Eventually we reached a point where the car could not go any further. We parked at another camp, and our guide took the equipment the rest of the way on a motorbike.

### Mounting the dish and access point

The houses at the camp are built of mud, with corrugated iron roofs that were already rusty and weak.

::: side-by-side
We laid out the hardware first and checked that everything was there. Then came the part I was dreading. The dish had to go on the roof of one of the taller buildings, and the only way up was a ladder made of bamboo. I got over my fear, climbed up onto the rusty roof and mounted the dish where it had a clear view of the sky. The Starlink app showed no obstructions. That is me on the roof in the photo at the top of this post.

![The Starlink dish, a coil of cable and the access point box laid out on the ground before installation](./assets/setup-gadgets.webp "The Starlink dish, the Starlink Ethernet cable and the access point in its box")
:::

We ran the dish's cable down to the Starlink router indoors and plugged the Okra beacon into one of the router's Ethernet ports. Then we ran the Starlink Ethernet cable from the PoE adapter by the router to the access point outside. I mounted the access point about 6 m up a concrete pole that was already standing, where it had a clear line of sight to the homes around it.

Once we activated Starlink, the network came up and the beacon came online. Before we left, five devices had joined the Wi-Fi and used about 3 GB of data between them. After we left, the contact person at the camp tested a real payment for power over the new connection. For the first time, people could pay for their power without leaving the camp.

We finished too late to climb the hills. My friends did the work and never got the hike.

## What This First Gig Taught Me

The best design is the one the client can afford to build. My first plan was technically sound, but the client could pay for the second one, and the second one works.

Check the price of every part, not only the big ones. We used the 45 m Starlink Ethernet cable, which costs around ₦190,000. Any shielded outdoor Cat6 cable with standard RJ45 connectors would have done the same job for around ₦25,000 to ₦35,000. The difference is about the price of a second EAP225-Outdoor.

We can still build the original plan. The next upgrades are the gateway router, the second access point and individual logins. Those would fix the password and beacon problems, improve coverage, ease the bandwidth problem, and let the client charge each user for the Wi-Fi.

Giving the beacon its own port is not the same as giving it its own network. With a gateway router, I could put the beacon on its own network, away from the people using the Wi-Fi. I warned the client about this, so this lesson is as much for them as for me.

I need to take my network engineering career seriously, finish my course and experiment more. I had so much fun planning and implementing this and would love to accept more network engineering gigs.

Until the next one, happy networking!
