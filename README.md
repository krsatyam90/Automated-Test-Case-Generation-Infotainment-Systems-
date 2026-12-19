# AgentTest AI

## Start with a requirement

Download [index.html](index.html) and open it locally. Enter one condition per line, for example `Call ends -> Music resumes`. Export the draft cases as JSON. The local templates preserve line references, flag incomplete requirements and leave recovery behaviour open for review. They do not control a device or require an API key.

## Original implementation


**Automotive QA** · [Portfolio](https://github.com/krsatyam90/product-portfolio)

Can a reviewer trace a failed infotainment test back to the requirement?

```mermaid
flowchart LR
  A["Requirement"] --> B["Generated tests"] --> C["Evidence report"]
  style A fill:#fff2cb,stroke:#87532c,color:#241d18
  style B fill:#ffcfba,stroke:#a23f20,color:#241d18
  style C fill:#28221e,stroke:#28221e,color:#ffffff
```

## Where to start

```bash
git clone https://github.com/krsatyam90/Automated-Test-Case-Generation-Infotainment-Systems-.git agenttest
cd agenttest
```

Start with the [Bluetooth and media Robot suite](IVI_Media_Bluetooth_TestSuite.robot) and its [Python counterpart](test_ivi_media_bluetooth.py). Compare the [manual cases](03_manual_test_cases_tab.pdf), [automation output](04_robot_framework_output.pdf) and [failure analysis](06_failure_analysis.pdf).

## Reviewing a test

Suppose music is playing over Bluetooth when a call arrives. I would split the requirement into three observable checks.

| Transition | Evidence to capture |
| --- | --- |
| Call connects | Call state and media playback state at connection |
| Call ends | Time to resume and the active audio source |
| Phone disconnects before the call ends | Whether the system wrongly reports playback on the missing device |

A successful tap only proves that the input was sent. For a pass, I would require an independent playback observation and the relevant requirement ID. I would mark missing device evidence as inconclusive.

## Pipeline and limits

The [orchestrator](orchestrator.py) coordinates [requirements](requirements_agent.py), [test planning](planning_agent.py) and [automation](automation_agent.py). The repository contains sample outputs and individual modules. A complete packaged application would require restoring the package layout and its runtime dependencies.

The Robot suite references `${TAF_PATH}/import.resource` and needs the matching test framework and hardware. Review the generated actions and coordinate map against a dedicated test bench before execution. Sample logs and reports illustrate the workflow. They do not establish vehicle certification or a production pass rate.

[See the AutoPulse release decision study](https://github.com/krsatyam90/product-portfolio/tree/main/projects/autopulse)

## License

MIT
