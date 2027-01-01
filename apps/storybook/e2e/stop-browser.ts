import { spawnSync } from "node:child_process";
import { BROWSER_CONTAINER } from "../playwright.config";

/** On Windows, stopping `docker run` leaves the container running. */
export default function stopBrowser() {
  spawnSync("docker", ["rm", "--force", BROWSER_CONTAINER], { stdio: "ignore" });
}
