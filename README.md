# SETTLE
> ## Frontend for Settle, an expense management app. Built with NextJS.

### [WEBSITE](https://settle-frontend-ochre.vercel.app/)

An expense management app designed to solve problems that I faced while keeping track of and splitting expenses with people.

## PREQUISITES
- NextJS 16

## Installation

Install Dependencies:

```sh
npm install 
```

Configuration
--------------

Create an .env file with the following data.

```
BACKEND_API_ENDPOINT= replace_this_with_your_backend_url
```

Run
```sh
npm run dev
```

## TODOS
- Consilidate api calls via a single re-usable hook/function
- Re-think session-management logic
- Design and write graceful loading states
- Implement infinite scrolling via virtualisation
- Create wrappers for re-used components/logic