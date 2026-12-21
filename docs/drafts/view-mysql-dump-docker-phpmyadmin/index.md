---
title: "How to View a MySQL Dump in Your Browser with Docker and phpMyAdmin"
description: "Load a MySQL dump into a throwaway Docker container and browse it in phpMyAdmin, without touching your own database server."
excerpt: "I needed to look inside a MySQL dump from a WordPress project, but I did not want to load it into my local database server. So I set up two containers: one imports the dump, and the other lets me browse it."
isOriginal: true
author: Isaac Oluwatemilorun
date: 2026/12/20 15:00
labels:
 - Tutorials
tags:
 - Docker
 - Docker Compose
 - MySQL
 - phpMyAdmin
 - WordPress
image: ./assets/hero.webp
imageAlt: "Diagram of a db.sql dump file being imported by a MySQL container and opened in phpMyAdmin at localhost:8090"
---

# How to View a MySQL Dump in Your Browser with Docker and phpMyAdmin

![Diagram of a db.sql dump file being imported by a MySQL container and opened in phpMyAdmin at localhost:8090](./assets/hero.webp)

I was working on a WordPress project, managing the infrastructure and helping writers and SEO specialists fix issues on the site. Many of those issues meant digging into the MySQL database, because WordPress stores the site's settings and content there.

To investigate, I pulled the latest database dump from production so I had an up-to-date copy. The project has a Docker setup that runs the site locally from the source code and that dump, so I could run SQL against the copy without touching the live site.

That works, but it gets tedious when I am looking for a setting and do not know which table holds it, or when I only want to scroll through some rows. A GUI is quicker for that. I tried TablePlus first, but it cannot open a dump file directly. A dump is a text file full of SQL statements, so something has to run them before there are any tables to look at. TablePlus can [import a SQL dump](https://docs.tableplus.com/gui-tools/import-and-export), but it runs the statements against a database you are already connected to.

I could have imported the dump into the MySQL server on my computer. But the dump was large, and it changes all the time because it copies an active production site. Each time a new dump came in, I would have to drop the old database, create a new one and run the import again from the terminal.

Instead of looking for another desktop app, I used phpMyAdmin, which runs in the browser, and put it in Docker with its own MySQL server. The result is a small Docker Compose file with two containers: one runs MySQL and imports the dump, and the other runs phpMyAdmin so I can browse the tables. To load a dump, I copy it into a folder and start the containers, and MySQL imports it for me. When I am done, one command removes the database.

The code is in the [mysql-database-dump-viewer repository on GitHub](https://github.com/Oluwatemilorun/mysql-database-dump-viewer). To run it, you need [Docker](https://docs.docker.com/get-started/get-docker/) with Docker Compose, and a dump saved as a plain `.sql` file. If yours ends in `.sql.gz`, the first step below shows how to unzip it.

## How It Works

```mermaid
flowchart TB
    dump[/"dump/db.sql"/]
    subgraph docker ["Docker"]
        db[("MySQL container")]
        pma["phpMyAdmin container"]
    end
    browser(["Your browser"])

    dump -- "imported on first start" --> db
    db -- "private network" --> pma
    pma -- "localhost:8090" --> browser

    classDef file stroke:#f0a43a,stroke-width:2px
    classDef mysql stroke:#4a9ee0,stroke-width:2px
    classDef web stroke:#7fd16b,stroke-width:2px
    class dump file
    class db mysql
    class pma,browser web
```

There is no import script, because the MySQL image already does the import. The first time the container starts with an empty data folder, it [runs any `.sql` files](https://hub.docker.com/_/mysql) it finds in `/docker-entrypoint-initdb.d`, and the Compose file puts the dump in that folder. phpMyAdmin then connects to MySQL over a private Docker network, and you open phpMyAdmin in your browser.

The dump never goes through the browser, so phpMyAdmin's upload size limit does not apply.

## What Is in the Repository

The repository has five files:

```text
mysql-database-dump-viewer/
├── docker-compose.yml   # the two containers and the network between them
├── .env.example         # template for the database name, user and passwords
├── .gitignore           # keeps dumps and .env out of Git
├── README.md
└── dump/
    └── README.md        # put your dump here, named db.sql
```

- `docker-compose.yml` defines everything that runs. The next section goes through it.
- `.env.example` lists the four values MySQL uses when it creates the database: `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USER` and `MYSQL_PASSWORD`. You copy it to `.env` and fill them in.
- `.gitignore` lists `.env`, `dump/*.sql` and `dump/*.sql.gz`, so your passwords and dumps stay out of Git.
- `dump/` is where you copy your dump. In the repository it only holds a README, because Git does not keep empty folders.

## How the Compose File Connects the Parts

This is the whole `docker-compose.yml`:

```yaml
services:
  db:
    image: mysql:8.4
    volumes:
      - ./dump/db.sql:/docker-entrypoint-initdb.d/dump.sql
    restart: "no"
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
      MYSQL_DATABASE: ${MYSQL_DATABASE}
      MYSQL_USER: ${MYSQL_USER}
      MYSQL_PASSWORD: ${MYSQL_PASSWORD}
    networks:
      - mysql-phpmyadmin

  phpmyadmin:
    depends_on:
      - db
    image: phpmyadmin
    restart: "no"
    ports:
      - "127.0.0.1:8090:80"
    environment:
      PMA_HOST: db
    networks:
      - mysql-phpmyadmin

networks:
  mysql-phpmyadmin:
```

Here is what each part does:

- **The MySQL version.** `mysql:8.4` is a long-term support release of MySQL. If your production server runs a different version, use the same one here.
- **The dump.** The line under `volumes` mounts `dump/db.sql` from your computer as `/docker-entrypoint-initdb.d/dump.sql` in the MySQL container.
- **The login details.** Docker Compose [reads the `.env` file](https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/) in the project folder and puts its values in place of `${MYSQL_ROOT_PASSWORD}` and the others. On its first start, MySQL sets the root password, creates the `MYSQL_DATABASE` database and creates `MYSQL_USER` with access to it. The dump is imported into that database.
- **The network.** Both services join the `mysql-phpmyadmin` network. On a Compose network, containers reach each other by service name, so `PMA_HOST: db` tells phpMyAdmin that MySQL is at the host name `db`.
- **The start order.** `depends_on` starts MySQL before phpMyAdmin. It does not wait for the import to finish, so phpMyAdmin can open before you are able to log in.
- **The port.** `127.0.0.1:8090:80` sends `localhost:8090` on your computer to port 80 in the phpMyAdmin container.

### Only my computer can open it

Docker's documentation warns that [published ports are open to the outside world](https://docs.docker.com/engine/network/port-publishing/) by default, not only to your own computer. A WordPress dump contains user emails and password hashes, and I do not want other machines on the network to reach them.

So the phpMyAdmin port starts with `127.0.0.1`, which means only my computer can open it. MySQL has no published port at all, because phpMyAdmin talks to it over the private network. That also avoids a clash with a MySQL server that already uses port 3306.

If you also want to connect TablePlus to the container, add this to the `db` service:

```yaml
ports:
  - "127.0.0.1:3307:3306"
```

Run `docker compose up -d` again, then connect TablePlus to `127.0.0.1` on port `3307`. I use 3307 so it does not clash with a local MySQL server.

### It only runs when I start it

With `restart: always`, the containers would [start again whenever Docker does](https://docs.docker.com/engine/containers/start-containers-automatically/). I only need them when I have a dump to look at, so both services use `restart: "no"`.

## Viewing a Dump

Run these commands from the repository folder.

### 1. Add your dump

Copy the dump into the `dump` folder and name it `db.sql`:

```bash
cp /path/to/your-dump.sql ./dump/db.sql
```

If the dump is zipped, unzip it into the same place:

```bash
gunzip -c /path/to/your-dump.sql.gz > ./dump/db.sql
```

### 2. Choose the login details

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then fill in the values:

```ini
MYSQL_ROOT_PASSWORD=choose-a-root-password
MYSQL_DATABASE=wordpress
MYSQL_USER=viewer
MYSQL_PASSWORD=choose-a-password
```

These are for the new container, so they do not have to match the database the dump came from. Set them before the first start, because MySQL only reads them when it creates the database. Git ignores `.env`, so your passwords stay on your computer.

### 3. Start the containers

```bash
docker compose up -d
```

A large dump takes time to import. Until it finishes, phpMyAdmin shows a connection error when you try to log in. To see when it is done, watch the MySQL logs:

```bash
docker compose logs -f db
```

The log can stay quiet for a while during a large import. The import is finished when you see `MySQL init process done. Ready for start up.` Press `Ctrl+C` to stop watching.

### 4. Browse the data

Open `http://localhost:8090` and log in with your `MYSQL_USER` and `MYSQL_PASSWORD`. The database is in the left sidebar.

![phpMyAdmin showing four rows of a wp_options table, including siteurl, home, active_plugins and template](./assets/wp-options-table.webp "The wp_options table in phpMyAdmin, using sample data")

For a WordPress dump, `wp_options` is a useful table to open first. It holds the site URL, the active theme and the list of active plugins. Your tables may start with something other than `wp_`, because WordPress lets each site choose its own prefix.

You can edit rows and run queries here without changing the dump file or the live site, so it is a good place to try a fix first.

### 5. Stop, restart or start over

Which command you use depends on whether you want to keep the database:

| Command                  | What happens                                                                |
| ------------------------ | --------------------------------------------------------------------------- |
| `docker compose stop`    | Stops the containers. Your edits are kept.                                  |
| `docker compose start`   | Starts them again with the same data.                                       |
| `docker compose down`    | Removes the containers, but leaves the old database volume on disk.         |
| `docker compose down -v` | Removes the containers and the database volume.                             |

To take a break and keep your edits, use `stop`. When you are done, use `down -v`, so no copy of the data stays behind. To load a newer dump, replace `dump/db.sql` and run `down -v` and then `up -d`.

## When Something Goes Wrong

### A new dump does not show up

MySQL only imports the dump when its data folder is empty. If you replace `db.sql` and start the containers again, you still see the old tables. Remove the old database first:

```bash
docker compose down -v
docker compose up -d
```

The `-v` [deletes the database volume](https://docs.docker.com/reference/cli/docker/compose/down/), including any changes you made in phpMyAdmin. Your `db.sql` file stays where it is.

### The import fails

Check the error with `docker compose logs db`. After you fix the dump, run the same two commands above. A plain `docker compose up` does not retry the import, because the failed attempt leaves files in the data folder.

An `Unknown collation` error can mean the dump came from MariaDB, which some WordPress hosts use instead of MySQL. The first lines of the file usually say so. In that case, change `image: mysql:8.4` to `image: mariadb:11.8`, then run those two commands. MariaDB prints `MariaDB init process done. Ready for start up.` when the import finishes.

### MySQL says the input source is a directory

The full error is `Can't initialize batch_readline - may be the input source is a directory or a block device`. It means `dump/db.sql` did not exist when you started the containers. Docker [creates a missing path as a folder](https://docs.docker.com/engine/storage/bind-mounts/), so you now have an empty folder called `db.sql`. Run `docker compose down -v`, delete that folder, add your dump, and start again.

### The database is missing from phpMyAdmin

Some dumps create their own database, with a different name from your `MYSQL_DATABASE`. The user in your `.env` file only has access to `MYSQL_DATABASE`, so phpMyAdmin hides the other one. Log in as `root` with your `MYSQL_ROOT_PASSWORD` to see it.

## Do You Need This?

For that WordPress project, I realised later that I did not. The project's Docker setup already loads the dump into a MySQL container, so I could have published that container's MySQL port and connected TablePlus to it. If your project already runs its database in Docker, try that first. This setup is for a dump that has no project around it, such as a backup someone sends you.

You may not need it for other reasons too. If you already run MySQL and do not mind another database on it, create an empty one and import the dump there. If you only want to check one table definition, searching the file with `grep` is faster.

It also does not make the import any quicker. MySQL still has to run every statement in the dump.

I use it because it keeps the dump away from my own database server, and because cleaning up is one command:

```bash
docker compose down -v
```

Delete `dump/db.sql` too when you no longer need it, especially if it holds real user data.
