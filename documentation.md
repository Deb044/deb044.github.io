# Run the website locally

## First-time setup

Install Node.js 24 and Git. Open a terminal in your website folder and install the website's dependencies.

```sh
npm ci
```

If you don't already have a `Learning` folder inside the website folder, download your notes there with this command.

```sh
git clone https://github.com/Deb044/Learning.git Learning
```

## Start the note editor

Run this command from the website folder.

```sh
npm run dev:learn -- "./Learning"
```

Keep the terminal open. Open [Learn on localhost](http://127.0.0.1:4321/learn/) in your browser. If the terminal shows a different port, open the URL it prints and go to **Learn**.

Open a topic and click **Add to this topic** to create a note, or open a note and click **Edit note** to change it. Click **Save changes** to write the Markdown to your local `Learning` folder. To update the Learning repo on GitHub, commit and push those changes from that folder.

Press **Ctrl+C** in the terminal when you're done.
