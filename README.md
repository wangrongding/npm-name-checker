# NPM Name Checker

Automated tool to check availability of NPM package names.

## Features

- Batch check multiple package names.
- Saves available names to `available-names.txt`.
- **Real-time saving:** Updates the results file immediately when an available name is found, preventing data loss on crash.
- Prevents duplicates in the output file.

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Edit `name-list.js` to include the names you want to check:
   ```javascript
   export const NameList = [
     'my-cool-package-name',
     'another-one',
     // ...
   ];
   ```

## Usage

Run the checker:

```bash
pnpm check
# or
npm run check
```

## Output

Available names will be appended to `available-names.txt` in the current directory.
