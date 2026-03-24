"use strict"

const express = require("express")

const app = express()
app.listen("some-unix-domaine-socket-file", () => {
    console.log("File created, now quit and run 'npm run dev' again to see the error")
})
