# Infotainment test case studio

“Resume music when a call ends” sounds straightforward. What happens if the phone disconnects during the call?

I built this small review tool to catch questions like that while the requirement is still easy to change. A tester can take the draft into a discussion with the feature owner and agree on the recovery behaviour.

## Try it

Open [index.html](index.html) from a downloaded copy in a browser. The sample covers music playback, incoming calls and a disconnected phone.

1. Enter one requirement per line, for example `Call ends with phone connected -> Music resumes`.
2. Review the normal case, a repeat after reset and an interruption. The last one leaves the recovery decision open.
3. Remove the expected result from one line. The tool flags the gap and keeps the line number so you can find the original.
4. Download the plan as JSON.

The page uses local templates. It makes no calls to a vehicle or a model. To check the sample, missing outcomes and blank lines, run `node test.cjs` with Node 18 or newer.

## Earlier work

The [examples](examples/) include illustrative reports, test scripts and device coordinates from an earlier workflow. They aren't evidence of a run on your hardware. Check the device mapping and review each action before using any test script.

I kept the [earlier Python prototype](archive/) for reference. Its original package structure and external services are incomplete. The browser version runs independently.
For Docker, run `docker build -t ivi-review .` followed by `docker run --rm -p 127.0.0.1:8080:8080 ivi-review`. Open [the local page](http://127.0.0.1:8080).
