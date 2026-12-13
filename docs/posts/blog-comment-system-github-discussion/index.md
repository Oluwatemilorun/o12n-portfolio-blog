---
title: "Building a Blog Comment System with GitHub Discussions and Gitalk"
description: "Add a free, self-owned comment section to any static site with Gitalk v2, GitHub Discussions and a small Cloudflare Worker. Plain HTML, CSS and JS."
excerpt: "I wanted comments on my static blog without running a backend or handing them to Disqus. This is the setup I ended up with: GitHub Discussions stores the comments, Gitalk shows them, and a small Cloudflare Worker keeps the secrets."
isOriginal: true
author: Isaac Oluwatemilorun
date: 2026/12/13 03:00
categories:
 - Tutorials
tags:
 - GitHub
 - Gitalk
 - JavaScript
 - Cloudflare
 - Vue
 - VitePress
 - GitHub App
 - Cloudflare Workers
 - Static Sites
image: ./assets/hero.webp
imageAlt: "Diagram of the comment flow: your page, a Cloudflare Worker proxy that holds the secrets, and GitHub Discussions with one thread per post"
---

# Building a Blog Comment System with GitHub Discussions and Gitalk

![Diagram of the comment flow: your page, a Cloudflare Worker proxy that holds the secrets, and GitHub Discussions with one thread per post](./assets/hero.webp)

I wanted to include a comment section on my static blog. A comment box looks like the smallest part of a blog, but it needs most of what a full web app needs. You need somewhere to store the comments, and a static site has no database. You need to know who wrote each comment, which means sign-in, sessions, and a server to hold the secrets you cannot put in the page. You need to link each thread to its post and keep that link working when you rename the post. You also have to clean up what readers type. Comments are Markdown or HTML written by strangers, and if you show them as-is, anyone can run a script on your page. Then come spam, moderation, replies, and some way to find out that someone left a comment at all.

That leaves two usual options, and I wanted neither. I could build and maintain my own backend for storing comments, which means building everything in that list and running a server for a site that otherwise does not need one. Or I could rely on a third-party service like Disqus. It handles all of that, but it keeps the comments in its own database, and its free plan shows ads on your page.

Since my blog already lives on GitHub as an open repository with each post as a Markdown file, I felt I could leverage a part of GitHub to manage comments. My initial thought was to use GitHub issues — with each post opening a GitHub issue. However, in the course of my research, I discovered the [Gitalk](https://github.com/gitalk/gitalk) package, which provides a comment widget that integrates with GitHub Discussions instead. GitHub Discussions covers most of the list above. The discussions are stored in my own repository. Readers sign in with GitHub, and most of my readers are developers who already have an account. GitHub turns the Markdown into safe HTML, and I get threads, reactions, notifications and moderation tools without writing any of them. Yesss!

This guide walks through the setup I now run on this site. Every post gets a GitHub Discussion, readers sign in with GitHub to comment, and the widget is Gitalk talking to a tiny proxy on Cloudflare Workers.

Nothing here depends on a framework. If your site is plain HTML, CSS and JavaScript, you can follow it line for line. I use VitePress, and I cover that at the end, but it is the same widget underneath.

> **Key Takeaways**
>
> - Gitalk stores each post's comments in a GitHub Discussion by default, so your comments are in your own repository, not a third-party database.
> - Gitalk uses a small proxy, deployed separately, to keep your secrets off the page and to give signed-out readers a much higher read limit than GitHub allows them directly.
> - The proxy is deployed to Cloudflare Workers with one `npx` command. The free Workers plan covers 100,000 requests a day.
> - You use a **GitHub App** (not an OAuth App) with permissions to read and write Discussions. It is installed on the comments repository, where it reads and posts comments for your readers.

## What you are building

There are four moving parts, and it helps to see them before touching any settings:

```mermaid
flowchart LR
  W["Widget<br/>(reader's browser)"] --> P["Proxy<br/>(Cloudflare Worker)"]
  subgraph GitHub
    A["GitHub App"] --> R["Public repository<br/>(comments DB)"]
  end
  P --> A
```

1. **The widget**: one script and one stylesheet on your page.
2. **A proxy** that does the parts a browser must not do: exchanging the sign-in code for a token (which needs the client secret) and minting tokens from the GitHub App's private key.
3. **A GitHub App** that is allowed to read and write Discussions in your comments repository, and nothing else.
4. **A public GitHub repository** with Discussions turned on. Each post maps to one discussion, and each comment is a reply in it.

The proxy does two jobs. First, it holds the client secret and the GitHub App's private key, so neither ever appears in your page. Second, it handles reads for readers who are not signed in. Without the proxy, each reader's browser would call GitHub directly and get the [unauthenticated limit of 60 requests per hour](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) for their IP address. Through the proxy, those reads use your GitHub App's [installation token](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-as-a-github-app-installation), which the [v2 release notes](https://github.com/gitalk/gitalk/releases/tag/v2.0.0-beta.2) put at 5,000 anonymous reads per hour. All your readers share that limit, which is far more than a personal blog uses.

### Discussions or Issues?

Gitalk can store threads as Discussions or as Issues. Here is how they compare for comments:

| | Discussions | Issues |
|---|---|---|
| Usage | Conversations: [threaded replies, reactions, categories](https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/about-discussions) | Tracking work: bugs and tasks |
| Replies | Nested one level, so readers can answer each other | One flat list |
| Organisation | A dedicated "Blog comments" category | Labels, mixed in with real issues |
| Lookup | Discussion number, or a title that matches the page | A label containing the page ID |
| Moderation | [Lock, pin, hide comments, mark answers](https://docs.github.com/en/discussions/managing-discussions-for-your-community/moderating-discussions) | Lock, close, hide comments |
| Setup | Turn Discussions on and create a category | Works on any repo |

I went with Discussions: readers can reply to each other, and comments stay in their own category instead of mixing with real issues.

## Prerequisites

Before you start, make sure you have:

- **A GitHub account** that can change the settings of a public repository. The comments are stored there, either in your site's own repo or in a separate one.
- **A free [Cloudflare account](https://dash.cloudflare.com/sign-up)**. The proxy runs on Cloudflare Workers.
- **[Node.js](https://nodejs.org/)** on your machine, with `npx`. The deploy script runs through `npx`.
- **`openssl`** in your terminal, to generate a session key. macOS and Linux include it. On Windows, Git Bash includes it.
- **A site where you can add a script and a stylesheet** to your post pages. Any static site works.

## Step 1: Create the GitHub App

Gitalk (v2) uses a [GitHub App](https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/deciding-when-to-build-a-github-app), not a classic OAuth App. A GitHub App can be limited to a single permission on the repositories you choose, which is exactly what a comment widget should have.

A GitHub App belongs to an account, not a repository, so create it from **your account settings**: [github.com/settings/apps](https://github.com/settings/apps) → **New GitHub App**.

::: info
If the comments repository belongs to an organisation, create the GitHub App under that organisation instead. A GitHub App can only be installed on repositories owned by the account it was created under.
:::

Fill in the form:

- **GitHub App name**: anything, for example "My Blog Comments". GitHub turns it into a slug (`my-blog-comments`) that you need in step 3.
- **Homepage URL**: your site.
- **Redirect URI**: leave it **empty for now**. It points at the proxy, which does not exist yet.
- **Webhook**: untick **Active**. Gitalk does not use webhooks.

    ![The Webhook section of the GitHub App form, with the Active checkbox unticked](./assets/github-app-setup-01.webp)

- **Repository permissions → Discussions**: **Read and write**. Open the **Repository permissions** section to find it. Leave everything else at **No access** (Metadata: Read-only is added automatically).

    ![The Discussions permission with its access menu open and Read and write selected](./assets/github-app-setup-03.webp)

- **Where can this GitHub App be installed?**: **Only on this account**. Only your own comments repository needs it.

Click **Create GitHub App**. GitHub opens the new app's **General** settings page. The **App ID** and **Client ID** at the top of this page go into the proxy's `.env` file in step 2.

![The GitHub App's General page, showing the App ID and Client ID under About](./assets/github-app-setup-07.webp)

### Generate the client secret and private key

The proxy needs two secrets from the app. GitHub does not create either one for you, so generate them now. Open **Credentials** in the app's sidebar. The page has a tab for each secret.

- **Client secret**: on the **Client secrets** tab, click **New secret**. The proxy uses it to swap a reader's sign-in code for a token. GitHub shows the secret only once, so copy it straight away. If you lose it, generate a new one and delete the old one.

    ![The app's Credentials page on the Client secrets tab, with the New secret button highlighted](./assets/github-app-setup-06.webp)

- **Private key**: on the **Key pairs** tab, click **New key**. Your browser downloads a `.pem` file. The proxy signs requests with it to get the installation token that serves signed-out readers. GitHub keeps only the public half, so this file is the only copy.

    ![The app's Credentials page on the Key pairs tab, with the New key button highlighted](./assets/github-app-setup-05.webp)

## Step 2: Deploy the proxy to Cloudflare Workers

The Gitalk project ships a deploy script that bundles the proxy and pushes it to Cloudflare Workers (or Tencent CloudBase). The [free Workers plan](https://developers.cloudflare.com/workers/platform/pricing/) allows 100,000 requests per day, which is plenty for a personal blog.

### Create a Cloudflare API token

In the Cloudflare dashboard, open **User settings → API credentials → API tokens** and create a token ([Cloudflare's guide](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)). Fill in the **Create token** form:

- **Token name**: anything, for example "Blog comments proxy".
- **Policies**: set the account policy to **Include** → your account.
- **Permissions**: type `worker` in the search box to shorten the list, then tick **Read** and **Edit** on **Workers Scripts**. Leave everything else unticked.

    ![Cloudflare's Create token form: API tokens in the sidebar, the account policy set to Include your account, and "worker" typed in the permission search box](./assets/cloudflare-worker-01.webp)

- **Token expiration**: your choice. Only the deploy script uses this token, not the running proxy, so an expired token just means creating a new one before your next deploy.

    ![The permission list with Read and Edit ticked for Workers Scripts, and the Token expiration options highlighted](./assets/cloudflare-worker-00.webp)

### Prepare the proxy's `.env` file

The deploy script reads every setting from one `.env` file. Make a folder **outside your site's repository** for it, for example `~/gitalk-proxy/`, because the file holds your private key.

Generate a session key, which the proxy uses to encrypt readers' sign-in sessions:

```bash
openssl rand -hex 32
```

Then create `~/gitalk-proxy/.env`:

```dotenv
# App ID and Client ID are at the top of your GitHub App's General page
GITHUB_APP_ID=123456
GITHUB_CLIENT_ID=Iv23li...
GITHUB_CLIENT_SECRET=...
GITHUB_APP_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----
...paste the whole .pem file here, newlines included...
-----END RSA PRIVATE KEY-----"
SESSION_ENCRYPTION_KEY=<the output of openssl above>

GITALK_ALLOWED_ORIGINS=https://your-site.com,http://localhost:5173

CLOUDFLARE_API_TOKEN=...
```

::: info
`GITALK_ALLOWED_ORIGINS` is the list of **sites** allowed to call the proxy. Use just the bare origins, comma-separated, no path, no trailing slash. If your site is served from both `www` and the bare domain, list both.
:::

### Run the deploy script

```bash
cd ~/gitalk-proxy
npx github:gitalk/deploy -c .env -t cloudflare -n   # dry run: prints the plan, changes nothing
npx github:gitalk/deploy -c .env -t cloudflare      # the real deploy
```

The script checks the `.env` before it touches the network and names anything missing. On success it prints the proxy's address, `https://gitalk-proxy.<your-subdomain>.workers.dev`.

Test the proxy to make sure it is working:

```bash
curl https://gitalk-proxy.<your-subdomain>.workers.dev/
# {"ok":true,"service":"gitalk-proxy"}
```

#### If the deploy fails with "register a workers.dev subdomain"

This is the error I hit first:

```text
▲ [WARNING] You need to register a workers.dev subdomain before publishing to workers.dev
✘ [ERROR] You can either deploy your worker to one or more routes by specifying them
  in your wrangler.toml file, or register a workers.dev subdomain here: ...
```

It reads as if you need to point the script at a particular worker. You don't, and you can't: the script always creates or updates its own worker named `gitalk-proxy`. The error means your Cloudflare account has never picked a `workers.dev` subdomain. Go to **Workers & Pages** in the dashboard. In the right-hand panel, under **Account details**, click the pencil next to **Subdomain** and choose one ([Cloudflare's docs](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)). Give it a minute to activate, then run the deploy again.

![The Account details box in the Workers & Pages panel, with the Subdomain row and its edit pencil](./assets/cloudflare-worker-03.webp)

### Set the redirect URI

Now that the proxy has an address, go back to the GitHub App's **General** settings page. Under **Identifying and authorizing users**, set **Redirect URI** to:

```text
https://gitalk-proxy.<your-subdomain>.workers.dev/oauth/callback
```

::: warning
Do not add a trailing slash. If the URI does not match exactly, or you skip this step, readers get `redirect_uri_mismatch` when they click **Login with GitHub**.
:::

![The Identifying and authorizing users section of the GitHub App settings, with the Redirect URI set to the proxy's /oauth/callback address](./assets/github-redirect-url-setup.webp)

The change applies immediately. You do not need to redeploy the proxy.

## Step 3: Prepare the repository and install the GitHub App

Pick the repository that will hold the comments. It can be your site's own repo or a separate `blog-comments` repo. It has to be **public**: the proxy only serves anonymous reads from public repositories.

1. **Turn on Discussions**: open the repository's **Settings → General**, scroll down to **Features**, and tick **Discussions**.

   ![The repository's Settings tab with General selected in the sidebar](./assets/github-discussions-00.webp)

   ![The Features list with the Discussions checkbox ticked](./assets/github-discussions-01.webp)

2. **Create a category for comments**: open the **Discussions** tab, click the pencil next to **Categories**, then **New category** ([GitHub's guide](https://docs.github.com/en/discussions/managing-discussions-for-your-community/managing-categories-for-discussions)).

   ![The Manage discussion categories page under the Discussions tab, with the New category button highlighted](./assets/github-discussions-02.webp)

   I named mine "Blog comments" and chose the **Announcement** format. In an Announcement category only maintainers can start a discussion, but anyone can reply, which is exactly the shape of a comment section.

   ![The new category form with the name Blog comments and the Announcement format selected](./assets/github-discussions-03.webp)

3. **Install the GitHub App on the repository**: open `https://github.com/apps/<your-app-slug>/installations/new`, choose **Only select repositories**, tick the comments repo, and click **Install**.

    ::: warning
    Creating a GitHub App does not install it anywhere. Without the installation the proxy cannot get a token for your repository. It answers anonymous reads with a 503 and logs `no installation found for this app`.
    :::

## Step 4: Add the widget to your page

On a plain HTML site this is one stylesheet, one container and one script. Load both files from jsDelivr, pinned to an exact version:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@aifire/gitalk@2.0.0-beta.2/dist/gitalk.css"
/>

<!-- Where the comments should appear, usually after the article -->
<div id="gitalk-container"></div>

<script src="https://cdn.jsdelivr.net/npm/@aifire/gitalk@2.0.0-beta.2/dist/gitalk.js"></script>
<script>
  const gitalk = new Gitalk({
    clientID: 'Iv23li...',                     // the GitHub App's Client ID (public)
    proxy: 'https://gitalk-proxy.<your-subdomain>.workers.dev', // origin only, no path
    owner: 'your-github-username',             // owner of the comments repo
    repo: 'blog-comments',                     // repo NAME only, not owner/repo
    admin: ['your-github-username'],           // who may create a post's discussion
    category: 'Blog comments',                 // the category from step 3

    id: location.pathname,                     // a stable ID for this page
    title: 'My post title',                    // becomes the discussion title

    createIssueManually: false                 // see "Creating each post's thread"
  });

  gitalk.render('gitalk-container');
</script>
```

::: info
The Client ID is meant to be public. There is no `clientSecret` here. Everything secret stays in the Worker.
:::

The stylesheet is a separate file. The script does not inject its own CSS, so without the `<link>` you get unstyled markup.

### How a page finds its discussion

When the widget loads, it looks for the page's discussion in this order:

1. If you pass `number` (the number at the end of the discussion's URL, `/discussions/42`), it opens that discussion directly. This is the fastest and most robust option.
2. Otherwise it lists the repository's discussions and picks the one whose **title equals your `title` or your `id`**.
3. If none matches, the page has no thread yet, and the next section applies.

The widget names each new discussion after your `title`, so in practice `title` is what finds the thread again. Two things follow from that:

- **Always set `title` yourself.** If you leave it out, it defaults to `document.title`, which on most sites includes your site name. Change the site name later and every post loses its thread.
- **Renaming a post loses its thread too** when `title` is the post's title. The widget no longer finds the old discussion, so it treats the page as new and starts an empty thread. If you expect to rename posts, set `title` to the page path, the same value as `id`, or pin the thread with `number`.

### Creating each post's thread

The first time you open a new post, you will see a notice like this instead of a comment box:

```text
Related https://github.com/<owner>/<repo>/discussions not found
Please contact @your-github-username to initialize the comment
```

Nothing is broken. Every visitor sees this until the post has a discussion. Only an `admin` can create one, and only while signed in:

1. Click **Login with GitHub** under the notice and sign in as the admin account. The first time, GitHub asks you to authorise the GitHub App.
2. You are sent back to the post. With `createIssueManually: false`, the widget sees an admin with no thread and creates the discussion in your category, titled with `title`. If you leave that option out, it shows an **Init Issue** button instead. The label says "Issue" even when you use Discussions.

From then on, readers see the comment box.

::: info
I open each new post once after publishing it. This way, the discussion thread is created immediately, and readers can start commenting without any extra steps.
:::

### What readers agree to when they sign in

When a reader clicks **Login with GitHub**, GitHub asks them to authorise your GitHub App. The token the GitHub App gets is a [user access token](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user), which is limited to what both the reader and the GitHub App are allowed to do. Because the GitHub App only has the Discussions permission and is only installed on your comments repository, it can read and write discussions there on the reader's behalf. It can also see their public GitHub profile (login, display name and avatar), which the widget shows next to their comments. Their comments are ordinary GitHub Discussion replies: public, tied to their account, and editable or deletable by them on GitHub. Readers can [review or revoke the authorisation](https://docs.github.com/en/apps/using-github-apps/reviewing-and-revoking-authorization-of-github-apps) at any time from their GitHub settings.

## Gotchas I hit along the way

**Moderation happens on GitHub.** There is no admin panel in the widget. To remove spam or abuse, open the discussion on GitHub and hide or delete the comment, lock the thread, or block the user from your account. GitHub's [moderation docs](https://docs.github.com/en/discussions/managing-discussions-for-your-community/moderating-discussions) cover each option.

**Renaming a post orphans its comments.** See [How a page finds its discussion](#how-a-page-finds-its-discussion) for how to avoid it.

**"Login with GitHub" sends readers to the proxy, not back to the post.** The site's origin is missing from `GITALK_ALLOWED_ORIGINS`. Add it, then run the deploy command again.

**Readers cannot upvote a post.** GitHub refuses upvotes made with a GitHub App's user tokens, even when the GitHub App can write Discussions, so Gitalk turns upvoting off for signed-in readers. This is [a known GitHub limitation](https://github.com/orgs/community/discussions/3968), not a problem with your setup.

**Comments load sometimes and fail at other times.** Usually the GitHub App isn't installed on the repository (step 3, item 3), so anonymous readers fall back to GitHub's 60-per-hour limit.

## Using it with VitePress (or Vue)

My site runs on VitePress, so here is the version I use. There is an official Vue wrapper, `@aifire/gitalk-vue`, which takes the same options as a prop:

```bash
npm i -E @aifire/gitalk@2.0.0-beta.2 @aifire/gitalk-vue@2.0.0-beta.2
```

```vue
<template>
  <div :data-theme="isDark ? 'dark' : 'light'">
    <Gitalk :options="options" />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useData } from 'vitepress';
import { Gitalk } from '@aifire/gitalk-vue';
import '@aifire/gitalk/style.css';

const { page, frontmatter, isDark } = useData();

const options = computed(() => ({
  clientID: 'Iv23li...',
  proxy: 'https://gitalk-proxy.<your-subdomain>.workers.dev',
  owner: 'your-github-username',
  repo: 'blog-comments',
  admin: ['your-github-username'],
  category: 'Blog comments',
  id: page.value.relativePath.replace(/\.md$/, ''),
  title: frontmatter.value.title,
  number: frontmatter.value.commentNumber, // optional per-post pin
  createIssueManually: false,
}));
</script>
```

I render this component in the theme's `doc-after` layout slot, inside `<ClientOnly>`, with `:key="page.relativePath"` so it remounts on every page change. VitePress's `isDark` drives the `data-theme` attribute, so the comments follow the site's theme toggle. React users get the same thing from `@aifire/gitalk-react`.

## Would giscus be simpler?

[giscus](https://giscus.app/) is the other well-known GitHub Discussions widget, and it is stable rather than in beta. By default it uses a GitHub App that giscus hosts (you can also [self-host it](https://github.com/giscus/giscus/blob/main/SELF-HOSTING.md)), so you skip steps 1 and 2 entirely: no GitHub App to create, no proxy to deploy, no secrets to look after. The trade-off is that giscus renders inside an iframe, so you can only restyle it through its themes, and sign-in goes through giscus's service rather than yours.

I chose Gitalk because I wanted the widget rendered directly in my page, styled with my own CSS variables, and every piece of the pipeline under my own accounts. If you would rather run nothing at all, giscus is a perfectly good choice.

## Wrapping up

At the start I listed what a comment section needs, and GitHub Discussions covers most of that list for you. Your part is small: a GitHub App with one permission, a Cloudflare Worker that holds its secrets, one script and one stylesheet on each page, and one visit as the admin to open each new post's thread.

Know the trade-offs before you commit to it. Readers need a GitHub account to comment, which suits a developer audience but shuts out most other readers. Gitalk v2 is still a beta, so pin the version and read the release notes before you upgrade. Threads are matched by title, so decide early what each post's `title` is, or pin threads with `number`.

The comment box below runs on this exact setup. If you try it on your own site, leave a comment and tell me how it went.
