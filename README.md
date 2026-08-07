# IIG Fusion

## Developing the content

Some of the contributors to this site will be non software developers, so you may have to google around these broad topics.

You will need

- A GitHub account
- Write access to the repository (email the Outreach CACI mailbox [CACI Outreach](mailto:outreach@caci.co.uk))
- A code editor
- Node JS (this provides the JavaScript runtime)
- Git
- Just (a tool I've used to automate the dev process)

My recommendations are, download and install the following

- [VS Code](https://code.visualstudio.com/)
- [Node JS](https://nodejs.org/en)
- [GitHub Desktop](https://desktop.github.com/download/)
  - Alternatively, [Git for Windows](https://git-scm.com/install/windows) but I expect GitHub Desktop will help you out more.
- [Just](https://github.com/casey/just) - (Optional, see next section)

### Just

This is perhaps the more 'optional' tool, but...this website does a little bit of clever stuff to get the MySQL Web Assembly working.

For Windows users, open PowerShell and type
`winget install --id Casey.Just --exact`

Once installed, if you open a new PowerShell, the `just` command should be available.

### I've installed the tools! What next?

Clone this git repository to your machine, (GitHub desktop will help you).
Open the folder in VS Code.
If you have installed all of the above, I recommend you just use the terminal in VScode

```
View -> Terminal
```

In the terminal, you can run the development server. This will
build and hot reload the site so you can see the effect of your changes in your browser.

If you were able to install `just` then, in the terminal it 'should' be as simple as typing

```bash
just
```

And this will

- Install dependencies
- Copy over web assembly bits
- Run the development server

If you were not able to install `just` then you will just have to do these tasks once

```bash
npm install --prefix iig-fusion
cp -R iig-fusion/node_modules/sql.js/dist iig-fusion/public/sql-wasm
```

And then, when you want to run the dev server, you run this each time

```bash
npm run dev --prefix iig-fusion
```

## I've made some changes! What next?

You will need to

- Commit your changes in Git
- Push your changes to the remote repository

I will leave it to you to lookup how to do this with whichever Git tool you used. Since there are a few ways to do it

- Command line
- GitHub Desktop
- VSCode Git plugin
- GitBash if you installed `Git for Windows`

Once done, visit the 'Actions' tab in GitHub and you should see the automated build kick in.

[GitHub Actions](https://github.com/IIG-FUSION/iig-fusion.github.io/actions)

If this passes, then refresh the actual site in your browser and you should see your new content.
