import { captureUtm } from "./lib/utm";

// Runs once in the browser before the app starts, so it sees the URL a visitor landed on.
captureUtm(window.location.search);
