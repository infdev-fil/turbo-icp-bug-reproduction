### Reproduction of a I/O error in [turborepo](https://github.com/vercel/turborepo)

1) first, `npm install` to install packages
2) now run `npm run dev` which will run an express app that listen on a [unix domaine socket](https://en.wikipedia.org/wiki/Unix_domain_socket)
3) stop the process and run `npm run dev` again to get the I/O error

### Notes

I admit this is a bit of a niche topic, but when I first tried Turborepo, even though<br>
I hadn’t intended to create a Unix domain socket, I couldn’t easily pinpoint the problem<br>
and it was a bad developer experience
