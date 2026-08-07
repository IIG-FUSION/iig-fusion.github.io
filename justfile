run: dependencies
    npm run dev --prefix iig-fusion

# Run the development server for the website
install:
    npm install --prefix iig-fusion

# Copy over the WASM bundle so it can be served alongside our site.
# Required for the SQL playground.
prepare-wasm:
    cp -R iig-fusion/node_modules/sql.js/dist iig-fusion/public/sql-wasm

dependencies: install prepare-wasm

ci-install:
    npm ci --prefix iig-fusion

ci: ci-install dependencies

build-site:
    npm run build --prefix iig-fusion

build: dependencies build-site

build-ci: ci build-site

# Just me being silly
work-please-i-beg-of-you:
    echo "Calm down!"
